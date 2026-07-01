const heartSvg = document.getElementById('heart-svg');
const faceSvg = document.getElementById('face-svg');
const heartPath = document.getElementById('heart-path');
const faceCircle = document.getElementById('face-circle');
const leftEye = document.getElementById('left-eye');
const rightEye = document.getElementById('right-eye');
const mouth = document.getElementById('mouth');
const slider = document.getElementById('emotion-slider');
const modeToggle = document.getElementById('mode-toggle');
const modeBtns = document.querySelectorAll('#mode-toggle .mode-btn');

// Color Mode Elements
const colorModeToggle = document.getElementById('color-mode-toggle');
const colorModeBtns = document.querySelectorAll('#color-mode-toggle .mode-btn');
const heartStopBlue = document.getElementById('heart-stop-blue');
const heartStopRed = document.getElementById('heart-stop-red');
const faceStopBlue = document.getElementById('face-stop-blue');
const faceStopRed = document.getElementById('face-stop-red');

// Emotion Pair Selector
const emotionSelector = document.getElementById('emotion-pair');
const labelLeft = document.getElementById('label-left');
const labelRight = document.getElementById('label-right');

// Emotion Configuration (Colors and Facial Coordinates: [x1, y1, cx, cy, x2, y2])
const emotionConfig = {
    'anger-calm': {
        leftLabel: '冷静', rightLabel: '怒り',
        leftColor: [77, 148, 255],   // Blue
        rightColor: [255, 77, 77],   // Red
        leftFace: {
            lEye: [35, 45, 40, 45, 45, 45], // Straight
            rEye: [55, 45, 60, 45, 65, 45],
            mouth: [35, 65, 50, 75, 65, 65] // Slightly smiling
        },
        rightFace: {
            lEye: [35, 40, 40, 45, 45, 50], // Angry
            rEye: [55, 50, 60, 45, 65, 40],
            mouth: [35, 75, 50, 55, 65, 75] // Frown
        }
    },
    'sad-joy': {
        leftLabel: '悲しみ', rightLabel: 'うれしい',
        leftColor: [100, 100, 255],  // Purple-Blue
        rightColor: [255, 105, 180], // Pink (User requested)
        leftFace: {
            lEye: [35, 48, 40, 45, 45, 42], // Sad
            rEye: [55, 42, 60, 45, 65, 48],
            mouth: [35, 75, 50, 60, 65, 75] // Frown
        },
        rightFace: {
            lEye: [35, 45, 40, 35, 45, 45], // Joy ^^
            rEye: [55, 45, 60, 35, 65, 45],
            mouth: [35, 60, 50, 85, 65, 60] // Big smile
        }
    },
    'anxiety-relief': {
        leftLabel: '不安', rightLabel: '安心',
        leftColor: [77, 148, 255],   // Blue (User requested)
        rightColor: [255, 105, 180], // Pink (User requested)
        leftFace: {
            lEye: [35, 48, 40, 42, 45, 42], // Anxious
            rEye: [55, 42, 60, 42, 65, 48],
            mouth: [35, 70, 50, 65, 65, 70] // Tight mouth
        },
        rightFace: {
            lEye: [35, 46, 40, 42, 45, 46], // Relieved ^^
            rEye: [55, 46, 60, 42, 65, 46],
            mouth: [35, 68, 50, 75, 65, 68] // Soft smile
        }
    }
};

let currentMode = 'heart';
let currentColorMode = 'solid';
let currentEmotionPair = 'anger-calm';

// Emotion Selector Change
emotionSelector.addEventListener('change', (e) => {
    currentEmotionPair = e.target.value;
    const config = emotionConfig[currentEmotionPair];
    labelLeft.textContent = config.leftLabel;
    labelRight.textContent = config.rightLabel;
    updateDisplay();
});

// Shape Mode Switching
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        if (mode === currentMode) return;
        currentMode = mode;
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelector('#mode-toggle').className = `mode-toggle mode-${mode}`;
        
        heartSvg.style.display = mode === 'heart' ? 'block' : 'none';
        faceSvg.style.display = mode === 'face' ? 'block' : 'none';
        updateDisplay();
    });
});

// Color Mode Switching
colorModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-color-mode');
        if (mode === currentColorMode) return;
        currentColorMode = mode;
        colorModeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        colorModeToggle.className = `mode-toggle mode-${mode}`;
        updateDisplay();
    });
});

slider.addEventListener('input', updateDisplay);

// Helper function to interpolate values
function lerp(start, end, ratio) {
    return start + (end - start) * ratio;
}

// Additional Color Mode Elements
const heartStop0 = document.getElementById('heart-stop-0');
const heartStop100 = document.getElementById('heart-stop-100');
const faceStop0 = document.getElementById('face-stop-0');
const faceStop100 = document.getElementById('face-stop-100');

function updateDisplay() {
    const val = parseInt(slider.value, 10);
    const ratio = val / 100;
    const config = emotionConfig[currentEmotionPair];

    // Interpolate Color
    const r = Math.round(lerp(config.leftColor[0], config.rightColor[0], ratio));
    const g = Math.round(lerp(config.leftColor[1], config.rightColor[1], ratio));
    const b = Math.round(lerp(config.leftColor[2], config.rightColor[2], ratio));
    const solidColor = `rgb(${r}, ${g}, ${b})`;
    
    // Convert base colors for gradient
    const leftColorStr = `rgb(${config.leftColor.join(',')})`;
    const rightColorStr = `rgb(${config.rightColor.join(',')})`;

    // Apply color and styling
    if (currentMode === 'heart') {
        if (currentColorMode === 'solid') {
            heartPath.setAttribute('fill', solidColor);
        } else {
            heartPath.setAttribute('fill', 'url(#heart-split-gradient)');
            const splitPoint = 100 - val;
            heartStop0.setAttribute('stop-color', leftColorStr);
            heartStopBlue.setAttribute('stop-color', leftColorStr);
            heartStopRed.setAttribute('stop-color', rightColorStr);
            heartStop100.setAttribute('stop-color', rightColorStr);
            heartStopBlue.setAttribute('offset', `${splitPoint}%`);
            heartStopRed.setAttribute('offset', `${splitPoint}%`);
        }
        heartSvg.style.filter = `drop-shadow(0 0 20px ${solidColor}66)`;
        const duration = 3 - (ratio * 1.5);
        heartSvg.style.animationDuration = `${duration}s`;
    } else {
        if (currentColorMode === 'solid') {
            faceCircle.setAttribute('fill', solidColor);
        } else {
            faceCircle.setAttribute('fill', 'url(#face-split-gradient)');
            const splitPoint = 100 - val;
            faceStop0.setAttribute('stop-color', leftColorStr);
            faceStopBlue.setAttribute('stop-color', leftColorStr);
            faceStopRed.setAttribute('stop-color', rightColorStr);
            faceStop100.setAttribute('stop-color', rightColorStr);
            faceStopBlue.setAttribute('offset', `${splitPoint}%`);
            faceStopRed.setAttribute('offset', `${splitPoint}%`);
        }
        faceSvg.style.filter = `drop-shadow(0 0 20px ${solidColor}66)`;

        // Expression morphing
        const leftF = config.leftFace;
        const rightF = config.rightFace;
        
        const lEyePoints = leftF.lEye.map((start, i) => lerp(start, rightF.lEye[i], ratio));
        const rEyePoints = leftF.rEye.map((start, i) => lerp(start, rightF.rEye[i], ratio));
        const mouthPoints = leftF.mouth.map((start, i) => lerp(start, rightF.mouth[i], ratio));
        
        leftEye.setAttribute('d', `M ${lEyePoints[0]} ${lEyePoints[1]} Q ${lEyePoints[2]} ${lEyePoints[3]} ${lEyePoints[4]} ${lEyePoints[5]}`);
        rightEye.setAttribute('d', `M ${rEyePoints[0]} ${rEyePoints[1]} Q ${rEyePoints[2]} ${rEyePoints[3]} ${rEyePoints[4]} ${rEyePoints[5]}`);
        mouth.setAttribute('d', `M ${mouthPoints[0]} ${mouthPoints[1]} Q ${mouthPoints[2]} ${mouthPoints[3]} ${mouthPoints[4]} ${mouthPoints[5]}`);
    }
}

// Initial Setup
updateDisplay();
