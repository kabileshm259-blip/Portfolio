const roles = [
    "Backend Developer",
    "Full Stack Developer",
    "Cloud Engineer",
    "DevOps Engineer",
    "AI Engineer",
    "System Designer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Timing configuration
const typingDelay = 100;
const erasingDelay = 50;
const newRoleDelay = 2000;

document.addEventListener("DOMContentLoaded", () => {
    const typewriterElement = document.querySelector(".typewriter-text");

    if (roles.length && typewriterElement) {
        setTimeout(type, newRoleDelay);
    }

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Remove a character
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add a character
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Determine dynamic typing speed
        let typeSpeed = isDeleting ? erasingDelay : typingDelay;
        
        // If word is completely typed out
        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = newRoleDelay; // Wait before starting to delete
            isDeleting = true;
        } 
        // If word is completely erased
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex++; // Move to next word
            
            // Loop back to start if at the end of the array
            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }
            typeSpeed = 500; // Small pause before typing next word
        }
        
        setTimeout(type, typeSpeed);
    }
});

// Cursor Fish/Glow Effect
document.addEventListener("DOMContentLoaded", () => {
    const cursorGlow = document.querySelector('.cursor-glow');
    if (!cursorGlow) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;
    let time = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Smooth trailing effect
        const dx = mouseX - glowX;
        const dy = mouseY - glowY;
        
        glowX += dx * 0.15;
        glowY += dy * 0.15;
        
        // Slow constant rotation for the star
        time += 1;
        
        // Set rotation and position
        cursorGlow.style.transform = `translate(-50%, -50%) rotate(${time}deg)`;
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .skill-tag, .project-card, .contact-value, .nav-links a');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.classList.add('hover-active');
        });
        el.addEventListener('mouseleave', () => {
            cursorGlow.classList.remove('hover-active');
        });
    });
});

// Dotted Surface Three.js Background
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('dotted-surface');
    if (!container || typeof THREE === 'undefined') return;

    const SEPARATION = 150;
    const AMOUNTX = 40;
    const AMOUNTY = 60;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.001);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 10000);
    camera.position.set(0, 355, 1220);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // transparent background
    container.appendChild(renderer.domElement);

    const positions = [];
    const geometry = new THREE.BufferGeometry();
    
    for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
            const x = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
            const y = 0;
            const z = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
            positions.push(x, y, z);
        }
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

    // Tailored material for subtle soft appearance
    const material = new THREE.PointsMaterial({
        color: 0x888888, // light grey
        size: 3, // very subtle particles
        transparent: true,
        opacity: 0.25, // minimal visibility
        sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let count = 0;
    let animationId;

    const animate = () => {
        animationId = requestAnimationFrame(animate);
        
        const positionAttribute = geometry.attributes.position;
        const posArray = positionAttribute.array;
        
        let i = 0;
        for (let ix = 0; ix < AMOUNTX; ix++) {
            for (let iy = 0; iy < AMOUNTY; iy++) {
                const index = i * 3;
                // Calmer, slower wave math
                posArray[index + 1] = Math.sin((ix + count) * 0.15) * 30 + Math.sin((iy + count) * 0.15) * 30;
                i++;
            }
        }
        positionAttribute.needsUpdate = true;
        
        renderer.render(scene, camera);
        count += 0.03; // Smooth slow motion
    };

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    animate();
});
