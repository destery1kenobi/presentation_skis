/* ============================================================
   POWER UP YOUR PRESENTATION — app.js
   Handles: scaling, navigation, keyboard, timers, notes, help,
   progress dots, stat counters, and staggered content reveals
   ============================================================ */

(function () {
  'use strict';

  let current = 0;

  function reorderSlidesForFlow (container) {
    const autopsyActivity = document.getElementById('s13');
    const autopsyExample = document.getElementById('s-bad');
    if (container && autopsyActivity && autopsyExample) {
      container.insertBefore(autopsyActivity, autopsyExample);
    }
  }

  const NOTES_BY_ID = {
  "s1": "Welcome the group warmly. Before anything else, ask: 'What's the worst presentation you've ever sat through?' 30-second pair share. Let the energy in. This session is built on shared pain and shared solutions.",
  "s2": "Walk through the four sections. Set expectations: every activity is timed, you demo first. Encourage them to have their tool of choice open. The day has a rhythm — learn, try, discuss, repeat. Let them know the session is built for doers, not observers.",
  "s3": "Build shared empathy. Show of hands: who has given a presentation in the last month? Who felt confident? The NASA Challenger story is the dramatic anchor — design can literally cost lives when communication fails.",
  "s4": "DEMO MOMENT: flash a dense, ugly slide for exactly 5 seconds, then advance. Ask: 'What did you see? What did you miss? What did you feel?' This is the 5-second test in action. Demo the squint test live on a volunteer's open slide.",
  "s5": "Brief transition: 'We're going to CARP all over your slides. In a very good way.' Quick show of hands: who knows CARP already? Gauge where the room is before you proceed.",
  "s6": "Quick poll: who's heard of CARP? Who uses it consistently? CARP was popularized by Robin Williams (not the comedian) in The Non-Designer's Design Book (Peachpit Press, 1994). These four principles govern 90% of all visual design decisions.",
  "s7": "DEMO: Open a bad slide from your examples folder and identify the contrast failures out loud. Mention WCAG AA = 4.5:1 ratio. Coolors.co has a free contrast checker. The biggest contrast mistake: two shades of gray that look 'similar enough.'",
  "s8": "DEMO: Use the align tool in PPT or Canva — show what 'Align to Slide' does. Alignment is the #1 signal of 'did a designer touch this?' The answer is always visible in the final output.",
  "s9": "This is the brand coherence principle. Open a deck where every slide looks different — mismatched fonts, random colors, different icon styles. THAT IS the problem. Repetition is what separates a deck from a pile of slides.",
  "s10": "Do the bounding box exercise live. Look at a dense slide and draw imaginary boxes around what should be grouped. White space is not empty. White space is a design decision. It's the most underused tool in most people's decks.",

  "s10a": "This is where color stops being decoration and starts being strategy. Keep it practical: blue is trust and calm, red is urgency and danger. Then make the point that harmony matters more than memorizing meaning. One primary color, one accent color, clear roles.",
  "s10b": "Keep this to 5 minutes. Push them toward intention: what feeling are their default colors actually creating? Ask one table to share a color they use now and whether it is helping or hurting the message.",
  "s10c": "This is a fast palette lab. They are not designing a full brand system. They are choosing one primary color, one accent, and assigning jobs. Circulate and ask: which color is doing the heavy lifting, and which one is reserved for emphasis?",
  "s11": "This is the setup for Activity 1A. Give them 30 seconds to absorb both versions before releasing them to the activity. Ask: 'Which CARP principle would make the single biggest difference on the bad slide?'",
  "s12": "The billboard test is the key mental model. Reference Edward Tufte's data-ink ratio for the data nerds. Train them to see cutting as a design decision, not a loss of information. The speaker carries the detail. The slide carries the headline.",
  "s-bad": "BAD SLIDE DEMO — Give them 30–45 seconds to just look at it before advancing. Ask: 'What do you feel when you look at this slide?' Then: 'What do you notice first — and is that actually the most important thing?' Let them react before any diagnosis. This is the slide they'll autopsy. Images: Photos by fauxels via Pexels (pexels.com/photo/3183183 and pexels.com/photo/3184292).",
  "s-debrief": "DEBRIEF SLIDE — Tell them to hover over each highlighted zone to reveal the violation. Walk through all 6 zones together. Ask after each: 'Have you seen this in something you've built or sat through?' The goal is recognition, not shame. Violations: 1) Title — Contrast (busy bg) + Repetition (two fonts in three lines). 2) Left column — Alignment (random offset) + Proximity (header equidistant). 3) Right column — Repetition (third font) + Alignment (different x) + Proximity (unrelated topics, same spacing). 4) Floating stats — Contrast (color clash) + Alignment (random position) + Proximity (belongs to neither section). 5) Corner image — Proximity (orphaned caption) + Repetition (rotated, unique treatment). 6) Footer — Alignment (three anchor points) + Repetition (three fonts in one strip).",
  "s13": "DEMO FIRST before releasing. Diagnose the example slide yourself out loud: 'I'm looking for Contrast first... then Alignment... Repetition... Proximity.' Model the diagnostic process. Circulate during the 8 minutes.",
  "s14": "Facilitate: call on 2-3 tables to share their main finding. The most common answer is usually Contrast or Proximity. Try to surface: is it a knowledge gap or a tool gap? Most violations happen because no one ever showed them the framework.",
  "s15": "Transition: 'Now that we have the design foundation, let's talk about the most misused element in every presentation — the image. A picture is worth a thousand words. Unless it's a stock photo of people in a meeting.'",
  "s16": "Dual Coding Theory (Allan Paivio, 1971): words + images create two separate memory traces, improving recall significantly. This isn't a preference — it's cognitive science. These numbers are why instructional designers fight for visual budget.",
  "s17": "PEQR is the framework for this session. Run through it on an example image live — show a generic stock photo, then run it through PEQR. Then show a better alternative. The key question: 'Is this image here to decorate or to communicate?'",
  "s18": "DEMO: Do a quick live image search on Unsplash (30 seconds), then show Canva Magic Media generation (30 seconds), then hold up your phone and take a photo of the room (10 seconds). Three paths, three times, live.",
  "s19": "Safe space moment: 'Who has used a watermarked image in a presentation? We're not here to judge. We're here to fix it.' The image-as-background issue is pervasive. Both Contrast and image principles collide here.",
  "s20": "DEMO: PPT → View → Grayscale. Do it right now on screen. Does your slide still work? If not — you've found an accessibility problem AND a design problem. They're usually the same problem.",
  "s21": "DEMO ALL THREE PATHS first — 90 seconds each: 1) Search Unsplash 2) Open Canva Magic Media and type a prompt 3) Hold up your phone and take a photo of the room. Show speed. Then release. During the 10 minutes, note what choices participants make.",
  "s22": "This discussion can get lively. Some organizations have strict AI image policies; others have none. Be prepared for 'we can't use AI images at all.' Validate that. The real question is about authenticity and trust.",
  "s23": "'This is the section where either everything clicks or where you get a little worried about your job. Both are valid. Let's talk about what AI can actually do — and more importantly, what it can't.'",
  "s24": "Read the Chung quote and let it land. Frame this as a permission slip: using AI isn't cheating. It's smart. Your job as a designer or L&D pro isn't gone — it's elevated. You now need more judgment, not less.",
  "s25": "DEMO: Open PPT, click Designer on any slide with content. Then try: Insert → New Slide → Copilot → 'Create a 5-slide overview on [your topic].' Show the raw output. It will look generic. That's the honest take — it gives you a starting point.",
  "s26": "DEMO: Open Canva → Create → Presentation → Use Magic Design. Type a topic. Show the raw output — usually better than PPT Copilot out of the box. Then click Magic Media and generate an image with a prompt.",
  "s27": "KEY DEMO: Open gemini.google.com → Canvas mode → paste the session description → type 'create a presentation' → watch. This is the most impressive live demo in this section. Gemini 3 Pro (March 2026) produces noticeably better output than earlier versions.",
  "s28": "THIS IS THE KEY SLIDE FOR THIS AUDIENCE. NotebookLM is made for educators and L&D. Demo: notebooklm.google.com → new notebook → upload 2-3 documents → Studio tab → Slide Deck. Show the difference between 'Detailed' and 'TED-style' slides.",
  "s29": "Quick landscape overview. If time allows, demo Gamma live: gamma.app → New → AI → type one sentence → watch it generate. Ask: 'Who has used any of these? What was your experience?' One new tool this week — that's the homework.",
  "s30": "This is the cheat sheet. Tell them to screenshot this. When asked 'which tool should I use?' the answer is: 'What are you trying to do, and what do you already have?' Encourage one new tool before next week.",
  "s31": "The Keeler quote is critical: AI is not inherently trained on learning design principles. It doesn't know your learners. It doesn't know what needs to change. YOU do. That's the differentiator. AI raises the floor. You raise the ceiling.",
  "s32": "They have 12 minutes. Circulate and observe. Note interesting prompts or surprising outputs to share during the debrief. Ask people what tool they chose and why — this is great debrief material. The key question: 'What did you have to change?'",
  "s33": "This discussion often surfaces institutional AI policy questions. Be ready with 'that's a great question for your team's leadership.' The more interesting question: where is the resistance coming from? Quality, ethics, job security, or the unknown?",
  "s34": "Energy reset. Good moment for a brief stretch break. 'We've covered design, images, and tools. Now we stack them. This is where everything becomes a workflow you can actually use.'",
  "s35": "Draw this on a whiteboard if you can — the physical act of stacking the layers makes the metaphor stick. Most people use only one layer. All three = the professional standard for 2025 and beyond.",
  "s36": "The Jobs example lands every time. Ask: 'What made it work?' Answer: a clear narrative arc, visual restraint, and one idea per slide. He held the iPhone in his pocket for 90 minutes before revealing it. THAT is story structure.",
  "s37": "Read through it slowly. Pause at each step. Ask: 'Which of these do you currently skip?' Most people skip Step 1 (they jump straight to slides) and Step 5 (they never rehearse). Both are where presentations fail.",
  "s38": "This is the capstone. Narrate your OWN decisions for the first 3 minutes — out loud, on screen. 'I'm starting with the story... I'm going to AI-generate a structure... I'm applying Contrast first because...' Then release.",
  "s39": "Read these slowly. Pause after each one. Ask: which one surprised you? Which one will you use first? Which one are you still skeptical of? Get responses before moving to the commit card.",
  "s40": "Give them 2 full minutes to write. Resist the urge to talk. This is the transfer moment. After writing, invite a popcorn share: 'Who wants to share ONE of their three?' You'll usually get enthusiastic responses.",
  "s41": "No notes for this slide.",
  "s20a": "Give them 6 minutes. Have them run three checks on one real slide: grayscale, alt text, and contrast. Ask them to fix the first failure they find before time ends. The point is speed and habit, not perfection.",
  "s30a": "This is the create sprint. Have them use one AI tool to generate a 3-slide starter deck from a real topic. Tell them to stay rough and fast. The win here is getting a usable first draft, not making it pretty yet.",
  "s31a": "Now they shift from generation to judgment. Have them modify the AI output using CARP, PEQR, and audience fit. Ask: what did the AI get wrong, what did you cut, and what did you rewrite? That is the real skill.",
  "s36a": "Keep this one tight. They should write a one-sentence story spine before touching the next slide. If they cannot say the audience shift in one sentence, the presentation is still not clear enough."
};

  const pres         = document.getElementById('pres');
  reorderSlidesForFlow(pres);
  const slides       = Array.from(document.querySelectorAll('.s'));
  const TOTAL        = slides.length;
  const sectionBreaks = {
    design: slides.findIndex(slide => slide.id === 's5'),
    images: slides.findIndex(slide => slide.id === 's15'),
    ai: slides.findIndex(slide => slide.id === 's23'),
    wrap: slides.findIndex(slide => slide.id === 's34')
  };
  const counter      = document.getElementById('slide-counter');
  const progBar      = document.getElementById('prog-bar');
  const notesPanel   = document.getElementById('notes');
  const notesContent = document.getElementById('notes-content');
  const notesToggle  = document.getElementById('notes-toggle');
  const helpModal    = document.getElementById('help');
  const dotTrack     = document.getElementById('dot-track');

  const SECTION_META = {
    intro:  { label: 'Intro',               color: 'var(--cream-dark)' },
    design: { label: 'Design Principles',   color: 'var(--terra)' },
    images: { label: 'Images',              color: 'var(--teal)' },
    ai:     { label: 'AI Tools',            color: 'var(--plum)' },
    wrap:   { label: 'Putting It Together', color: 'var(--gold)' }
  };

  const NOTE_OVERRIDES = {
    s13: "DEMO FIRST before releasing. Explain that this slide sets the lens. Then advance to the example and tell them to diagnose it using Contrast, Alignment, Repetition, and Proximity in that order. Circulate during the 8 minutes.",
    's-bad': "BAD SLIDE DEMO — Give them 30–45 seconds to just look at it before advancing. Ask: 'What do you feel when you look at this slide?' Then: 'What do you notice first — and is that actually the most important thing?' Let them react before any diagnosis. This is the slide they'll autopsy. Images: Photos by fauxels via Pexels (pexels.com/photo/3183183 and pexels.com/photo/3184292).",
    's-debrief': "DEBRIEF SLIDE — Tell them to hover over each highlighted zone to reveal the violation. Walk through all 6 zones together. Ask after each: 'Have you seen this in something you've built or sat through?' The goal is recognition, not shame. Violations: 1) Title — Contrast (busy bg) + Repetition (two fonts in three lines). 2) Left column — Alignment (random offset) + Proximity (header equidistant). 3) Right column — Repetition (third font) + Alignment (different x) + Proximity (unrelated topics, same spacing). 4) Floating stats — Contrast (color clash) + Alignment (random position) + Proximity (belongs to neither section). 5) Corner image — Proximity (orphaned caption) + Repetition (rotated, unique treatment). 6) Footer — Alignment (three anchor points) + Repetition (three fonts in one strip)."
  };

  const revealSelectors = [
    '.cover-eyebrow', '.cover-title', '.cover-sub', '.cover-meta > span', '.cover-deco .deco-r',
    '.brk-num', '.brk-line', '.brk-title', '.brk-sub',
    '.act-head', '.act-steps > li', '.act-ext',
    '.disc-lbl', '.disc-q', '.disc-list > li', '.disc-time',
    '.badge', '.h2', '.quote', '.hbox',
    '.two-col > div', '.card-grid > *', '.agenda-grid > *', '.stat-grid > *', '.carp-grid > *', '.peqr-grid > *',
    '.tool-rows > *', '.wf > *', '.tks > *', '.cc-grid > *', '.res-cols > *', '.layers > *', '.ctbl', '.sm', '.ex-box',
    '.ul-dot > li', '.ul-check > li', '.ul-x > li',
    '.color-psych-grid > *', '.mini-scheme-row > *', '.wheel-link-row > *', '.type-scale-row > *', '.choice-chip-row > *'
  ].join(', ');

  function scalePresentation () {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const scale = Math.min(W / 1600, H / 900);
    pres.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function getSectionKey (index) {
    if (index < sectionBreaks.design) return 'intro';
    if (index < sectionBreaks.images) return 'design';
    if (index < sectionBreaks.ai) return 'images';
    if (index < sectionBreaks.wrap) return 'ai';
    return 'wrap';
  }

  function getSlideLabel (slide, index) {
    const label = slide.getAttribute('aria-label');
    const title = slide.querySelector('.h2, .cover-title, .brk-title, .act-title, .disc-q');
    return (label || (title ? title.textContent.trim().replace(/\s+/g, ' ') : `Slide ${index + 1}`)).slice(0, 90);
  }

  function prepareRevealItems (slide) {
    const items = Array.from(slide.querySelectorAll(revealSelectors));
    items.forEach(el => el.classList.add('reveal-item'));
  }

  function resetSlideEffects (slide) {
    if (!slide) return;
    slide.classList.remove('reveal-ready', 'reveal-visible');
    slide.querySelectorAll('.stat-big[data-counter-target]').forEach(el => {
      if (el._counterRAF) cancelAnimationFrame(el._counterRAF);
      if (el._counterTimer) clearTimeout(el._counterTimer);
      el.textContent = el.dataset.counterOriginal || el.textContent;
    });
  }

  function runSlideEffects (slide) {
    if (!slide) return;

    const items = Array.from(slide.querySelectorAll('.reveal-item'));
    items.forEach((el, idx) => {
      const delay = Math.min(idx, 18) * 70;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });

    slide.classList.add('reveal-ready');
    requestAnimationFrame(() => slide.classList.add('reveal-visible'));

    animateSlideCounters(slide);
  }

  function parseCounter (text) {
    const match = text.match(/^([^\d-]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!match) return null;
    const [, prefix, raw, suffix] = match;
    const decimals = (raw.split('.')[1] || '').length;
    return { prefix, value: Number(raw.replace(/,/g, '')), suffix, decimals };
  }

  function formatCounterValue (el, value) {
    const prefix = el.dataset.counterPrefix || '';
    const suffix = el.dataset.counterSuffix || '';
    const decimals = Number(el.dataset.counterDecimals || 0);
    let formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

    if (!suffix.toLowerCase().startsWith('k') && !formatted.includes('.') && Number(formatted) >= 1000) {
      formatted = Number(formatted).toLocaleString();
    }

    return `${prefix}${formatted}${suffix}`;
  }

  function prepareCounters () {
    document.querySelectorAll('.stat-big').forEach(el => {
      const parsed = parseCounter(el.textContent.trim());
      if (!parsed) return;
      el.dataset.counterTarget = String(parsed.value);
      el.dataset.counterPrefix = parsed.prefix;
      el.dataset.counterSuffix = parsed.suffix;
      el.dataset.counterDecimals = String(parsed.decimals);
      el.dataset.counterOriginal = el.textContent.trim();
    });
  }

  function animateCounter (el, delay = 0) {
    const target = Number(el.dataset.counterTarget || 0);
    if (!Number.isFinite(target)) return;

    if (el._counterRAF) cancelAnimationFrame(el._counterRAF);
    if (el._counterTimer) clearTimeout(el._counterTimer);

    el.textContent = formatCounterValue(el, 0);

    el._counterTimer = setTimeout(() => {
      const duration = Math.max(850, Math.min(1700, 850 + target * 9));
      const start = performance.now();

      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = formatCounterValue(el, value);

        if (progress < 1) {
          el._counterRAF = requestAnimationFrame(tick);
        } else {
          el.textContent = el.dataset.counterOriginal;
        }
      };

      el._counterRAF = requestAnimationFrame(tick);
    }, delay);
  }

  function animateSlideCounters (slide) {
    Array.from(slide.querySelectorAll('.stat-big[data-counter-target]')).forEach((el, idx) => {
      animateCounter(el, 180 + idx * 140);
    });
  }

  function buildProgressDots () {
    dotTrack.innerHTML = '';

    slides.forEach((slide, index) => {
      const dot = document.createElement('button');
      const section = getSectionKey(index);
      const nextSection = getSectionKey(index + 1);
      dot.type = 'button';
      dot.className = `prog-dot is-${section}` + (section !== nextSection ? ' boundary' : '');
      dot.dataset.index = String(index);
      dot.dataset.section = section;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', 'false');
      dot.setAttribute('aria-label', `Go to slide ${index + 1}: ${getSlideLabel(slide, index)}`);
      dot.setAttribute('title', `${index + 1}. ${getSlideLabel(slide, index)} · ${SECTION_META[section].label}`);
      dot.addEventListener('click', () => goTo(index));
      dotTrack.appendChild(dot);
    });
  }

  function updateProgressDots () {
    const dots = Array.from(dotTrack.querySelectorAll('.prog-dot'));
    dots.forEach((dot, index) => {
      const active = index === current;
      dot.classList.toggle('active', active);
      dot.classList.toggle('visited', index < current);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      dot.tabIndex = active ? 0 : -1;
    });
  }

  function updateUI () {
    counter.textContent = `${current + 1} / ${TOTAL}`;
    counter.setAttribute('aria-label', `Slide ${current + 1} of ${TOTAL}`);

    const pct = ((current + 1) / TOTAL) * 100;
    progBar.style.width = `${pct}%`;
    progBar.setAttribute('aria-valuenow', String(current + 1));
    progBar.setAttribute('aria-valuemax', String(TOTAL));

    const slideId = slides[current] ? slides[current].id : '';
    const note = NOTE_OVERRIDES[slideId] || NOTES_BY_ID[slideId] || 'No notes for this slide.';
    notesContent.innerHTML = note
      .split('\n')
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => `<p>${p}</p>`)
      .join('');

    updateProgressDots();
  }

  function refreshSlideWatermarks () {
    slides.forEach((slide, index) => {
      const watermark = slide.querySelector('.slide-num-watermark');
      if (watermark) watermark.textContent = String(index + 1).padStart(2, '0');
    });
  }

  function goTo (index) {
    if (index < 0 || index >= TOTAL || index === current) return;

    const prev = slides[current];
    const next = slides[index];

    resetSlideEffects(prev);
    prev.classList.remove('active');
    prev.classList.add('exit');
    setTimeout(() => prev.classList.remove('exit'), 420);

    next.classList.add('active');
    current = index;
    updateUI();
    runSlideEffects(next);
  }

  function nextSlide () { goTo(current + 1); }
  function prevSlide () { goTo(current - 1); }

  window.nextSlide = nextSlide;
  window.prevSlide = prevSlide;

  document.addEventListener('keydown', e => {
    if (helpModal.classList.contains('open')) {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'h') closeHelp();
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
      case ' ':
        e.preventDefault(); nextSlide(); break;
      case 'ArrowLeft':
        e.preventDefault(); prevSlide(); break;
      case 'n':
      case 'N':
        toggleNotes(); break;
      case 'h':
      case 'H':
      case '?':
        openHelp(); break;
      case 'Escape':
        if (notesPanel.classList.contains('open')) toggleNotes();
        break;
      case 'Home':
        e.preventDefault(); goTo(0); break;
      case 'End':
        e.preventDefault(); goTo(TOTAL - 1); break;
    }
  });

  let touchStartX = 0;
  document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { dx < 0 ? nextSlide() : prevSlide(); }
  }, { passive: true });

  function toggleNotes () {
    const open = notesPanel.classList.toggle('open');
    notesToggle.setAttribute('aria-expanded', String(open));
    notesToggle.textContent = open ? '✕ Close' : '📋 Notes';
  }
  window.toggleNotes = toggleNotes;

  function openHelp ()  { helpModal.classList.add('open'); }
  function closeHelp () { helpModal.classList.remove('open'); }
  window.closeHelp = closeHelp;

  helpModal.addEventListener('click', e => {
    if (e.target === helpModal) closeHelp();
  });

  const timerState = new WeakMap();

  function getTimerWrap (btn) {
    return btn.closest('.timer-wrap');
  }

  function formatTime (seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

function playOneMinuteChime () {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window._pwAudioCtx) window._pwAudioCtx = new AudioCtx();
    const ctx = window._pwAudioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    const notes = [880, 1174.66, 1567.98];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.18 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.18 + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.18);
      osc.stop(now + idx * 0.18 + 0.18);
    });
  } catch (err) {
    console.warn('Unable to play timer cue.', err);
  }
}

window.timerCueToggle = function (btn) {
  const wrap = getTimerWrap(btn);
  let state = timerState.get(wrap);
  const numEl = wrap.querySelector('.timer-num');
  if (!state) {
    const duration = parseInt(numEl.getAttribute('data-seconds'), 10);
    state = { remaining: duration, running: false, interval: null, cueEnabled: false, warned: false };
    timerState.set(wrap, state);
  }
  state.cueEnabled = !state.cueEnabled;
  btn.classList.toggle('on', state.cueEnabled);
  btn.setAttribute('aria-pressed', state.cueEnabled ? 'true' : 'false');
  btn.textContent = state.cueEnabled ? '🔔 Cue on' : '🔔 1-min cue';
};


  function timerTick (wrap) {
    const state = timerState.get(wrap);
    if (!state || !state.running) return;

    state.remaining--;

    const numEl    = wrap.querySelector('.timer-num');
    const ringEl   = wrap.querySelector('.ring-fg');
    const total    = parseFloat(ringEl.getAttribute('data-total'));
    const duration = parseInt(numEl.getAttribute('data-seconds'), 10);

    numEl.textContent = formatTime(state.remaining);

    const offset = total - (state.remaining / duration) * total;
    ringEl.style.strokeDashoffset = offset;

    if (state.cueEnabled && !state.warned && state.remaining === 60) {
      state.warned = true;
      wrap.querySelector('.tbt.cue')?.classList.add('warn');
      playOneMinuteChime();
    }

    if (state.remaining <= 0) {
      state.running = false;
      clearInterval(state.interval);
      numEl.textContent = 'Done!';
      ringEl.style.stroke = '#FFD700';
      const startBtn = wrap.querySelector('.tbt');
      if (startBtn) {
        startBtn.textContent = '✓ Done';
        startBtn.classList.add('done');
        startBtn.classList.remove('run');
      }
      wrap.querySelector('.tbt.cue')?.classList.remove('warn');
    } else {
      state.interval = setTimeout(() => timerTick(wrap), 1000);
    }
  }

  window.timerToggle = function (btn) {
    const wrap  = getTimerWrap(btn);
    let state   = timerState.get(wrap);
    const numEl = wrap.querySelector('.timer-num');

    if (!state) {
      const duration = parseInt(numEl.getAttribute('data-seconds'), 10);
      state = { remaining: duration, running: false, interval: null, cueEnabled: false, warned: false };
      timerState.set(wrap, state);
    }

    if (state.remaining <= 0) return;

    if (state.running) {
      state.running = false;
      clearTimeout(state.interval);
      btn.textContent = '▶ Resume';
      btn.classList.remove('run');
    } else {
      state.running = true;
      if (state.remaining > 60) state.warned = false;
      btn.textContent = '⏸ Pause';
      btn.classList.add('run');
      timerTick(wrap);
    }
  };

  window.timerReset = function (btn) {
    const wrap    = getTimerWrap(btn);
    const numEl   = wrap.querySelector('.timer-num');
    const ringEl  = wrap.querySelector('.ring-fg');
    const startBtn = wrap.querySelector('.tbt:not([onclick*="Reset"])');

    let state = timerState.get(wrap);
    if (state) {
      state.running = false;
      clearTimeout(state.interval);
    }

    const duration = parseInt(numEl.getAttribute('data-seconds'), 10);
    numEl.textContent = formatTime(duration);
    ringEl.style.strokeDashoffset = '0';
    ringEl.style.stroke = '#fff';

    const cueBtn = wrap.querySelector('.tbt.cue');
    const cueEnabled = cueBtn ? cueBtn.classList.contains('on') : false;
    if (cueBtn) cueBtn.classList.remove('warn');
    timerState.set(wrap, { remaining: duration, running: false, interval: null, cueEnabled, warned: false });

    if (startBtn) {
      startBtn.textContent = '▶ Start';
      startBtn.classList.remove('run', 'done');
    }
  };

  window.addEventListener('resize', scalePresentation);



function initBeforeAfterToggle () {
  document.querySelectorAll('[data-before-after]').forEach(btn => {
    btn.addEventListener('click', () => {
      const stage = document.getElementById(btn.getAttribute('aria-controls'));
      if (!stage) return;
      const nextView = stage.dataset.view === 'before' ? 'after' : 'before';
      stage.dataset.view = nextView;
      const isAfter = nextView === 'after';
      btn.setAttribute('aria-pressed', isAfter ? 'true' : 'false');
      btn.textContent = isAfter ? 'Show Before' : 'Show After';
    });
  });
}

function autoGrowCommitField (el) {
  el.style.height = 'auto';
  el.style.height = Math.max(138, el.scrollHeight) + 'px';
}

function initCommitCard () {
  document.querySelectorAll('[data-commit-field]').forEach(field => {
    const key = `pw-commit-${field.dataset.commitField}`;
    const saved = localStorage.getItem(key);
    if (saved) field.value = saved;
    autoGrowCommitField(field);
    field.addEventListener('input', () => {
      localStorage.setItem(key, field.value);
      autoGrowCommitField(field);
    });
  });
}

  current = Math.max(0, slides.findIndex(slide => slide.classList.contains('active')));
  if (!slides[current].classList.contains('active')) slides[current].classList.add('active');

  slides.forEach((slide, index) => {
    slide.dataset.index = String(index);
    slide.dataset.section = getSectionKey(index);
    prepareRevealItems(slide);
  });

  refreshSlideWatermarks();
  prepareCounters();
  buildProgressDots();
  initBeforeAfterToggle();
  initCommitCard();
  scalePresentation();
  updateUI();
  runSlideEffects(slides[current]);

  console.log('%c Power Up Your Presentation — Quick Wins Loaded ✓', 'background:#C44B2B;color:#fff;padding:4px 12px;border-radius:4px;font-weight:700');
  console.log(`%c ${TOTAL} slides ready. Progress dots, counters, and staggered reveals are live.`, 'color:#B8956A');

})();
