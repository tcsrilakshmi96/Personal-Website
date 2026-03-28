import './style.css';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// =============================================
// LENIS SMOOTH SCROLL
// =============================================
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// =============================================
// CUSTOM CURSOR
// =============================================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function updateCursor() {
  cursorX += (mouseX - cursorX) * 0.15;
  cursorY += (mouseY - cursorY) * 0.15;
  followerX += (mouseX - followerX) * 0.08;
  followerY += (mouseY - followerY) * 0.08;

  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';

  requestAnimationFrame(updateCursor);
}
updateCursor();

// Cursor hover effect on interactive elements
const hoverTargets = 'a, button, .skill-tag, .venture-card, .hackathon-item, .nav-link, .nav-logo, .contact-email';
document.addEventListener('mouseover', (e) => {
  if (e.target.closest(hoverTargets)) {
    cursor.classList.add('hovering');
    cursorFollower.classList.add('hovering');
  }
});
document.addEventListener('mouseout', (e) => {
  if (e.target.closest(hoverTargets)) {
    cursor.classList.remove('hovering');
    cursorFollower.classList.remove('hovering');
  }
});

// =============================================
// THREE.JS 3D SCENE
// =============================================
const canvas = document.getElementById('three-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 30);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

// ----- Lights -----
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0xd4a0a0, 1.5, 100);
pointLight1.position.set(10, 10, 15);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x8e6e8e, 0.8, 100);
pointLight2.position.set(-10, -5, 10);
scene.add(pointLight2);

// ----- Materials -----
const wireframeMaterial = new THREE.MeshBasicMaterial({
  color: 0xd4a0a0,
  wireframe: true,
  transparent: true,
  opacity: 0.25,
});

const solidMaterial = new THREE.MeshStandardMaterial({
  color: 0xd4a0a0,
  metalness: 0.6,
  roughness: 0.4,
  transparent: true,
  opacity: 0.08,
});

const edgeMaterial = new THREE.LineBasicMaterial({
  color: 0xd4a0a0,
  transparent: true,
  opacity: 0.3,
});

// ----- Geometric Objects -----
const objects = [];

// Central torusKnot
const torusKnotGeom = new THREE.TorusKnotGeometry(4, 0.8, 128, 16, 2, 3);
const torusKnot = new THREE.Mesh(torusKnotGeom, wireframeMaterial.clone());
torusKnot.material.opacity = 0.15;
scene.add(torusKnot);
objects.push({ mesh: torusKnot, rotSpeed: { x: 0.002, y: 0.003, z: 0.001 }, floatSpeed: 0.5, floatAmount: 0.5 });

// Orbiting icosahedrons
const icoGeom = new THREE.IcosahedronGeometry(1.2, 0);
for (let i = 0; i < 5; i++) {
  const angle = (i / 5) * Math.PI * 2;
  const radius = 12;
  const ico = new THREE.Mesh(icoGeom, wireframeMaterial.clone());
  ico.material.opacity = 0.2;
  ico.position.set(
    Math.cos(angle) * radius,
    (Math.random() - 0.5) * 6,
    Math.sin(angle) * radius * 0.5
  );
  ico.userData = { orbitAngle: angle, orbitRadius: radius, orbitSpeed: 0.0003 + Math.random() * 0.0003, verticalOffset: ico.position.y };
  scene.add(ico);
  objects.push({ mesh: ico, rotSpeed: { x: 0.005, y: 0.008, z: 0.003 }, floatSpeed: 0.8 + Math.random(), floatAmount: 0.8 });
}

// Floating octahedrons
const octaGeom = new THREE.OctahedronGeometry(0.6, 0);
for (let i = 0; i < 8; i++) {
  const angle = (i / 8) * Math.PI * 2;
  const radius = 18;
  const octa = new THREE.Mesh(octaGeom, wireframeMaterial.clone());
  octa.material.opacity = 0.12;
  octa.position.set(
    Math.cos(angle) * radius + (Math.random() - 0.5) * 4,
    (Math.random() - 0.5) * 10,
    Math.sin(angle) * radius * 0.3 - 5
  );
  scene.add(octa);
  objects.push({ mesh: octa, rotSpeed: { x: 0.01, y: 0.012, z: 0.008 }, floatSpeed: 1 + Math.random(), floatAmount: 1.2 });
}

// Torus rings
const torusGeom = new THREE.TorusGeometry(2, 0.05, 16, 64);
for (let i = 0; i < 3; i++) {
  const torus = new THREE.Mesh(torusGeom, wireframeMaterial.clone());
  torus.material.opacity = 0.1;
  const scale = 2 + i * 1.5;
  torus.scale.set(scale, scale, scale);
  torus.rotation.x = Math.PI * 0.3 + i * 0.2;
  torus.rotation.y = i * 0.5;
  scene.add(torus);
  objects.push({ mesh: torus, rotSpeed: { x: 0.001, y: 0.002 * (i + 1), z: 0 }, floatSpeed: 0.3, floatAmount: 0 });
}

// Store base opacities for fading
objects.forEach(obj => {
  obj.mesh.material._baseOpacity = obj.mesh.material.opacity;
});

// ----- Particles -----
const particleCount = 600;
const particleGeom = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const particleSizes = new Float32Array(particleCount);

for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 60;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10;
  particleSizes[i] = Math.random() * 2 + 0.5;
}

particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particleGeom.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

const particleMaterial = new THREE.PointsMaterial({
  color: 0xd4a0a0,
  size: 0.08,
  transparent: true,
  opacity: 0.4,
  blending: THREE.AdditiveBlending,
  sizeAttenuation: true,
});

const particles = new THREE.Points(particleGeom, particleMaterial);
scene.add(particles);

// ----- Connection Lines -----
const lineMaterial = new THREE.LineBasicMaterial({
  color: 0xd4a0a0,
  transparent: true,
  opacity: 0.04,
});

const lineGroup = new THREE.Group();
for (let i = 0; i < 15; i++) {
  const lineGeom = new THREE.BufferGeometry();
  const points = [];
  const startX = (Math.random() - 0.5) * 40;
  const startY = (Math.random() - 0.5) * 20;
  const startZ = (Math.random() - 0.5) * 20;
  const endX = (Math.random() - 0.5) * 40;
  const endY = (Math.random() - 0.5) * 20;
  const endZ = (Math.random() - 0.5) * 20;
  points.push(new THREE.Vector3(startX, startY, startZ));
  points.push(new THREE.Vector3(endX, endY, endZ));
  lineGeom.setFromPoints(points);
  const line = new THREE.Line(lineGeom, lineMaterial.clone());
  lineGroup.add(line);
}
scene.add(lineGroup);

// ----- Mouse Interaction -----
let targetRotationX = 0;
let targetRotationY = 0;

document.addEventListener('mousemove', (e) => {
  targetRotationX = (e.clientY / window.innerHeight - 0.5) * 0.3;
  targetRotationY = (e.clientX / window.innerWidth - 0.5) * 0.3;
});

// ----- Scroll-based camera & scene changes -----
let scrollProgress = 0;

// ----- Animation Loop with visibility optimization -----
const clock = new THREE.Clock();
let isCanvasVisible = true;

// Pause Three.js rendering when hero is far off-screen
const canvasObserver = new IntersectionObserver(
  (entries) => {
    isCanvasVisible = entries[0].isIntersecting;
  },
  { threshold: 0, rootMargin: '200px' }
);
const heroSection = document.getElementById('hero');
if (heroSection) canvasObserver.observe(heroSection);

function animate() {
  requestAnimationFrame(animate);
  if (!isCanvasVisible) return;
  const elapsed = clock.getElapsedTime();

  // Smooth camera rotation from mouse
  camera.rotation.x += (targetRotationX * 0.3 - camera.rotation.x) * 0.02;
  camera.rotation.y += (targetRotationY * 0.3 - camera.rotation.y) * 0.02;

  // Scroll-based camera position
  const scrollY = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  scrollProgress = scrollY / maxScroll;

  camera.position.z = 30 - scrollProgress * 8;
  camera.position.y = -scrollProgress * 2;

  // Animate geometric objects
  objects.forEach((obj, i) => {
    obj.mesh.rotation.x += obj.rotSpeed.x;
    obj.mesh.rotation.y += obj.rotSpeed.y;
    obj.mesh.rotation.z += obj.rotSpeed.z || 0;

    // Floating effect
    if (obj.floatAmount > 0) {
      obj.mesh.position.y += Math.sin(elapsed * obj.floatSpeed + i) * 0.003;
    }

    // Orbit effect for icosahedrons
    if (obj.mesh.userData.orbitAngle !== undefined) {
      obj.mesh.userData.orbitAngle += obj.mesh.userData.orbitSpeed;
      obj.mesh.position.x = Math.cos(obj.mesh.userData.orbitAngle) * obj.mesh.userData.orbitRadius;
      obj.mesh.position.z = Math.sin(obj.mesh.userData.orbitAngle) * obj.mesh.userData.orbitRadius * 0.5;
    }
  });

  // Animate particles
  const posArray = particles.geometry.attributes.position.array;
  for (let i = 0; i < particleCount; i++) {
    posArray[i * 3 + 1] += Math.sin(elapsed * 0.3 + i * 0.1) * 0.003;
    posArray[i * 3] += Math.cos(elapsed * 0.2 + i * 0.05) * 0.002;
  }
  particles.geometry.attributes.position.needsUpdate = true;
  particles.rotation.y = elapsed * 0.02;

  // Rotate line group
  lineGroup.rotation.y = elapsed * 0.015;
  lineGroup.rotation.x = Math.sin(elapsed * 0.1) * 0.05;

  // Scene opacity based on scroll (fade objects as user scrolls deeper for readability)
  const fadeOpacity = Math.max(0.08, 1 - scrollProgress * 2.5);
  torusKnot.material.opacity = 0.15 * fadeOpacity;
  particleMaterial.opacity = 0.4 * fadeOpacity;

  // Fade all wireframe objects
  objects.forEach((obj) => {
    if (obj.mesh !== torusKnot) {
      obj.mesh.material.opacity = obj.mesh.material._baseOpacity
        ? obj.mesh.material._baseOpacity * fadeOpacity
        : 0.2 * fadeOpacity;
    }
  });

  // Fade connection lines
  lineGroup.children.forEach(line => {
    line.material.opacity = 0.04 * fadeOpacity;
  });

  renderer.render(scene, camera);
}
animate();

// ----- Resize Handler -----
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// =============================================
// LOADER
// =============================================
const loader = document.getElementById('loader');
const loaderBarFill = document.getElementById('loader-bar-fill');
let loaderProgress = 0;

function animateLoader() {
  loaderProgress += (100 - loaderProgress) * 0.04;
  loaderBarFill.style.width = loaderProgress + '%';

  if (loaderProgress < 99) {
    requestAnimationFrame(animateLoader);
  } else {
    setTimeout(() => {
      loader.classList.add('hidden');
      startHeroAnimation();
    }, 300);
  }
}

// Start loader
setTimeout(animateLoader, 600);

// =============================================
// HERO ANIMATION
// =============================================
function startHeroAnimation() {
  const nav = document.getElementById('nav');
  nav.classList.add('visible');

  // Animate hero elements
  document.querySelectorAll('.hero-name-inner').forEach(el => el.classList.add('animate'));
  document.querySelector('.hero-label').classList.add('animate');
  document.querySelector('.hero-tagline').classList.add('animate');
  document.querySelector('.scroll-cta').classList.add('animate');
}

// =============================================
// NAV SCROLL STATE
// =============================================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (window.scrollY > 100) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const menuBtn = document.getElementById('nav-menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    navLinks.classList.toggle('open');
    // Lock/unlock scroll
    if (navLinks.classList.contains('open')) {
      lenis.stop();
    } else {
      lenis.start();
    }
  });
}

// Smooth scroll for nav links
document.querySelectorAll('.nav-link, .nav-logo').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    // Close mobile menu if open
    if (navLinks.classList.contains('open')) {
      menuBtn.classList.remove('active');
      navLinks.classList.remove('open');
      lenis.start();
    }
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      lenis.scrollTo(target, { offset: -80 });
    }
  });
});

// =============================================
// SCROLL REVEAL ANIMATIONS
// =============================================
const revealElements = document.querySelectorAll('.reveal-up');
revealElements.forEach((el, i) => {
  ScrollTrigger.create({
    trigger: el,
    start: 'top 88%',
    onEnter: () => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i % 3 * 0.1, // stagger within view
        ease: 'expo.out',
        onStart: () => el.classList.add('revealed'),
      });
    },
    once: true,
  });
});

// Section headers animation
document.querySelectorAll('.section-header').forEach(header => {
  ScrollTrigger.create({
    trigger: header,
    start: 'top 85%',
    onEnter: () => {
      gsap.from(header.querySelector('.section-index'), {
        opacity: 0,
        x: -20,
        duration: 0.6,
        ease: 'expo.out',
      });
      gsap.from(header.querySelector('.section-title'), {
        opacity: 0,
        x: -30,
        duration: 0.8,
        delay: 0.1,
        ease: 'expo.out',
      });
      gsap.from(header.querySelector('.section-line'), {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1,
        delay: 0.3,
        ease: 'expo.out',
      });
    },
    once: true,
  });
});

// =============================================
// NUMBER COUNT-UP ANIMATION
// =============================================
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseInt(el.dataset.count);

  ScrollTrigger.create({
    trigger: el,
    start: 'top 90%',
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 2,
        ease: 'expo.out',
        onUpdate: function () {
          el.textContent = Math.floor(this.targets()[0].val).toLocaleString();
        },
      });
    },
    once: true,
  });
});

// =============================================
// VENTURE CARD TILT EFFECT
// =============================================
document.querySelectorAll('[data-tilt]').forEach(card => {
  const inner = card.querySelector('.venture-card-inner');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -5;
    const rotateY = (x - centerX) / centerX * 5;

    inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
});

// =============================================
// MAGNETIC BUTTONS
// =============================================
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
  });
});

// =============================================
// PARALLAX ELEMENTS ON SCROLL
// =============================================
gsap.to('.hero-name', {
  yPercent: -30,
  ease: 'none',
  scrollTrigger: {
    trigger: '.section--hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
  },
});

gsap.to('.hero-tagline', {
  yPercent: -50,
  opacity: 0,
  ease: 'none',
  scrollTrigger: {
    trigger: '.section--hero',
    start: 'top top',
    end: '60% top',
    scrub: 1,
  },
});

// =============================================
// JOURNEY HORIZONTAL SCROLL — DRAG TO SCROLL
// =============================================
const journeyTrack = document.getElementById('journey-track');
const progressFill = document.getElementById('journey-progress-fill');

if (journeyTrack) {
  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;

  journeyTrack.addEventListener('mousedown', (e) => {
    isDragging = true;
    journeyTrack.style.cursor = 'grabbing';
    startX = e.pageX - journeyTrack.offsetLeft;
    scrollLeft = journeyTrack.scrollLeft;
  });

  journeyTrack.addEventListener('mouseleave', () => {
    isDragging = false;
    journeyTrack.style.cursor = 'grab';
  });

  journeyTrack.addEventListener('mouseup', () => {
    isDragging = false;
    journeyTrack.style.cursor = 'grab';
  });

  journeyTrack.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - journeyTrack.offsetLeft;
    const walk = (x - startX) * 1.5;
    journeyTrack.scrollLeft = scrollLeft - walk;
  });

  // Update progress bar on scroll
  journeyTrack.addEventListener('scroll', () => {
    const maxScroll = journeyTrack.scrollWidth - journeyTrack.clientWidth;
    const progress = maxScroll > 0 ? (journeyTrack.scrollLeft / maxScroll) * 100 : 0;
    if (progressFill) {
      progressFill.style.width = progress + '%';
    }
  });

  // Animate cards on scroll into view
  ScrollTrigger.create({
    trigger: journeyTrack,
    start: 'top 80%',
    onEnter: () => {
      gsap.from('.journey-card', {
        opacity: 0,
        x: 60,
        duration: 0.8,
        stagger: 0.12,
        ease: 'expo.out',
      });
    },
    once: true,
  });
}

// =============================================
// IMPACT CARDS STAGGER
// =============================================
ScrollTrigger.create({
  trigger: '.impact-grid',
  start: 'top 80%',
  onEnter: () => {
    gsap.from('.impact-card', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.1,
      ease: 'expo.out',
    });
  },
  once: true,
});

// =============================================
// SKILL TAGS STAGGER
// =============================================

// Set initial hidden state
gsap.set('.skill-tag', { opacity: 0, scale: 0.8, y: 10 });

ScrollTrigger.create({
  trigger: '.skills-section',
  start: 'top 95%',
  onEnter: () => {
    gsap.to('.skill-tag', {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: 'back.out(1.7)',
      overwrite: true,
    });
  },
  once: true,
});

// =============================================
// BACK TO TOP BUTTON
// =============================================
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    lenis.scrollTo(0, { duration: 1.5 });
  });
}

console.log('✨ Srilakshmi Barathi — Personal Website loaded');
