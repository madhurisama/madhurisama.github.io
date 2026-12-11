
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX=0,mouseY=0,followerX=0,followerY=0;
if (cursor && follower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mousemove',e=>{
    mouseX=e.clientX;mouseY=e.clientY;
    cursor.style.left=mouseX+'px';cursor.style.top=mouseY+'px';
  });
  document.addEventListener('mousedown',()=>cursor.classList.add('clicking'));
  document.addEventListener('mouseup',()=>cursor.classList.remove('clicking'));
  document.querySelectorAll('a,button,.project-card,.about-card,.cert-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>{follower.classList.add('hovering');cursor.style.opacity='0';});
    el.addEventListener('mouseleave',()=>{follower.classList.remove('hovering');cursor.style.opacity='1';});
  });
}
function animateFollower(){
  if (follower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    followerX+=(mouseX-followerX)*0.1;
    followerY+=(mouseY-followerY)*0.1;
    follower.style.left=followerX+'px';
    follower.style.top=followerY+'px';
    requestAnimationFrame(animateFollower);
  }
}
animateFollower();
 
const themeBtn=document.getElementById('theme-btn');
const savedTheme=localStorage.getItem('madhuri-portfolio-theme');
let isDark=savedTheme ? savedTheme==='dark' : true;
function applyTheme(){
  document.documentElement.setAttribute('data-theme',isDark?'dark':'light');
  themeBtn.textContent=isDark?'☀️':'🌙';
  themeBtn.setAttribute('aria-label',isDark?'Switch to light mode':'Switch to dark mode');
  themeBtn.setAttribute('title',isDark?'Switch to light mode':'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',isDark?'#101D32':'#F4F7EF');
}
applyTheme();
themeBtn.addEventListener('click',()=>{
  isDark=!isDark;
  localStorage.setItem('madhuri-portfolio-theme',isDark?'dark':'light');
  applyTheme();
});
 
const hamburger=document.getElementById('hamburger');
const mobileMenu=document.getElementById('mobile-menu');
hamburger.addEventListener('click',()=>{
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(l=>{
  l.addEventListener('click',()=>{
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});
 
const roles=['Data Scientist','Data Analyst','Frontend Developer','ML Enthusiast','Problem Solver'];
let ri=0,ci=0,deleting=false;
const typingEl=document.getElementById('typing-text');
function type(){
  const word=roles[ri];
  if(!deleting){
    typingEl.textContent=word.slice(0,ci+1);
    ci++;
    if(ci===word.length){setTimeout(()=>{deleting=true;type();},1800);return;}
  } else {
    typingEl.textContent=word.slice(0,ci-1);
    ci--;
    if(ci===0){deleting=false;ri=(ri+1)%roles.length;}
  }
  setTimeout(type,deleting?60:110);
}
type();
 
const particlesEl=document.getElementById('particles');
for(let i=0;i<25;i++){
  const p=document.createElement('div');
  p.className='particle';
  p.style.left=Math.random()*100+'%';
  p.style.animationDuration=(8+Math.random()*12)+'s';
  p.style.animationDelay=Math.random()*10+'s';
  p.style.width=p.style.height=(2+Math.random()*3)+'px';
  particlesEl.appendChild(p);
}
 
function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el=>{
    const target=+el.getAttribute('data-target');
    let current=0;
    const step=target/40;
    const timer=setInterval(()=>{
      current+=step;
      if(current>=target){current=target;clearInterval(timer);}
      el.textContent=Math.floor(current)+(target>10?'+':'');
    },40);
  });
}
setTimeout(animateCounters,500);
 
const skillObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar=>{
        bar.style.width=bar.getAttribute('data-width')+'%';
      });
    }
  });
},{threshold:0.3});
document.querySelectorAll('.skill-card').forEach(c=>skillObs.observe(c));
 
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter=btn.getAttribute('data-filter');
    document.querySelectorAll('.project-card').forEach(card=>{
      if(filter==='all'||card.getAttribute('data-category')===filter){
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});
 
const fadeObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.1});
document.querySelectorAll('.fade-in').forEach(el=>fadeObs.observe(el));
 
const sections=document.querySelectorAll('[id]');
window.addEventListener('scroll',()=>{
  let current='';
  sections.forEach(s=>{
    if(window.scrollY>=s.offsetTop-200)current=s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l=>{
    l.classList.remove('active');
    if(l.getAttribute('href')==='#'+current)l.classList.add('active');
  });
  const btt=document.getElementById('back-to-top');
  if(window.scrollY>500)btt.classList.add('visible');
  else btt.classList.remove('visible');
});
 
async function copyEmail(e){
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
    toast.textContent = copied ? 'Email copied to clipboard' : 'Copy failed — madhurisama89@gmail.com';
    toast.classList.add('show');
    clearTimeout(window.emailToastTimer);
    window.emailToastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
}


/* ---- Original portfolio and Shiro functionality retained ---- */

  // Change this to your deployed API URL once live (e.g. https://your-app.onrender.com/ask)
  const RAG_API_URL = "https://portfolio-rag-api-q7tj.onrender.com/ask";
 
  function ragToggleChat() {
    const panel = document.getElementById("rag-chat-panel");
    panel.classList.toggle("rag-open");
  }
 
 // Wake the free server as soon as the page loads
fetch("https://portfolio-rag-api-q7tj.onrender.com/", { mode: "no-cors" }).catch(() => {});

function ragFormat(text) {
  const esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/^\s*[\*\-]\s+/gm, "• ");
}

function ragAddMessage(text, sender) {
  const messages = document.getElementById("rag-messages");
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

async function ragFetchAnswer(question) {
  const MAX_ATTEMPTS = 6;
  let lastErr;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(RAG_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!response.ok) throw new Error("Server error " + response.status);
      return await response.json();
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      if (attempt < MAX_ATTEMPTS - 1) {
        await new Promise(r => setTimeout(r, 5000)); // server may still be waking up
      }
    }
  }
  throw lastErr;
}

async function ragSendMessage(override) {
  const input = document.getElementById("rag-input");
  const sendBtn = document.getElementById("rag-send-btn");
  const question = (typeof override === "string" ? override : input.value).trim();
  if (!question) return;

  ragAddMessage(question, "user");
  input.value = "";
  sendBtn.disabled = true;

  const typingDiv = ragAddMessage("Thinking...", "typing");
  const wakeTimer = setTimeout(() => {
    typingDiv.textContent = "Waking up, one moment... 🐰";
  }, 6000);
  const wakeTimer2 = setTimeout(() => {
    typingDiv.textContent = "Almost there, still waking up... 🐰";
  }, 25000);

  try {
    const data = await ragFetchAnswer(question);
    typingDiv.remove();
    ragAddMessage(data.answer, "bot");
  } catch (err) {
    typingDiv.remove();
    ragAddMessage("Sorry, I couldn't reach the server (" + (err && err.message ? err.message : "network error") + "). Please try again in a minute.", "bot");
    console.error(err);
  } finally {
    clearTimeout(wakeTimer);
    clearTimeout(wakeTimer2);
    sendBtn.disabled = false;
  }
}

// Suggestion chips (works on touch + desktop)
// Suggestion chips
document.getElementById("rag-suggestions").addEventListener("click", function (e) {
  const chip = e.target.closest(".rag-chip");

  if (!chip) return;

  const question = chip.getAttribute("data-q");

  if (!question) return;

  ragSendMessage(question);
});
