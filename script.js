// 3D Background with Three.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize 3D background
    const canvas = document.getElementById('bg-canvas');
    if (canvas && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        
        // Create floating geometric shapes
        const geometries = [];
        const materials = [];
        const meshes = [];
        
        // Create different shapes
        const shapeTypes = [
            () => new THREE.BoxGeometry(1, 1, 1),
            () => new THREE.OctahedronGeometry(1),
            () => new THREE.TetrahedronGeometry(1),
            () => new THREE.IcosahedronGeometry(1)
        ];
        
        // Create 15 floating shapes
        for (let i = 0; i < 15; i++) {
            const geometry = shapeTypes[Math.floor(Math.random() * shapeTypes.length)]();
            const material = new THREE.MeshStandardMaterial({
                color: i % 2 === 0 ? 0xff0000 : 0xff4500,
                metalness: 0.3,
                roughness: 0.7,
                transparent: true,
                opacity: 0.15
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20
            );
            mesh.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );
            
            geometries.push(geometry);
            materials.push(material);
            meshes.push(mesh);
            scene.add(mesh);
        }
        
        // Add ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        // Add directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        
        camera.position.z = 10;
        
        // Animation loop
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        
        function animate() {
            requestAnimationFrame(animate);
            
            // Rotate camera based on mouse position
            camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
            camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);
            
            // Rotate and float shapes
            meshes.forEach((mesh, i) => {
                mesh.rotation.x += 0.005 * (i % 3 + 1);
                mesh.rotation.y += 0.005 * (i % 2 + 1);
                mesh.position.y += Math.sin(Date.now() * 0.001 + i) * 0.002;
            });
            
            renderer.render(scene, camera);
        }
        
        // Handle window resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
        
        animate();
    }
    
    // Smooth scrolling behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced scroll animations with 3D effects
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateZ(0)';
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in effect
    document.querySelectorAll('section, .comparison-card, .header').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px) translateZ(-50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(section);
    });
    
    // Parallax effect on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const sections = document.querySelectorAll('section, .header');
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.5;
                const yPos = -(currentScroll * speed);
                section.style.transform = `translateY(${yPos}px)`;
            }
        });
        
        lastScroll = currentScroll;
    });
    
    // 3D tilt effect on cards
    const cards = document.querySelectorAll('.comparison-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});
