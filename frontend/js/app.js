const API_BASE = 'http://localhost:5000/api';

// ========== HELPERS ==========
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

async function fetchData(endpoint) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(`Error fetching ${endpoint}:`, err.message);
    return null;
  }
}

// ========== NAVBAR ==========
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  highlightNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function highlightNav() {
  const sections = $$('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  $$('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

// ========== PROFILE ==========
async function loadProfile() {
  const profile = await fetchData('/profile');
  if (!profile) {
    $('heroName').textContent = 'Portfolio';
    return;
  }

  $('heroName').textContent = profile.name;
  $('heroBio').textContent = profile.bio;
  $('aboutBio').textContent = profile.bio;
  $('aboutEmail').innerHTML = `<strong>Email:</strong> ${profile.email}`;
  $('contactEmail').textContent = profile.email;
  $('footerName').textContent = profile.name;
  document.title = `${profile.name} | Portfolio`;

  // Social links
  const socials = $('heroSocials');
  if (profile.github) {
    socials.innerHTML += `<a href="${profile.github}" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>`;
  }
  if (profile.linkedin) {
    socials.innerHTML += `<a href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>`;
  }
  socials.innerHTML += `<a href="mailto:${profile.email}" aria-label="Email"><i class="fas fa-envelope"></i></a>`;
}

// ========== SKILLS ==========
let allSkills = [];
let activeCategory = 'All';

async function loadSkills() {
  const skills = await fetchData('/skills');
  const grid = $('skillsGrid');

  if (!skills || skills.length === 0) {
    grid.innerHTML = '<p class="loading-spinner">No skills found.</p>';
    return;
  }

  allSkills = skills;

  // Build category filter buttons
  const categories = ['All', ...new Set(skills.map(s => s.category))];
  const filterEl = $('skillsFilter');
  filterEl.innerHTML = categories.map(cat =>
    `<button class="filter-btn ${cat === 'All' ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
  ).join('');

  filterEl.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      renderSkills();
    });
  });

  renderSkills();
}

function renderSkills() {
  const filtered = activeCategory === 'All'
    ? allSkills
    : allSkills.filter(s => s.category === activeCategory);

  const grid = $('skillsGrid');
  grid.innerHTML = filtered.map(skill => {
    let iconClass = 'fas fa-code'; // default
    if (skill.name.toLowerCase().includes('react')) iconClass = 'fab fa-react';
    else if (skill.name.toLowerCase().includes('node')) iconClass = 'fab fa-node-js';
    else if (skill.name.toLowerCase().includes('mongodb')) iconClass = 'fas fa-database';
    else if (skill.name.toLowerCase().includes('javascript')) iconClass = 'fab fa-js';
    else if (skill.name.toLowerCase().includes('rest')) iconClass = 'fas fa-server';

    return `
      <div class="skill-card">
        <i class="${iconClass}"></i>
        <span>${skill.name}</span>
      </div>
    `;
  }).join('');
}

// ========== PROJECTS ==========
async function loadProjects() {
  const projects = await fetchData('/projects');
  const grid = $('projectsGrid');

  if (!projects || projects.length === 0) {
    grid.innerHTML = '<p class="loading-spinner">No projects found.</p>';
    return;
  }

  grid.innerHTML = projects.map(p => `
    <div class="project-card">
      <div class="project-content">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-tags">
          ${(p.tags || []).map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="project-links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  const name    = $('name').value.trim();
  const email   = $('email').value.trim();
  const message = $('message').value.trim();

  // Client-side validation
  let valid = true;
  if (!name) { showError('nameError', 'Name is required'); $('name').classList.add('error'); valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('emailError', 'Valid email required'); $('email').classList.add('error'); valid = false; }
  if (message.length < 10) { showError('messageError', 'Message must be at least 10 characters'); $('message').classList.add('error'); valid = false; }
  if (!valid) return;

  // Submit
  const submitBtn  = $('submitBtn');
  const submitText = $('submitText');
  const submitIcon = $('submitIcon');
  submitBtn.disabled = true;
  submitText.textContent = 'Sending...';
  submitIcon.className = 'fas fa-spinner fa-spin';

  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (res.ok) {
      showStatus('Message sent successfully! I\'ll get back to you soon. 🎉', 'success');
      contactForm.reset();
    } else {
      const errMsg = data.errors ? data.errors.map(e => e.msg).join(', ') : data.message;
      showStatus(`Error: ${errMsg}`, 'error');
    }
  } catch (err) {
    showStatus('Network error. Please try again later.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitText.textContent = 'Send Message';
    submitIcon.className = 'fas fa-paper-plane';
  }
});

function showError(id, msg) { $(id).textContent = msg; }
function showStatus(msg, type) {
  const el = $('formStatus');
  el.textContent = msg;
  el.className = `form-status ${type}`;
}
function clearErrors() {
  ['nameError','emailError','messageError'].forEach(id => $(id).textContent = '');
  ['name','email','message'].forEach(id => $(id).classList.remove('error'));
  const s = $('formStatus'); s.textContent = ''; s.className = 'form-status';
}

// ========== FOOTER YEAR ==========
$('year').textContent = new Date().getFullYear();

// ========== INIT ==========
loadProfile();
loadSkills();
loadProjects();

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
};