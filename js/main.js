/* =================================================================
   UPLIT — main.js
   (1) hero typing effect  (2) service tab switcher + data
   (3) scroll reveal  (4) mobile nav  (5) header scroll state
   (6) logo fallback  (7) contact/demo modal
   ================================================================= */

/* ---------- 1. Hero typing effect ---------- */
const typeWords = [
  "AI-integrated products",
  "generative web experiences",
  "custom ML models",
  "agentic AI systems"
];
const typeTarget = document.getElementById('typeTarget');
let twi = 0, tci = 0, tDeleting = false;

function typeLoop() {
  if (!typeTarget) return;
  const current = typeWords[twi];
  if (!tDeleting) {
    tci++;
    typeTarget.textContent = current.slice(0, tci);
    if (tci === current.length) { tDeleting = true; setTimeout(typeLoop, 1700); return; }
  } else {
    tci--;
    typeTarget.textContent = current.slice(0, tci);
    if (tci === 0) { tDeleting = false; twi = (twi + 1) % typeWords.length; }
  }
  setTimeout(typeLoop, tDeleting ? 35 : 55);
}
typeLoop();

/* ---------- 2. Services data + tab switcher ---------- */
const services = {
  genai_tools: {
    title: "Generative AI with Tools",
    desc: "Generation backed by real tools — live data lookups, API calls, and retrieval — so answers aren't limited to what the model already knows.",
    list: [
      "LLM-powered chat, search &amp; content generation",
      "Function &amp; tool calling for live data",
      "Retrieval-augmented generation (RAG)",
      "Integration with leading LLM providers"
    ],
    tags: ["LLM APIs", "Function Calling", "RAG", "Vector Search"],
    code:
`<span class="tok-com">// generation with tool access</span>
<span class="tok-kw">const</span> res = <span class="tok-kw">await</span> client.<span class="tok-fn">generate</span>({
  prompt,
  tools: [searchTool, calcTool]
});
<span class="tok-kw">if</span> (res.tool_call) {
  <span class="tok-kw">const</span> result = <span class="tok-kw">await</span> <span class="tok-fn">run</span>(res.tool_call);
  <span class="tok-kw">return</span> continueWith(result);
}`
  },
  agentic: {
    title: "Agentic AI Systems",
    desc: "Multi-step AI agents that don't just answer — they act: chaining tools, making decisions, and carrying a workflow through to done.",
    list: [
      "Task-executing agents, not just chatbots",
      "Tool use, function calling &amp; orchestration",
      "Multi-agent workflows for complex tasks",
      "Human-in-the-loop guardrails where it matters"
    ],
    tags: ["Agent Orchestration", "Tool Use", "Workflow Automation"],
    code:
`<span class="tok-com">// simplified agent loop</span>
<span class="tok-kw">while</span> (!task.done) {
  <span class="tok-kw">const</span> step = <span class="tok-kw">await</span> agent.<span class="tok-fn">plan</span>(task);
  <span class="tok-kw">const</span> result = <span class="tok-kw">await</span> tools.<span class="tok-fn">run</span>(step);
  task.<span class="tok-fn">update</span>(result);
}`
  },
  mlmodels: {
    title: "ML Models &amp; Pipelines",
    desc: "Custom ML models — picking the right approach, training it, and getting it deployed inside your product. Not a notebook that never ships.",
    list: [
      "Model selection, fine-tuning &amp; evaluation",
      "Data pipelines for training &amp; inference",
      "API-first model deployment &amp; serving",
      "Recommendation, classification &amp; forecasting"
    ],
    tags: ["Python", "PyTorch", "Model Serving", "MLOps"],
    code:
`<span class="tok-com"># serve a trained model behind an API</span>
<span class="tok-kw">@app.post</span>(<span class="tok-str">"/predict"</span>)
<span class="tok-kw">def</span> <span class="tok-fn">predict</span>(payload: Input):
    x = preprocess(payload)
    y = model.predict(x)
    <span class="tok-kw">return</span> {<span class="tok-str">"result"</span>: y.tolist()}`
  },
  ai_web: {
    title: "AI in Web",
    desc: "AI built directly into websites and web apps — personalized content, embedded assistants, and interfaces that respond to who's looking at them.",
    list: [
      "AI features embedded in existing web products",
      "AI-generated &amp; personalized page content",
      "In-app copilots &amp; assistants",
      "Fast React / Next.js or framework-free builds"
    ],
    tags: ["Generative AI", "Personalization", "Next.js", "Streaming UI"],
    code:
`<span class="tok-com">// personalize hero copy per visitor</span>
<span class="tok-kw">export async function</span> <span class="tok-fn">getHeroCopy</span>(visitor) {
  <span class="tok-kw">const</span> { text } = <span class="tok-kw">await</span> generate({
    model: <span class="tok-str">"gpt-mini"</span>,
    input: buildPrompt(visitor)
  });
  <span class="tok-kw">return</span> text;
}`
  }
};

const serviceTabs = document.getElementById('serviceTabs');
const servicePanel = document.getElementById('servicePanel');
const panelTitle = document.getElementById('panelTitle');
const panelDesc = document.getElementById('panelDesc');
const panelList = document.getElementById('panelList');
const panelTags = document.getElementById('panelTags');
const codeBlock = document.getElementById('codeBlock');

function renderService(key) {
  const s = services[key];
  panelTitle.innerHTML = s.title;
  panelDesc.innerHTML = s.desc;
  panelList.innerHTML = s.list.map(item => `<li>${item}</li>`).join('');
  panelTags.innerHTML = s.tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('');
  codeBlock.innerHTML = s.code;
}

function switchService(key) {
  if (!servicePanel) return;
  servicePanel.classList.add('is-switching');
  setTimeout(() => {
    renderService(key);
    servicePanel.classList.remove('is-switching');
  }, 180);
}

if (serviceTabs) {
  serviceTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.service-tab');
    if (!btn) return;
    serviceTabs.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    switchService(btn.dataset.service);
  });
  renderService(serviceTabs.querySelector('.service-tab.active').dataset.service);
}

/* ---------- 3. Scroll reveal ---------- */
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

/* ---------- 4. Mobile nav ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ---------- 5. Header scroll state ---------- */
const header = document.querySelector('header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- 6. Logo fallback (if asset image fails to load) ---------- */
document.querySelectorAll('.brand-mark').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const fallback = img.nextElementSibling;
    if (fallback && fallback.classList.contains('brand-mark-fallback')) {
      fallback.style.display = 'flex';
    }
  }, { once: true });
});

/* ---------- 7. Contact / Demo modal ---------- */
const modalOverlay = document.getElementById('contactModalOverlay');
const modalClose = document.getElementById('modalClose');
const contactForm = document.getElementById('contactForm');
const demoTriggers = [
  document.getElementById('navDemoBtn'),
  document.getElementById('heroDemoBtn'),
  document.getElementById('ctaDemoBtn'),
  document.getElementById('navContactLink')
].filter(Boolean);

function openContactModal(e) {
  if (e) e.preventDefault();
  if (!modalOverlay) return;
  modalOverlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  const firstField = contactForm ? contactForm.querySelector('input,select,textarea') : null;
  if (firstField) firstField.focus();
}
function closeContactModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('is-open');
  document.body.style.overflow = '';
}

demoTriggers.forEach(btn => btn.addEventListener('click', openContactModal));
if (modalClose) modalClose.addEventListener('click', closeContactModal);
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeContactModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('is-open')) closeContactModal();
});

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm).entries());

    /* -----------------------------------------------------------------
       No backend yet, so this falls back to a pre-filled mailto for now.
       Once there's an API, swap this block for something like:

       await fetch('/api/contact', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(data)
       });

       The rest of the form (validation, data collection, open/close,
       reset) stays the same either way.
       ----------------------------------------------------------------- */
    const subject = encodeURIComponent(`Project inquiry via UPLIT site — ${data.interest || 'General'}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nInterested in: ${data.interest}\n\n${data.message}`);
    window.location.href = `mailto:uplitinfratech@gmail.com?subject=${subject}&body=${body}`;

    closeContactModal();
    contactForm.reset();
  });
}

/* ---------- 8. Orbit system parallax (desktop pointer only) ---------- */
const orbitSystem = document.getElementById('orbitSystem');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (orbitSystem && hasFinePointer && !prefersReducedMotion) {
  document.addEventListener('mousemove', (e) => {
    const rect = orbitSystem.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    orbitSystem.style.transform = `translate(${dx * 12}px, ${dy * 12}px)`;
  }, { passive: true });
}
