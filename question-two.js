/* Challenge 2: client's specification script in the shared Question 1 shell. */
(() => {
  'use strict';
  const SOURCE = 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.48%2866%29.pdf';
  const INTRO = 'You have just received a lifebuoy. Before accepting it as ready for service, you need to check its specifications.';
  const QUESTION = 'What is the standard weight of an Approved Lifebuoy?';
  const CORRECT = 'Correct! A lifebuoy is lifesaving equipment—not a swimming aid. Its construction, buoyancy, dimensions and performance must meet the applicable LSA Code requirements.';
  const OPTIONS = [
    ['A', 'Standard lifebuoy ≥ 2.5 kg; combined quick-release light/smoke unit lifebuoy ≥ 4 kg.'],
    ['B', 'All lifebuoys ≥ 2.0 kg'],
    ['C', 'Lifebuoys on Main Deck ≥ 3.0 kg and those on Accommodation Decks ≥ 2.0 kg'],
    ['D', 'Standard lifebuoy ≥ 4 kg; combined quick-release light/smoke unit lifebuoy ≥ 6 kg']
  ];
  const STEPS = [
    { key:'dimensions', title:'Check both diameters.', label:'Dimensions', metric:'≤ 800 mm / ≥ 400 mm',
      text:'The outer diameter must be no more than 800 mm. The inner opening must be at least 400 mm.',
      note:'Check the outside edge and the clear inner opening separately.', ref:'LSA Code 2.1.1.1' },
    { key:'mass', title:'The right mass for the job.', label:'Mass', metric:'≥ 2.5 kg / ≥ 4 kg',
      text:'A standard lifebuoy must weigh at least 2.5 kg. A lifebuoy used with a combined quick-release light/smoke unit must weigh at least 4 kg.',
      note:'The lifebuoy must also have sufficient mass to operate its approved quick-release arrangement.', ref:'LSA Code 2.1.1.4 & 2.1.1.7 · MED/1.1' },
    { key:'buoyancy', title:'Built to stay buoyant.', label:'Buoyancy', metric:'14.5 kg · 24 hours',
      text:'The lifebuoy must support at least 14.5 kg of iron in fresh water for 24 hours. Its material must be inherently buoyant.',
      note:'No loose or granulated filling, and no air chambers that depend on inflation. The iron mass is a test load, not a person’s weight limit.', ref:'LSA Code 2.1.1.2–3' },
    { key:'visibility', title:'Easy to spot. Day or night.', label:'Visibility', metric:'Orange + reflective tape',
      text:'International orange and retro-reflective tape make the lifebuoy easier to locate. The tape returns light towards its source.',
      note:'Switch the illustration to see the tape under a searchlight. Retro-reflective tape does not emit its own light.', ref:'LSA Code 1.2.2.6–7' },
    { key:'fire', title:'Resist brief flame exposure.', label:'Fire resistance', metric:'2 seconds',
      text:'After being completely engulfed in flame for 2 seconds, the lifebuoy must not continue to burn or melt.',
      note:'This is an approval test requirement; the illustration shows exposure followed by the required outcome.', ref:'LSA Code 2.1.1.5' },
    { key:'drop', title:'Survive the drop into water.', label:'Drop test', metric:'30 m or stowage height',
      text:'The lifebuoy must withstand a drop into water from its stowage height above the waterline in the lightest seagoing condition, or 30 m—whichever is greater.',
      note:'Its operating capability and the operation of attached components must remain intact.', ref:'LSA Code 2.1.1.6' },
    { key:'grabline', title:'Four secure, equal loops.', label:'Grab line', metric:'≥ 9.5 mm · ≥ 4 × D',
      text:'The grab line must be at least 9.5 mm in diameter and at least four times the lifebuoy’s outer diameter in length. Secure it at four equidistant points to form four equal loops.',
      note:'For an 800 mm outer diameter: minimum grab-line length = 4 × 800 mm = 3.2 m.', ref:'LSA Code 2.1.1.8' },
    { key:'recap', title:'Specifications checked.', label:'Recap', metric:'Seven checks. One ready lifebuoy.',
      text:'Dimensions, mass, buoyancy, visibility, fire resistance, drop performance and the grab line all matter before accepting a lifebuoy as ready for service.',
      note:'Next: check which attachments belong on which lifebuoys.', ref:'LSA Code · Physical and construction specifications' }
  ];
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function buoy(x, y, r = 80, rope = true, bright = false) {
    if (window.ClaudeFixes && window.ClaudeFixes.buoy3d) return window.ClaudeFixes.buoy3d(x, y, r, rope, bright);
    return `<g transform="translate(${x} ${y})">${rope ? `<circle r="${r+16}" fill="none" stroke="#b6a07c" stroke-width="5"/>` : ''}
      <circle r="${r*.75}" fill="none" stroke="#ce4d14" stroke-width="${r*.5+3}"/>
      <circle r="${r*.75}" fill="none" stroke="#fa7b2c" stroke-width="${r*.5}"/>
      <circle r="${r*.75}" fill="none" stroke="${bright?'#ffffff':'#f5f4e9'}" stroke-width="${r*.5+1}" stroke-dasharray="${r*.28} ${r*.898}" transform="rotate(-11)"/>
      ${rope ? [0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0 ${-r+4}v-25" stroke="#b6a07c" stroke-width="7"/><path d="M-3 ${-r+4}v-25" stroke="#efe1bc" stroke-width="2"/></g>`).join('') : ''}</g>`;
  }
  function svg(content, label, dark = false) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 370" role="img" aria-label="${esc(label)}" class="q2-diagram">
      <defs><linearGradient id="q2-water" x2="0" y2="1"><stop stop-color="#a7daf3"/><stop offset="1" stop-color="#4f9cc9"/></linearGradient><marker id="q2-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse"><path d="M7 3.5 0 0v7Z" fill="#18628c"/></marker></defs>
      <rect width="600" height="370" rx="14" fill="${dark?'#112d49':'#edf7fd'}"/>
      <g font-family="Segoe UI,Arial,sans-serif" fill="${dark?'#e9f5ff':'#173c59'}">${content}</g></svg>`;
  }
  function diagram(key, { night = false, height = 20 } = {}) {
    switch(key) {
      case 'dimensions': return svg(`${buoy(300,200,104)}
        <g stroke="#18628c" stroke-width="2" fill="none"><path d="M196 183V66M404 183V66" stroke-dasharray="4 5"/><path d="M199 76H401" marker-start="url(#q2-arrow)" marker-end="url(#q2-arrow)"/><path d="M251 200H349" marker-start="url(#q2-arrow)" marker-end="url(#q2-arrow)"/></g>
        <text x="300" y="48" text-anchor="middle" font-size="21" font-weight="700">Outer diameter ≤ 800 mm</text><rect x="241" y="214" width="118" height="29" rx="6" fill="#fff"/><text x="300" y="234" text-anchor="middle" font-size="17" font-weight="700">≥ 400 mm</text><text x="300" y="344" text-anchor="middle" font-size="16">Inner opening</text>`, 'Outer diameter at most 800 mm; inner diameter at least 400 mm');
      case 'mass': return svg(`${buoy(160,140,65)}${buoy(438,140,65)}
        <path d="M495 132h28v-37" fill="none" stroke="#aa8a57" stroke-width="3"/><rect x="515" y="69" width="24" height="46" rx="5" fill="#e8b632"/><rect x="520" y="54" width="14" height="18" rx="4" fill="#fff" stroke="#8ca7ba"/>
        ${[160,438].map(x=>`<path d="M${x-78} 219h156l12 60H${x-90}Z" fill="#225d83"/><rect x="${x-57}" y="232" width="114" height="36" rx="6" fill="#fff"/>`).join('')}
        <text x="160" y="257" text-anchor="middle" font-size="23" font-weight="700">≥ 2.5 kg</text><text x="438" y="257" text-anchor="middle" font-size="23" font-weight="700">≥ 4 kg</text><text x="160" y="317" text-anchor="middle" font-size="18">Standard lifebuoy</text><text x="438" y="310" text-anchor="middle" font-size="17">Combined quick-release</text><text x="438" y="334" text-anchor="middle" font-size="17">light / smoke unit</text>`, 'Minimum mass comparison: 2.5 kilograms standard, 4 kilograms for combined quick-release light and smoke');
      case 'buoyancy': return svg(`<rect x="48" y="138" width="504" height="205" rx="16" fill="url(#q2-water)"/><path d="M48 148q42-18 84 0t84 0t84 0t84 0t84 0t84 0" fill="none" stroke="#fff" stroke-width="4"/>
        <g transform="translate(300 132) scale(1 .38)">${buoy(0,0,102)}</g><path d="M262 152v68h76v-68" fill="none" stroke="#5b6b70" stroke-width="4"/><rect x="241" y="217" width="118" height="76" rx="8" fill="#536b7c" stroke="#dae9f0" stroke-width="2"/><text x="300" y="249" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">14.5 kg</text><text x="300" y="276" text-anchor="middle" fill="#fff" font-size="17">IRON</text>
        <text x="300" y="48" text-anchor="middle" font-size="23" font-weight="700">Support for 24 hours</text><text x="300" y="327" text-anchor="middle" font-size="17">Fresh water · inherently buoyant material</text>`, 'Lifebuoy supporting a 14.5 kilogram iron test weight in fresh water for 24 hours');
      case 'visibility': return svg(`${night?'<path d="M25 265 300 85 390 215Z" fill="#eef9ff" opacity=".12"/><path d="M25 265 300 170" stroke="#c5edff" stroke-width="2" stroke-dasharray="7 6"/>':''}${buoy(310,182,104,true,night)}<text x="300" y="42" text-anchor="middle" font-size="22" font-weight="700">${night?'Searchlight on the tape':'International orange'}</text><text x="300" y="334" text-anchor="middle" font-size="17">${night?'Reflected light returns towards the source':'High visibility with retro-reflective tape'}</text>`, night?'Retro-reflective tape illuminated by a searchlight':'Orange lifebuoy with retro-reflective tape',night);
      case 'fire': return svg(`<text x="159" y="46" text-anchor="middle" font-size="19" font-weight="700">2 s full flame exposure</text><text x="442" y="46" text-anchor="middle" font-size="19" font-weight="700">After exposure</text>
        <path d="M75 252Q36 192 87 134Q73 191 115 183Q91 104 159 82Q138 139 191 146Q211 115 213 97Q283 187 240 252Z" fill="#fbbb48" opacity=".8"/>
        ${buoy(159,189,64,false)}<path d="M270 187h61" stroke="#18628c" stroke-width="3" marker-end="url(#q2-arrow)"/>${buoy(442,189,64,false)}<circle cx="496" cy="244" r="20" fill="#187759"/><path d="m486 244 7 7 13-15" fill="none" stroke="#fff" stroke-width="4"/>
        <text x="442" y="307" text-anchor="middle" font-size="18">No continued burning</text><text x="442" y="332" text-anchor="middle" font-size="18">or melting</text><text x="159" y="320" text-anchor="middle" font-size="16">Approval test illustration</text>`, 'Two seconds of flame engulfment followed by no continued burning or melting');
      case 'drop': {
        const test = Math.max(30, height), y = 286-height*4.5;
        return svg(`<rect x="55" y="286" width="490" height="58" rx="9" fill="url(#q2-water)"/><path d="M55 290q41-12 82 0t82 0t82 0t82 0t82 0t82 0" stroke="#fff" stroke-width="3" fill="none"/><rect x="103" y="${y}" width="25" height="${286-y}" fill="#97b7ca"/><path d="M92 ${y}h90" stroke="#173c59" stroke-width="7"/>${buoy(181,y-28,22,false)}
          <path d="M182 ${y+7}v${275-y-7}" stroke="#ef792e" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#q2-arrow)"/><path d="M270 286V${286-test*4.5}" stroke="#18628c" stroke-width="2" marker-start="url(#q2-arrow)" marker-end="url(#q2-arrow)"/>
          <text x="325" y="116" font-size="19">Stowed at ${height} m</text><text x="325" y="165" font-size="31" font-weight="700">Test: ${test} m</text><text x="325" y="198" font-size="17">Use the greater height</text><text x="300" y="332" text-anchor="middle" font-size="16">Waterline · lightest seagoing condition</text>`, `Stowage height ${height} metres; required drop-test height ${test} metres`);
      }
      case 'grabline': return svg(`${buoy(300,177,89)}${[[300,72],[405,177],[300,282],[195,177]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="15" fill="#165e88" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+6}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">${i+1}</text>`).join('')}
        <text x="300" y="34" text-anchor="middle" font-size="21" font-weight="700">4 equidistant securing points</text><text x="300" y="327" text-anchor="middle" font-size="19">Diameter ≥ 9.5 mm · Length ≥ 4 × D</text><text x="300" y="352" text-anchor="middle" font-size="15">D = lifebuoy outer diameter · 4 equal loops</text>`, 'Grab line secured at four equidistant points with four equal loops');
      default: return svg(`${buoy(300,170,104)}<text x="300" y="326" text-anchor="middle" font-size="20" font-weight="700">Ready for the specification check</text>`, 'Orange lifebuoy ready for inspection');
    }
  }

  class QuestionTwo {
    constructor(shared, game) {
      this.q = shared; this.game = game; this.root = shared.root; this.$ = shared.$;
      this.reset();
    }
    reset() { this.selected=null; this.submitted=false; this.correct=false; this.awarded=false; this.reviewing=false; this.maxStep=0; this.step=0; this.night=false; this.height=20; }
    isActive() { return this.q.mode === 'q2-question' || this.q.mode === 'q2-lesson'; }
    enter(mode) {
      this.q.pause(); this.q.enter(); this.q.mode=mode;
      this.game.currentChallengeIndex=1; this.game.currentScene='scene-question-two';
      this.game.selectedOption=this.selected; this.game.hasSubmitted=this.submitted;
      this.game.updateStepper(2);
      this.root.classList.remove('q1-intro-mode','q1-answered');
      this.root.classList.add('q2-active');
      this.root.classList.toggle('q1-lesson-mode',mode==='q2-lesson');
      this.$('q1-progress-bar').querySelectorAll('span').forEach((el,i)=>el.classList.toggle('active',i<=1));
      this.$('q1-progress-text').textContent='Challenge 02 / 05';
      this.$('q1-eyebrow').textContent='02 / Specification Test · LSA Code';
      this.$('q1-title').textContent=mode==='q2-question'?'Check Before It Goes on Board.':'Physical & Construction Specifications';
      this.$('q1-subtitle').textContent=mode==='q2-question'?'Your next task: confirm the lifebuoy is ready for service.':'Let’s understand the specifications of a lifebuoy as per the LSA Code.';
      this.$('q1-rule-tag').textContent='LSA Code · Chapter II, 2.1';
      this.$('q1-lesson-tabs').hidden=true;
      this.$('q1-footer-back').textContent=mode==='q2-question'?'← Question 1':'← Back to Question 2';
      this.$('q1-footer-note').textContent='Receiving & service acceptance · Lifebuoy specifications';
    }
    speech() {
      if (this.q.mode==='q2-lesson') {
        const s=STEPS[this.step]; return `${s.title} ${s.text} ${s.note}`;
      }
      return this.submitted?(this.correct?CORRECT:'Let’s review the situation before proceeding. Review the specifications, then try again.'):`${INTRO} ${QUESTION}`;
    }
    guide(pose, speech) {
      this.q.setSarahPoses(pose,'explaining');
      return `<aside class="q1-officer-presenter-card q1-guide-card" aria-label="Training Officer Sarah on the ship deck">
        <div class="q1-officer-figure-wrap">${this.q.sarahStage(pose,'q1-officer-figure','Training Officer Sarah standing on the ship deck')}</div>
        <div class="q1-officer-bubble"><div class="q1-bubble-header"><div><strong class="q1-bubble-name">Training Officer Sarah</strong><span class="q1-bubble-callsign"><span class="q1-voice-dot"></span> YOUR SAFETY GUIDE</span></div><button class="q1-sarah-replay-btn" id="q2-listen">▶ Hear Sarah</button></div><p class="q1-bubble-text" id="q2-dialogue">${esc(speech)}</p><span class="q1-voice-state-text"></span></div>
      </aside>`;
    }
    listen() { this.q.muted=false; this.q.updateSound(); this.q.speak(this.speech()); }
    showQuestion(preserve=false) {
      if(!preserve) { this.selected=null; this.submitted=false; this.correct=false; }
      // Answer order is shuffled for every new attempt.
      if(!preserve||!this.order) this.order=window.LMFlow?window.LMFlow.order(OPTIONS.map(o=>o[0]),this.order):OPTIONS.map(o=>o[0]);
      const optionText=Object.fromEntries(OPTIONS);
      this.enter('q2-question');
      this.$('q1-content').innerHTML=`<div class="q1-layout q1-learning-layout q1-question-layout">
        <section class="q1-panel"><div class="q1-eyebrow">Challenge 02 · Specification Test</div><h2>${QUESTION}</h2><p>${INTRO}</p>
          <div class="q1-options" role="radiogroup" aria-label="Approved lifebuoy weight">${this.order.map((key,i)=>`<button class="q1-choice" type="button" role="radio" aria-checked="false" data-answer="${key}" data-letter="${'ABCD'[i]}"><span class="q1-letter">${'ABCD'[i]}</span><span class="q1-answer">${esc(optionText[key])}</span></button>`).join('')}</div>
          <div id="q2-feedback" role="status" aria-live="polite" hidden></div>
          <button id="q2-submit" class="q1-primary" disabled>Check Answer <span>→</span></button><button id="q2-review" class="q1-play" hidden>Review the Specifications →</button>
          <div class="q1-narrator"><span></span>Select one answer, then check your response.</div>
          <details class="q1-vessel-details"><summary>Inspect the received lifebuoy</summary><div class="q2-question-visual">${diagram('question')}<button class="q1-inspect" id="q2-model">Inspect 3D Lifebuoy Model ↗</button></div></details>
        </section>${this.guide(this.submitted?(this.correct?'thumbsup':'thinking'):'thinking',this.submitted?this.speech():INTRO)}</div>`;
      this.root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>this.select(b.dataset.answer));
      this.$('q2-submit').onclick=()=>this.submit(); this.$('q2-review').onclick=()=>this.showLesson(0);
      this.$('q2-listen').onclick=()=>this.listen(); this.$('q2-model').onclick=()=>this.q.openModel();
      if(this.selected) this.select(this.selected,true);
      if(this.submitted) this.renderFeedback();
      this.$('q1-title').focus({preventScroll:true}); this.q.speak(this.speech());
    }
    select(key,restore=false) {
      if((this.submitted&&!restore)||!OPTIONS.some(o=>o[0]===key)) return;
      this.selected=key;
      this.root.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.answer===key)));
      this.$('q2-submit').disabled=false;
    }
    submit() {
      if(this.submitted) { this.reviewing=!this.correct; this.showLesson(0); return; }
      if(!this.selected) return;
      this.submitted=true; this.correct=this.selected==='A'; this.reviewing=!this.correct;
      if(this.correct&&!this.awarded) { this.awarded=true; this.game.addScore(20); }
      this.game.selectedOption=this.selected; this.game.hasSubmitted=true;
      this.renderFeedback(); this.q.speak(this.speech());
      const go=()=>{ this.reviewing=!this.correct; this.showLesson(0); };
      if(window.LMFlow) setTimeout(()=>window.LMFlow.feedback(this.correct
        ?{correct:true,title:'Specification test passed.',text:CORRECT.replace(/^Correct! /,''),action:'Explore the specifications',onAction:go}
        :{correct:false,title:'Let’s review the specifications.',text:'Go through the lifebuoy specifications step by step, then answer Question 2 again.',action:'Review the specifications',onAction:go}),450);
    }
    renderFeedback() {
      const feedback=this.$('q2-feedback'); feedback.hidden=false;
      feedback.className=`q1-feedback${this.correct?'':' q1-error'}`;
      feedback.innerHTML=this.correct?`<strong>Specification test passed.</strong>${esc(CORRECT)}`:'<strong>Let’s review the situation before proceeding.</strong>Review the specifications, then try again.';
      this.root.classList.add('q1-answered');
      this.root.querySelectorAll('[data-answer]').forEach(b=>{
        b.disabled=true; b.classList.toggle('q1-correct',this.correct&&b.dataset.answer==='A');
        b.classList.toggle('q1-wrong',!this.correct&&b.dataset.answer===this.selected);
        b.classList.toggle('q1-dimmed',this.correct?b.dataset.answer!=='A':b.dataset.answer!==this.selected);
      });
      this.$('q2-submit').disabled=false;
      this.$('q2-submit').textContent=this.correct?'Explore the Specifications →':'Review the Specifications →';
      this.$('q2-review').hidden=true;
      this.q.setSarahPoses(this.correct?'thumbsup':'thinking','explaining'); this.q.setPose(this.correct?'thumbsup':'thinking');
      this.$('q2-dialogue').textContent=this.speech();
    }
    showLesson(step=0,playing=false) {
      this.step=Math.max(0,Math.min(STEPS.length-1,step)); this.enter('q2-lesson');
      const s=STEPS[this.step], last=this.step===STEPS.length-1;
      const visual=last?`<div class="q2-recap">${STEPS.slice(0,-1).map((item,i)=>`<button class="q2-recap-item" data-step="${i}"><span>${String(i+1).padStart(2,'0')} · ${item.label}</span><strong>${esc(item.metric)}</strong></button>`).join('')}</div>`:`<div id="q2-illustration">${diagram(s.key,this)}</div>`;
      this.$('q1-content').innerHTML=`<div class="q1-layout q1-learning-layout q2-learning-layout">
        <section class="q1-panel"><nav class="q2-step-tabs" aria-label="Specification topics">${STEPS.map((item,i)=>`<button data-step="${i}" aria-current="${i===this.step?'step':'false'}">${i+1}. ${item.label}</button>`).join('')}</nav>
          <div class="q2-lesson-body"><div class="q2-visual-panel">${visual}
            ${s.key==='visibility'?`<button class="q1-inspect" id="q2-light" aria-pressed="${this.night}">${this.night?'☀ Show Daylight':'Switch on Searchlight'}</button>`:''}
            ${s.key==='drop'?`<div class="q2-height-control"><label for="q2-height">Stowage height: <output id="q2-height-value">${this.height} m</output></label><input id="q2-height" type="range" min="10" max="50" step="1" value="${this.height}"/><div class="q2-range-labels"><span>10 m</span><span>50 m</span></div><p id="q2-drop-result" aria-live="polite">Required test height: ${Math.max(30,this.height)} m</p></div>`:''}
            <span class="q2-visual-caption">${last?'Select any check to revisit it.':'Training illustration · not to scale'}</span>
          </div><div class="q1-lesson-copy"><div class="q1-eyebrow">${String(this.step+1).padStart(2,'0')} / ${STEPS.length} · ${s.label}</div><h2>${s.title}</h2><p class="q2-metric">${esc(s.metric)}</p><p>${esc(s.text)}</p><div class="q1-stat-note">${esc(s.note)}</div><p class="q2-reference">${esc(s.ref)}</p><button class="q1-inspect" id="q2-model">Inspect 3D Lifebuoy ↗</button></div></div>
          <div class="q2-lesson-navigation"><div class="q1-pager" aria-label="Topic ${this.step+1} of ${STEPS.length}">${STEPS.map((_,i)=>`<span class="${i<=this.step?'done':''}"></span>`).join('')}</div>
            <button class="q1-play" id="q1-play" aria-pressed="false">▶ Play Walkthrough</button><div class="q1-lesson-controls"><button class="q1-quiet" id="q2-prev">${this.step?'← Previous':'← Question'}</button><span>${this.step+1} / ${STEPS.length}</span><button type="button" class="q1-quiet" id="q2-skip-learning">Skip Learning →</button><button class="q1-primary" id="q2-next">${last?(this.correct?'Continue to Challenge 3 →':'Back to Question 2 →'):'Next →'}</button></div></div>
          <details class="q2-sources"><summary>Specification references</summary><p>Client draft: Lifebuoy draft script · Challenge 2.</p><a href="${SOURCE}" target="_blank" rel="noopener noreferrer">IMO LSA Code · MSC.48(66), sections 1.2.2 and 2.1.1 ↗</a><a href="https://eur-lex.europa.eu/eli/reg_impl/2025/1533/oj/eng" target="_blank" rel="noopener noreferrer">Marine equipment requirements · MED/1.1, 4 kg quick-release lifebuoys ↗</a></details>
        </section>${this.guide(last?'thumbsup':'pointing',s.text)}</div>`;
      const reviewing=!!(this.reviewing&&!this.correct);
      this.root.classList.toggle('lf-reviewing',reviewing);
      if(reviewing){
        this.maxStep=Math.max(this.maxStep||0,this.step);
        this.root.querySelectorAll('[data-step]').forEach(b=>{ if(Number(b.dataset.step)>this.maxStep) b.disabled=true; });
        if(this.step===0) this.$('q2-prev').hidden=true;
        const copy=this.root.querySelector('.q1-lesson-copy'); if(copy) copy.insertAdjacentHTML('afterbegin','<p class="lf-review-banner">Review all steps, then answer Question 2 again.</p>');
      }
      this.root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{ if(!b.disabled) this.showLesson(Number(b.dataset.step)); });
      this.$('q2-listen').onclick=()=>this.listen(); this.$('q2-model').onclick=()=>this.q.openModel();
      this.$('q2-prev').onclick=()=>this.step?this.showLesson(this.step-1):this.showQuestion(true);
      this.$('q2-next').onclick=()=>this.next();
      this.$('q2-skip-learning').onclick=()=>this.skipLearning();
      this.$('q1-play').onclick=()=>this.q.playing?this.q.pause():this.play();
      if(s.key==='visibility') this.$('q2-light').onclick=()=>{
        this.night=!this.night; this.$('q2-illustration').innerHTML=diagram('visibility',this);
        this.$('q2-light').setAttribute('aria-pressed',String(this.night)); this.$('q2-light').textContent=this.night?'☀ Show Daylight':'Switch on Searchlight';
      };
      if(s.key==='drop') this.$('q2-height').oninput=e=>{
        this.height=Math.max(10,Math.min(50,Number(e.target.value)||10));
        this.$('q2-illustration').innerHTML=diagram('drop',this); this.$('q2-height-value').textContent=`${this.height} m`;
        this.$('q2-drop-result').textContent=`Required test height: ${Math.max(30,this.height)} m`;
      };
      this.$('q1-title').focus({preventScroll:true});
      if(playing) this.play(); else this.q.speak(this.speech());
    }
    skipLearning() {
      if(!this.correct) return; // the review cannot be skipped after a wrong answer
      this.q.pause();
      this.game.currentChallengeIndex=2; this.q.exit('scene-challenge');
    }
    next() {
      if(this.step<STEPS.length-1) { this.showLesson(this.step+1); return; }
      this.q.pause();
      if(!this.correct) { this.reviewing=false; this.maxStep=0; this.showQuestion(); return; }
      this.game.currentChallengeIndex=2; this.q.exit('scene-challenge');
    }
    play() {
      this.q.playing=true; this.$('q1-play').textContent='Ⅱ Pause Walkthrough'; this.$('q1-play').setAttribute('aria-pressed','true');
      this.q.speak(this.speech());
      const wait=()=>{
        if(!this.q.playing||this.root.hidden||this.q.mode!=='q2-lesson') return;
        if(!this.q.muted&&this.q.narrator.speaking) { this.q.timer=setTimeout(wait,450); return; }
        if(this.step===STEPS.length-1) this.q.pause(); else this.showLesson(this.step+1,true);
      };
      this.q.timer=setTimeout(wait,Math.max(6500,this.speech().split(/\s+/).length*380+1000));
    }
  }

  window.lifebuoyVisuals = { buoy, svg };

  document.addEventListener('DOMContentLoaded',()=>{
    const q=window.questionOne, game=window.gameController; if(!q||!game) return;
    const q2=new QuestionTwo(q,game); window.questionTwo=q2;
    const enter=q.enter.bind(q);
    q.enter=function() {
      this.root.classList.remove('q2-active'); this.$('q1-rule-tag').textContent='SOLAS II-2 · Fire divisions';
      this.$('q1-progress-bar').querySelectorAll('span').forEach((el,i)=>el.classList.toggle('active',i===0));
      enter();
    };
    const speech=q.sceneSpeech.bind(q); q.sceneSpeech=()=>q2.isActive()?q2.speech():speech();
    const footer=q.$('q1-footer-back').onclick;
    q.$('q1-footer-back').onclick=()=>{
      if(!q2.isActive()) { footer(); return; }
      if(q.mode==='q2-lesson'&&q2.reviewing&&!q2.correct) return;
      if(q.mode==='q2-lesson') q2.showQuestion(true); else q.showQuestion(true);
    };
    q.root.addEventListener('keydown',e=>{
      if(q.mode!=='q2-question'||q2.submitted||q.$('q1-model-dialog').open||e.altKey||e.ctrlKey||e.metaKey) return;
      if(/^[a-d]$/i.test(e.key)) { e.preventDefault(); const b=q.root.querySelector(`[data-letter="${e.key.toUpperCase()}"]`); if(b) q2.select(b.dataset.answer); }
      if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)&&e.target.closest('[role="radiogroup"]')) {
        e.preventDefault(); const direction=['ArrowDown','ArrowRight'].includes(e.key)?1:-1;
        const index=OPTIONS.findIndex(o=>o[0]===q2.selected); const next=OPTIONS[(index+direction+4)%4][0];
        q2.select(next); q.root.querySelector(`[data-answer="${next}"]`).focus();
      }
    });
    const go=game.goToScene.bind(game), load=game.loadChallenge.bind(game);
    game.goToScene=function(scene) {
      if(this.currentChallengeIndex===1&&scene==='scene-challenge') { q2.showQuestion(q2.submitted); return; }
      if(this.currentChallengeIndex===1&&scene==='scene-visualisation') { q2.showLesson(0); return; }
      if(this.currentChallengeIndex===0&&this.score===0&&['scene-title','scene-intro','scene-intro-video'].includes(scene)) q2.reset();
      go(scene);
    };
    game.loadChallenge=function(index) { if(index===1) q2.showQuestion(q2.submitted); else load(index); };
    if(location.hash==='#q2'||location.hash==='#question2') q2.showQuestion();
    if(location.hash==='#q2-lesson') q2.showLesson(0);
  });
})();
