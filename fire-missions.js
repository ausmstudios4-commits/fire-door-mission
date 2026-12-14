/* Fire Door Mission — all five challenges, mission menu and completion.
   Built on the Lifebuoy Mission shell (question-one.js = Sarah, narrator, layout; question-two.js = Sarah guide card).
   Content: client script "FIRE DOORS GAMIFIED SCRIPT" (23 Nov 2026) + approved draft explanations.
   Scoring: Missions 1–4 = 15 points each, Final mission = 4 × 10 points. Total 100, pass 80. */
(() => {
  'use strict';
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IMG = n => `assets/img/${n}.webp`;
  const PASS = 80;
  // Client (review 11 Dec, option B): 100 points, pass mark 80%. A correct first answer earns full points;
  // after a wrong answer the trainee reviews the section, and a correct second answer earns half points.
  // Later attempts earn nothing but the trainee must still answer correctly to continue.
  const pointsFor = (full, tries) => tries === 1 ? full : tries === 2 ? Math.round(full / 2) : 0;

  /* ---------- Inspection points (Challenge 4) ---------- */
  const CHECKS = [
    { t: 'Door body & frame', req: 'No physical defects or deformation in the door body or frame.', guide: 'Look along the door leaf and frame for dents, distortion, cracks, corrosion or holes. A bent door or frame may not close and seal properly.', imgs: ['i1-body', 'corridor-door'], pin: [38, 45] },
    { t: 'Fire-resistant seals', req: 'The fire-resistant sealing along the door frame is intact and in good condition.', guide: 'Check the full length of the seal or packing along the frame. It must be continuous, attached and undamaged, with no missing, torn or painted-over sections.', imgs: ['i2-seal', 'closer-seal'], pin: [74, 50] },
    { t: 'Door closer', req: 'The door closer operates satisfactorily and completely shuts the door when released.', guide: 'Open the door fully and release it. The closer must bring the door completely shut and the latch must engage, without slamming or stopping half-way.', imgs: ['i3-closer', 'door-closer'], pin: [31, 17] },
    { t: 'No hooks or wedges', req: 'No hold-back hooks or wedges are fitted to keep the door open against the design arrangements.', guide: 'Look behind and under the door for wedges, ropes, hooks or any object that keeps it open. Remove them and report the unsafe condition.', imgs: ['i4-wedge', 'door-ccr-open'], pin: [48, 88] },
    { t: 'Magnetic door holder', req: 'Magnetic door holders operate as designed: they release the door automatically when the fire alarm is activated and also by manual release.', guide: 'Test the holder as per the ship’s procedure: the door must release on the fire-alarm signal and when the local DOOR RELEASE button is pressed, then close fully.', imgs: ['i5-holder', 'holder-door', 'release'], pin: [89, 26] },
    { t: 'Clear access', req: 'The door access is not obstructed by stores, furniture or equipment.', guide: 'Make sure nothing is stored in the door’s swing path or doorway. The door must be able to close on its own and people must be able to pass.', imgs: ['i6-access', 'corridor'], pin: [66, 76] }
  ];
  window.FD_INSPECTION = CHECKS;

  /* ---------- Missions ---------- */
  const MODULES = [
    { number: 1, scene: ['m1-open', 50, 'A cabin fire spreading smoke into the corridor'], name: 'The Importance of Fire Doors', short: 'Importance', points: 15, rule: 'SOLAS II-2 · Fire divisions', title: 'Why Are Fire Doors Critical?',
      intro: 'A fire breaks out in an accommodation cabin.',
      question: 'What is the primary function of the fire door separating the cabin from the corridor?',
      options: ['To restrict the spread of fire and smoke', 'To prevent unauthorised access to the cabin', 'To provide ventilation to the accommodation', 'To maintain watertight integrity'],
      feedback: 'Correct! A fire door’s main job is to stop the spread of fire and smoke from one space to another.',
      tip: 'A fire door only works when it is closed.',
      steps: [
        { key: 'spread', label: 'Open vs closed', title: 'One door makes the difference.', metric: 'OPEN DOOR · CLOSED DOOR', text: 'Fire doors form an integral part of the ship’s fire division arrangements. Their primary function is to maintain the integrity of fire-resistant boundaries and limit the spread of fire from one space to another.', note: 'Switch between the open and closed door to see how quickly smoke and heat travel when the boundary is broken.' },
        { key: 'purposes', label: 'Five purposes', title: 'Five important purposes.', metric: 'CONTAIN · CONTROL · PROTECT', text: 'Fire doors keep the fire within the space where it started, stop toxic smoke from spreading through corridors and stairways, and keep exits clear so the crew can escape safely.', note: 'They also shield critical spaces such as the bridge, control stations, machinery spaces and galley, and limit the heat reaching decks and bulkheads.' },
        { key: 'c1-recap', label: 'Recap', title: 'A closed door is a fire boundary.', metric: 'Primary function', text: 'A fire door restricts the spread of fire and smoke. It is not a security door, a ventilation opening or a watertight door.', note: 'Practical tip: a fire door only works when it is closed.' }
      ] },
    { number: 2, scene: ['p4-critical', 14, 'A-60 fire door at the engine control room'], name: 'Categories & Performance Criteria', short: 'Types', points: 15, rule: 'SOLAS II-2 · FTP Code', title: 'Identify the Fire Door.',
      intro: 'You find a door marked with a class plate.',
      question: 'A door is marked A-60. What does this classification mean?',
      options: ['It prevents fire for 60 minutes and provides 60 minutes of insulation.', 'It provides 60 minutes of insulation, but no fire integrity.', 'It provides 60 minutes of smoke protection only.', 'It is suitable for use only in engine rooms.'],
      feedback: 'Correct! A-60 means 60 minutes of fire integrity and 60 minutes of insulation.',
      tip: 'Check the rating plate on the door frame.',
      steps: [
        { key: 'classA', label: 'Class A', title: 'Class A: steel, full fire test.', metric: 'Smoke & flame stopped · ≤ 140 °C avg · ≤ 180 °C max', text: 'Class A divisions are constructed of steel or other equivalent material and prevent the passage of smoke and flame up to the end of the standard fire test.', note: 'On the unexposed side, the average temperature rise must not exceed 140 °C and the rise at any point must not exceed 180 °C.' },
        { key: 'aRatings', label: 'A ratings', title: 'Four Class A categories.', metric: 'A-60 · A-30 · A-15 · A-0', text: 'The number after the letter is the insulation time in minutes: A-60 gives 60 minutes, A-30 gives 30, A-15 gives 15 and A-0 gives no insulation time.', note: 'The class is shown on the door’s rating plate. Compare it with the rating required by the ship’s approved fire control plan.' },
        { key: 'aWhere', label: 'Where fitted', title: 'Where Class A doors are fitted.', metric: 'Major fire boundaries', text: 'Class A doors are fitted at boundaries between machinery spaces and accommodation, main vertical zones, control stations, stairway enclosures and other protected spaces.', note: 'The exact required rating depends on the location and the ship’s approved fire division arrangement.' },
        { key: 'classB', label: 'Class B', title: 'Class B: the first 30 minutes.', metric: 'B-15 · B-0', text: 'Class B divisions prevent the passage of flame up to the end of the first 30 minutes of the standard fire test. They are classified as B-15 and B-0, by insulation time.', note: 'Class B is common in accommodation: cabin partitions, corridors, service spaces and stairway boundaries, as specified by the fire control plan.' },
        { key: 'classC', label: 'Class C', title: 'Class C: non-combustible.', metric: 'No specified fire integrity', text: 'Class C divisions are made of approved non-combustible materials. They have no specific requirement for the passage of smoke and flame or for temperature rise.', note: 'Class C doors are used only where the approved fire division arrangement does not require an A or B class division.' },
        { key: 'compare', label: 'Compare', title: 'Quick comparison.', metric: 'A · B · C', text: 'Class A stops smoke and flame for 60 minutes with 0 to 60 minutes of insulation. Class B stops flame for 30 minutes with 0 or 15 minutes of insulation. Class C has no specified fire requirement.', note: 'Practical tip: always check the rating plate on the door frame.' }
      ] },
    { number: 3, scene: ['m3-step2', 45, 'Fire alarm flashing beside a fire door on a magnetic holder'], name: 'Magnetic Door Holders', short: 'Holders', points: 15, rule: 'Automatic release', title: 'Emergency Situation.',
      intro: 'The fire alarm is sounding.',
      question: 'During a fire alarm, a magnetic fire door remains open. What should you do?',
      options: ['Raise the defect immediately, ensure the door is manually closed if safe, and follow the ship’s emergency procedures.', 'Disconnect the electrical supply permanently.', 'Wedge the door closed.', 'Ignore the problem if there is no visible smoke.'],
      feedback: 'Correct! Report the defect, close the door manually if safe, and follow the emergency procedures.',
      tip: 'Never wedge, disconnect or ignore a faulty holder.',
      steps: [
        { key: 'holder', label: 'The holder', title: 'Open in daily work. Closed in a fire.', metric: 'Electromagnetic door holder', text: 'Some fire doors are fitted with magnetic door holders. They allow doors to remain open during normal operations, making it easier to move crew and equipment.', note: 'They must automatically release the door when the fire detection or fire alarm system activates the designated release arrangement.' },
        { key: 'sequence', label: 'How it works', title: 'Hold. Release. Close.', metric: '1 Held open · 2 Alarm: released and closed', text: 'Normally the electromagnet is energised and holds the door open. When the fire alarm activates, the release circuit interrupts the magnet. The door closer then brings the door shut and the latch engages.', note: 'Tap each step to see it up close.' },
        { key: 'manual', label: 'Manual release', title: 'A manual release is required.', metric: 'DOOR RELEASE button', text: 'Depending on the approved system design, the release may be initiated by the fire detection or fire alarm system, and a manual release must also be provided.', note: 'Once released, the door should close automatically and securely.' },
        { key: 'c3-recap', label: 'Recap', title: 'If the door stays open…', metric: 'Report · close if safe · follow procedure', text: 'A holder that fails to release is a serious defect. Report it immediately, close the door manually if it is safe to do so, and follow the ship’s emergency procedures.', note: 'Practical tip: never wedge, disconnect or ignore a faulty holder.' }
      ] },
    { number: 4, scene: ['q4-wedge', 96, 'Fire door held open by a wooden wedge'], scene2: ['q4-hook', 56, 'Fire door held open by a hold-back hook', 'Hold-back hook', 'Wooden wedge'], name: 'Onboard Inspection', short: 'Inspection', points: 15, rule: 'Routine safety rounds', title: 'Identify the Defects.',
      intro: 'During inspection, you find a fire door held open by a wooden wedge or a hold-back hook.',
      question: 'What is the correct action?',
      options: ['Remove the wedge and/or the hold-back hook, check the door’s operation and report the unsafe condition.', 'Leave it open because it improves ventilation.', 'Replace the wooden wedge with a metal wedge.', 'Close the door only during port inspections.'],
      feedback: 'Correct! Remove the wedge or hook, check that the door closes properly, and report it.',
      tip: 'Only approved holders that release on alarm are allowed.',
      steps: [
        { key: 'insp-body', label: 'Body & seals', title: 'Start with the door and its seals.', metric: 'Checks 01–02', text: 'Regular onboard inspection keeps fire doors effective. During safety rounds and planned maintenance, begin with the door body, the frame and the fire-resistant seals.', note: 'Open each point in order, look at the guide, then mark it as checked.', checks: [0, 1] },
        { key: 'insp-closer', label: 'Closer & hooks', title: 'Will it close by itself?', metric: 'Checks 03–04', text: 'The closer must shut the door completely when released. Nothing may hold the door open against its design arrangement: no hooks, ropes or wedges.', note: 'Open each point in order, look at the guide, then mark it as checked.', checks: [2, 3] },
        { key: 'insp-holder', label: 'Holder & access', title: 'Release, and a clear path.', metric: 'Checks 05–06', text: 'Magnetic holders must release the door on the fire alarm and by the manual release. The doorway must be free of stores, furniture or equipment.', note: 'Open each point in order, look at the guide, then mark it as checked.', checks: [4, 5] },
        { key: 'insp-recap', label: 'Checklist', title: 'Review all 6 inspection points.', metric: 'The fire door checklist', text: 'A complete inspection covers the door body, seals, closer, hold-open arrangements, magnetic holders and clear access. Record and report every defect.', note: 'These ticks record your learning progress; they do not certify real equipment as compliant.', checks: [0, 1, 2, 3, 4, 5] }
      ] },
    { number: 5, name: 'Final Mission', short: 'Final', points: 40, rule: 'The fire safety inspector’s challenge', title: 'The Fire Safety Inspector’s Challenge.',
      intro: 'You have reached your final mission. Your task is to identify the unsafe conditions and decide which corrective action should be taken.',
      final: [
        { door: 'Door 1', scene: ['f1-insulation', 72, 'Cabin door with damaged insulation'], question: 'A Class B-15 door is found with its insulation damaged. What is the correct response?', options: ['Report the defect and arrange approved repairs to restore the certified fire-resisting performance.', 'Cover the damaged area with ordinary paint.', 'Ignore it because the door still closes.'], feedback: 'Correct! Damaged insulation must be reported and repaired with approved materials.', tip: 'Paint or temporary fixes do not restore the rating.',
          step: { key: 'f-insulation', label: 'Insulation', title: 'Damaged insulation.', metric: 'Report · approved repair', text: 'Damaged insulation reduces the door’s certified fire-resisting performance, even if the door still closes. It must be reported and repaired with approved materials.', note: 'Practical tip: paint or temporary fixes do not restore the rating.' } },
        { door: 'Door 2', scene: ['m3-step1', 40, 'Fire door held open by a magnetic holder'], question: 'What should happen when the magnetic door holder receives the designated fire alarm release signal?', options: ['The door should release and close automatically.', 'The door should remain open.', 'The door should lock permanently.'], feedback: 'Correct! On the alarm signal, the door must release and close automatically.', tip: 'If it stays open during a test, report it.',
          step: { key: 'f-holder', label: 'Release signal', title: 'The release signal.', metric: 'Release → close', text: 'When the holder receives the fire alarm release signal, the magnet lets go and the door closer brings the door shut automatically.', note: 'Practical tip: if the door stays open during a test, report it.' } },
        { door: 'Door 3', scene: ['m4-door-hero', 35, 'Fire door and its frame'], question: 'Which of the following is a serious fire door defect?', options: ['A missing section of fire-resistant sealing along the frame.', 'A slightly dusty door frame.', 'A clearly visible door identification label.'], feedback: 'Correct! A missing seal lets smoke and flame pass, so it is a serious defect.', tip: 'Check the frame seal for gaps during rounds.',
          step: { key: 'f-seal', label: 'Frame seal', title: 'A gap in the seal.', metric: 'Missing seal = serious defect', text: 'A missing section of fire-resistant sealing lets smoke and flame pass around the closed door. Dust or a visible label does not affect its fire performance.', note: 'Practical tip: check the frame seal for gaps during rounds.' } },
        { door: 'Door 4', scene: ['m2-b15-door', 25, 'Fire door with its rating plate'], question: 'Which document should be consulted to confirm the required fire rating of a particular shipboard door?', options: ['The ship’s approved fire control plan.', 'The ship’s stability booklet.', 'The Charter Party.'], feedback: 'Correct! The fire control plan shows the required rating of each door.', tip: 'Compare the door’s label with the plan.',
          step: { key: 'f-plan', label: 'Fire control plan', title: 'Check the fire control plan.', metric: 'Approved fire control plan', text: 'The ship’s approved fire control plan shows the fire divisions and the required rating of each door.', note: 'Practical tip: compare the door’s rating plate with the plan.' } }
      ] }
  ];
  MODULES[4].steps = MODULES[4].final.map(f => f.step);
  const TITLES = MODULES.map(m => m.name);
  const CLOSING = 'Remember, a fire door is only effective when it is properly maintained and kept in working condition. Always ensure that the correct type of fire door is installed, fire-resistant seals are intact, door closers and latches function correctly, magnetic holders release as designed, doors are never wedged or tied open, and defects are promptly reported and rectified. A fire door may appear to be just another door on your ship, but in an emergency, it could be the barrier that prevents a small fire from becoming a major disaster. Keep it closed. Keep it maintained. Keep your ship safe!';
  window.FD_MODULES = MODULES; window.FD_CLOSING = CLOSING;

  /* ---------- Visuals ---------- */
  const svg = (content, label, w = 600, h = 370) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" class="q2-diagram fd-svg"><rect width="${w}" height="${h}" rx="14" fill="#edf7fd"/><g font-family="Inter,Segoe UI,Arial,sans-serif" fill="#173c59">${content}</g></svg>`;
  const T = (x, y, s, size = 16, w = 700, fill = '#173c59', anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}">${esc(s)}</text>`;
  const photo = (img, title, cap, alt, extra = '', cls = '') => `<figure class="cl-photo fd-photo ${cls}"><figcaption class="cl-photo-title">${esc(title)}</figcaption><div class="fd-photo-wrap"><img src="${IMG(img)}" alt="${esc(alt)}" loading="lazy"/>${extra}</div><p class="cl-photo-cap">${esc(cap)}</p></figure>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="fd-flame"><path d="M0 0c-26-10-30-40-12-62 2 16 12 20 14 8 4-24 18-30 22-52 18 30 26 58 6 84-6 14-18 24-30 22z" fill="#f26a1c"/><path d="M4 -2c-12-6-12-22-2-32 2 8 8 8 9 2 3-10 8-14 10-22 8 16 10 32-2 44-4 6-9 9-15 8z" fill="#ffc94a"/></g></g>`;
  const smoke = (x, y, r, cls = '') => `<circle class="fd-smoke ${cls}" cx="${x}" cy="${y}" r="${r}"/>`;

  function spreadSvg(open) {
    const room = '<rect x="40" y="70" width="220" height="230" rx="6" fill="#fff4ea" stroke="#5c7488" stroke-width="5"/><rect x="260" y="70" width="300" height="230" rx="6" fill="#f6fbff" stroke="#5c7488" stroke-width="5"/>';
    const door = open
      ? '<path d="M258 196 L258 296" stroke="#edf7fd" stroke-width="9"/><path d="M262 196 L312 176 L312 286 L262 296Z" fill="#e9dcc2" stroke="#7a3418" stroke-width="4"/><rect x="278" y="282" width="26" height="14" rx="2" fill="#b8874f" class="fd-wedge"/>'
      : '<rect x="252" y="196" width="16" height="100" rx="2" fill="#e9dcc2" stroke="#7a3418" stroke-width="4"/>';
    const fire = flame(120, 292, 1.25) + flame(176, 292, .9);
    const smokeL = smoke(110, 110, 26) + smoke(160, 100, 30) + smoke(210, 116, 24);
    const smokeR = open ? [[300, 112, 22], [360, 104, 28], [420, 116, 26], [480, 108, 24], [530, 122, 20], [330, 150, 16], [400, 150, 18]].map(([x, y, r], i) => smoke(x, y, r, `fd-drift d${i % 4}`)).join('') : '';
    const crew = open ? '' : '<g transform="translate(470 230)"><circle cx="0" cy="0" r="12" fill="#173c59"/><path d="M-14 58 0 14l14 44M0 14v-2" stroke="#173c59" stroke-width="9" stroke-linecap="round" fill="none"/></g><path d="M500 260h40" stroke="#2fc27a" stroke-width="4" marker-end="url(#fd-arr)"/>';
    return svg(`<defs><marker id="fd-arr" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M7 3.5 0 0v7Z" fill="#2fc27a"/></marker></defs>${room}${fire}${smokeL}${door}${smokeR}${crew}
      ${T(150, 52, 'CABIN ON FIRE', 15, 800, '#c2410c')}${T(410, 52, 'CORRIDOR · ESCAPE ROUTE', 15, 800)}
      <rect x="150" y="318" width="300" height="38" rx="19" fill="${open ? '#c2410c' : '#12936a'}"/>${T(300, 343, open ? 'Door open → smoke & heat spread' : 'Door closed → fire contained', 16, 800, '#fff')}`,
      open ? 'Fire in a cabin; the fire door is wedged open and smoke spreads into the corridor' : 'Fire in a cabin is contained behind the closed fire door; the corridor stays clear');
  }
  const PURPOSES = [
    { img: 'p1-contain', t: 'Containment of fire', d: 'Keeps the fire within the space where it started.', see: 'Fire glows round the edges of the closed door, but it cannot get through. The corridor in front stays clear and safe.' },
    { img: 'p2-smoke', t: 'Smoke control', d: 'Stops toxic smoke from spreading through corridors and stairways.', see: 'Smoke builds up against the top of the closed door, but the stairway and the escape route behind it stay clear.' },
    { img: 'p3-escape', t: 'Protection of escape routes', d: 'Keeps exits clear so the crew can escape safely.', see: 'With the fire door closed, the corridor stays free of smoke and the crew can follow the exit signs to the stairway.' },
    { img: 'p4-critical', t: 'Protection of critical spaces', d: 'Shields the bridge, control stations, machinery spaces and galley.', see: 'An A-60 fire door protects the engine control room, so it can still be used while a fire is fought elsewhere.' },
    { img: 'p5-structure', t: 'Protection of structural integrity', d: 'Limits heat reaching decks and bulkheads.', see: 'Insulation around the door and frame slows the heat reaching the steel bulkheads and decks, so they keep their strength.' }
  ];
  /* Explore sets: picture tiles (or one large picture) that open a narrated popup. */
  const CLASS_ROWS = { A: [['Construction', 'Steel or equivalent material'], ['Fire integrity', 'Stops smoke and flame for the whole standard fire test (60 minutes)'], ['Insulation', '0, 15, 30 or 60 minutes (A-0 to A-60)'], ['Typical use', 'Major fire boundaries: machinery spaces, stairways, control stations, galley']],
    B: [['Construction', 'Approved non-combustible materials'], ['Fire integrity', 'Stops flame for the first 30 minutes of the test'], ['Insulation', '0 or 15 minutes (B-0, B-15)'], ['Typical use', 'Accommodation: cabins, corridors, service spaces']],
    C: [['Construction', 'Approved non-combustible materials'], ['Fire integrity', 'No specified requirement'], ['Insulation', 'No specified requirement'], ['Typical use', 'Only where no A or B division is required']] };
  const EXPLORE = {
    purposes: { noun: 'Purpose', head: 'Tap a purpose to see it up close', items: PURPOSES },
    classA: { noun: 'Class A', single: true, items: [{ img: 'm2-a60-cutaway', t: 'Inside a Class A-60 door', d: 'Class A divisions are made of steel or equivalent material and stop smoke and flame for the whole standard fire test.', see: 'Two steel skins with thick mineral-wool insulation between them. Fire burns on one side; on the cool side the average temperature rise must stay within 140 °C, and within 180 °C at any point.' }] },
    aRatings: { noun: 'Rating', head: 'Tap a door to see what its rating means', items: [
      { img: 'r-a60', t: 'A-60', d: '60 minutes of fire integrity and 60 minutes of insulation.', see: 'The heaviest Class A door, with the thickest insulation. Used where the fire risk is highest, as set by the fire control plan.' },
      { img: 'r-a30', t: 'A-30', d: 'Stops smoke and flame for the whole test, with 30 minutes of insulation.', see: 'The cool side stays within the temperature limits for 30 minutes, then the insulation is no longer counted on.' },
      { img: 'r-a15', t: 'A-15', d: 'Stops smoke and flame for the whole test, with 15 minutes of insulation.', see: 'A lighter Class A door. It still stops fire and smoke, but it keeps the far side cool for only 15 minutes.' },
      { img: 'r-a0', t: 'A-0', d: 'Stops smoke and flame for the whole test, with no insulation time.', see: 'Fire and smoke cannot pass, but the steel on the far side can become hot. Used where the space on both sides has a lower fire risk.' }] },
    aWhere: { noun: 'Space', head: 'Tap a space to see why it needs a Class A boundary', items: [
      { img: 'z-engine', t: 'Machinery spaces', d: 'The engine room has the highest fire risk on board.', see: 'Its boundaries with the accommodation and the escape routes are high-rated Class A divisions, often A-60, so a fire there stays there.' },
      { img: 'z-stair', t: 'Stairway enclosures', d: 'Stairways are the escape routes between decks.', see: 'They are enclosed by Class A divisions with self-closing fire doors, so smoke and fire cannot climb through the ship.' },
      { img: 'z-galley', t: 'Galley', d: 'Cooking fires and hot oil make the galley a high-risk space.', see: 'Class A boundaries keep a galley fire away from the cabins and corridors around it.' },
      { img: 'z-ecr', t: 'Control stations', d: 'Control stations must keep working during a fire.', see: 'Spaces such as the engine control room are protected by Class A divisions, so the crew can still use them to fight the fire.' },
      { img: 'z-cabins', t: 'Accommodation', d: 'Cabins and corridors are mainly divided by Class B divisions.', see: 'The required class of every door is shown on the ship’s approved fire control plan, so always check it there.' }] },
    classB: { noun: 'Class B', single: true, items: [{ img: 'm2-b15-door', t: 'A Class B-15 cabin door', d: 'Class B divisions stop flame for the first 30 minutes of the standard fire test.', see: 'A lighter, steel-faced door in the accommodation. B-15 gives 15 minutes of insulation; B-0 gives none. The class is on the sign beside the door.' }] },
    classC: { noun: 'Class C', single: true, items: [{ img: 'm2-c-door', t: 'A Class C door', d: 'Class C divisions are made of approved non-combustible materials.', see: 'A simple door, here to a cabin bathroom. It has no fire-resistance requirement and is used only where no A or B division is needed.' }] },
    holder: { noun: 'Holder', single: true, items: [{ img: 'm3-holder', t: 'Magnetic door holder', d: 'An electromagnet on the bulkhead holds the fire door open during normal work.', see: 'The steel plate on the door sticks to the magnet while power flows. Below it is the release unit with its red button.' }] },
    sequence: { noun: 'Step', head: 'Tap each step to see it up close', items: [
      { img: 'm3-step1', t: 'Held open', d: 'Normally the electromagnet is energised and holds the door open.', see: 'The green light shows the holder is powered. The door stays open so crew and equipment can pass.' },
      { img: 'm3-alarm-close', video: 'assets/video/m3-release-close.mp4', t: 'Alarm: released and closed', d: 'When the fire alarm activates, the release circuit cuts the power to the magnet. The door closer then brings the door shut and the latch engages.', see: 'Listen for the alarm: the beacon flashes, the door swings free of the holder and closes completely. The fire boundary is restored.' }] },
    manual: { noun: 'Manual release', single: true, items: [{ img: 'm3-release', t: 'Manual release button', d: 'A manual release must also be provided.', see: 'Pressing the red button cuts the power to the magnet, so the door is released and closes on its own.' }] },
    'c3-recap': { noun: 'Recap', single: true, items: [{ img: 'm3-manual-close', t: 'When the holder fails', d: 'A holder that does not release on the alarm is a serious defect.', see: 'Close the door by hand if it is safe, report the defect at once and follow the ship’s emergency procedures.' }] },
    'f-insulation': { noun: 'Door 1', single: true, items: [{ img: 'f1-insulation', t: 'Damaged insulation', d: 'The facing of this B-15 door is torn and the insulation is exposed.', see: 'The door still closes, but it can no longer give its certified fire resistance. Report it and arrange an approved repair.' }] },
    'f-holder': { noun: 'Door 2', single: true, items: [{ img: 'm3-step3', t: 'Release on the alarm', d: 'On the fire alarm signal the holder must let the door go.', see: 'Here the alarm beacon is flashing and the door has closed by itself, exactly as designed.' }] },
    'f-seal': { noun: 'Door 3', single: true, items: [{ img: 'i2-seal', t: 'A gap in the frame seal', d: 'On the left the seal is continuous. On the right a section is torn away.', see: 'Through that gap smoke and flame can pass round a closed door, so it is a serious defect.' }] },
    'f-plan': { noun: 'Door 4', single: true, items: [{ img: 'f4-fireplan', t: 'The fire control plan', d: 'The approved fire control plan is displayed on board for the crew.', see: 'It shows the fire divisions and the class of every fire door. Compare it with the rating plate on the door.' }] },
    compare: { noun: 'Class', head: 'Tap a class to compare it', items: [
      { img: 'r-a60', t: 'Class A', d: 'The strongest fire boundary on board.', see: 'Steel construction that stops smoke and flame for the whole test, with 0 to 60 minutes of insulation.', rows: CLASS_ROWS.A },
      { img: 'm2-b15-door', t: 'Class B', d: 'The usual boundary in the accommodation.', see: 'Stops flame for the first 30 minutes, with 0 or 15 minutes of insulation.', rows: CLASS_ROWS.B },
      { img: 'm2-c-door', t: 'Class C', d: 'Non-combustible, with no fire rating.', see: 'Used only where the fire control plan does not need an A or B class division.', rows: CLASS_ROWS.C }] }
  };
  const EXPLORE_LINES = Object.values(EXPLORE).flatMap(x => x.items.map(p => `${p.t}. ${p.d} ${p.see}`));
  window.FD_EXPLORE_LINES = EXPLORE_LINES;
  function tilesHtml(key, seen) {
    const set = EXPLORE[key], n = set.items.length;
    if (set.single) {
      const p = set.items[0];
      return `<button type="button" class="fd-zoomfig" data-explore="${key}" data-i="0" aria-label="${esc(p.t)}. Open picture"><img src="${IMG(p.img)}" alt="${esc(p.see)}" loading="lazy"/><span class="fd-zoomfig-tag">⤢ Tap to explore</span>${seen.has(0) ? '<i class="fd-ptile-ok" aria-hidden="true">✓</i>' : ''}</button>`;
    }
    return `<div class="fd-ptiles"><p class="fd-ptiles-head"><span>${set.head}</span><b>${seen.size} / ${n} explored</b></p><div class="fd-ptiles-grid n${n}">${set.items.map((p, k) => `<button type="button" class="fd-ptile${seen.has(k) ? ' seen' : ''}" data-explore="${key}" data-i="${k}" aria-label="${esc(set.noun)} ${k + 1}: ${esc(p.t)}. Open ${p.video ? 'video' : 'picture'}"><span class="fd-ptile-img"><img src="${IMG(p.img)}" alt="" loading="lazy"/><b class="fd-ptile-num">${k + 1}</b>${p.video ? '<em class="fd-ptile-play" aria-hidden="true">▶</em>' : ''}${seen.has(k) ? '<i class="fd-ptile-ok" aria-hidden="true">✓</i>' : ''}<em class="fd-ptile-zoom" aria-hidden="true">⤢</em></span><strong>${esc(p.t)}</strong></button>`).join('')}</div></div>`;
  }
  function exploreDialog(key, k, seen, onChange, speak, stop) {
    const set = EXPLORE[key], items = set.items, n = items.length;
    let dlg = document.getElementById('fd-pdlg');
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'fd-pdlg'; dlg.className = 'fd-pdlg'; dlg.setAttribute('aria-labelledby', 'fd-pdlg-title');
      dlg.innerHTML = `<div class="fd-pdlg-card"><button type="button" class="fd-pdlg-x" aria-label="Close">×</button><figure class="fd-pdlg-fig"><img alt=""/><video playsinline controls preload="auto" hidden></video></figure><div class="fd-pdlg-copy"><p class="fd-pdlg-eye"></p><h3 id="fd-pdlg-title"></h3><p class="fd-pdlg-d"></p><div class="fd-pdlg-see"><b>In the picture</b><span></span></div><dl class="fd-pdlg-rows"></dl><button type="button" class="fd-pdlg-hear">▶ Hear Sarah</button><div class="fd-pdlg-dots" aria-hidden="true"></div><div class="fd-pdlg-nav"><button type="button" class="fd-pdlg-prev">← Previous</button><button type="button" class="fd-pdlg-next">Next →</button></div></div></div>`;
      document.body.appendChild(dlg);
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => { if (dlg.open) return; const v = dlg.querySelector('.fd-pdlg-fig video'); v.pause(); if (dlg._stop) dlg._stop(); });
      dlg.querySelector('.fd-pdlg-x').onclick = () => dlg.close();
    }
    dlg._stop = stop;
    const say = i => { const p = items[i]; speak(`${p.t}. ${p.d} ${p.see}`); };
    const show = i => {
      const p = items[i]; seen.add(i); onChange();
      const img = dlg.querySelector('.fd-pdlg-fig img'), vid = dlg.querySelector('.fd-pdlg-fig video');
      vid.pause(); vid.onended = null;
      if (p.video) {
        // Video steps: the clip's own sound (fire alarm) plays first, then Sarah explains.
        if (stop) stop();
        img.hidden = true; vid.hidden = false; vid.poster = IMG(p.img); vid.setAttribute('aria-label', `${p.t}: ${p.see}`);
        if (vid.getAttribute('src') !== p.video) vid.src = p.video; else vid.currentTime = 0;
        vid.onended = () => { if (dlg.open) say(i); };
        const pr = vid.play(); if (pr && pr.catch) pr.catch(() => say(i));
      } else {
        vid.hidden = true; vid.removeAttribute('src'); vid.load(); img.hidden = false; say(i);
      }
      dlg.querySelector('.fd-pdlg-hear').onclick = () => { vid.pause(); say(i); };
      if (!p.video) { img.src = IMG(p.img); img.alt = `${p.t}: ${p.see}`; }
      dlg.querySelector('.fd-pdlg-eye').textContent = set.single ? set.noun : `${set.noun} ${i + 1} of ${n}`;
      dlg.querySelector('#fd-pdlg-title').textContent = p.t;
      dlg.querySelector('.fd-pdlg-d').textContent = p.d;
      dlg.querySelector('.fd-pdlg-see span').textContent = p.see; dlg.querySelector('.fd-pdlg-see b').textContent = p.video ? 'In the video' : 'In the picture';
      const rows = dlg.querySelector('.fd-pdlg-rows'); rows.hidden = !p.rows; rows.innerHTML = p.rows ? p.rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('') : '';
      const dots = dlg.querySelector('.fd-pdlg-dots'); dots.hidden = n < 2; dots.innerHTML = items.map((_, j) => `<i class="${j === i ? 'on' : seen.has(j) ? 'seen' : ''}"></i>`).join('');
      const prev = dlg.querySelector('.fd-pdlg-prev'), next = dlg.querySelector('.fd-pdlg-next');
      prev.hidden = n < 2; prev.disabled = i === 0; prev.onclick = () => show(i - 1);
      next.textContent = i === n - 1 ? 'Done ✓' : 'Next →'; next.onclick = () => i === n - 1 ? dlg.close() : show(i + 1);
    };
    show(k); if (!dlg.open) dlg.showModal(); dlg.querySelector('.fd-pdlg-next').focus({ preventScroll: true });
  }
  function ratingsSvg() {
    const rows = [['A-60', 60], ['A-30', 30], ['A-15', 15], ['A-0', 0]];
    return svg(`${T(300, 44, 'CLASS A · INSULATION TIME', 17, 800)}${rows.map(([n, v], i) => { const y = 78 + i * 62; return `<text x="86" y="${y + 28}" text-anchor="end" font-size="22" font-weight="800">${n}</text><rect x="104" y="${y}" width="420" height="40" rx="8" fill="#dbe9f3"/><rect class="fd-bar" style="--w:${Math.max(6, v * 7)}px" x="104" y="${y}" width="${Math.max(6, v * 7)}" height="40" rx="8" fill="#f26a1c"/><text x="${116 + Math.max(6, v * 7)}" y="${y + 27}" font-size="17" font-weight="700">${v} min</text>`; }).join('')}${T(300, 350, 'Smoke & flame stopped for the whole standard fire test in every A class', 14, 600)}`, 'Bar chart of Class A insulation times: A-60 60 minutes, A-30 30, A-15 15, A-0 0');
  }
  function classCSvg() {
    return svg(`<rect x="210" y="60" width="180" height="250" rx="8" fill="#7a3418"/><rect x="226" y="76" width="148" height="234" rx="4" fill="#efe6d4"/><circle cx="350" cy="196" r="8" fill="#9aa3ab"/>${T(300, 196, 'C', 72, 900, '#7a3418')}${T(492, 180, 'Non-combustible', 16, 800)}${T(492, 202, 'materials', 16, 800)}${T(110, 180, 'No specified', 15, 700, '#5c7488')}${T(110, 200, 'fire integrity', 15, 700, '#5c7488')}${T(300, 346, 'Only where the approved arrangement needs no A or B class division', 14, 600)}`, 'Class C door: approved non-combustible materials, no specified fire integrity');
  }
  function compareHtml() {
    const r = [['Construction', 'Steel or equivalent', 'Approved materials', 'Non-combustible materials'], ['Flame integrity', '60 minutes', '30 minutes', 'No specified requirement'], ['Smoke / flame passage', 'Prevented during test', 'Prevented during test', 'No specified requirement'], ['Insulation', '0 / 15 / 30 / 60 min', '0 / 15 min', 'No specified requirement'], ['Typical application', 'Major fire boundaries', 'Accommodation divisions', 'Divisions not requiring A/B']];
    return `<div class="fd-compare"><table><thead><tr><th>Feature</th><th class="fd-a">Class A</th><th class="fd-b">Class B</th><th class="fd-c">Class C</th></tr></thead><tbody>${r.map(x => `<tr><th>${x[0]}</th><td>${x[1]}</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function sequenceSvg(st) {
    const angle = st === 0 ? 0 : st === 1 ? 0 : 1;
    const doorOpen = `<path d="M150 110 L270 90 L270 300 L150 290Z" fill="#e9dcc2" stroke="#7a3418" stroke-width="4"/><circle cx="250" cy="200" r="6" fill="#9aa3ab"/>`;
    const doorClosed = `<rect x="140" y="100" width="22" height="200" rx="3" fill="#e9dcc2" stroke="#7a3418" stroke-width="4"/>`;
    const magnet = `<g transform="translate(300 190)"><rect x="0" y="-22" width="40" height="44" rx="6" fill="#9aa3ab" stroke="#5c7488" stroke-width="3"/><rect x="40" y="-30" width="30" height="60" rx="5" fill="#c8ced3" stroke="#5c7488" stroke-width="3"/><circle cx="55" cy="-12" r="7" fill="#e7a52b"/><circle cx="55" cy="12" r="5" fill="#c2410c"/></g>`;
    const field = st === 0 ? '<g class="fd-field"><path d="M282 172q-10 18 0 36M274 164q-18 26 0 52" fill="none" stroke="#2f7bd6" stroke-width="4"/></g>' : '';
    const bell = st >= 1 ? `<g transform="translate(470 120)"><g class="${st === 1 ? 'fd-ring' : ''}"><circle r="34" fill="#c2410c"/><path d="M-14 10h28l-4-6v-12a10 10 0 0 0-20 0v12z" fill="#fff"/><circle cy="14" r="4" fill="#fff"/></g></g>` : '';
    const closer = `<rect x="128" y="86" width="90" height="12" rx="4" fill="#9aa3ab"/>`;
    const labels = ['Electromagnet energised · door held open', 'Fire alarm → release signal cuts the magnet', 'Closer shuts the door · latch engages'];
    return svg(`<rect x="120" y="80" width="12" height="226" fill="#7a3418"/>${closer}${angle ? doorClosed : doorOpen}${magnet}${field}${bell}${st === 2 ? '<path d="M200 230 q-30 10-52 0" fill="none" stroke="#12936a" stroke-width="5" marker-end="url(#fd-arr2)"/>' : ''}<defs><marker id="fd-arr2" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M7 3.5 0 0v7Z" fill="#12936a"/></marker></defs>
      ${[0, 1, 2].map(i => `<g transform="translate(${130 + i * 170} 336)"><circle r="16" fill="${i === st ? '#f26a1c' : i < st ? '#12936a' : '#c9d7e2'}"/>${T(0, 6, String(i + 1), 15, 800, '#fff')}</g>`).join('')}<path d="M146 336h138M316 336h138" stroke="#c9d7e2" stroke-width="3"/>${T(300, 44, labels[st], 17, 800, st === 1 ? '#c2410c' : st === 2 ? '#12936a' : '#173c59')}`, labels[st]);
  }
  function planSvg() {
    const rooms = [[60, 90, 150, 90, 'CABIN', 'B-15'], [210, 90, 150, 90, 'CABIN', 'B-15'], [360, 90, 180, 90, 'GALLEY', 'A-60'], [60, 210, 200, 90, 'CCR', 'A-60'], [260, 210, 130, 90, 'STAIR', 'A-0'], [390, 210, 150, 90, 'STORE', 'B-0']];
    return svg(`${T(300, 44, 'FIRE CONTROL PLAN · ACCOMMODATION DECK', 16, 800)}<rect x="50" y="80" width="500" height="230" fill="#fff" stroke="#173c59" stroke-width="3"/><rect x="50" y="180" width="500" height="30" fill="#f3e3c5"/>${rooms.map(([x, y, w, h, n, r]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#173c59" stroke-width="2"/>${T(x + w / 2, y + h / 2, n, 13, 700, '#5c7488')}<rect x="${x + w / 2 - 22}" y="${y < 150 ? y + h - 4 : y - 10}" width="44" height="14" rx="3" fill="${r.startsWith('A') ? '#c2410c' : '#2f7bd6'}"/>${T(x + w / 2, (y < 150 ? y + h - 4 : y - 10) + 11, r, 10, 800, '#fff')}`).join('')}${T(300, 200, 'CORRIDOR', 12, 700, '#7a5a2a')}${T(300, 345, 'Each door’s required rating is shown on the approved plan', 14, 600)}`, 'Simplified fire control plan showing the required fire rating of each door');
  }
  function damagedB15() {
    return photo('plate-b15', 'DOOR 1 · CLASS B-15', 'Insulation damaged → report and arrange approved repair', 'Class B-15 door with its rating plate', '<svg class="fd-overlay" viewBox="0 0 100 133" aria-hidden="true"><path d="M76 92 l10-6 6 9-4 10 8 6-9 8-12-5z" fill="#3a2a1e" opacity=".75"/><circle cx="84" cy="100" r="16" fill="none" stroke="#ff4a3d" stroke-width="1.6" class="fd-pulse"/></svg>');
  }

  function diagram(key, ctx) {
    const pinOverlay = idxs => `<svg class="fd-overlay fd-pins" viewBox="0 0 500 750" aria-label="Inspection hotspots">${idxs.map(i => { const x = CHECKS[i].pin[0] * 5, y = CHECKS[i].pin[1] * 7.5, done = ctx.reviewed.has(i); return `<g class="cl-hot fd-hot" data-check="${i}" data-cl-hot role="button" tabindex="0" aria-pressed="${done}" aria-label="Inspection point ${i + 1}: ${esc(CHECKS[i].t)}. Open guide"><circle class="cl-hot-pulse" cx="${x}" cy="${y}" r="30"/><circle class="cl-hot-dot" cx="${x}" cy="${y}" r="24"/><text class="mission-check-number cl-hot-num" x="${x}" y="${y + 8}" text-anchor="middle">${done ? '✓' : String(i + 1).padStart(2, '0')}</text></g>`; }).join('')}</svg>`;
    switch (key) {
      case 'spread': return photo(ctx.doorOpen ? 'm1-open' : 'm1-closed', ctx.doorOpen ? 'DOOR WEDGED OPEN' : 'DOOR CLOSED', ctx.doorOpen ? 'Smoke and heat pour into the corridor, the escape route' : 'The fire stays in the cabin; the corridor stays clear', ctx.doorOpen ? 'Cabin on fire with the fire door wedged open; smoke fills the corridor' : 'Cabin on fire behind a closed fire door; the corridor is clear', '', 'fd-wide');
      case 'purposes': return tilesHtml('purposes', ctx.seenSet('purposes'));
      case 'c1-recap': return photo('m1-closed', 'A CLOSED DOOR IS A FIRE BOUNDARY', 'Fire and smoke stay behind the closed door', 'Cabin fire contained behind a closed fire door', '', 'fd-wide');
      case 'classA': return tilesHtml('classA', ctx.seenSet('classA'));
      case 'aRatings': return tilesHtml('aRatings', ctx.seenSet('aRatings'));
      case 'aWhere': return tilesHtml('aWhere', ctx.seenSet('aWhere'));
      case 'classB': return tilesHtml('classB', ctx.seenSet('classB'));
      case 'classC': return tilesHtml('classC', ctx.seenSet('classC'));
      case 'compare': return tilesHtml('compare', ctx.seenSet('compare'));
      case 'holder': return tilesHtml('holder', ctx.seenSet('holder'));
      case 'sequence': return tilesHtml('sequence', ctx.seenSet('sequence'));
      case 'manual': return tilesHtml('manual', ctx.seenSet('manual'));
      case 'c3-recap': return tilesHtml('c3-recap', ctx.seenSet('c3-recap'));
      case 'insp-body': return photo('m4-door-hero', 'BODY, FRAME & SEALS', 'Tap a number to open its inspection guide', 'Ship fire door half open, with closer, seal, magnetic holder and a clear doorway', pinOverlay([0, 1]), 'fd-hotphoto');
      case 'insp-closer': return photo('m4-door-hero', 'CLOSER & HOLD-OPEN', 'Tap a number to open its inspection guide', 'Ship fire door half open, with closer, seal, magnetic holder and a clear doorway', pinOverlay([2, 3]), 'fd-hotphoto');
      case 'insp-holder': return photo('m4-door-hero', 'HOLDER & ACCESS', 'Tap a number to open its inspection guide', 'Ship fire door half open, with closer, seal, magnetic holder and a clear doorway', pinOverlay([4, 5]), 'fd-hotphoto');
      case 'insp-recap': return '';
      case 'f-insulation': return tilesHtml('f-insulation', ctx.seenSet('f-insulation'));
      case 'f-holder': return tilesHtml('f-holder', ctx.seenSet('f-holder'));
      case 'f-seal': return tilesHtml('f-seal', ctx.seenSet('f-seal'));
      case 'f-plan': return tilesHtml('f-plan', ctx.seenSet('f-plan'));
      default: return '';
    }
  }

  /* ---------- Mission controller ---------- */
  class FireMission {
    constructor(q, q2, game) { this.q = q; this.q2 = q2; this.game = game; this.root = q.root; this.$ = q.$; this.reset(); }
    reset() { this.explored = {}; const st = () => ({ selected: null, submitted: false, correct: false, awarded: false, order: null, tries: 0, points: 0 }); this.states = MODULES.map(st); this.finalStates = MODULES[4].final.map(st); this.fq = 0; this.reviewed = new Set(); this.index = 0; this.step = 0; this.doorOpen = true; this.seq = 0; this.reviewOnly = null; }
    seenSet(key) { return this.explored[key] || (this.explored[key] = new Set()); }
    get module() { return MODULES[this.index]; }
    get isFinal() { return this.index === 4; }
    get state() { return this.isFinal ? this.finalStates[this.fq] : this.states[this.index]; }
    active() { return ['mission-question', 'mission-lesson', 'mission-menu', 'mission-complete'].includes(this.q.mode); }
    completed() { return [0, 1, 2, 3].map(i => this.states[i].awarded).concat(this.finalStates.every(s => s.awarded)); }
    score() { return [0, 1, 2, 3].reduce((a, i) => a + this.states[i].points, 0) + this.finalStates.reduce((a, s) => a + s.points, 0); }
    passed() { return this.score() >= PASS; }
    enter(mode) {
      this.q.pause(); this.q.enter(); this.q.mode = mode;
      this.root.classList.remove('q1-intro-mode', 'q1-answered'); this.root.classList.add('q2-active', 'mission-active');
      this.root.classList.toggle('q1-lesson-mode', mode === 'mission-lesson');
      const m = this.module, n = m.number;
      this.game.currentChallengeIndex = n - 1; this.game.currentScene = 'scene-mission-five';
      try { this.game.updateStepper(n); } catch (e) {}
      this.$('q1-progress-bar').querySelectorAll('span').forEach((el, i) => el.classList.toggle('active', i < n));
      this.$('q1-progress-text').textContent = `Mission 0${n} / 05`;
      this.$('q1-eyebrow').textContent = `0${n} / ${m.name}`;
      this.$('q1-title').textContent = mode === 'mission-question' ? m.title : m.name;
      this.$('q1-subtitle').textContent = mode === 'mission-question' ? (this.isFinal ? `${MODULES[4].final[this.fq].door} of 4 · 10 points each` : `${m.points} points · Choose carefully.`) : 'Explore each topic with Training Officer Sarah.';
      this.$('q1-rule-tag').textContent = m.rule; this.$('q1-lesson-tabs').hidden = true;
      this.$('q1-footer-back').textContent = '← Mission Overview'; this.$('q1-footer-back').hidden = mode === 'mission-lesson'; // lessons already have “← Question” in their own controls
      this.$('q1-footer-note').textContent = `${this.score()} / 100 mission points`;
    }
    questionData() { const m = this.module; return this.isFinal ? m.final[this.fq] : m; }
    speech() {
      if (this.q.mode === 'mission-complete') return this.completionSpeech();
      if (this.q.mode === 'mission-menu') return 'Your Fire Door Mission has five missions. Choose a mission to continue or review.';
      if (this.q.mode === 'mission-lesson') { const s = this.module.steps[this.step]; return `${s.title} ${s.text} ${s.note}`; }
      const d = this.questionData(), s = this.state;
      if (s.submitted) return s.correct ? d.feedback : 'Let’s review before you answer again.';
      return this.isFinal ? (this.fq === 0 ? `${this.module.intro} ${d.question}` : d.question) : `${d.intro} ${d.question}`;
    }
    bindListen() { const b = this.$('q2-listen'); if (b) b.onclick = () => { this.q.muted = false; this.q.updateSound(); this.q.speak(this.speech()); }; }
    showQuestion(index = this.index, preserve = false) {
      this.index = Math.max(0, Math.min(4, index)); this.reviewOnly = null;
      const m = this.module, d = this.questionData(), s = this.state, n = d.options.length, keys = 'ABCD'.slice(0, n).split('');
      if (!preserve) { s.selected = null; s.submitted = false; s.correct = false; }
      if (!preserve || !s.order) s.order = window.LMFlow ? window.LMFlow.order(keys, s.order) : keys;
      this.enter('mission-question');
      const finalBar = this.isFinal ? `<div class="fd-final-doors" aria-label="Final mission progress">${m.final.map((f, i) => `<span class="${this.finalStates[i].awarded ? 'done' : ''}${i === this.fq ? ' cur' : ''}">🚪 ${f.door}${this.finalStates[i].awarded ? ' ✓' : ''}</span>`).join('')}</div>` : '';
      this.$('q1-content').innerHTML = `<div class="q1-layout q1-learning-layout q1-question-layout"><section class="q1-panel"><div class="q1-eyebrow">Mission 0${m.number} · ${esc(m.name)}${this.isFinal ? ` · ${d.door}` : ''} · ${this.isFinal ? 10 : m.points} points</div>${finalBar}${d.scene2 ? `<div class="fd-scene fd-scene-pair"><figure><img src="${IMG(d.scene[0])}" alt="${esc(d.scene[2])}" style="object-position:50% ${d.scene[1]}%"/><figcaption>${esc(d.scene2[4])}</figcaption></figure><figure><img src="${IMG(d.scene2[0])}" alt="${esc(d.scene2[2])}" style="object-position:50% ${d.scene2[1]}%"/><figcaption>${esc(d.scene2[3])}</figcaption></figure></div>` : d.scene ? `<figure class="fd-scene"><img src="${IMG(d.scene[0])}" alt="${esc(d.scene[2])}" style="object-position:50% ${d.scene[1]}%"/></figure>` : ''}<p class="fd-situation">${esc(this.isFinal ? (this.fq === 0 ? m.intro : 'Next door. Identify the correct action.') : d.intro)}</p><h2>${esc(d.question)}</h2><div class="q1-options" role="radiogroup" aria-label="${esc(m.name)} answer">${s.order.map((key, i) => `<button type="button" class="q1-choice" role="radio" aria-checked="false" data-answer="${key}" data-letter="${'ABCD'[i]}"><span class="q1-letter">${'ABCD'[i]}</span><span class="q1-answer">${esc(d.options['ABCD'.indexOf(key)])}</span></button>`).join('')}</div><div id="mission-feedback" role="status" aria-live="polite" hidden></div><button id="mission-submit" class="q1-primary" disabled>Check Answer →</button><button class="q1-play" id="mission-review" hidden>Review →</button><div class="q1-narrator"><span></span>Select one answer, then check your response.</div></section>${this.q2.guide(s.submitted && s.correct ? 'thumbsup' : 'thinking', s.submitted ? this.speech() : (this.isFinal && this.fq === 0 ? `${m.intro} ${d.question}` : d.question))}</div>`;
      this.root.querySelectorAll('[data-answer]').forEach(b => b.onclick = () => this.select(b.dataset.answer));
      this.$('mission-submit').onclick = () => this.submit(); this.bindListen();
      if (s.selected) this.select(s.selected, true); if (s.submitted) this.feedback();
      this.$('q1-title').focus({ preventScroll: true }); this.q.speak(this.speech());
    }
    select(key, restore = false) {
      const s = this.state; if ((s.submitted && !restore) || !s.order || !s.order.includes(key)) return;
      s.selected = key; this.root.querySelectorAll('[data-answer]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.answer === key))); this.$('mission-submit').disabled = false;
    }
    submit() {
      const s = this.state, m = this.module, d = this.questionData();
      if (s.submitted) { this.afterAnswer(); return; }
      if (!s.selected) return; s.submitted = true; s.correct = s.selected === 'A'; s.reviewing = !s.correct; s.tries++;
      if (s.correct && !s.awarded) { s.awarded = true; s.points = pointsFor(this.isFinal ? 10 : m.points, s.tries); if (s.points) this.game.addScore(s.points); }
      this.game.hasSubmitted = true; this.game.selectedOption = s.selected; this.feedback(); this.q.speak(this.speech());
      const go = () => this.afterAnswer();
      const lastFinal = this.isFinal && this.fq === 3;
      if (window.LMFlow) setTimeout(() => window.LMFlow.feedback(s.correct
        ? { correct: true, title: 'Correct!', text: `${d.feedback.replace(/^Correct! /, '')} Tip: ${d.tip}${s.tries === 1 ? '' : s.points ? ` (Second attempt: ${s.points} of ${this.isFinal ? 10 : m.points} points.)` : ' (No points: full points on the first attempt, half on the second.)'}`, action: this.isFinal ? (lastFinal ? 'Finish the mission' : `Next: ${m.final[this.fq + 1].door}`) : 'Explore the explanation', onAction: go }
        : { correct: false, title: 'Let’s review before you answer again.', text: this.isFinal ? `Review the ${d.door} explanation, then answer this question again.` : `Go through the Mission ${m.number} explanation step by step, then answer Question ${m.number} again.`, action: 'Review the explanation', onAction: go }), 450);
    }
    afterAnswer() {
      const s = this.state;
      if (this.isFinal) {
        if (!s.correct) { s.reviewing = true; this.reviewOnly = this.fq; this.showLesson(this.fq); return; }
        if (this.fq < 3) { this.fq++; this.showQuestion(4, this.state.submitted); return; }
        this.showCompletion(); return;
      }
      s.reviewing = !s.correct; this.showLesson(0);
    }
    feedback() {
      const s = this.state, d = this.questionData(), f = this.$('mission-feedback'); f.hidden = false; f.className = `q1-feedback${s.correct ? '' : ' q1-error'}`;
      f.innerHTML = s.correct ? `<strong>Correct!</strong>${esc(d.feedback.replace(/^Correct! /, ''))}` : '<strong>Let’s review the situation before proceeding.</strong>Review the explanation, then try again.';
      this.root.classList.add('q1-answered'); this.root.querySelectorAll('[data-answer]').forEach(b => { b.disabled = true; b.classList.toggle('q1-correct', s.correct && b.dataset.answer === 'A'); b.classList.toggle('q1-wrong', !s.correct && b.dataset.answer === s.selected); b.classList.toggle('q1-dimmed', s.correct ? b.dataset.answer !== 'A' : b.dataset.answer !== s.selected); });
      this.$('mission-submit').textContent = s.correct ? (this.isFinal ? (this.fq < 3 ? 'Next Door →' : 'Finish Mission →') : 'Explore the Explanation →') : 'Review the Explanation →'; this.$('mission-submit').disabled = false;
      this.q.setSarahPoses(s.correct ? 'thumbsup' : 'thinking', 'explaining'); this.q.setPose(s.correct ? 'thumbsup' : 'thinking'); const dl = this.$('q2-dialogue'); if (dl) dl.textContent = this.speech(); this.$('q1-footer-note').textContent = `${this.score()} / 100 mission points`;
    }
    checklist(indices) {
      return `<div class="mission-checklist" aria-label="Inspection learning checklist">${indices.map(i => `<button class="mission-check" data-check="${i}" aria-pressed="${this.reviewed.has(i)}"><span class="mission-check-number">${this.reviewed.has(i) ? '✓' : String(i + 1).padStart(2, '0')}</span><span><strong>${esc(CHECKS[i].t)}</strong><span>${esc(CHECKS[i].req)}</span></span></button>`).join('')}</div>`;
    }
    showLesson(step = 0, playing = false) {
      const m = this.module;
      const steps = m.steps;
      this.step = this.reviewOnly !== null && this.isFinal ? this.reviewOnly : Math.max(0, Math.min(steps.length - 1, step));
      this.enter('mission-lesson');
      const s = steps[this.step], finalReview = this.isFinal;
      const last = finalReview || this.step === steps.length - 1;
      const visible = finalReview ? [this.step] : steps.map((_, i) => i);
      const nextLabel = finalReview ? `Back to ${m.final[this.step].door} →` : last ? (this.state.correct ? (m.number === 4 ? 'Continue to the Final Mission →' : `Continue to Mission ${m.number + 1} →`) : `Back to Question ${m.number} →`) : 'Next →';
      const extra = s.key === 'spread' ? `<button class="q1-inspect" id="fd-door-toggle" aria-pressed="${!this.doorOpen}">${this.doorOpen ? 'Close the Fire Door ✓' : 'Wedge the Door Open ✕'}</button>`
        : '';
      const recap = s.key === 'insp-recap';
      this.$('q1-content').innerHTML = `<div class="q1-layout q1-learning-layout q2-learning-layout"><section class="q1-panel"><nav class="q2-step-tabs" aria-label="${esc(m.name)} topics">${visible.map(i => `<button data-step="${i}" aria-current="${i === this.step ? 'step' : 'false'}">${finalReview ? '' : (i + 1) + '. '}${esc(steps[i].label)}</button>`).join('')}</nav>
        <div class="q2-lesson-body${recap ? ' mission-checklist-recap' : ''}"><div class="q2-visual-panel"><div id="mission-illustration">${recap ? this.checklist(s.checks) : diagram(s.key, this)}</div>${extra}
        <span class="q2-visual-caption">${s.checks ? 'Inspect each point in order' : 'Training visual'}</span></div>
        <div class="q1-lesson-copy"><div class="q1-eyebrow">${finalReview ? m.final[this.step].door : `${this.step + 1} / ${steps.length}`} · ${esc(s.label)}</div><h2>${esc(s.title)}</h2><p class="q2-metric">${esc(s.metric)}</p><p>${esc(s.text)}</p><div class="q1-stat-note">${esc(s.note)}</div>${s.checks ? `<p class="mission-review-count" id="mission-check-count" role="status">${this.reviewed.size} / ${CHECKS.length} inspection points reviewed</p>` : ''}${s.checks && !recap ? this.checklist(s.checks) : ''}</div></div>
        <div class="q2-lesson-navigation"><div class="q1-pager" aria-label="Topic ${this.step + 1} of ${steps.length}">${visible.map(i => `<span class="${i <= this.step ? 'done' : ''}"></span>`).join('')}</div><button id="q1-play" class="q1-play" aria-pressed="false">▶ Play Walkthrough</button><div class="q1-lesson-controls"><button id="mission-prev" class="q1-quiet">${!finalReview && this.step ? '← Previous' : '← Question'}</button><span>${finalReview ? '1 / 1' : `${this.step + 1} / ${steps.length}`}</span><button type="button" id="mission-skip-learning" class="q1-quiet">Skip Learning →</button><button id="mission-next" class="q1-primary">${nextLabel}</button></div></div><p class="mission-finish-note" id="mission-finish-note" role="status"></p></section>${this.q2.guide(last ? 'thumbsup' : 'pointing', s.text)}</div>`;
      const st = this.state, reviewing = !!(st.reviewing && !st.correct);
      this.root.classList.toggle('lf-reviewing', reviewing);
      if (reviewing) {
        st.maxStep = Math.max(st.maxStep || 0, this.step);
        if (!finalReview && this.step === 0) this.$('mission-prev').hidden = true;
        if (finalReview) this.$('mission-prev').hidden = true;
        const copy = this.root.querySelector('.q1-lesson-copy'); if (copy) copy.insertAdjacentHTML('afterbegin', `<p class="lf-review-banner">${finalReview ? 'Read this explanation, then answer the question again.' : `Review all steps, then answer Question ${m.number} again.`}</p>`);
      }
      const reach = this.reachableStep();
      this.root.querySelectorAll('[data-step]').forEach(b => { const i = Number(b.dataset.step); if (i > reach || (reviewing && !finalReview && i > st.maxStep)) b.disabled = true; b.onclick = () => { if (!b.disabled && !finalReview) this.showLesson(i); }; });
      if (m.number === 4 || finalReview || !this.state.correct) this.$('mission-skip-learning').hidden = true;
      this.$('mission-prev').onclick = () => (!finalReview && this.step) ? this.showLesson(this.step - 1) : this.showQuestion(this.index, true);
      this.$('mission-next').onclick = () => this.next();
      this.$('mission-skip-learning').onclick = () => this.skipLearning();
      this.$('q1-play').onclick = () => this.q.playing ? this.q.pause() : this.play(); this.bindListen();
      if (EXPLORE[s.key]) {
        const key = s.key;
        const refresh = () => { const ill = this.$('mission-illustration'); if (ill && this.module.steps[this.step].key === key) { ill.innerHTML = diagram(key, this); bindTiles(); } };
        const bindTiles = () => this.root.querySelectorAll('[data-explore]').forEach(t => t.onclick = () => { this.q.pause(); exploreDialog(key, Number(t.dataset.i), this.seenSet(key), refresh, txt => { this.q.muted = false; this.q.updateSound(); this.q.speak(txt); }, () => this.q.narrator && this.q.narrator.stop()); });
        bindTiles();
      }
      if (s.key === 'spread') this.$('fd-door-toggle').onclick = () => { this.doorOpen = !this.doorOpen; this.$('mission-illustration').innerHTML = diagram('spread', this); const t = this.$('fd-door-toggle'); t.textContent = this.doorOpen ? 'Close the Fire Door ✓' : 'Wedge the Door Open ✕'; t.setAttribute('aria-pressed', String(!this.doorOpen)); };
      if (s.key === 'sequence') this.root.querySelectorAll('[data-seq]').forEach(b => b.onclick = () => { this.seq = Number(b.dataset.seq); this.$('mission-illustration').innerHTML = diagram('sequence', this); this.root.querySelectorAll('[data-seq]').forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.seq) === this.seq))); });
      this.updateFinish(); this.$('q1-title').focus({ preventScroll: true }); if (playing) this.play(); else this.q.speak(this.speech());
    }
    autoSequence() {
      clearInterval(this.seqTimer);
      this.seqTimer = setInterval(() => {
        const ill = this.$('mission-illustration');
        if (!ill || this.q.mode !== 'mission-lesson' || this.module.steps[this.step].key !== 'sequence') { clearInterval(this.seqTimer); this.seqTimer = null; return; }
        this.seq = (this.seq + 1) % 3; ill.innerHTML = diagram('sequence', this);
        this.root.querySelectorAll('[data-seq]').forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.seq) === this.seq)));
      }, 3200);
    }
    reachableStep() {
      if (this.module.number !== 4) return 99;
      const steps = this.module.steps;
      for (let i = 0; i < steps.length; i++) { const c = steps[i].checks; if (c && steps[i].key !== 'insp-recap' && c.some(k => !this.reviewed.has(k))) return i; }
      return steps.length - 1;
    }
    updateFinish() {
      if (this.module.number !== 4) return;
      const s = this.module.steps[this.step], next = this.$('mission-next'), note = this.$('mission-finish-note'); if (!next || !note) return;
      const last = this.step === this.module.steps.length - 1, open = (s.checks || []).filter(k => !this.reviewed.has(k)).length, missing = CHECKS.length - this.reviewed.size;
      if (last) { next.disabled = missing > 0; note.textContent = missing ? `Inspect and mark all ${CHECKS.length} points to continue (${missing} remaining).` : ''; }
      else { next.disabled = open > 0; note.textContent = open ? `Inspect and mark ${open === 1 ? 'the remaining point' : `both points`} above to continue.` : ''; }
      const reach = this.reachableStep();
      this.root.querySelectorAll('.q2-step-tabs [data-step]').forEach(b => { const i = Number(b.dataset.step); b.disabled = !(i <= reach && !(this.state.reviewing && !this.state.correct && i > (this.state.maxStep || 0))); });
    }
    skipLearning() { if (!this.state.correct || this.module.number === 4 || this.isFinal) return; this.q.pause(); this.goNextMission(); }
    goNextMission() {
      if (this.index < 3) { this.showQuestion(this.index + 1, this.states[this.index + 1].submitted); return; }
      if (this.index === 3) { this.fq = this.finalStates.findIndex(s => !s.awarded); if (this.fq < 0) this.fq = 0; this.showQuestion(4, this.finalStates[this.fq].submitted); return; }
      this.showCompletion();
    }
    next() {
      const nb = this.$('mission-next'); if (nb && nb.disabled) return;
      if (this.isFinal) { const s = this.state; s.reviewing = false; s.maxStep = 0; this.reviewOnly = null; this.q.pause(); this.showQuestion(4); return; }
      if (this.step < this.module.steps.length - 1) { this.showLesson(this.step + 1); return; }
      this.q.pause();
      if (!this.state.correct) { this.state.reviewing = false; this.state.maxStep = 0; this.showQuestion(this.index); return; }
      this.goNextMission();
    }
    play() {
      this.q.playing = true; this.$('q1-play').textContent = 'Ⅱ Pause Walkthrough'; this.$('q1-play').setAttribute('aria-pressed', 'true'); this.q.speak(this.speech());
      const wait = () => { if (!this.q.playing || this.root.hidden || this.q.mode !== 'mission-lesson') return; if (!this.q.muted && this.q.narrator.speaking) { this.q.timer = setTimeout(wait, 450); return; } if (this.isFinal || this.step === this.module.steps.length - 1 || (this.$('mission-next') && this.$('mission-next').disabled)) this.q.pause(); else this.showLesson(this.step + 1, true); };
      this.q.timer = setTimeout(wait, Math.max(6500, this.speech().split(/\s+/).length * 380 + 1000));
    }
    open(number) {
      if (number === 5) { this.fq = this.finalStates.findIndex(s => !s.awarded); if (this.fq < 0) this.fq = 0; this.showQuestion(4, this.finalStates[this.fq].submitted); return; }
      this.showQuestion(number - 1, this.states[number - 1].submitted);
    }
    showMenu() {
      this.enter('mission-menu'); this.index = 0;
      this.$('q1-title').textContent = 'Your Fire Door Mission'; this.$('q1-eyebrow').textContent = 'IMPORTANCE · TYPES · HOLDERS · INSPECTION · FINAL'; this.$('q1-subtitle').textContent = 'Five missions. One goal: keep every fire door ready.'; this.$('q1-rule-tag').textContent = `${this.score()} / 100 POINTS`; this.$('q1-progress-text').textContent = `${this.completed().filter(Boolean).length} / 5 completed`; this.$('q1-footer-back').textContent = '← Mission Intro';
      const done = this.completed(); this.$('q1-progress-bar').querySelectorAll('span').forEach((el, i) => el.classList.toggle('active', done[i]));
      this.$('q1-content').innerHTML = `<div class="q1-layout q1-learning-layout"><section class="q1-panel"><div class="q1-eyebrow">Mission Overview</div><h2>Choose a mission.</h2><p>Missions 1–4 earn 15 points each; the Final Mission earns 40 (4 doors × 10). A correct first answer earns full points, a correct second answer earns half. You need ${PASS} points to pass.</p><div class="mission-menu-grid">${TITLES.map((name, i) => `<button class="mission-menu-card" data-question="${i + 1}"><span class="mission-menu-number">0${i + 1}</span><span><strong>${name}</strong><span>${done[i] ? `Completed · ${i < 4 ? this.states[i].points : this.finalStates.reduce((a, s) => a + s.points, 0)} / ${MODULES[i].points} points` : `${MODULES[i].points} points · ready to start`}</span></span><span aria-hidden="true">${done[i] ? '✓' : '→'}</span></button>`).join('')}</div><div class="mission-menu-actions"><button id="mission-continue" class="q1-primary">${done.every(Boolean) ? 'Review Mission Summary' : 'Continue Mission →'}</button><button id="mission-intro" class="q1-quiet">Mission Intro</button></div></section>${this.q2.guide('greeting', 'Choose your next mission, or revisit one you have completed.')}</div>`;
      this.root.querySelectorAll('[data-question]').forEach(b => b.onclick = () => this.open(Number(b.dataset.question)));
      this.$('mission-continue').onclick = () => { const n = done.indexOf(false); if (n >= 0) this.open(n + 1); else this.showCompletion(); };
      this.$('mission-intro').onclick = () => this.q.showIntro(); this.bindListen(); this.$('q1-title').focus({ preventScroll: true });
    }
    completionSpeech() { return `Congratulations, Officer! You have completed all five Fire Door Mission challenges. ${CLOSING}`; }
    showCompletion() {
      if (!this.completed().every(Boolean) || this.reviewed.size < CHECKS.length) { this.showMenu(); return; }
      this.index = 4; this.enter('mission-complete'); const score = this.score(), speech = this.completionSpeech(); this.game.score = score; try { this.game.updateScoreDisplay(); } catch (e) {}
      this.$('q1-title').textContent = 'Mission Complete!'; this.$('q1-subtitle').textContent = 'Five missions completed. Keep it closed. Keep it maintained.'; this.$('q1-eyebrow').textContent = 'Fire door readiness · Mission debrief'; this.$('q1-progress-text').textContent = '5 / 5 Completed'; this.$('q1-rule-tag').textContent = `${score} / 100 POINTS`; this.$('q1-footer-back').textContent = '← Mission Overview';
      this.$('q1-content').innerHTML = `<section class="mission-victory" id="mission-victory"><div class="victory-main"><div><h2 id="victory-title">Congratulations, <em>Officer!</em></h2><p class="victory-message">You earned <strong>${score} mission points</strong>.</p></div></div></section><div class="q1-layout q1-learning-layout"><section class="q1-panel"><div class="q1-eyebrow">Your mission debrief</div><h2>Keep it closed.<br>Keep it maintained.</h2><p>When the alarm sounds, a closed fire door buys time. Take these checks with you on board.</p><div class="mission-menu-actions"><button class="q1-primary" id="mission-restart">Play Again ↻</button><button class="q1-quiet" id="mission-overview">Mission Overview →</button></div></section>${this.q2.guide('thumbsup', speech)}</div>`;
      this.$('mission-restart').onclick = () => this.restart(); this.$('mission-overview').onclick = () => this.showMenu();
      this.bindListen(); this.$('q1-title').focus({ preventScroll: true }); this.q.speak(speech); window.MissionVictory?.play(this.$('mission-victory'), score);
    }
    restart() { this.q.pause(); this.reset(); this.q2.reset(); this.game.score = 0; this.game.currentChallengeIndex = 0; this.game.hasSubmitted = false; this.game.selectedOption = null; try { this.game.updateScoreDisplay(); } catch (e) {} this.q.showIntro(); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const q = window.questionOne, q2 = window.questionTwo, game = window.gameController; if (!q || !q2 || !game) return;
    const mission = new FireMission(q, q2, game); window.missionFive = mission; window.fireMission = mission;
    const enter = q.enter.bind(q); q.enter = function () { this.root.classList.remove('mission-active'); enter(); };
    q.showQuestion = () => mission.showQuestion(0, mission.states[0].submitted);
    const speech = q.sceneSpeech.bind(q); q.sceneSpeech = () => mission.active() ? mission.speech() : speech();
    const footer = q.$('q1-footer-back').onclick;
    q.$('q1-footer-back').onclick = () => {
      if (!mission.active()) { footer(); return; }
      if (q.mode === 'mission-lesson') { if (mission.state.reviewing && !mission.state.correct) return; mission.showQuestion(mission.index, true); }
      else if (q.mode === 'mission-menu') q.showIntro(); else mission.showMenu();
    };
    q.$('q1-menu').onclick = () => mission.showMenu();
    q.root.addEventListener('keydown', e => {
      if (q.mode !== 'mission-question' || mission.state.submitted || e.altKey || e.ctrlKey || e.metaKey) return;
      if (/^[a-d]$/i.test(e.key)) { const b = q.root.querySelector(`[data-letter="${e.key.toUpperCase()}"]`); if (b) { e.preventDefault(); mission.select(b.dataset.answer); } }
    }, true);
    const go = game.goToScene.bind(game);
    game.goToScene = function (scene) {
      if (scene === 'scene-complete') { mission.showCompletion(); return; }
      if (['scene-challenge', 'scene-visualisation'].includes(scene)) { mission.showQuestion(mission.index, true); return; }
      go(scene);
    };
    game.loadChallenge = index => mission.open(index + 1);
    const m = location.hash.match(/^#m([1-5])(?:-(lesson))?$/);
    if (m) { const n = Number(m[1]); if (n === 5) mission.open(5); else if (m[2]) { mission.index = n - 1; mission.showLesson(0); } else mission.showQuestion(n - 1); }
    if (location.hash === '#overview') mission.showMenu();
    if (location.hash === '#complete') { mission.states.forEach(s => { s.awarded = true; s.points = 15; }); mission.finalStates.forEach(s => { s.awarded = true; s.points = 10; }); CHECKS.forEach((_, i) => mission.reviewed.add(i)); mission.showCompletion(); }
  });
})();
