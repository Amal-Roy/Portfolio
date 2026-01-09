// 1. Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 800);
    }, 1500);
});

// 2. Three.js Hero Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('hero-canvas'), alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

// Create Abstract Torus
const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 100, 16);
const material = new THREE.MeshStandardMaterial({ 
    color: 0x00f3ff, 
    wireframe: true,
    emissive: 0x00f3ff,
    emissiveIntensity: 0.5
});
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// Lighting
const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// Mouse Movement Effect
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) / 100;
    mouseY = (e.clientY - window.innerHeight / 2) / 100;
});

function animate() {
    requestAnimationFrame(animate);
    
    torusKnot.rotation.x += 0.01;
    torusKnot.rotation.y += 0.01;
    
    // Subtle mouse follow
    torusKnot.position.x += (mouseX - torusKnot.position.x) * 0.05;
    torusKnot.position.y += (-mouseY - torusKnot.position.y) * 0.05;

    renderer.render(scene, camera);
}
animate();

// 3. Intersection Observer for Scroll Animations
const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.observe').forEach(el => observer.observe(el));

// 4. Tilt Effect for Profile Image
const tiltCard = document.querySelector('.tilt-card');
if(tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = tiltCard.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        tiltCard.style.transform = `perspective(1000px) rotateY(${x * 20}deg) rotateX(${y * -20}deg)`;
    });
    
    tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform = `perspective(1000px) rotateY(0) rotateX(0)`;
    });
}

// 5. Smooth Scroll-to-Top
document.getElementById('scroll-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});