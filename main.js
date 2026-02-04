// Animate sections on scroll
function revealOnScroll() {
  const sections = document.querySelectorAll('section.section');
  const windowHeight = window.innerHeight;
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < windowHeight * 0.85) {
      section.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
  revealOnScroll();
});

// Smooth scroll for nav links
document.querySelectorAll('nav .nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.pageYOffset - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Glowing Particle Background Animation
(function() {
  const canvas = document.getElementById('particle-bg');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const colors = ['#00fff7', '#00bfae', '#1a1f3c', '#e0f7fa'];
  const particleCount = 48;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function Particle() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = 1.5 + Math.random() * 2.5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.alpha = 0.2 + Math.random() * 0.5;
    this.dx = (Math.random() - 0.5) * 0.7;
    this.dy = (Math.random() - 0.5) * 0.7;
  }
  Particle.prototype.draw = function() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  };
  Particle.prototype.update = function() {
    this.x += this.dx;
    this.y += this.dy;
    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;
    this.draw();
  };

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => p.update());
    requestAnimationFrame(animate);
  }
  initParticles();
  animate();
  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });
})();

// Galaxy, Planets, and Shooting Star Animation
(function() {
  const canvas = document.getElementById('galaxy-bg');
  const ctx = canvas.getContext('2d');
  let width = window.innerWidth;
  let height = window.innerHeight;
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Draw a planet with ring
  function drawPlanet(x, y, r, color, shadowColor, ringColor, ringTilt = -0.3, ringWidth = 4) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowColor = shadowColor;
    ctx.shadowBlur = 60;
    ctx.fill();
    ctx.restore();
    // Add a ring
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ringTilt);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.4, r * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = ringWidth;
    ctx.globalAlpha = 0.18;
    ctx.stroke();
    ctx.restore();
  }

  // Draw a simple planet (no ring)
  function drawSimplePlanet(x, y, r, color, shadowColor) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowColor = shadowColor;
    ctx.shadowBlur = 40;
    ctx.globalAlpha = 0.95;
    ctx.fill();
    ctx.restore();
  }

  // Shooting stars
  let shootingStars = [];
  function spawnShootingStar() {
    if (shootingStars.length > 2) return;
    const startX = Math.random() * width * 0.7 + width * 0.2;
    shootingStars.push({
      x: startX,
      y: Math.random() * height * 0.3 + 20,
      len: 120 + Math.random() * 60,
      speed: 8 + Math.random() * 4,
      alpha: 1.0
    });
  }

  function drawShootingStars() {
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      let s = shootingStars[i];
      ctx.save();
      let grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.3);
      grad.addColorStop(0, 'rgba(255,255,255,' + s.alpha + ')');
      grad.addColorStop(1, 'rgba(0,255,247,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.len, s.y + s.len * 0.3);
      ctx.stroke();
      ctx.restore();
      s.x += s.speed * -1;
      s.y += s.speed * 0.3;
      s.alpha -= 0.012;
      if (s.alpha <= 0) shootingStars.splice(i, 1);
    }
  }

  // Dummy galaxy function to avoid error (since drawGalaxy is called but not defined)
  function drawGalaxy() {
    // ...no-op or add your galaxy drawing logic here...
  }

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw planets (different colors, sizes, and positions)
    drawPlanet(width - 180, height - 120, 70, '#1a1f3c', '#00fff7', '#00fff7'); // Main blue planet with ring
    drawSimplePlanet(120, height - 90, 38, '#ffb300', '#fffde4'); // Orange/yellow planet (bottom left)
    drawSimplePlanet(width - 80, 110, 26, '#b388ff', '#fff'); // Purple planet (top right)
    drawPlanet(220, 120, 32, '#00bfae', '#00fff7', '#fffde4', 0.6, 2); // Aqua planet with ring (top left)
    drawSimplePlanet(width / 2, height - 60, 22, '#ff5252', '#fff'); // Red planet (bottom center)
    drawSimplePlanet(width / 2 + 180, 80, 18, '#ffd740', '#fffde4'); // Yellow planet (top center-right)

    // Draw galaxy (top left)
    drawGalaxy(180, 140, 5, 90, '#00fff7');
    // Draw shooting stars
    drawShootingStars();

    // Randomly spawn shooting stars
    if (Math.random() < 0.012) spawnShootingStar();

    requestAnimationFrame(animate);
  }
  animate();
})();

// Chatbot logic
const marsProfile = {
  name: "Mars Angelo Ladia",
  school: "Pangasinan State University",
  course: "BS in Information Technology, Major in Web and Mobile Development",
  year: "Graduating 4th Year",
  programmingLanguages: ["C++", "Java", "PHP", "JavaScript", "Python", "C#"],
  frameworks: ["Laravel", "React.js", "Bootstrap 5", ".NET Core", "Node.js & Express"],
  databases: ["MySQL", "SQLite", "PostgreSQL", "SQL Server (SSMS)"],
  tools: ["WordPress", "Shopify", "Wix", "Photoshop", "Illustrator", "Canva", "Microsoft Office"],
  projects: {
    sms: "Student Management System using Laravel & MySQL",
    ecommerce: "E-commerce Website with React.js, Node.js, and Express",
    portfolio: "Modern responsive Portfolio Website using Bootstrap 5"
  },
  resumeLink: "resume/mars-angelo-resume.pdf",
  interests: ["Web development", "UI/UX design", "Backend APIs", "Cloud platforms", "Learning new technologies"]
};

const chatbotBtn = document.getElementById('chatbot-btn');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotForm = document.getElementById('chatbot-input-area');

chatbotBtn.addEventListener('click', () => {
  chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
  if (chatbotWindow.style.display === 'flex') {
    chatbotInput.focus();
    appendMessage("👋 Hello! I'm MarsBot. Ask me about Mars Angelo Ladia's skills, projects, resume, or background!", 'bot');
  }
});

function appendMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = 'chatbot-msg ' + sender;
  msg.textContent = text;
  chatbotMessages.appendChild(msg);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotReply(userMsg) {
  const msg = userMsg.toLowerCase();

  // Greetings
  if (msg.match(/\b(hello|hi|hey|heyy|heyyy|helloo|howdy|yo|sup|wassup|what's up|greetings|morning|good morning|good afternoon|good evening|evening)\b/)) {
    const greetings = [
      "Hello! 👋",
      "Hi there 😊",
      "Hey! How can I assist you today?",
      "Howdy! 👨‍💻",
      "Greetings! 🚀",
      "Hey hey hey! 👋 What can I do for you?",
      "Wassup! Need info about Mars?",
      "Hi! Ask me anything about Mars Angelo.",
      "Yo! I’m MarsBot. Let’s talk tech! 🤖"
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // Identity
  if (msg.includes('your name') || msg.includes('who are you')) {
    return `I'm ${marsProfile.name}, a ${marsProfile.year} ${marsProfile.course} student from ${marsProfile.school}.`;
  }

  if (msg.includes('about you') || msg.includes('tell me about yourself')) {
    return `I'm passionate about technology and web development. I specialize in programming, frameworks, databases, and design tools.`;
  }

  if (msg.includes('education') || msg.includes('school') || msg.includes('university')) {
    return `I study at ${marsProfile.school}, pursuing ${marsProfile.course}.`;
  }

  // Skills
  if (msg.includes('skills') || msg.includes('what can you do') || msg.includes('your expertise') || msg.includes('skill')) {
    return `Here's a summary of my skills:\n• Languages: ${marsProfile.programmingLanguages.join(', ')}\n• Frameworks: ${marsProfile.frameworks.join(', ')}\n• Databases: ${marsProfile.databases.join(', ')}\n• Tools: ${marsProfile.tools.join(', ')}`;
  }

  if (msg.includes('language')) {
    return `I'm skilled in: ${marsProfile.programmingLanguages.join(', ')}.`;
  }

  if (msg.includes('framework') || msg.includes('library')) {
    return `I work with: ${marsProfile.frameworks.join(', ')}.`;
  }

  if (msg.includes('database')) {
    return `I have experience with: ${marsProfile.databases.join(', ')}.`;
  }

  if (msg.includes('tools') || msg.includes('design') || msg.includes('software')) {
    return `Tools I use: ${marsProfile.tools.join(', ')}`;
  }

  // Projects
  if (msg.includes('project')) {
    return `Here are a few of my projects:\n• SMS: ${marsProfile.projects.sms}\n• E-commerce: ${marsProfile.projects.ecommerce}\n• Portfolio: ${marsProfile.projects.portfolio}`;
  }

  if (msg.includes('student management')) {
    return marsProfile.projects.sms;
  }

  if (msg.includes('e-commerce')) {
    return marsProfile.projects.ecommerce;
  }

  if (msg.includes('portfolio')) {
    return marsProfile.projects.portfolio;
  }

  // Resume
  if (msg.includes('resume') || msg.includes('cv')) {
    return `You can download my resume here: ${marsProfile.resumeLink}`;
  }

  // Interests
  if (msg.includes('interest') || msg.includes('hobby')) {
    return `I'm passionate about: ${marsProfile.interests.join(', ')}.`;
  }

  // Default fallback if no matching intent
  const fallbackReplies = [
    "Hmm, I didn’t get that 🤔. Try asking about my skills, projects, education, or tools I use!",
    "I'm MarsBot 🤖 — not quite sure what you mean, but I’d love to help! Try something like 'What are your skills?'",
    "Sorry, I don’t understand that yet. Maybe ask me about Mars Angelo Ladia’s portfolio or resume?",
    "Oops! That one’s beyond my circuits. Try asking about programming, frameworks, or where I studied! 🧠",
    "Still learning that part! 😅 Ask me something like 'What projects have you made?' or 'Where do you study?'"
  ];
  return fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
}

chatbotForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const userMsg = chatbotInput.value.trim();
  if (!userMsg) return;
  appendMessage(userMsg, 'user');
  chatbotInput.value = '';
  setTimeout(() => {
    appendMessage(getBotReply(userMsg), 'bot');
  }, 500);
});

// Close chatbot on outside click
document.addEventListener('click', function (e) {
  if (!chatbotWindow.contains(e.target) && e.target !== chatbotBtn) {
    chatbotWindow.style.display = 'none';
  }
});

// Rocket Launch Animation (NASA style)
(function() {
  const rocketBtn = document.getElementById('rocket-launch-btn');
  const rocketSvg = document.getElementById('rocket-svg');
  const rocketContainer = document.getElementById('rocket-launch-container');
  const flame1 = document.getElementById('flame1');
  const flame2 = document.getElementById('flame2');
  let isLaunching = false;
  let rocketY = 0;
  let rocketOpacity = 1;
  let flameFrame = 0;

  function resetRocket() {
    rocketY = 0;
    rocketOpacity = 1;
    flameFrame = 0;
    rocketSvg.style.transform = `translateY(0px)`;
    rocketSvg.style.opacity = '1';
    rocketBtn.disabled = false;
    // Reset flames
    if (flame1 && flame2) {
      flame1.setAttribute('rx', 7);
      flame1.setAttribute('ry', 8);
      flame1.setAttribute('opacity', 0.7);
      flame2.setAttribute('rx', 4);
      flame2.setAttribute('ry', 6);
      flame2.setAttribute('opacity', 0.5);
    }
  }

  function animateRocket() {
    if (!isLaunching) return;
    rocketY -= 10;
    flameFrame++;
    rocketSvg.style.transform = `translateY(${rocketY}px)`;
    if (rocketY < -window.innerHeight * 0.8) {
      rocketOpacity -= 0.07;
      rocketSvg.style.opacity = rocketOpacity;
    }
    // Animate flames (flicker and stretch)
    if (flame1 && flame2) {
      let f1rx = 7 + Math.sin(flameFrame * 0.4) * 2;
      let f1ry = 8 + Math.cos(flameFrame * 0.3) * 2;
      let f2rx = 4 + Math.cos(flameFrame * 0.5) * 1.5;
      let f2ry = 6 + Math.sin(flameFrame * 0.6) * 2;
      flame1.setAttribute('rx', f1rx);
      flame1.setAttribute('ry', f1ry);
      flame1.setAttribute('opacity', 0.6 + Math.random() * 0.3);
      flame2.setAttribute('rx', f2rx);
      flame2.setAttribute('ry', f2ry);
      flame2.setAttribute('opacity', 0.4 + Math.random() * 0.3);
    }
    if (rocketOpacity <= 0) {
      isLaunching = false;
      setTimeout(() => {
        resetRocket();
      }, 800);
      // Scroll to top smoothly after launch
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(animateRocket);
  }

  rocketBtn.addEventListener('click', function() {
    if (isLaunching) return;
    isLaunching = true;
    rocketBtn.disabled = true;
    animateRocket();
  });

  // Show rocket only when scrolled near bottom
  function toggleRocketVisibility() {
    const scrollY = window.scrollY || window.pageYOffset;
    const windowH = window.innerHeight;
    const docH = document.body.scrollHeight;
    if (scrollY + windowH > docH - 200) {
      rocketContainer.style.opacity = '1';
      rocketContainer.style.pointerEvents = 'auto';
    } else {
      rocketContainer.style.opacity = '0';
      rocketContainer.style.pointerEvents = 'none';
    }
  }
  rocketContainer.style.transition = 'opacity 0.4s';
  rocketContainer.style.opacity = '0';
  window.addEventListener('scroll', toggleRocketVisibility);
  window.addEventListener('resize', toggleRocketVisibility);
  window.addEventListener('load', toggleRocketVisibility);
})();