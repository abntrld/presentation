<template>
  <div>
    <!-- 3D Background Canvas -->
    <canvas id="bg-canvas"></canvas>
    
    <!-- Header Section -->
    <header class="header">
      <h1>Social Media: A Strategic Business Tool</h1>
      <p>Understanding how businesses of all sizes can leverage social media for growth and success in the digital world.</p>
    </header>

    <!-- Main Content Section -->
    <section class="main-content-section">
      <div class="content-block">
        <h2>Social Media: Power & Examples</h2>
        <p>Social media is a powerful tool for businesses of all sizes. It allows companies to reach audiences quickly, build brand awareness, and communicate directly with customers.</p>
        <div class="examples-grid">
          <div class="example-card">
            <div class="icon">🌍</div>
            <h3>Red Bull</h3>
            <p>Global examples like Red Bull show how creative content can turn a brand into a global lifestyle icon.</p>
          </div>
          
          <div class="example-card">
            <div class="icon">🏪</div>
            <h3>Macaronnaya</h3>
            <p>Local businesses like Macaronnaya demonstrate that even small companies can grow and attract loyal customers through social media.</p>
          </div>
        </div>
      </div>

      <div class="content-block highlight-block">
        <h2>Conclusion</h2>
        <div class="conclusion-content">
          <p class="conclusion-text">Social media is a powerful tool for businesses of all sizes. It allows companies to reach audiences quickly, build brand awareness, and communicate directly with customers. Global examples like Red Bull show how creative content can turn a brand into a global lifestyle icon, while local businesses like Macaronnaya demonstrate that even small companies can grow and attract loyal customers through social media.</p>
          
          <p class="conclusion-text">While there are advantages such as cost-effective marketing, direct engagement, and trend adaptation, businesses must also manage challenges like content saturation and maintaining consistent activity. Cost-effective marketing means businesses can reach large audiences without the high costs of traditional advertising. Direct engagement allows companies to build relationships, answer questions, and solve problems in real-time, creating loyal customers. Trend adaptation helps businesses stay relevant and respond quickly to market changes.</p>
          
          <p class="conclusion-text">However, the digital space is crowded with content, making it challenging to stand out and capture audience attention. This content saturation requires businesses to be creative and unique. Additionally, maintaining consistent activity is essential—businesses must regularly create and share valuable content to stay visible and engaged with their audience. This requires time, effort, and a clear content strategy.</p>
          
          <p class="conclusion-text highlight-paragraph">Overall, a thoughtful, creative, and strategic approach to social media can help any business grow, connect with its audience, and succeed in today's digital world. Success requires understanding your audience, creating valuable content, maintaining consistency, and adapting to changes in the social media landscape. Businesses that invest time in learning their customers' needs, create authentic and engaging content, and stay active on social media platforms will see the best results. The key is to find the right balance between creativity, strategy, and consistency.</p>
        </div>
      </div>
    </section>

    <!-- Navigation -->
    <nav class="navigation">
      <NuxtLink to="/" class="nav-button">← Back to Main Page</NuxtLink>
      <NuxtLink to="/advantages" class="nav-button">View Advantages & Disadvantages →</NuxtLink>
    </nav>
  </div>
</template>

<script setup>
useHead({
  title: 'Conclusion - Social Media in Business'
})

onMounted(() => {
  // 3D Background with Three.js
  const canvas = document.getElementById('bg-canvas')
  if (canvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    
    const meshes = []
    const colors = [0xd4a5a5, 0xd4b896, 0xd4c896, 0xa5c4c4, 0xa5b8c4, 0xb8c4b8, 0xd4c896, 0xd4a5a5]
    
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
    
    for (let i = 0; i < 30; i++) {
      const shapeIndex = Math.floor(Math.random() * shapeTypes.length)
      const geometry = shapeTypes[shapeIndex]()
      const color = colors[Math.floor(Math.random() * colors.length)]
      
      const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.4 + Math.random() * 0.3,
        roughness: 0.3 + Math.random() * 0.4,
        transparent: true,
        opacity: 0.15 + Math.random() * 0.1,
        emissive: color,
        emissiveIntensity: 0.05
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
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    
    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight1.position.set(10, 10, 5)
    scene.add(directionalLight1)
    
    const directionalLight2 = new THREE.DirectionalLight(0xa5c4c4, 0.4)
    directionalLight2.position.set(-10, -10, -5)
    scene.add(directionalLight2)
    
    const pointLight = new THREE.PointLight(0xd4a5a5, 0.6, 100)
    pointLight.position.set(0, 0, 10)
    scene.add(pointLight)
    
    camera.position.z = 15
    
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
      
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.03
      camera.position.y += (mouseY * 3 - camera.position.y) * 0.03
      camera.lookAt(scene.position)
      
      meshes.forEach((mesh, i) => {
        mesh.rotation.x += mesh.userData.rotationSpeed.x
        mesh.rotation.y += mesh.userData.rotationSpeed.y
        mesh.rotation.z += mesh.userData.rotationSpeed.z
        
        mesh.position.y += Math.sin(time * 2 + mesh.userData.floatOffset) * mesh.userData.floatSpeed
        
        const radius = Math.sqrt(mesh.position.x ** 2 + mesh.position.z ** 2)
        const angle = Math.atan2(mesh.position.z, mesh.position.x) + mesh.userData.speed
        mesh.position.x = Math.cos(angle) * radius
        mesh.position.z = Math.sin(angle) * radius
        
        const pulse = 1 + Math.sin(time * 3 + i) * 0.1
        mesh.scale.setScalar(pulse)
        
        if (mesh.material.emissive) {
          const intensity = 0.05 + Math.sin(time + i) * 0.03
          mesh.material.emissiveIntensity = intensity
        }
      })
      
      pointLight.position.x = Math.sin(time) * 5
      pointLight.position.y = Math.cos(time) * 5
      
      renderer.render(scene, camera)
    }
    
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    })
    
    animate()
  }
  
  // Scroll animations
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

  document.querySelectorAll('section, .content-block, .example-card, .header').forEach(section => {
    section.style.opacity = '0'
    section.style.transform = 'translateY(30px) translateZ(-50px)'
    section.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)'
    observer.observe(section)
  })
})
</script>

<style scoped>
/* Header Section */
.header {
  text-align: center;
  max-width: 1100px;
  margin: 0 auto 120px;
  padding: 140px 50px 100px;
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.95) 0%, 
    rgba(250, 248, 245, 0.95) 50%, 
    rgba(255, 255, 255, 0.95) 100%);
  backdrop-filter: blur(20px) saturate(180%);
  border-radius: 32px;
  position: relative;
  transform-style: preserve-3d;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 
    0 30px 80px rgba(0, 0, 0, 0.15),
    0 0 0 2px rgba(212, 165, 165, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  z-index: 2;
  overflow: hidden;
}

.header h1 {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #2c2c2c 0%, #5a4a3a 50%, #2c2c2c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -2px;
  filter: drop-shadow(0 4px 20px rgba(44, 44, 44, 0.2));
}

.header p {
  font-size: 1.2rem;
  font-weight: 300;
  color: #3a3a3a;
  max-width: 850px;
  margin: 0 auto;
  line-height: 2;
  text-shadow: 0 1px 5px rgba(255, 255, 255, 0.8);
}

/* Main Content Section */
.main-content-section {
  max-width: 1200px;
  margin: 0 auto 120px;
  padding: 0 50px;
  z-index: 2;
  position: relative;
}

.content-block {
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.95) 0%, 
    rgba(250, 248, 245, 0.95) 50%,
    rgba(255, 255, 255, 0.95) 100%);
  backdrop-filter: blur(20px) saturate(180%);
  border-radius: 32px;
  padding: 60px 50px;
  margin-bottom: 50px;
  box-shadow: 
    0 25px 70px rgba(0, 0, 0, 0.15),
    0 0 0 2px rgba(212, 165, 165, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  transform-style: preserve-3d;
  transition: all 0.5s ease;
}

.content-block:hover {
  transform: translateY(-8px);
  box-shadow: 
    0 35px 90px rgba(0, 0, 0, 0.2),
    0 0 0 2px rgba(212, 165, 165, 0.4);
}

.content-block h2 {
  font-size: 2.8rem;
  font-weight: 600;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #2c2c2c 0%, #5a4a3a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 4px 15px rgba(44, 44, 44, 0.2));
}

.content-block p {
  font-size: 1.2rem;
  font-weight: 300;
  color: #3a3a3a;
  line-height: 2;
  text-shadow: 0 1px 5px rgba(255, 255, 255, 0.8);
}

/* Examples Grid */
.examples-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-top: 40px;
}

.example-card {
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.9) 0%, 
    rgba(250, 248, 245, 0.9) 100%);
  padding: 40px 35px;
  border-radius: 24px;
  border: 2px solid rgba(212, 165, 165, 0.3);
  transition: all 0.4s ease;
  transform-style: preserve-3d;
}

.example-card:hover {
  transform: translateY(-10px) rotateX(3deg);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  border-color: rgba(212, 165, 165, 0.5);
}

.example-card .icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
  display: block;
}

.example-card h3 {
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #2c2c2c;
}

.example-card p {
  font-size: 1.1rem;
  color: #3a3a3a;
  line-height: 1.8;
}

/* Highlight Block */
.highlight-block {
  background: linear-gradient(135deg, 
    rgba(212, 200, 150, 0.3) 0%, 
    rgba(165, 196, 196, 0.3) 50%,
    rgba(212, 200, 150, 0.3) 100%);
  border: 2px solid rgba(212, 165, 165, 0.4);
}

.conclusion-content {
  max-width: 1000px;
  margin: 0 auto;
}

.conclusion-text {
  font-size: 1.2rem !important;
  font-weight: 300 !important;
  text-align: left !important;
  line-height: 2 !important;
  color: #2c2c2c !important;
  margin-bottom: 25px !important;
  text-shadow: 0 1px 5px rgba(255, 255, 255, 0.8);
}

.conclusion-text:last-child {
  margin-bottom: 0 !important;
}

.highlight-paragraph {
  font-size: 1.3rem !important;
  font-weight: 400 !important;
  color: #1a1a1a !important;
  padding: 30px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 20px;
  border-left: 5px solid #5a7a6a;
  margin-top: 20px !important;
}

/* Navigation */
.navigation {
  max-width: 1200px;
  margin: 0 auto 80px;
  padding: 0 50px;
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  z-index: 2;
  position: relative;
}

.nav-button {
  display: inline-block;
  padding: 18px 40px;
  background: linear-gradient(135deg, 
    rgba(212, 165, 165, 0.95) 0%, 
    rgba(212, 184, 150, 0.9) 100%);
  color: #2c2c2c;
  text-decoration: none;
  border-radius: 24px;
  font-size: 1.1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 
    0 15px 40px rgba(0, 0, 0, 0.15),
    0 0 0 2px rgba(212, 165, 165, 0.4);
  text-shadow: 0 1px 3px rgba(255, 255, 255, 0.8);
}

.nav-button:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 
    0 25px 60px rgba(0, 0, 0, 0.2),
    0 0 0 2px rgba(212, 165, 165, 0.6);
}

/* Responsive */
@media (max-width: 768px) {
  .header h1 {
    font-size: 2.5rem;
  }
  
  .examples-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .content-block {
    padding: 40px 30px;
  }
  
  .navigation {
    flex-direction: column;
    align-items: center;
  }
  
  .nav-button {
    width: 100%;
    max-width: 300px;
    text-align: center;
  }
}
</style>

