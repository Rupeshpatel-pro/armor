let lastScrollY = window.scrollY;
    const navbar = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide navbar
        navbar.style.transform = 'translateY(-100%)';
      } else {
        // Scrolling up - show navbar
        navbar.style.transform = 'translateY(0)';
      }
      
      lastScrollY = currentScrollY;
});




// JS for Sound Waves Animation
const particlesContainer = document.getElementById('particles');
function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particlesContainer.appendChild(particle);
    setTimeout(() => particle.remove(), 5000);
}
setInterval(createParticle, 100);


// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    hero.style.transform = `translateY(${scrolled * 0.2}px)`;
});




// chatgpt 
// Popup open/close logic
const popup = document.getElementById("popup");
const notifyBtn = document.getElementById("notify-btn");
const closeBtn = document.querySelector(".close");

notifyBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// Add interactive glow pulse when hovering main image
// const mainImg = document.querySelector(".main-image");
// mainImg.addEventListener("mouseenter", () => {
//   document.querySelector(".glow").style.animation = "pulse 0.8s infinite";
// });
// mainImg.addEventListener("mouseleave", () => {
//   document.querySelector(".glow").style.animation = "pulse 2s infinite";
// });

// page 4
// Add scroll-based animations
document.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(".text-block, .image-wrapper, .main-title");
  const triggerBottom = window.innerHeight * 0.85;

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("visible");
    }
  });
});

// Add mousemove parallax effect on the image
const imageWrapper = document.querySelector(".image-wrapper");
const headphone = document.querySelector(".headphone-image");

imageWrapper.addEventListener("mousemove", e => {
  const x = (e.offsetX / imageWrapper.offsetWidth - 0.5) * 20;
  const y = (e.offsetY / imageWrapper.offsetHeight - 0.5) * 20;
  headphone.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) scale(1.05)`;
});

imageWrapper.addEventListener("mouseleave", () => {
  headphone.style.transform = "rotateY(0deg) rotateX(0deg)";
});
























// page 5
    // Parallax tilt effect on image card - subtle 3D rotation on cursor move
    const card = document.getElementById('imageCard');
    const image = document.getElementById('headsetImg');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // X within card
      const y = e.clientY - rect.top;  // Y within card

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const moveX = (x - centerX) / centerX; // -1 to 1
      const moveY = (y - centerY) / centerY; // -1 to 1

      // Max rotation angle
      const maxAngle = 15;

      // Calculate rotation angles inversely
      const rotateX = maxAngle * moveY * -1;
      const rotateY = maxAngle * moveX;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
      image.style.transform = `translateZ(40px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
      image.style.transform = `translateZ(0)`;
    });

    card.addEventListener('mousedown', () => {
      card.style.transform += ' scale(0.95)';
    });
    card.addEventListener('mouseup', () => {
      card.style.transform = card.style.transform.replace(' scale(0.95)', ' scale(1.05)');
});

// page 6
// Parallax effect on image based on mouse move
const imageCard = document.getElementById('imageCard6');
const earcupImage = document.getElementById('earcupImage');

imageCard.addEventListener('mousemove', e => {
  const rect = imageCard.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width/2;
  const y = e.clientY - rect.top - rect.height/2;

  // Rotate image slightly based on cursor position
  const rotateX = (y / rect.height) * 12; // max 12deg
  const rotateY = (x / rect.width) * -12; // max 12deg

  earcupImage.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  imageCard.style.boxShadow = `
    0 35px 60px rgba(255, 111, 30, 0.3),
    inset 0 0 100px 20px #ff803511,
    inset ${-x/12}px ${-y/12}px 70px 25px #ff6f1e66
  `;
});

imageCard.addEventListener('mouseleave', () => {
  earcupImage.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  imageCard.style.boxShadow = `
    0 25px 50px rgb(0 0 0 / 0.12),
    inset 0 0 80px 15px #ffa055aa
  `;
});

// Button click sparkle effect
const btn = document.querySelector('.btn-primary6');
btn.addEventListener('click', () => {
  btn.classList.add('clicked');
  setTimeout(() => btn.classList.remove('clicked'), 800);
});

// Particle effect behind glowing circles
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');


let particlesArray = [];
const maxParticles = 70;

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

class Particle {
  constructor(x, y, r, dx, dy, opacity) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.dx = dx;
    this.dy = dy;
    this.opacity = opacity;
    this.baseOpacity = opacity;
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 111, 30, ${this.opacity})`;
    ctx.shadowColor = 'rgba(255,111,30,0.6)';
    ctx.shadowBlur = 8;
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
  }
  update() {
    this.x += this.dx;
    this.y += this.dy;
    // bounce off edges inside parent container
    if (this.x - this.r < 0 || this.x + this.r > canvas.width) {
      this.dx = -this.dx;
    }
    if (this.y - this.r < 0 || this.y + this.r > canvas.height) {
      this.dy = -this.dy;
    }
    // opacity pulse
    this.opacity = this.baseOpacity + Math.sin(Date.now() / 500 + this.x) * 0.2;
    if (this.opacity > 0.5) this.opacity = 0.5;
    if (this.opacity < 0.1) this.opacity = 0.1;
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < maxParticles; i++) {
    let r = randomRange(1, 3);
    let x = randomRange(r, canvas.width - r);
    let y = randomRange(r, canvas.height - r);
    let dx = randomRange(-0.3, 0.3);
    let dy = randomRange(-0.3, 0.3);
    let opacity = randomRange(0.1, 0.3);
    particlesArray.push(new Particle(x, y, r, dx, dy, opacity));
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

function resizeCanvas() {
  const rect = imageCard.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  canvas.style.position = 'absolute';
  canvas.style.left = '0';
  canvas.style.top = '0';
  canvas.style.pointerEvents = 'none';
  canvas.style.borderRadius = getComputedStyle(imageCard).borderRadius;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

window.onload = () => {
  resizeCanvas();
  initParticles();
  animateParticles();
};


// page 7
const panel = document.getElementById('visualPanel');
const img = document.getElementById('visualImage');

panel.addEventListener('mousemove', (e) => {
  const rect = panel.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const moveX = (x - centerX) / centerX;
  const moveY = (y - centerY) / centerY;

  const maxAngle = 15;
  const rotateX = maxAngle * moveY * -1;
  const rotateY = maxAngle * moveX;

  panel.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  img.style.transform = `translateZ(40px)`;
});

panel.addEventListener('mouseleave', () => {
  panel.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
  img.style.transform = `translateZ(0)`;
});

panel.addEventListener('mousedown', () => {
  panel.style.transform += ' scale(0.95)';
});
panel.addEventListener('mouseup', () => {
  panel.style.transform = panel.style.transform.replace(' scale(0.95)', ' scale(1.05)');
});



// page 8
// Smooth element reveal on scroll
const observedElements = document.querySelectorAll('.feature-box, .package-section li, .feedback-section');

const revealElementsOnScroll = () => {
  observedElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('is-visible');
    }
  });
};

window.addEventListener('scroll', revealElementsOnScroll);
revealElementsOnScroll();


// page9
// FAQ accordion interaction
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    // Close other open FAQs
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove('active');
    });

    // Toggle this one
    item.classList.toggle('active');
  });
});



// page10
// Scroll reveal animation
const revealElements = document.querySelectorAll('.about-card, .about-title, .about-text');

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();



// last page 
// Floating hover animation for footer links
document.querySelectorAll(".armor-link-box a").forEach(link => {
  link.addEventListener("mouseover", () => {
    link.style.transition = "transform 0.2s ease";
    link.style.transform = "translateY(-3px)";
  });
  link.addEventListener("mouseout", () => {
    link.style.transform = "translateY(0)";
  });
});
