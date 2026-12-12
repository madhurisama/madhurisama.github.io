
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

if (cursor && follower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
  document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));

  document.querySelectorAll('a,button,.project-card,.about-card,.cert-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      follower.classList.add('hovering');
      cursor.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
      follower.classList.remove('hovering');
      cursor.style.opacity = '1';
    });
  });
}

function animateFollower() {
  if (follower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
}
animateFollower();


// THEME TOGGLE

const themeBtn = document.getElementById('theme-btn');
const savedTheme = localStorage.getItem('madhuri-portfolio-theme');

let isDark = savedTheme ? savedTheme === 'dark' : true;

function applyTheme() {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

  if (themeBtn) {
    themeBtn.textContent = isDark ? '\u2600\uFE0F' : '\u{1F319}';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', isDark ? '#101D32' : '#F4F7EF');
}

applyTheme();

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    localStorage.setItem('madhuri-portfolio-theme', isDark ? 'dark' : 'light');
    applyTheme();
  });
}


// MOBILE MENU

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
}

document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileMenu?.classList.remove('open');
  });
});


// TYPING ANIMATION

const roles = ['Data Scientist', 'Data Analyst', 'Frontend Developer', 'ML Enthusiast', 'Problem Solver'];

let ri = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typing-text');

function type() {
  if (!typingEl) return;

  const word = roles[ri];

  if (!deleting) {
    typingEl.textContent = word.slice(0, ci + 1);
    ci++;

    if (ci === word.length) {
      setTimeout(() => {
        deleting = true;
        type();
      }, 1800);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, ci - 1);
    ci--;

    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }

  setTimeout(type, deleting ? 60 : 110);
}

type();


// PARTICLES

const particlesEl = document.getElementById('particles');

if (particlesEl) {
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
    particlesEl.appendChild(p);
  }
}


// COUNTERS

function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = +el.getAttribute('data-target');
    let current = 0;
    const step = target / 40;

    const timer = setInterval(() => {
      current += step;

      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      el.textContent = Math.floor(current) + (target > 10 ? '+' : '');
    }, 40);
  });
}

setTimeout(animateCounters, 500);


// SCROLL ANIMATIONS

if ('IntersectionObserver' in window) {
  const skillObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.getAttribute('data-width') + '%';
        });
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-card').forEach(c => skillObs.observe(c));

  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));
}


// PROJECT FILTERS

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    document.querySelectorAll('.project-card').forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


// NAVIGATION AND BACK TO TOP

const sections = document.querySelectorAll('[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.remove('active');

    if (l.getAttribute('href') === '#' + current) {
      l.classList.add('active');
    }
  });

  const btt = document.getElementById('back-to-top');

  if (btt) {
    if (window.scrollY > 500) btt.classList.add('visible');
    else btt.classList.remove('visible');
  }
});


// COPY EMAIL

async function copyEmail(e) {
  e.preventDefault();
  e.stopPropagation();

  const email = 'madhurisama89@gmail.com';
  const toast = document.getElementById('toast');

  let copied = false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
      copied = true;
    } else {
      const helper = document.createElement('textarea');
      helper.value = email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      helper.style.pointerEvents = 'none';

      document.body.appendChild(helper);
      helper.select();
      copied = document.execCommand('copy');
      helper.remove();
    }
  } catch (error) {
    copied = false;
  }

  if (toast) {
    toast.textContent = copied
      ? 'Email copied to clipboard'
      : 'Copy failed — madhurisama89@gmail.com';

    toast.classList.add('show');
    clearTimeout(window.emailToastTimer);

    window.emailToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }
}


// SHIRO CHATBOT

const RAG_API_URL = "https://shiro-phase2.onrender.com/ask";

function ragToggleChat() {
  const panel = document.getElementById("rag-chat-panel");
  if (panel) panel.classList.toggle("rag-open");
}

// Wake up the same Phase 2 Render service.
fetch("https://shiro-phase2.onrender.com/", {
  mode: "no-cors"
}).catch(() => {});


// SHIRO RESPONSE FORMATTER
// Supports links, URLs, email, bold text and bullet points.

function ragFormat(text) {
  let raw = String(text ?? '');

  // Remove angle brackets around URLs.
  raw = raw.replace(
    /<\s*(https?:\/\/[^>\s]+)\s*>/g,
    '$1'
  );

  // Escape HTML safely.
  let html = raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  // Save Markdown links before converting plain URLs.
  const savedLinks = [];

  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    function(match, label, url) {
      const index = savedLinks.length;

      savedLinks.push(
        '<a href="' + url +
        '" target="_blank" rel="noopener noreferrer">' +
        label + '</a>'
      );

      return 'SHIROLINKPLACEHOLDER' + index + 'END';
    }
  );

  // Convert ordinary URLs into clickable links.
  html = html.replace(
    /https?:\/\/[^\s<]+/g,
    function(url) {
      const cleanUrl = url.replace(/[.,!?;:)\]]+$/, '');
      const trailing = url.slice(cleanUrl.length);

      if (!cleanUrl) return url;

      return '<a href="' + cleanUrl +
        '" target="_blank" rel="noopener noreferrer">' +
        cleanUrl + '</a>' + trailing;
    }
  );

  // Make email addresses clickable.
  html = html.replace(
    /(^|[\s(])([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})(?=$|[\s),.!?])/gi,
    '$1<a href="mailto:$2">$2</a>'
  );

  // Restore Markdown links.
  html = html.replace(
    /SHIROLINKPLACEHOLDER(\d+)END/g,
    function(match, index) {
      return savedLinks[Number(index)] || match;
    }
  );

  // Bold text and bullet formatting.
  html = html
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/^\s*[\*\-]\s+/gm, "• ");

  return html.replace(/\r?\n/g, "<br>");
}


// ADD CHAT MESSAGE

function ragAddMessage(text, sender) {
  const messages = document.getElementById("rag-messages");
  if (!messages) return null;

  const div = document.createElement("div");
  div.className = "rag-msg rag-" + sender;

  if (sender === "bot") {
    div.innerHTML = ragFormat(text);
  } else {
    div.textContent = text;
  }

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;

  return div;
}


// FETCH ANSWER FROM PHASE 2 API

async function ragFetchAnswer(question) {
  const MAX_ATTEMPTS = 6;
  let lastErr;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(RAG_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: question }),
        signal: controller.signal
      });

      clearTimeout(timer);

      if (!response.ok) {
        throw new Error("Server error " + response.status);
      }

      return await response.json();

    } catch (err) {
      clearTimeout(timer);
      lastErr = err;

      if (attempt < MAX_ATTEMPTS - 1) {
        await new Promise(r => setTimeout(r, 5000));
      }
    }
  }

  throw lastErr;
}


// SEND MESSAGE

async function ragSendMessage(override) {
  const input = document.getElementById("rag-input");
  const sendBtn = document.getElementById("rag-send-btn");

  if (!input || !sendBtn) return;

  const question = (
    typeof override === "string" ? override : input.value
  ).trim();

  if (!question) return;

  ragAddMessage(question, "user");
  input.value = "";
  sendBtn.disabled = true;

  const typingDiv = ragAddMessage("Thinking...", "typing");

  if (!typingDiv) {
    sendBtn.disabled = false;
    return;
  }

  const wakeTimer = setTimeout(() => {
    typingDiv.textContent = "Waking up, one moment... \u{1F430}";
  }, 6000);

  const wakeTimer2 = setTimeout(() => {
    typingDiv.textContent = "Almost there, still waking up... \u{1F430}";
  }, 25000);

  try {
    const data = await ragFetchAnswer(question);

    typingDiv.remove();

    ragAddMessage(
      data.answer ?? "I couldn't find an answer just now.",
      "bot"
    );

  } catch (err) {
    typingDiv.remove();

    ragAddMessage(
      "Sorry, I couldn't reach the server (" +
      (err && err.message ? err.message : "network error") +
      "). Please try again in a minute.",
      "bot"
    );

    console.error(err);

  } finally {
    clearTimeout(wakeTimer);
    clearTimeout(wakeTimer2);
    sendBtn.disabled = false;
  }
}


// SUGGESTION CHIPS

const ragSuggestions = document.getElementById("rag-suggestions");

if (ragSuggestions) {
  ragSuggestions.addEventListener("click", function(e) {
    const chip = e.target.closest(".rag-chip");

    if (!chip) return;

    const question = chip.getAttribute("data-q");

    if (question) {
      ragSendMessage(question);
    }
  });
}
