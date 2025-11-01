// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
  // Check if GSAP is loaded
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize animations
    initHeroAnimations();
    initScrollAnimations();
    initCoffeeAnimations();
    initNavbarAnimations();
  } else {
    // Fallback: Ensure all elements are visible if GSAP fails to load
    const animatedElements = document.querySelectorAll('[data-animation]');
    animatedElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    console.warn('GSAP library not loaded. Animations disabled. Content is still visible.');
  }
});

// Hero Section Animations
function initHeroAnimations() {
  const tl = gsap.timeline();
  
  // Logo and Navigation - Animate in immediately
  gsap.fromTo('.logo', 
    { y: -50, opacity: 0 },
    {
      duration: 1,
      y: 0,
      opacity: 1,
      ease: 'power3.out',
      immediateRender: false
    }
  );
  
  gsap.fromTo('.nav-menu li',
    { y: -30, opacity: 0 },
    {
      duration: 0.8,
      y: 0,
      opacity: 1,
      stagger: 0.1,
      delay: 0.3,
      ease: 'power3.out',
      immediateRender: false
    }
  );
  
  gsap.fromTo('.cta-button',
    { scale: 0, opacity: 0 },
    {
      duration: 0.8,
      scale: 1,
      opacity: 1,
      delay: 0.6,
      ease: 'back.out(1.7)',
      immediateRender: false
    }
  );
  
  // Hero Title
  tl.fromTo('.title-line',
    { y: 100, opacity: 0 },
    {
      duration: 1,
      y: 0,
      opacity: 1,
      stagger: 0.2,
      ease: 'power3.out',
      immediateRender: false
    }
  );
  
  // Hero Subtitle
  tl.fromTo('.hero-subtitle',
    { y: 30, opacity: 0 },
    {
      duration: 1,
      y: 0,
      opacity: 1,
      ease: 'power3.out',
      immediateRender: false
    }, '-=0.5'
  );
  
  // Hero Buttons
  tl.fromTo('.hero-buttons .btn',
    { y: 30, opacity: 0 },
    {
      duration: 0.8,
      y: 0,
      opacity: 1,
      stagger: 0.2,
      ease: 'power3.out',
      immediateRender: false
    }, '-=0.5'
  );
  
  // Coffee Cup Animation
  gsap.fromTo('.coffee-cup',
    { scale: 0, rotation: -180, opacity: 0 },
    {
      duration: 1.5,
      scale: 1,
      rotation: 0,
      opacity: 1,
      delay: 0.5,
      ease: 'back.out(1.7)',
      immediateRender: false
    }
  );
  
  // Coffee liquid fill animation
  gsap.fromTo('.coffee-liquid',
    { scaleY: 0 },
    {
      duration: 1.5,
      scaleY: 1,
      transformOrigin: 'bottom',
      delay: 1.5,
      ease: 'power2.out',
      immediateRender: false
    }
  );
  
  // Steam animations
  gsap.to('.steam', {
    y: -100,
    opacity: 0,
    duration: 2,
    repeat: -1,
    stagger: 0.3,
    ease: 'power1.out'
  });
  
  // Scroll indicator bounce
  gsap.to('.scroll-indicator', {
    y: 10,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut'
  });
  
  // Coffee beans floating
  gsap.to('.coffee-bean-1', {
    y: 20,
    rotation: 360,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  
  gsap.to('.coffee-bean-2', {
    y: -20,
    rotation: -360,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 0.5
  });
  
  gsap.to('.coffee-bean-3', {
    y: 15,
    rotation: 180,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 1
  });
}

// Scroll-triggered Animations
function initScrollAnimations() {
  // Set initial states first, then animate in
  // Fade animations
  gsap.utils.toArray('[data-animation="fade"]').forEach(element => {
    gsap.fromTo(element, 
      { opacity: 0, y: 30 },
      {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        immediateRender: false
      }
    );
  });
  
  // Slide up animations
  gsap.utils.toArray('[data-animation="slide-up"]').forEach(element => {
    gsap.fromTo(element,
      { opacity: 0, y: 60 },
      {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        opacity: 1,
        y: 0,
        ease: 'power3.out',
        immediateRender: false
      }
    );
  });
  
  // Slide right animations
  gsap.utils.toArray('[data-animation="slide-right"]').forEach(element => {
    gsap.fromTo(element,
      { opacity: 0, x: -100 },
      {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        opacity: 1,
        x: 0,
        ease: 'power3.out',
        immediateRender: false
      }
    );
  });
  
  // Slide left animations
  gsap.utils.toArray('[data-animation="slide-left"]').forEach(element => {
    gsap.fromTo(element,
      { opacity: 0, x: 100 },
      {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        opacity: 1,
        x: 0,
        ease: 'power3.out',
        immediateRender: false
      }
    );
  });
  
  // Fade scale animations
  gsap.utils.toArray('[data-animation="fade-scale"]').forEach(element => {
    gsap.fromTo(element,
      { opacity: 0, scale: 0.8 },
      {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        opacity: 1,
        scale: 1,
        ease: 'power2.out',
        immediateRender: false
      }
    );
  });
  
  // Feature cards stagger animation
  gsap.fromTo('.feature-card',
    { opacity: 0, y: 50 },
    {
      scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 80%'
      },
      duration: 0.8,
      opacity: 1,
      y: 0,
      stagger: 0.2,
      ease: 'power3.out',
      immediateRender: false
    }
  );
  
  // Menu items stagger animation
  gsap.fromTo('.menu-item',
    { opacity: 0, y: 50, scale: 0.9 },
    {
      scrollTrigger: {
        trigger: '.menu-grid',
        start: 'top 80%'
      },
      duration: 0.8,
      opacity: 1,
      y: 0,
      scale: 1,
      stagger: 0.15,
      ease: 'power3.out',
      immediateRender: false
    }
  );
}

// Coffee-specific animations
function initCoffeeAnimations() {
  // Continuous coffee cup animation
  gsap.to('.coffee-cup', {
    y: 10,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 2
  });
  
  // Scene beans animation
  gsap.to('.scene-bean', {
    rotation: 360,
    duration: 8,
    repeat: -1,
    ease: 'none',
    stagger: 1
  });
  
  // Scene cup pulse
  gsap.to('.scene-cup', {
    scale: 1.1,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 1
  });
}

// Navbar animations on scroll
function initNavbarAnimations() {
  let lastScroll = 0;
  const navbar = document.querySelector('.navbar');
  
  ScrollTrigger.create({
    start: 'top -100',
    end: 99999,
    toggleClass: { className: 'scrolled', targets: navbar },
    onUpdate: (self) => {
      if (self.direction === 1) {
        // Scrolling down
        gsap.to(navbar, {
          y: -100,
          duration: 0.3,
          ease: 'power2.in'
        });
      } else {
        // Scrolling up
        gsap.to(navbar, {
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    }
  });
}

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when clicking on a link
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
      mobileMenuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      mobileMenuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      // Smooth scroll with offset for navbar
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Menu item hover effects
document.querySelectorAll('.menu-item').forEach(item => {
  item.addEventListener('mouseenter', function() {
    gsap.to(this, {
      duration: 0.3,
      scale: 1.05,
      y: -10,
      ease: 'power2.out'
    });
    
    gsap.to(this.querySelector('.menu-icon'), {
      duration: 0.3,
      rotation: 360,
      scale: 1.2,
      ease: 'back.out(1.7)'
    });
  });
  
  item.addEventListener('mouseleave', function() {
    gsap.to(this, {
      duration: 0.3,
      scale: 1,
      y: 0,
      ease: 'power2.out'
    });
    
    gsap.to(this.querySelector('.menu-icon'), {
      duration: 0.3,
      rotation: 0,
      scale: 1,
      ease: 'power2.out'
    });
  });
});

// Feature card hover effects
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    gsap.to(this, {
      duration: 0.3,
      y: -10,
      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
      ease: 'power2.out'
    });
    
    gsap.to(this.querySelector('.feature-icon'), {
      duration: 0.3,
      scale: 1.2,
      rotation: 10,
      ease: 'back.out(1.7)'
    });
  });
  
  card.addEventListener('mouseleave', function() {
    gsap.to(this, {
      duration: 0.3,
      y: 0,
      ease: 'power2.out'
    });
    
    gsap.to(this.querySelector('.feature-icon'), {
      duration: 0.3,
      scale: 1,
      rotation: 0,
      ease: 'power2.out'
    });
  });
});

// Button click animations
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    // Create ripple effect
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    gsap.from(ripple, {
      duration: 0.6,
      scale: 0,
      opacity: 0.6,
      ease: 'power2.out',
      onComplete: () => ripple.remove()
    });
    
    // Button bounce
    gsap.to(this, {
      duration: 0.2,
      scale: 0.95,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });
  });
});

// Parallax effect for hero background elements
gsap.to('.coffee-bean', {
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  },
  y: (i, target) => ScrollTrigger.maxScroll(window) * 0.5,
  ease: 'none'
});

// Loading animation (if needed)
window.addEventListener('load', function() {
  gsap.to('body', {
    duration: 0.5,
    opacity: 1,
    ease: 'power2.out'
  });
});
