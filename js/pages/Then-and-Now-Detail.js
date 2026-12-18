/* Then-and-Now-Detail: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n","\n",["section",{"style":"background: var(--bg); padding: 28px clamp(16px, 4.2vw, 80px) 0;"},["\n  ",["div",{"class":"bc-row"},["\n  ",["nav",{"aria-label":"Breadcrumb"},["\n    ",["ol",{"class":"bc"},["\n      ",["li",{},[["a",{"class":"nl","href":"Project.html"},["Home"]]]],"\n      ",["li",{},[["a",{"class":"nl","href":"Then-and-Now.html"},["Then & Now"]]]],"\n      ",["li",{},[["span",{"aria-current":"page"},["{{ d.title }}"]]]],"\n    "]],"\n  "]],"\n    ",["nav",{"class":"bc-pn","aria-label":"Previous and next pair"},["\n      ",["button",{"type":"button","class":"bc-btn","onClick":"{{ d.prev }}","aria-label":"{{ d.prevLabel }}","title":"{{ d.prevTitle }}"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M19 12H5M11 6l-6 6 6 6"},[]]]],"Previous"]],"\n      ",["span",{"class":"bc-count"},["{{ d.counter }}"]],"\n      ",["button",{"type":"button","class":"bc-btn","onClick":"{{ d.next }}","aria-label":"{{ d.nextLabel }}","title":"{{ d.nextTitle }}"},["Next",["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M5 12h14M13 6l6 6-6 6"},[]]]]]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n",["div",{"class":"xd-page"},["\n  ",["div",{"class":"xd-main"},["\n      ",["div",{"class":"xd-thumbs","role":"group","aria-label":"Views of this pair"},["\n        ",["button",{"type":"button","class":"xd-thumb","onClick":"{{ d.vCompare }}","aria-pressed":"{{ d.isCompare }}","aria-label":"Archive and today, side by side"},[["span",{"class":"xp-split","style":"position: absolute; inset: 0;"},[["img",{"src":"{{ d.then }}","alt":""},[]],["img",{"src":"{{ d.now }}","alt":""},[]]]]]],"\n        ",["button",{"type":"button","class":"xd-thumb","onClick":"{{ d.vThen }}","aria-pressed":"{{ d.isThen }}","aria-label":"{{ d.thenLabel }}"},[["img",{"src":"{{ d.then }}","alt":"","style":"filter: grayscale(1) sepia(.15);"},[]]]],"\n        ",["button",{"type":"button","class":"xd-thumb","onClick":"{{ d.vNow }}","aria-pressed":"{{ d.isNow }}","aria-label":"Today, 2026"},[["img",{"src":"{{ d.now }}","alt":""},[]]]],"\n      "]],"\n      ",["div",{"class":"xd-mount"},["\n        ",["div",{"class":"xd-view"},["\n          ",["sc-if",{"value":"{{ d.isCompare }}"},["\n            ",["img",{"class":"xd-then","src":"{{ d.then }}","alt":"{{ d.altThen }}"},[]],"\n            ",["img",{"src":"{{ d.now }}","alt":"{{ d.altNow }}","style":"clip-path: inset(0 0 0 {{ d.pos }}%);"},[]],"\n            ",["span",{"class":"xd-tag","style":"left: 16px;"},["{{ d.year }}"]],"\n            ",["span",{"class":"xd-tag","style":"right: 16px;"},["2026"]],"\n            ",["span",{"class":"xd-line","style":"left: {{ d.pos }}%;"},[]],"\n            ",["span",{"class":"xd-knob","style":"left: {{ d.pos }}%;","aria-hidden":"true"},[["svg",{"width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},[["path",{"d":"M9 7l-5 5 5 5M15 7l5 5-5 5"},[]]]]]],"\n            ",["input",{"class":"xd-range","type":"range","min":"0","max":"100","step":"1","value":"{{ d.pos }}","onInput":"{{ d.setPos }}","onChange":"{{ d.setPos }}","aria-label":"Drag to compare the archive photograph with today"},[]],"\n            ",["span",{"class":"xd-focus"},[]],"\n          "]],"\n          ",["sc-if",{"value":"{{ d.isThen }}"},["\n            ",["img",{"class":"xd-then","src":"{{ d.then }}","alt":"{{ d.altThen }}"},[]],["span",{"class":"xd-tag","style":"left: 16px;"},["{{ d.year }}"]],"\n          "]],"\n          ",["sc-if",{"value":"{{ d.isNow }}"},["\n            ",["img",{"src":"{{ d.now }}","alt":"{{ d.altNow }}"},[]],["span",{"class":"xd-tag","style":"right: 16px;"},["2026"]],"\n          "]],"\n        "]],"\n      "]],"\n      ",["div",{"class":"xd-panel"},["\n        ",["h1",{"id":"xd-title","class":"corm","style":"margin: 0; font-size: 32px; font-weight: 400; line-height: 1.05; color: #FFFBF4;"},["{{ d.title }}"]],"\n        ",["div",{"class":"xd-scroll"},["\n        ",["div",{"style":"display: flex; flex-direction: column; gap: 8px;"},["\n          ",["sc-for",{"list":"{{ d.paras }}","as":"tp"},["\n            ",["p",{"style":"margin: 0 0 6px; font-size: 16px; font-weight: 500; line-height: 22px; color: #FFFFFF;"},["{{ tp }}"]],"\n          "]],"\n        "]],"\n        ",["dl",{"style":"margin: 0; padding-top: 16px; border-top: .5px solid #4D4D4D; display: grid; grid-template-columns: 52px 1fr; gap: 12px; font-size: 12px;"},["\n          ",["dt",{"style":"color: #989898;"},["Credit"]],["dd",{"style":"margin: 0; color: #FFFBF4;"},["{{ d.credit }}"]],"\n        "]],"\n        "]],"\n        ",["div",{"class":"xd-actions","style":"display: flex; gap: 8px;"},["\n          ",["a",{"href":"Visit.html","style":"flex: 1 1 0; display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; background: #FFFBF4; color: #0D0D0D; font-size: 14px; text-decoration: none; border: 1px solid #4D4D4D;"},["\n            ",["svg",{"width":"15","height":"15","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"},[]],["circle",{"cx":"12","cy":"9.5","r":"2.5"},[]]]],"See on the map"]],"\n          ",["button",{"type":"button","onClick":"{{ d.share }}","style":"flex: 1 1 0; display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; background: transparent; color: #FFFBF4; font: inherit; font-size: 14px; border: .5px solid #4D4D4D; cursor: pointer;"},["\n            ",["svg",{"width":"15","height":"15","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["circle",{"cx":"18","cy":"5","r":"3"},[]],["circle",{"cx":"6","cy":"12","r":"3"},[]],["circle",{"cx":"18","cy":"19","r":"3"},[]],["path",{"d":"M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"},[]]]],"{{ d.shareLabel }}"]],"\n        "]],"\n      "]],"\n    "]],"\n  "]],"\n\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3;"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, { idx: 0, view: 'compare', pos: 50, aLang: 'en', speed: '1×', playId: null, shared: false });
    try { const h = decodeURIComponent((window.location.hash || '').slice(1)); const i = ["pujari-math", "nag-pokhari", "sweta-bhairab", "shiva-temple", "godavari-math", "chikampha-math", "dattatreya-mandir", "ram-mandir", "ganesh-mandir", "bholachhen", "salang-ganesh", "old-town-lane"].indexOf(h); if (i >= 0) this.state.idx = i; } catch (e) {}

  }
  renderVals() {
    const theme = this.state.theme || this.props.theme || 'light';
    const dark = theme === 'dark';
    const c = dark ? {
      bg: '#000000', bg2: '#111111', text: '#FFFFFF', body: '#FFFFFF', muted: '#BABABA', label: '#8C8C8C', dim: '#8C8C8C',
      accent: '#E40429', accentSm: '#F2384F', stroke: '#4D4D4D', btnBg: '#FFFFFF', btnFg: '#171717',
      pillBg: '#E40429', pillFg: '#FFFFFF', lineFilter: 'none', artFilter: 'none', activeBg: '#1E1E1E', tex: 'none'
    } : {
      bg: '#EBE7D7', bg2: '#E2DDCA', text: '#000000', body: '#1C1C1C', muted: '#4A473F', label: '#5A564C', dim: '#625E53',
      accent: '#E40429', accentSm: '#C00320', stroke: '#C7C0AA', btnBg: '#000000', btnFg: '#FFFFFF',
      pillBg: '#E40429', pillFg: '#FFFFFF', lineFilter: 'invert(1)', artFilter: 'brightness(.45) saturate(1.4)', activeBg: '#E0D9C3', tex: 'url(assets/e357aa9ca18b1f42f9ec5f5fd6658f02.jpg)'
    };
    const lang = this.state.lang;
    const ne = lang === 'ne';
    const NAVL = [
      { id: 'project', en: 'Project', ne: 'परियोजना', href: 'Project.html' },
      { id: 'exhibition', en: 'Exhibition', ne: 'प्रदर्शनी', href: 'Exhibition.html' },
      { id: 'resources', en: 'Resources', ne: 'स्रोतहरू', href: 'Resources.html' },
      { id: 'archive', en: 'Gallery', ne: 'ग्यालेरी', href: 'Photo-Archive.html' }
    ];
    const NAVR = [];
    const ACTIVE = 'thennow';
    const mk = (n) => ({ label: ne ? n.ne : n.en, href: n.href, current: n.id === ACTIVE ? 'page' : 'false', color: n.id === ACTIVE ? c.accentSm : 'var(--nav-fg)', weight: n.id === ACTIVE ? 700 : 500, bg: n.id === ACTIVE ? c.activeBg : 'transparent', outline: n.id === ACTIVE ? c.stroke : 'transparent' });
    let pageVals = {};
    const PAIRS = [
      { slug: 'pujari-math', title: 'Pujari Math and Peacock Window', place: 'Dattatreya Square', thenLabel: '1971', theme: 'Heritage & monuments', then: 'assets/5d8166b467f27cc0daf1a2bd59e4b965.jpg', now: 'assets/824196dfb0deca88edbca05a14a94c99.jpg',
        caption: 'Pujari Math, Dattatreya Square, 1971. The first building.',
        text: 'Where it began. In 1970 the German Government paid to repair this fifteenth-century priests’ house as a wedding gift for Crown Prince Birendra. German architects worked on it through 1971 and 1972. Today it holds the Woodcarving Museum and the Peacock Window.' },
      { slug: 'nag-pokhari', title: 'Nag Pokhari', place: 'Bhaktapur Durbar Square', thenLabel: '1970s', theme: 'Ponds & squares', then: 'assets/3ad3a1df6558fdcc72e3115f142391da.jpg', now: 'assets/8df8635ceaffbf86cb28e19d376dbec7.jpg',
        caption: 'Nag Pokhari, 1970s. A pond with four shrines around it.',
        text: 'Work at Nag Pokhari covered the Saraswati and Shiva temples, the Sweta Bhairab shrine and the small chiba shrines, so that the pond could stay in use for worship.' },
      { slug: 'sweta-bhairab', title: 'Sweta Bhairab', place: 'Nag Pokhari', thenLabel: '1970s', theme: 'Temples & shrines', then: 'assets/9d4058022982e8813542f14ed295d246.jpg', now: 'assets/6fd347234c918bc39d467ddb9b624fd5.jpg',
        caption: 'Sweta Bhairab, Nag Pokhari, 1970s. The brick cupola was kept.',
        text: 'Damaged bricks were replaced and the decorative work made again, while the brick cupola that gives the shrine its character was kept.' },
      { slug: 'shiva-temple', title: 'Shiva Temple', place: 'Nag Pokhari', thenLabel: '1970s', theme: 'Temples & shrines', then: 'assets/ebf9cda0a4f1410f8da89b7e5e661183.jpg', now: 'assets/02e8cf85b1101671d6989a14f74641ca.jpg',
        caption: 'Shiva Temple, Nag Pokhari, 1970s. Rebuilt from its own stones.',
        text: 'The temple was taken apart and put back together piece by piece, reusing its original carved stone and terracotta. The method is called anastylosis.' },
      { slug: 'godavari-math', title: 'Godavari Math', place: 'Dattatreya Square', thenLabel: '1970s', theme: 'Heritage & monuments', then: 'assets/965163343e9548d14c3e2361dce9f662.jpg', now: 'assets/5a383efe0f6a6ff27e764d300875a197.jpg',
        caption: 'Godavari Math, Dattatreya Square, 1970s.',
        text: 'One of the maths, or priests’ houses, around Dattatreya Square. Its structure and carved windows were repaired so that it could stay in use.' },
      { slug: 'chikampha-math', title: 'Chikampha Math', place: 'Dattatreya Square', thenLabel: '1970s', theme: 'Heritage & monuments', then: 'assets/a5247b35a5a7f4f3f7fc67063f1b68d4.jpg', now: 'assets/8202cd16ba6ac9285fefa15cd6dcf8f9.jpg',
        caption: 'Chikampha Math, Dattatreya Square, 1970s. Scaffolding up, work under way.',
        text: 'Chikampha Math kept its traditional design and was fitted out for a new use. Today it houses a museum of brass and bronze work.' },
      { slug: 'dattatreya-mandir', title: 'Dattatreya Mandir', place: 'Dattatreya Square', thenLabel: '1970s', theme: 'Temples & shrines', then: 'assets/f19acfe21ed0a3024104079847e27d69.jpg', now: 'assets/36c83595afbe82a2bfc95af89d84bcfc.jpg',
        caption: 'Dattatreya Mandir, Dattatreya Square, 1970s. Still in daily worship.',
        text: 'One of Bhaktapur’s best known temples. The work cared for its sacred art and made the building better able to stand the weather, so that worship could carry on.' },
      { slug: 'ram-mandir', title: 'Ram Mandir', place: 'Bhaktapur', thenLabel: '1970s', theme: 'Temples & shrines', then: 'assets/4a2f84918a144abf57413b14d0ab3417.jpg', now: 'assets/7e791d7aaec4e8dd7200515010058de0.jpg',
        caption: 'Ram Mandir, 1970s. One roof then, two now.',
        text: 'Before the work the Ram Mandir had a single roof. Digging uncovered carved lion heads, cornice bricks and a timber serpent, which were built back into a two-tiered temple following its original design.' },
      { slug: 'ganesh-mandir', title: 'Ganesh Mandir', place: 'Bholachhen', thenLabel: '1970s', theme: 'Temples & shrines', then: 'assets/862dbc6dcec45c27c03b09364c3cbe00.jpg', now: 'assets/cb11d966606c723b60cf36d5d0be99b0.jpg',
        caption: 'Ganesh Mandir, Bholachhen, 1970s. Measured and drawn by hand first.',
        text: 'A shikhara-style temple of shaped terracotta brick. The project team measured and drew it before any work began. Masons then rebuilt the damaged brickwork and carving.' },
      { slug: 'bholachhen', title: 'Bholachhen', place: 'Bholachhen', thenLabel: '1970s', theme: 'Ponds & squares', then: 'assets/4ce890394ac0f6e2a76f09aa95183687.jpg', now: 'assets/369859e040babb4c5dd0e42e2fd9bb4c.jpg',
        caption: 'Bholachhen pond, 1970s. The same houses, the same water.',
        text: 'Buildings around Bholachhen, among them Mahakali Dyochhen, were repaired with their carved window frames and brickwork intact, and stayed in everyday use by the neighbourhood.' },
      { slug: 'salang-ganesh', title: 'Salang Ganesh', place: 'Bhaktapur', thenLabel: '1970s', theme: 'Ponds & squares', then: 'assets/5a94f573bddf79ef2990bc235ff528fe.jpg', now: 'assets/e20f69a95a7a7aae25187c3bd594c8e7.jpg',
        caption: 'Salang Ganesh and its pond, 1970s.',
        text: 'The Salang Ganesh shrine and its sacred pond were repaired for ritual and community life, with better water management around the pond.' },
      { slug: 'old-town-lane', title: 'An old town lane', place: 'Old town', thenLabel: '1970s', theme: 'Streets & water', then: 'assets/18c12dd9f447d57a9d1525b89e6e6657.jpg', now: 'assets/5fa60ac6ed3e9b0146e8437e5fee8f86.jpg',
        caption: 'Old town lane, 1970s. The drains went in before the paving.',
        text: 'Water and sewer pipes were laid first. Then streets, squares and courtyards were paved again with bricks made in Bhaktapur.' }
    ];
    const PANELS = PAIRS.map((p) => ({ slug: p.slug, title: p.title, year: p.thenLabel, then: p.then, now: p.now, caption: p.caption, paras: [p.text], theme: p.theme, site: p.place }));
    const NP = PANELS.length;
    const di = typeof this.state.idx === 'number' ? this.state.idx : 0;
    const dp = PANELS[di];
    const aLang = this.state.aLang || 'en';
    const speed = this.state.speed || '1×';
    const playId = this.state.playId || null;
    const view = this.state.view || 'compare';
    const goPanel = (i) => { const n = (i + NP) % NP; try { history.replaceState(null, '', '#' + PANELS[n].slug); } catch (e) {} this.setState({ idx: n, view: 'compare', pos: 50, shared: false, playId: null }); };
    pageVals = {
      d: dp ? (() => {
        const pl = playId === dp.slug;
        const pos = typeof this.state.pos === 'number' ? this.state.pos : 50;
        return {
          counter: (di + 1) + ' / ' + NP, site: dp.site, title: dp.title, caption: dp.caption, theme: dp.theme, year: dp.year, then: dp.then, now: dp.now,
          altThen: 'Archive photograph of ' + dp.site + ', ' + dp.year, altNow: dp.site + ' today, 2026', thenLabel: 'Archive photograph, ' + dp.year,
          credit: 'BDP Archive / GIZ Nepal', paras: dp.paras, length: '1:00',
          isCompare: view === 'compare', isThen: view === 'then', isNow: view === 'now',
          vCompare: () => this.setState({ view: 'compare' }), vThen: () => this.setState({ view: 'then' }), vNow: () => this.setState({ view: 'now' }),
          pos: pos, setPos: (e) => this.setState({ pos: Number(e.target.value) }),
          isNe: aLang === 'ne', isEn: aLang === 'en',
          neBg: aLang === 'ne' ? '#FFFBF4' : 'transparent', neFg: aLang === 'ne' ? '#0D0D0D' : '#BABABA',
          enBg: aLang === 'en' ? '#FFFBF4' : 'transparent', enFg: aLang === 'en' ? '#0D0D0D' : '#BABABA',
          setNe: () => this.setState({ aLang: 'ne' }), setEn: () => this.setState({ aLang: 'en' }),
          playing: pl, notPlaying: !pl, playLabel: (pl ? 'Pause' : 'Play') + ' the audio guide',
          toggle: () => this.setState({ playId: pl ? null : dp.slug }),
          pending: 'The ' + (aLang === 'ne' ? 'Nepali' : 'English') + ' recording for this pair will be added before 19 January. The transcript is below.',
          speeds: ['0.75×', '1×', '1.25×', '1.5×', '2×'].map((v) => ({ label: v, on: v === speed, bg: v === speed ? '#FFFBF4' : 'transparent', fg: v === speed ? '#0D0D0D' : '#BABABA', pick: () => this.setState({ speed: v }) })),
          shareLabel: this.state.shared ? 'Link copied' : 'Share',
          share: () => { try { if (navigator.clipboard) navigator.clipboard.writeText(dp.title + ': ' + dp.caption).catch(() => {}); } catch (err) {} this.setState({ shared: true }); },
          prevTitle: PANELS[(di - 1 + NP) % NP].title, nextTitle: PANELS[(di + 1) % NP].title,
          prevLabel: 'Previous pair: ' + PANELS[(di - 1 + NP) % NP].title, nextLabel: 'Next pair: ' + PANELS[(di + 1) % NP].title,
          prev: () => goPanel(di - 1), next: () => goPanel(di + 1)
        };
      })() : {},
    };

    return Object.assign(pageVals, {
      c: c,
      visitColor: ACTIVE === 'visit' ? c.accentSm : 'var(--nav-fg)',
      hdrClass: ACTIVE === 'home' ? 'hdr hdr-over' : 'hdr',
      visitBg: ACTIVE === 'visit' ? c.activeBg : 'transparent',
      navL: NAVL.map(mk),
      navR: NAVR.map(mk),
      isDark: dark,
      isLight: !dark,
      sunColor: dark ? 'var(--nav-fg)' : c.accentSm,
      moonColor: dark ? c.accentSm : 'var(--nav-fg)',
      setDark: () => this.setState({ theme: 'dark' }),
      setLight: () => this.setState({ theme: 'light' }),
      isEn: !ne,
      isNe: ne,
      enColor: ne ? c.muted : c.accentSm,
      neColor: ne ? c.accentSm : c.muted,
      setEn: () => this.setState({ lang: 'en' }),
      setNe: () => this.setState({ lang: 'ne' }),
      t: ne ? { title: 'हरेक इँटाको एउटा कथा छ', titleLang: 'ne' } : { title: 'Every Brick Tells a Story', titleLang: 'en' }
    });
  }
}
DC.mount(TEMPLATE, Component, {"theme":"light"});
})();
