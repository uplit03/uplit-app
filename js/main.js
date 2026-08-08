/* =================================================================
   UPLIT — main.js
   Sections: (1) hero typing effect  (2) service tab switcher + data
   (3) scroll reveal  (4) mobile nav  (5) header scroll state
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
  aiapps: {
    title: "AI-Integrated Apps",
    desc: "AI woven into real products — copilots, in-app assistants, and intelligent automation layered into dashboards and customer-facing apps you already run.",
    list: [
      "LLM-powered chat, search &amp; assistants",
      "AI features embedded in existing products",
      "Retrieval-augmented generation (RAG)",
      "Integration with leading LLM providers"
    ],
    tags: ["LLM APIs", "RAG", "Vector Search", "Streaming UI"],
    code:
`<span class="tok-com">// stream an AI response into the UI</span>
<span class="tok-kw">const</span> res = <span class="tok-kw">await</span> fetch(<span class="tok-str">"/api/ai/respond"</span>, {
  method: <span class="tok-str">"POST"</span>,
  body: <span class="tok-fn">JSON.stringify</span>({ prompt, context })
});
<span class="tok-kw">const</span> reader = res.body.getReader();
<span class="tok-kw">for await</span> (<span class="tok-kw">const</span> chunk <span class="tok-kw">of</span> reader) {
  ui.<span class="tok-fn">append</span>(chunk);
}`
  },
  genweb: {
    title: "Generative Web Experiences",
    desc: "Websites and web apps that use generative AI in the product itself — dynamic copy, personalized content, and pages that adapt to who's looking at them.",
    list: [
      "AI-generated &amp; personalized page content",
      "Dynamic, data-driven landing experiences",
      "AI-assisted design-to-code workflows",
      "Fast React / Next.js or framework-free builds"
    ],
    tags: ["Generative AI", "Personalization", "Next.js", "Edge Functions"],
    code:
`<span class="tok-com">// personalize hero copy per visitor</span>
<span class="tok-kw">export async function</span> <span class="tok-fn">getHeroCopy</span>(visitor) {
  <span class="tok-kw">const</span> { text } = <span class="tok-kw">await</span> generate({
    model: <span class="tok-str">"gpt-mini"</span>,
    input: buildPrompt(visitor)
  });
  <span class="tok-kw">return</span> text;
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
