<template>
  <div>
    <!-- 3D Background Canvas -->
    <canvas id="bg-canvas"></canvas>
    
    <!-- Header Section -->
    <header class="header">
      <h1>What Is Social Media?</h1>
      <p>Social media is an online space where people share photos, videos, and messages. It is used for communication, entertainment, and building communities. Today, social media is also a powerful tool for business.</p>
    </header>

    <!-- Importance Section -->
    <section class="importance-section">
      <h2>Why Social Media Is Important in Business</h2>
      <p>Businesses use social media to reach customers, grow their brand, and increase sales. It helps companies communicate quickly, share updates, work with influencers, and create strong relationships with customers.</p>
    </section>

    <!-- Comparison Section -->
    <section class="comparison-section">
      <div class="comparison-container">
        <!-- Left Column - Red Bull -->
        <div class="comparison-card">
          <h3>Red Bull — Global Example</h3>
          <p>Red Bull uses social media to promote extreme sports, racing, and high-energy events. Their strategy focuses on lifestyle, adventure, and exciting content. This builds a strong global brand and attracts millions of young viewers.</p>
          <div class="video-container">
            <iframe 
              src="https://www.youtube.com/embed/Hz2F_S3Tl0Y?si=vI1Gdlvylq-LU-Vw" 
              title="YouTube video player" 
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerpolicy="strict-origin-when-cross-origin" 
              allowfullscreen
            ></iframe>
          </div>
        </div>

        <!-- Right Column - Macaronnaya -->
        <div class="comparison-card">
          <h3>Macaronnaya — Kazakhstan Example</h3>
          <p>
            Macaronnaya uses Instagram to share beautiful dessert photos, new flavors, and behind-the-scenes baking videos.
            They collaborate with food bloggers and use giveaways to grow their audience. 
            This helps them attract many new customers in Kazakhstan.
          </p>
          <div class="video-container">
            <iframe 
              src="https://www.youtube.com/embed/tzpnRbXRw0Q?si=56ezk0lVfZfSz-Au" 
              title="YouTube video player" 
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerpolicy="strict-origin-when-cross-origin" 
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- General Information Section -->
    <section class="info-section">
      <h2>Understanding Social Media in Business</h2>
      <div class="info-content">
        <p>Social media has revolutionized how businesses connect with their customers. It's not just about posting content—it's about building relationships, creating communities, and driving business growth.</p>
        
        <p>Today, social media platforms like Facebook, Instagram, Twitter, LinkedIn, TikTok, and YouTube have become essential marketing channels. Businesses use these platforms to showcase products, share stories, engage with customers, and build brand loyalty.</p>
        
        <p>From small local shops to global corporations, social media levels the playing field. It allows businesses of all sizes to reach audiences worldwide, create viral content, and compete with larger companies through creativity and engagement rather than just budget.</p>
        
        <p>The key to success in social media marketing is understanding your audience, creating valuable content, and maintaining consistent engagement. Whether it's through educational posts, entertaining videos, or interactive stories, businesses must find their unique voice and connect authentically with their customers.</p>
      </div>
      
      <div class="navigation">
        <NuxtLink to="/advantages" class="nav-button">Learn About Advantages & Disadvantages →</NuxtLink>
        <NuxtLink to="/conclusion" class="nav-button">View Conclusion →</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Social Media in Business'
})

onMounted(() => {
  // Enhanced 3D Background with Three.js
  const canvas = document.getElementById('bg-canvas')
  if (canvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    
    // Create floating geometric shapes - MORE VARIETY
    const meshes = []
    const colors = [0xff6b6b, 0xff8c42, 0xffa500, 0x4ecdc4, 0x45b7d1, 0x96ceb4, 0xffeaa7, 0xff6347]
    
    // Create different shapes with more variety
    const shapeTypes = [
      () => new THREE.BoxGeometry(1, 1, 1),
      () => new THREE.OctahedronGeometry(1, 0),
      () => new THREE.TetrahedronGeometry(1, 0),
      () => new THREE.IcosahedronGeometry(1, 0),
      () => new THREE.DodecahedronGeometry(1, 0),
      () => new THREE.TorusGeometry(0.7, 0.3, 16, 100),
      () => new THREE.ConeGeometry(1, 2, 8),
      () => new THREE.CylinderGeometry(0.7, 0.7, 1.5, 32)
    ]
    
    // Create 30 floating shapes for richer scene
    for (let i = 0; i < 30; i++) {
      const shapeIndex = Math.floor(Math.random() * shapeTypes.length)
      const geometry = shapeTypes[shapeIndex]()
      const color = colors[Math.floor(Math.random() * colors.length)]
      
      const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.4 + Math.random() * 0.3,
        roughness: 0.3 + Math.random() * 0.4,
        transparent: true,
        opacity: 0.2 + Math.random() * 0.15,
        emissive: color,
        emissiveIntensity: 0.1
      })
      
      const mesh = new THREE.Mesh(geometry, material)
      const scale = 0.5 + Math.random() * 1.5
      mesh.scale.set(scale, scale, scale)
      
      mesh.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30
      )
      mesh.rotation.set(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      )
      
      // Add custom properties for animation
      mesh.userData = {
        speed: 0.002 + Math.random() * 0.003,
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01
        },
        floatSpeed: 0.0005 + Math.random() * 0.001,
        floatOffset: Math.random() * Math.PI * 2
      }
      
      meshes.push(mesh)
      scene.add(mesh)
    }
    
    // Enhanced lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    
    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight1.position.set(10, 10, 5)
    scene.add(directionalLight1)
    
    const directionalLight2 = new THREE.DirectionalLight(0x4ecdc4, 0.4)
    directionalLight2.position.set(-10, -10, -5)
    scene.add(directionalLight2)
    
    const pointLight = new THREE.PointLight(0xff6b6b, 0.6, 100)
    pointLight.position.set(0, 0, 10)
    scene.add(pointLight)
    
    camera.position.z = 15
    
    // Animation loop with enhanced effects
    let mouseX = 0
    let mouseY = 0
    let time = 0
    
    document.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1
    })
    
    function animate() {
      requestAnimationFrame(animate)
      time += 0.01
      
      // Rotate camera based on mouse position with smooth interpolation
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.03
      camera.position.y += (mouseY * 3 - camera.position.y) * 0.03
      camera.lookAt(scene.position)
      
      // Enhanced shape animations
      meshes.forEach((mesh, i) => {
        // Rotation
        mesh.rotation.x += mesh.userData.rotationSpeed.x
        mesh.rotation.y += mesh.userData.rotationSpeed.y
        mesh.rotation.z += mesh.userData.rotationSpeed.z
        
        // Floating motion
        mesh.position.y += Math.sin(time * 2 + mesh.userData.floatOffset) * mesh.userData.floatSpeed
        
        // Orbital motion
        const radius = Math.sqrt(mesh.position.x ** 2 + mesh.position.z ** 2)
        const angle = Math.atan2(mesh.position.z, mesh.position.x) + mesh.userData.speed
        mesh.position.x = Math.cos(angle) * radius
        mesh.position.z = Math.sin(angle) * radius
        
        // Pulsing scale
        const pulse = 1 + Math.sin(time * 3 + i) * 0.1
        mesh.scale.setScalar(pulse)
        
        // Color animation
        if (mesh.material.emissive) {
          const intensity = 0.1 + Math.sin(time + i) * 0.05
          mesh.material.emissiveIntensity = intensity
        }
      })
      
      // Animate point light
      pointLight.position.x = Math.sin(time) * 5
      pointLight.position.y = Math.cos(time) * 5
      
      renderer.render(scene, camera)
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    })
    
    animate()
  }
  
  // Enhanced scroll animations with 3D effects
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  }

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0) translateZ(0)'
      }
    })
  }, observerOptions)

  // Observe all sections for fade-in effect
  document.querySelectorAll('section, .comparison-card, .header').forEach(section => {
    section.style.opacity = '0'
    section.style.transform = 'translateY(30px) translateZ(-50px)'
    section.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)'
    observer.observe(section)
  })
  
  // 3D tilt effect on cards
  const cards = document.querySelectorAll('.comparison-card')
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      const rotateX = (y - centerY) / 10
      const rotateY = (centerX - x) / 10
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`
    })
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = ''
    })
  })
})
</script>

<style scoped>
/* Component-specific styles if needed */
</style>

