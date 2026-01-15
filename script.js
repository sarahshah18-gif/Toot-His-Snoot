document.addEventListener('DOMContentLoaded', () => {
    const noseButtons = document.querySelectorAll('.nose-button');
    const honkSound = document.getElementById('honk-sound');
    
    // Fisheye is on Section 1 after the swap
    const fisheyeSection = document.getElementById('section-1'); 
    
    // We still reference Section 4 to skip applying the noise filter
    const sepiaSection = document.getElementById('section-4'); 
    
    const fisheyeImage = fisheyeSection ? fisheyeSection.querySelector('.clown-image') : null;
    const sepiaImage = sepiaSection ? sepiaSection.querySelector('.clown-image') : null;

    // --- 1. NOISE FILTER APPLICATION CODE REMOVED ---
    // Section 4 will now only display the CSS filters (brightness, contrast, saturate, hue-rotate).
    // ---------------------------------------------------------------------


    // 2. Smooth Scrolling & Sound
    noseButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Play Honk Sound
            if (honkSound) {
                honkSound.currentTime = 0; 
                honkSound.play().catch(e => console.log("Audio playback failed:", e));
            }

            // Get the target section number and scroll
            const nextSectionNum = event.target.dataset.nextSection;
            const targetSectionId = `section-${nextSectionNum}`;
            const targetElement = document.getElementById(targetSectionId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 3. Interactive Fisheye Warp: Tighter Radius and Greater Distortion
    if (fisheyeSection && fisheyeImage) {
        fisheyeSection.addEventListener('mousemove', (e) => {
            const rect = fisheyeImage.getBoundingClientRect();
            
            // Calculate normalized coordinates (0 to 1)
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            const originX = x * 100;
            const originY = y * 100;
            
            // Calculate distance from center (0.5, 0.5)
            const centerX = 0.5;
            const centerY = 0.5;
            const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
            
            // --- GREATER DISTORTION / SMALLER RADIUS ---
            
            // Aggressive Falloff (4.5) creates the smaller radius.
            const aggressiveDistance = Math.min(distance * 4.5, 1); 

            // High max scale (0.70) creates greater distortion (Max Scale 1.75).
            const scaleFactor = 1.05 + (1 - aggressiveDistance) * 0.70; 

            // Apply the effect (Scale + Z-translation for curvature)
            fisheyeImage.style.transformOrigin = `${originX}% ${originY}%`;
            fisheyeImage.style.transform = `scale(${scaleFactor}) translateZ(20px)`; 
        });
        
        // Reset transformation when the mouse leaves the section
        fisheyeSection.addEventListener('mouseleave', () => {
            // Reset to the default scale and translateZ(0)
            fisheyeImage.style.transformOrigin = 'center center';
            fisheyeImage.style.transform = 'scale(1.05) translateZ(0)';
        });
    }
});