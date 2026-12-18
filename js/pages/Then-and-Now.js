/* Then-and-Now: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n\n\n\n\n","\n",["section",{"style":"background: var(--bg); padding: 80px clamp(16px, 4.2vw, 80px) 72px;"},["\n  \n  ",["h1",{"class":"serif","style":"margin: 0; font-size: clamp(44px, 4vw, 56px); font-weight: 700; line-height: 1.1;"},["Then and Now"]],"\n  ",["p",{"style":"margin: 20px 0 0; max-width: 40rem; font-size: 20px; font-weight: 500; line-height: 30px; color: var(--muted);"},["Photographs from the Bhaktapur Development Project archive placed beside contemporary views of the same buildings, squares, and lanes."]],"\n"]],["div",{"style":"display: flex; justify-content: center; gap: 16px; padding: 10px clamp(16px, 4vw, 80px); align-items: flex-start; flex-direction: row"},["\n  ",["p",{"style":"margin: 0 0 16px; font-size: 16px; font-style: italic; font-weight: 500; text-transform: uppercase; color: var(--text); width: 100%"},["{{ headCount }}"]],"\n  \n",["div",{"style":"position: relative; width: min(305px, 100%);"},["\n    ",["label",{"for":"tb-theme","style":"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0);"},["Select theme"]],"\n    ",["select",{"id":"tb-theme","class":"tool-in","value":"{{ themeFilter }}","onChange":"{{ setThemeFilter }}","style":"width: 100%; padding: 0 40px 0 12px; appearance: none; -webkit-appearance: none; cursor: pointer;"},["\n      ",["sc-for",{"list":"{{ themeOptions }}","as":"o"},["\n        ",["option",{"value":"{{ o.value }}"},["{{ o.label }}"]],"\n      "]],"\n    "]],"\n    ",["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true","style":"position: absolute; right: 14px; top: 13px; pointer-events: none;"},[["path",{"d":"M6 9l6 6 6-6"},[]]]],"\n  "]],"\n",["div",{"style":"position: relative; width: min(305px, 100%);"},["\n    ",["label",{"for":"tb-search","style":"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0);"},["{{ searchLabel }}"]],"\n    ",["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true","style":"position: absolute; left: 12px; top: 13px; color: var(--text); pointer-events: none;"},[["circle",{"cx":"11","cy":"11","r":"7"},[]],["path",{"d":"M20 20l-4-4"},[]]]],"\n    ",["input",{"id":"tb-search","class":"tool-in","type":"search","value":"{{ q }}","onInput":"{{ setQ }}","onChange":"{{ setQ }}","placeholder":"Search","style":"width: 100%; padding: 0 12px 0 36px;"},[]],"\n  "]]]],"\n\n","\n",["section",{"aria-label":"Photograph pairs","style":"background: var(--bg); padding: 40px clamp(16px, 5.6vw, 108px) 160px;"},["\n  ",["sc-if",{"value":"{{ hasResults }}"},["\n    ",["ul",{"class":"tn-grid"},["\n      ",["sc-for",{"list":"{{ shown }}","as":"p","style":"background-color: #4d4d4d; opacity: 1"},["\n        ",["li",{"class":"tn-card","style":"gap: 10px; padding-top: 12px; padding-right: 12px; padding-bottom: 12px; padding-left: 12px; color: #4d4d4d"},["\n          ",["a",{"class":"tn-img","href":"{{ p.href }}","aria-label":"{{ p.openLabel }}"},["\n            ",["span",{"class":"tn-half"},[["img",{"src":"{{ p.then }}","alt":"","style":"filter: sepia(.25);"},[]]]],"\n            ",["span",{"class":"tn-half"},[["img",{"src":"{{ p.now }}","alt":""},[]]]],"\n            ",["span",{"class":"tn-seam","aria-hidden":"true"},[]],"\n            ",["span",{"class":"tn-knob","aria-hidden":"true"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[["path",{"d":"M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"},[]]]]]],"\n            ",["span",{"class":"tn-badge","style":"left: 10px;"},["{{ p.thenLabel }}"]],"\n            ",["span",{"class":"tn-badge","style":"right: 10px;"},["Today"]],"\n          "]],"\n          ",["p",{"class":"tn-meta"},["{{ p.meta }}"]],"\n          ",["h2",{"class":"corm tn-title"},[["a",{"href":"{{ p.href }}","class":"tn-title-btn","style":"color: inherit; text-decoration: none;"},["{{ p.title }}"]]]],"\n          ",["p",{"class":"tn-desc"},["{{ p.text }}"]],"\n          ",["div",{"class":"tn-foot"},["\n            ",["span",{"class":"mono"},["Credit: BDP Archive / GIZ Nepal"]],"\n            ",["a",{"class":"nl mono","href":"Exhibition.html#about","style":"display: inline-flex; align-items: center; gap: 5px; color: var(--accent-sm); font-weight: 500;"},["\n              ",["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 14v-2a9 9 0 0 1 18 0v2"},[]],["path",{"d":"M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"},[]],["path",{"d":"M3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"},[]]]],"\n              Audio Story\n            "]],"\n          "]],"\n        "]],"\n      "]],"\n    "]],"\n  "]],"\n  ",["sc-if",{"value":"{{ noResults }}"},["\n    ",["div",{"style":"border: 1px dashed var(--stroke); padding: 48px 24px; text-align: center;"},["\n      ",["p",{"class":"serif","style":"margin: 0; font-size: 28px; font-weight: 700;"},["No pairs match"]],"\n      ",["p",{"style":"margin: 10px 0 20px; font-size: 16px; color: var(--muted);"},["Try another place name, or show every theme."]],"\n      ",["button",{"type":"button","class":"btn","onClick":"{{ clearFilters }}","style":"background: var(--btn-bg); color: var(--btn-fg);"},["Show all pairs"]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, { q: '', themeFilter: 'all', open: null, pos: 50, shared: false });
    this.dlgRef = (el) => { if (el && el !== this._dlgEl) { this._dlgEl = el; try { el.focus(); } catch (e) {} } if (!el) { this._dlgEl = null; } };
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
    const THEMES = ['Heritage & monuments', 'Temples & shrines', 'Ponds & squares', 'Streets & water'];
    const q = (this.state.q || '').trim().toLowerCase();
    const tf = this.state.themeFilter || 'all';
    const list = PAIRS.filter((p) => (tf === 'all' || p.theme === tf) && (!q || (p.title + ' ' + p.place + ' ' + p.caption + ' ' + p.theme).toLowerCase().indexOf(q) !== -1));
    const total = PAIRS.length;
    const pad2 = (k) => (k < 10 ? '0' + k : '' + k);
    const shown = list.map((p, i) => Object.assign({}, p, {
      numLabel: pad2(PAIRS.indexOf(p) + 1),
      meta: p.place + ' · ' + p.thenLabel,
      openLabel: 'Open ' + p.title + ', then and now',
      href: 'Then-and-Now-Detail.html#' + p.slug,
      open: () => {}
    }));
    const openIdx = (this.state.open === null || this.state.open === undefined || this.state.open >= list.length) ? null : this.state.open;
    const sp = openIdx === null ? null : list[openIdx];
    const sel = sp ? {
      title: sp.title, caption: sp.caption, text: sp.text, theme: sp.theme, then: sp.then, now: sp.now,
      thenLabel: sp.thenLabel,
      dateLine: sp.place + ' · ' + (sp.thenLabel === '1970s' ? 'c. 1970s' : sp.thenLabel) + ' / today',
      altThen: sp.title + (sp.thenLabel === '1970s' ? ' in the 1970s' : ' in ' + sp.thenLabel),
      altNow: sp.title + ' today'
    } : { title: '', caption: '', text: '', theme: '', then: '', now: '', thenLabel: '', dateLine: '', altThen: '', altNow: '' };
    const go = (d) => { if (openIdx === null || !list.length) return; this.setState({ open: (openIdx + d + list.length) % list.length, pos: 50, shared: false }); };
    const close = () => this.setState({ open: null });
    const pos = this.state.pos === undefined ? 50 : this.state.pos;
    pageVals = {
      shown: shown,
      hasResults: shown.length > 0,
      noResults: shown.length === 0,
      headCount: (list.length === total ? total : list.length + ' of ' + total) + ' photograph pairs',
      searchLabel: 'Search pairs by place or name',
      countLabel: list.length === total ? total + ' pairs' : list.length + ' of ' + total + ' pairs',
      q: this.state.q || '',
      setQ: (e) => this.setState({ q: e.target.value, open: null }),
      themeFilter: tf,
      themeOptions: [{ value: 'all', label: 'All themes' }].concat(THEMES.map((t) => ({ value: t, label: t }))),
      setThemeFilter: (e) => this.setState({ themeFilter: e.target.value, open: null }),
      clearFilters: () => this.setState({ q: '', themeFilter: 'all' }),
      isOpen: openIdx !== null,
      sel: sel,
      dlgCounter: openIdx === null ? '' : (openIdx + 1) + ' / ' + list.length,
      prevPair: () => go(-1),
      nextPair: () => go(1),
      closePair: close,
      backdropClose: close,
      stop: (e) => e.stopPropagation(),
      dlgRef: this.dlgRef,
      dlgKeys: (e) => {
        if (e.key === 'Escape') { e.preventDefault(); close(); return; }
        if (e.target && e.target.type === 'range') return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      },
      pos: pos,
      posPct: pos + '%',
      posText: pos + ' percent earlier photograph',
      slide: (e) => this.setState({ pos: Number(e.target.value) }),
      shareLabel: this.state.shared ? 'Link copied' : 'Share',
      share: () => {
        const url = 'then-and-now/' + (sp ? sp.slug : '');
        try { if (navigator.clipboard) { navigator.clipboard.writeText(url).then(() => this.setState({ shared: true }), () => this.setState({ shared: true })); } else { this.setState({ shared: true }); } } catch (err) { this.setState({ shared: true }); }
      }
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
