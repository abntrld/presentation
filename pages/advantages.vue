<template>
  <div>
    <!-- 3D Background Canvas -->
    <canvas id="bg-canvas"></canvas>
    
    <!-- Header Section -->
    <header class="header">
      <h1>Advantages & Disadvantages of Social Media in Business</h1>
      <p>Social media has become an essential tool for modern businesses. Let's explore both the benefits and challenges it brings.</p>
    </header>

    <!-- Advantages Section -->
    <section class="advantages-section">
      <h2>Advantages of Social Media in Business</h2>
      
      <div class="advantages-grid">
        <div class="advantage-card">
          <div class="icon">📈</div>
          <h3>Increased Brand Awareness</h3>
          <p>Social media platforms allow businesses to reach millions of potential customers worldwide. Companies can build brand recognition and establish their presence in the market quickly and cost-effectively.</p>
        </div>

        <div class="advantage-card">
          <div class="icon">💰</div>
          <h3>Cost-Effective Marketing</h3>
          <p>Compared to traditional advertising, social media marketing is much more affordable. Small businesses can compete with larger companies by creating engaging content without huge budgets.</p>
        </div>

        <div class="advantage-card">
          <div class="icon">💬</div>
          <h3>Direct Customer Communication</h3>
          <p>Businesses can interact directly with customers, answer questions, solve problems, and build relationships in real-time. This improves customer satisfaction and loyalty.</p>
        </div>

        <div class="advantage-card">
          <div class="icon">📊</div>
          <h3>Market Research & Analytics</h3>
          <p>Social media provides valuable insights into customer behavior, preferences, and trends. Businesses can use analytics to understand their audience and improve their strategies.</p>
        </div>

        <div class="advantage-card">
          <div class="icon">🚀</div>
          <h3>Increased Website Traffic</h3>
          <p>Social media posts can drive significant traffic to business websites, leading to more sales and conversions. Sharing content regularly keeps the brand visible and accessible.</p>
        </div>

        <div class="advantage-card">
          <div class="icon">🤝</div>
          <h3>Partnership Opportunities</h3>
          <p>Social media helps businesses connect with influencers, partners, and other companies. Collaborations can expand reach and create new business opportunities.</p>
        </div>
      </div>
    </section>

    <!-- Disadvantages Section -->
    <section class="disadvantages-section">
      <h2>Disadvantages of Social Media in Business</h2>
      
      <div class="disadvantages-grid">
        <div class="disadvantage-card">
          <div class="icon">⏰</div>
          <h3>Time-Consuming</h3>
          <p>Managing social media accounts requires significant time and effort. Creating content, responding to comments, and monitoring activity can be overwhelming for small businesses.</p>
        </div>

        <div class="disadvantage-card">
          <div class="icon">😟</div>
          <h3>Negative Feedback & Reviews</h3>
          <p>Social media makes it easy for customers to share negative experiences publicly. One bad review can damage a company's reputation and requires careful management.</p>
        </div>

        <div class="disadvantage-card">
          <div class="icon">🔒</div>
          <h3>Security & Privacy Risks</h3>
          <p>Businesses face risks of data breaches, hacking, and privacy violations. Protecting customer information and company data requires constant vigilance and security measures.</p>
        </div>

        <div class="disadvantage-card">
          <div class="icon">📉</div>
          <h3>Unpredictable Algorithm Changes</h3>
          <p>Social media platforms frequently change their algorithms, which can suddenly reduce a business's reach and engagement. Companies must constantly adapt their strategies.</p>
        </div>

        <div class="disadvantage-card">
          <div class="icon">💸</div>
          <h3>Need for Paid Advertising</h3>
          <p>Organic reach has decreased significantly. To reach target audiences effectively, businesses often need to invest in paid advertising, increasing marketing costs.</p>
        </div>

        <div class="disadvantage-card">
          <div class="icon">📱</div>
          <h3>Platform Dependency</h3>
          <p>Businesses become dependent on platforms they don't control. Changes in platform policies, shutdowns, or technical issues can disrupt marketing efforts instantly.</p>
        </div>
      </div>
    </section>

    <!-- Navigation -->
    <nav class="navigation">
      <NuxtLink to="/" class="nav-button">← Back to Main Page</NuxtLink>
      <NuxtLink to="/conclusion" class="nav-button">View Conclusion →</NuxtLink>
    </nav>
  </div>
</template>

<script setup>
useHead({
  title: 'Advantages & Disadvantages - Social Media in Business'
})

onMounted(() => {
  // 3D Background with Three.js (same as index page)
  const canvas = document.getElementById('bg-canvas')
  if (canvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    
    const meshes = []
    const colors = [0xff6b6b, 0xff8c42, 0xffa500, 0x4ecdc4, 0x45b7d1, 0x96ceb4, 0xffeaa7, 0xff6347]
    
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
    
    const directionalLight2 = new THREE.DirectionalLight(0x4ecdc4, 0.4)
    directionalLight2.position.set(-10, -10, -5)
    scene.add(directionalLight2)
    
    const pointLight = new THREE.PointLight(0xff6b6b, 0.6, 100)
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
          const intensity = 0.1 + Math.sin(time + i) * 0.05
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

  document.querySelectorAll('section, .advantage-card, .disadvantage-card, .header').forEach(section => {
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
    rgba(255, 107, 107, 0.95) 0%, 
    rgba(255, 140, 66, 0.9) 50%, 
    rgba(78, 205, 196, 0.95) 100%);
  backdrop-filter: blur(20px) saturate(180%);
  border-radius: 32px;
  position: relative;
  transform-style: preserve-3d;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 
    0 30px 80px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(255, 255, 255, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  z-index: 2;
  overflow: hidden;
}

.header h1 {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #ffffff 0%, #ffeaa7 50%, #ffffff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -2px;
  filter: drop-shadow(0 4px 20px rgba(255, 255, 255, 0.3));
}

.header p {
  font-size: 1.2rem;
  font-weight: 300;
  color: #ffffff;
  max-width: 850px;
  margin: 0 auto;
  line-height: 2;
  text-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
}

/* Advantages Section */
.advantages-section {
  max-width: 1400px;
  margin: 0 auto 120px;
  padding: 80px 50px;
  z-index: 2;
  position: relative;
}

.advantages-section h2 {
  font-size: 3.2rem;
  font-weight: 600;
  margin-bottom: 60px;
  text-align: center;
  background: linear-gradient(135deg, #ffffff 0%, #ffeaa7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 4px 20px rgba(255, 255, 255, 0.3));
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
}

.advantage-card {
  background: linear-gradient(135deg, 
    rgba(78, 205, 196, 0.95) 0%, 
    rgba(69, 183, 209, 0.9) 50%,
    rgba(150, 206, 180, 0.95) 100%);
  backdrop-filter: blur(20px) saturate(180%);
  padding: 40px 35px;
  border-radius: 24px;
  transform-style: preserve-3d;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 
    0 25px 70px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.advantage-card:hover {
  transform: translateY(-15px) rotateX(5deg) scale(1.03);
  box-shadow: 
    0 40px 100px rgba(0, 0, 0, 0.4),
    0 0 0 2px rgba(255, 255, 255, 0.5);
}

.advantage-card .icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
  display: block;
  transform: translateZ(20px);
}

.advantage-card h3 {
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  transform: translateZ(15px);
}

.advantage-card p {
  font-size: 1.1rem;
  font-weight: 300;
  color: #ffffff;
  line-height: 1.8;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.2);
  transform: translateZ(10px);
}

/* Disadvantages Section */
.disadvantages-section {
  max-width: 1400px;
  margin: 0 auto 120px;
  padding: 80px 50px;
  z-index: 2;
  position: relative;
}

.disadvantages-section h2 {
  font-size: 3.2rem;
  font-weight: 600;
  margin-bottom: 60px;
  text-align: center;
  background: linear-gradient(135deg, #ffffff 0%, #ffeaa7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 4px 20px rgba(255, 255, 255, 0.3));
}

.disadvantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
}

.disadvantage-card {
  background: linear-gradient(135deg, 
    rgba(255, 107, 107, 0.95) 0%, 
    rgba(255, 140, 66, 0.9) 50%,
    rgba(255, 234, 167, 0.95) 100%);
  backdrop-filter: blur(20px) saturate(180%);
  padding: 40px 35px;
  border-radius: 24px;
  transform-style: preserve-3d;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 
    0 25px 70px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.disadvantage-card:hover {
  transform: translateY(-15px) rotateX(5deg) scale(1.03);
  box-shadow: 
    0 40px 100px rgba(0, 0, 0, 0.4),
    0 0 0 2px rgba(255, 255, 255, 0.5);
}

.disadvantage-card .icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
  display: block;
  transform: translateZ(20px);
}

.disadvantage-card h3 {
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  transform: translateZ(15px);
}

.disadvantage-card p {
  font-size: 1.1rem;
  font-weight: 300;
  color: #ffffff;
  line-height: 1.8;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.2);
  transform: translateZ(10px);
}

/* Navigation */
.navigation {
  max-width: 1400px;
  margin: 0 auto 80px;
  padding: 0 50px;
  text-align: center;
  z-index: 2;
  position: relative;
}

.nav-button {
  display: inline-block;
  padding: 18px 40px;
  background: linear-gradient(135deg, 
    rgba(255, 107, 107, 0.95) 0%, 
    rgba(255, 140, 66, 0.9) 100%);
  color: #ffffff;
  text-decoration: none;
  border-radius: 24px;
  font-size: 1.1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 
    0 15px 40px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(255, 255, 255, 0.3);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.nav-button:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 
    0 25px 60px rgba(0, 0, 0, 0.4),
    0 0 0 2px rgba(255, 255, 255, 0.5);
}

/* Responsive */
@media (max-width: 768px) {
  .header h1 {
    font-size: 2.5rem;
  }
  
  .advantages-grid,
  .disadvantages-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .advantages-section,
  .disadvantages-section {
    padding: 60px 30px;
  }
}
</style>

