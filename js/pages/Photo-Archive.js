/* Photo-Archive: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n\n\n",["div",{"style":"display: flex; justify-content: flex-end; align-items: center; flex-wrap: wrap; gap: 16px; padding: 10px clamp(16px, 4vw, 80px);"},["\n  ",["p",{"role":"status","style":"margin: 0 auto 0 0; font-size: 16px; font-weight: 500; color: var(--muted);"},[["span",{"style":"font-family: Playfair Display, serif; font-size: 28px; font-weight: 600; color: var(--text);"},["{{ countNum }}"]]," {{ countWord }}"]],"\n  ",["div",{"style":"position: relative; width: min(305px, 100%);"},["\n    ",["label",{"for":"tb-search","style":"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0);"},["{{ searchLabel }}"]],"\n    ",["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true","style":"position: absolute; left: 12px; top: 13px; color: var(--text); pointer-events: none;"},[["circle",{"cx":"11","cy":"11","r":"7"},[]],["path",{"d":"M20 20l-4-4"},[]]]],"\n    ",["input",{"id":"tb-search","class":"tool-in","type":"search","value":"{{ q }}","onInput":"{{ setQ }}","onChange":"{{ setQ }}","placeholder":"Search","style":"width: 100%; padding: 0 12px 0 36px;"},[]],"\n  "]],"\n  ",["div",{"style":"position: relative; width: min(305px, 100%);"},["\n    ",["label",{"for":"tb-theme","style":"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0);"},["Select theme"]],"\n    ",["select",{"id":"tb-theme","class":"tool-in","value":"{{ themeFilter }}","onChange":"{{ setThemeFilter }}","style":"width: 100%; padding: 0 40px 0 12px; appearance: none; -webkit-appearance: none; cursor: pointer;"},["\n      ",["sc-for",{"list":"{{ themeOptions }}","as":"o"},["\n        ",["option",{"value":"{{ o.value }}"},["{{ o.label }}"]],"\n      "]],"\n    "]],"\n    ",["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true","style":"position: absolute; right: 14px; top: 13px; pointer-events: none;"},[["path",{"d":"M6 9l6 6 6-6"},[]]]],"\n  "]],"\n"]],"\n\n",["h1",{"style":"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); margin: 0;"},["Gallery"]],"\n\n","\n",["section",{"aria-label":"Photographs","style":"padding: 32px clamp(16px, 4.2vw, 80px) 140px; background: var(--bg);"},["\n  ",["div",{},["\n    ",["sc-if",{"value":"{{ hasResults }}"},["\n      ",["ul",{"class":"masonry"},["\n        ",["sc-for",{"list":"{{ shown }}","as":"it"},["\n          ",["li",{"class":"m-item"},["\n            ",["button",{"type":"button","class":"m-card","onClick":"{{ it.open }}","aria-label":"{{ it.openLabel }}"},["\n              ",["span",{"class":"m-img","style":"aspect-ratio: {{ it.ratio }}; background: {{ it.plate }};"},["\n                ",["img",{"src":"{{ it.src }}","alt":"{{ it.alt }}","width":"{{ it.w }}","height":"{{ it.h }}","loading":"lazy","style":"filter: {{ it.filter }}; object-fit: {{ it.fit }};"},[]],"\n                ",["span",{"class":"m-badge"},["{{ it.era }}"]],"\n                ",["span",{"class":"m-zoom","aria-hidden":"true"},["\n                  ",["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[["path",{"d":"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"},[]]]],"\n                "]],"\n              "]],"\n              ",["span",{"class":"m-cap"},["{{ it.caption }}"]],"\n              ",["span",{"class":"m-meta"},["{{ it.place }} · {{ it.theme }}"]],"\n            "]],"\n          "]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["sc-if",{"value":"{{ noResults }}"},["\n      ",["div",{"style":"border: 1px dashed var(--stroke); padding: 48px 24px; text-align: center;"},["\n        ",["p",{"class":"serif","style":"margin: 0; font-size: 28px; font-weight: 700;"},["No photographs match"]],"\n        ",["p",{"style":"margin: 10px 0 20px; font-size: 16px; color: var(--body);"},["Try another place name, or show every theme."]],"\n        ",["button",{"type":"button","class":"btn","onClick":"{{ clearFilters }}","style":"border: 0; cursor: pointer; background: var(--btn-bg); color: var(--btn-fg);"},["Show all photographs"]],"\n      "]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n",["sc-if",{"value":"{{ isOpen }}"},["\n  ",["div",{"class":"dlg-backdrop","onClick":"{{ backdropClose }}"},["\n    ",["div",{"class":"dlg","role":"dialog","aria-modal":"true","aria-labelledby":"pv-title","tabIndex":"-1","ref":"{{ dlgRef }}","onKeyDown":"{{ dlgKeys }}","onClick":"{{ stop }}"},["\n      ",["div",{"style":"display: flex; align-items: center; justify-content: space-between; padding: 12px 32px; gap: 16px;"},["\n        ",["p",{"aria-live":"polite","style":"margin: 0; font-size: 12px; letter-spacing: .01em; color: #989898;"},["{{ dlgCounter }}"]],"\n        ",["div",{"style":"display: flex; gap: 4px;"},["\n          ",["button",{"type":"button","class":"dlg-btn","onClick":"{{ prevPair }}","aria-label":"Previous photograph"},["\n            ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M15 6l-6 6 6 6"},[]]]],"\n          "]],"\n          ",["button",{"type":"button","class":"dlg-btn","onClick":"{{ nextPair }}","aria-label":"Next photograph"},["\n            ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M9 6l6 6-6 6"},[]]]],"\n          "]],"\n          ",["button",{"type":"button","class":"dlg-btn","onClick":"{{ closePair }}","aria-label":"Close"},["\n            ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]],"\n          "]],"\n        "]],"\n      "]],"\n      ",["div",{"class":"dlg-body"},["\n        ",["div",{"class":"dlg-stage","style":"display: flex; align-items: center; justify-content: center;"},["\n          ",["div",{"style":"background: #FFFBF4; padding: 17px; box-shadow: 0 12px 40px rgba(0,0,0,.45); max-width: 100%; box-sizing: border-box;"},["\n            ",["img",{"src":"{{ sel.src }}","alt":"{{ sel.alt }}","style":"display: block; max-width: 100%; max-height: 64vh; width: auto; height: auto; margin: 0 auto; filter: {{ sel.filter }}; background: {{ sel.plate }};"},[]],"\n          "]],"\n        "]],"\n        ",["aside",{"class":"dlg-panel"},["\n          ",["div",{"style":"display: flex; flex-direction: column; gap: 8px;"},["\n            ",["p",{"style":"margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #F2384F;"},["{{ sel.era }}"]],"\n            ",["h2",{"id":"pv-title","class":"corm","style":"margin: 0; font-size: 32px; font-weight: 400; line-height: 34px; letter-spacing: -0.015em; color: #FFFBF4;"},["{{ sel.title }}"]],"\n            ",["p",{"style":"margin: 0; font-size: 12px; line-height: 18px; letter-spacing: .01em; color: #989898;"},["{{ sel.place }}"]],"\n          "]],"\n          ",["p",{"style":"margin: 0; font-size: 14px; line-height: 22px; letter-spacing: .01em; color: #A8A8A8;"},["{{ sel.caption }}"]],"\n          ",["dl",{"style":"margin: 0; border-top: .5px solid #4D4D4D; padding-top: 16px; display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 12px; font-size: 12px; line-height: 16px;"},["\n            ",["dt",{"style":"color: #989898;"},["Credit"]],["dd",{"style":"margin: 0; color: #FFFBF4;"},["{{ sel.credit }}"]],"\n            ",["dt",{"style":"color: #989898;"},["Theme"]],["dd",{"style":"margin: 0; color: #FFFBF4;"},["{{ sel.theme }}"]],"\n          "]],"\n          ",["div",{"style":"flex: 1 1 auto; min-height: 24px;"},[]],"\n          ",["div",{"style":"display: flex; gap: 8px;"},["\n            ",["a",{"href":"#map","class":"dlg-cta","style":"background: #FFFBF4; color: #0D0D0D; border: .5px solid #FFFBF4;"},["\n              ",["svg",{"width":"15","height":"15","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"},[]],["circle",{"cx":"12","cy":"10","r":"2.5"},[]]]],"\n              See on the map\n            "]],"\n            ",["button",{"type":"button","class":"dlg-cta","onClick":"{{ share }}","style":"background: transparent; color: #FFFBF4; border: .5px solid #4D4D4D;"},["\n              ",["svg",{"width":"15","height":"15","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["circle",{"cx":"18","cy":"5","r":"3"},[]],["circle",{"cx":"6","cy":"12","r":"3"},[]],["circle",{"cx":"18","cy":"19","r":"3"},[]],["path",{"d":"M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"},[]]]],"\n              {{ shareLabel }}\n            "]],"\n          "]],"\n          ",["p",{"style":"margin: 0; font-size: 12px; line-height: 18px; color: #989898;"},["Free for personal and educational use."]],"\n        "]],"\n      "]],"\n    "]],"\n  "]],"\n"]],"\n\n\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3;"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, { q: '', themeFilter: 'all', era: 'all', open: null, shared: false });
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
    const ACTIVE = 'archive';
    const mk = (n) => ({ label: ne ? n.ne : n.en, href: n.href, current: n.id === ACTIVE ? 'page' : 'false', color: n.id === ACTIVE ? c.accentSm : 'var(--nav-fg)', weight: n.id === ACTIVE ? 700 : 500, bg: n.id === ACTIVE ? c.activeBg : 'transparent', outline: n.id === ACTIVE ? c.stroke : 'transparent' });
    let pageVals = {};
    const A = 'BDP archive', L = 'A Living Testament';
    const ITEMS = [
      { src: 'assets/5d8166b467f27cc0daf1a2bd59e4b965.jpg', w: 611, h: 426, era: '1971', kind: 'archive', title: 'Pujari Math', place: 'Dattatreya Square', theme: 'Heritage & monuments', caption: 'Pujari Math, Dattatreya Square, 1971. The first building.' },
      { src: 'assets/e20f69a95a7a7aae25187c3bd594c8e7.jpg', w: 672, h: 840, era: 'Today', kind: 'today', title: 'Salang Ganesh', place: 'Bhaktapur', theme: 'Ponds & squares', caption: 'Salang Ganesh, today. The tiered roofs stand again.' },
      { src: 'assets/18c12dd9f447d57a9d1525b89e6e6657.jpg', w: 614, h: 402, era: '1970s', kind: 'archive', title: 'An old town lane', place: 'Old town', theme: 'Streets & water', caption: 'Old town lane, 1970s. The drains went in before the paving.' },
      { src: 'assets/deb902f11409c4c51749cc5131827ca4.png', w: 409, h: 983, era: 'Drawing', kind: 'drawing', title: 'Ganesh Mandir, measured', place: 'Bholachhen', theme: 'Temples & shrines', caption: 'Ganesh Mandir, 1970s. Measured and drawn by hand before any work began.', plate: '#FFFFFF' },
      { src: 'assets/4dcac1709d452e4ec50970d61630cbf4.jpg', w: 1100, h: 632, era: 'Today', kind: 'today', title: 'The Peacock Window', place: 'Pujari Math, Dattatreya Square', theme: 'Heritage & monuments', caption: 'Pujari Math, today. The Peacock Window is 15th century.' },
      { src: 'assets/3ad3a1df6558fdcc72e3115f142391da.jpg', w: 745, h: 613, era: '1970s', kind: 'archive', title: 'Nag Pokhari', place: 'Bhaktapur Durbar Square', theme: 'Ponds & squares', caption: 'Nag Pokhari, 1970s. A pond with four shrines around it.' },
      { src: 'assets/02e8cf85b1101671d6989a14f74641ca.jpg', w: 588, h: 840, era: 'Today', kind: 'today', title: 'Shiva Temple', place: 'Nag Pokhari', theme: 'Temples & shrines', caption: 'Shiva Temple, Nag Pokhari, today. Rebuilt from its own stones.' },
      { src: 'assets/f2909d0e13748a68a5b7f5d55bb3f006.jpg', w: 885, h: 590, era: 'Today', kind: 'today', title: 'A woodcarver at work', place: 'Bhaktapur', theme: 'Crafts & people', caption: 'A woodcarver at work, Bhaktapur, today. The skills are still here.' },
      { src: 'assets/965163343e9548d14c3e2361dce9f662.jpg', w: 453, h: 640, era: '1970s', kind: 'archive', title: 'Godavari Math', place: 'Dattatreya Square', theme: 'Heritage & monuments', caption: 'Godavari Math, Dattatreya Square, 1970s.' },
      { src: 'assets/369859e040babb4c5dd0e42e2fd9bb4c.jpg', w: 887, h: 610, era: 'Today', kind: 'today', title: 'Bholachhen pond', place: 'Bholachhen', theme: 'Ponds & squares', caption: 'Bholachhen pond, today. The same houses, the same water.' },
      { src: 'assets/9d4058022982e8813542f14ed295d246.jpg', w: 657, h: 475, era: '1970s', kind: 'archive', title: 'Sweta Bhairab', place: 'Nag Pokhari', theme: 'Temples & shrines', caption: 'Sweta Bhairab, Nag Pokhari, 1970s.' },
      { src: 'assets/d0394c2478fd910090e098a1b45abf99.jpg', w: 476, h: 885, era: 'Drawing', kind: 'drawing', title: 'Salang Ganesh, measured', place: 'Bhaktapur', theme: 'Ponds & squares', caption: 'Salang Ganesh, 1970s. Measured and drawn by hand.', plate: '#000000' },
      { src: 'assets/36c83595afbe82a2bfc95af89d84bcfc.jpg', w: 946, h: 631, era: 'Today', kind: 'today', title: 'Dattatreya Square', place: 'Dattatreya Square', theme: 'Temples & shrines', caption: 'Dattatreya Square, today. Still in daily worship.' },
      { src: 'assets/a5247b35a5a7f4f3f7fc67063f1b68d4.jpg', w: 428, h: 249, era: '1970s', kind: 'archive', title: 'Chikampha Math', place: 'Dattatreya Square', theme: 'Heritage & monuments', caption: 'Chikampha Math, Dattatreya Square, 1970s. Scaffolding up, work under way.' },
      { src: 'assets/cb11d966606c723b60cf36d5d0be99b0.jpg', w: 502, h: 752, era: 'Today', kind: 'today', title: 'Ganesh Mandir', place: 'Bholachhen', theme: 'Temples & shrines', caption: 'Ganesh Mandir, Bholachhen, today.' },
      { src: 'assets/4a2f84918a144abf57413b14d0ab3417.jpg', w: 370, h: 435, era: '1970s', kind: 'archive', title: 'Ram Mandir', place: 'Bhaktapur', theme: 'Temples & shrines', caption: 'Ram Mandir, 1970s. One roof then.' },
      { src: 'assets/824196dfb0deca88edbca05a14a94c99.jpg', w: 585, h: 407, era: 'Today', kind: 'today', title: 'Pujari Math', place: 'Dattatreya Square', theme: 'Heritage & monuments', caption: 'Pujari Math, today. Now the Woodcarving Museum, used daily.' },
      { src: 'assets/5a94f573bddf79ef2990bc235ff528fe.jpg', w: 635, h: 721, era: '1970s', kind: 'archive', title: 'Salang Ganesh', place: 'Bhaktapur', theme: 'Ponds & squares', caption: 'Salang Ganesh and its pond, 1970s.' },
      { src: 'assets/8202cd16ba6ac9285fefa15cd6dcf8f9.jpg', w: 986, h: 894, era: 'Today', kind: 'today', title: 'Chikampha Math', place: 'Dattatreya Square', theme: 'Heritage & monuments', caption: 'Chikampha Math, Dattatreya Square, today. A museum of brass and bronze.' },
      { src: 'assets/ebf9cda0a4f1410f8da89b7e5e661183.jpg', w: 416, h: 814, era: '1970s', kind: 'archive', title: 'Shiva Temple', place: 'Nag Pokhari', theme: 'Temples & shrines', caption: 'Shiva Temple, Nag Pokhari, 1970s.' },
      { src: 'assets/5fa60ac6ed3e9b0146e8437e5fee8f86.jpg', w: 617, h: 409, era: 'Today', kind: 'today', title: 'An old town lane', place: 'Old town', theme: 'Streets & water', caption: 'Old town lane, today. Same lane, same drain line.' },
      { src: 'assets/862dbc6dcec45c27c03b09364c3cbe00.jpg', w: 560, h: 736, era: '1970s', kind: 'archive', title: 'Ganesh Mandir', place: 'Bholachhen', theme: 'Temples & shrines', caption: 'Ganesh Mandir, Bholachhen, 1970s.' },
      { src: 'assets/8df8635ceaffbf86cb28e19d376dbec7.jpg', w: 885, h: 772, era: 'Today', kind: 'today', title: 'Nag Pokhari', place: 'Bhaktapur Durbar Square', theme: 'Ponds & squares', caption: 'Nag Pokhari, today.' },
      { src: 'assets/5a383efe0f6a6ff27e764d300875a197.jpg', w: 643, h: 863, era: 'Today', kind: 'today', title: 'Godavari Math', place: 'Dattatreya Square', theme: 'Heritage & monuments', caption: 'Godavari Math, Dattatreya Square, today.' },
      { src: 'assets/f19acfe21ed0a3024104079847e27d69.jpg', w: 773, h: 596, era: '1970s', kind: 'archive', title: 'Dattatreya Square', place: 'Dattatreya Square', theme: 'Temples & shrines', caption: 'Dattatreya Square, 1970s.' },
      { src: 'assets/9441bd986d8d42a26d590c64deac8cd5.jpg', w: 884, h: 590, era: 'Today', kind: 'today', title: 'Tilmahadev Narayan Temple', place: 'Taumadhi Square', theme: 'Temples & shrines', caption: 'Tilmahadev Narayan Temple, Taumadhi Square, today.' },
      { src: 'assets/4ce890394ac0f6e2a76f09aa95183687.jpg', w: 445, h: 329, era: '1970s', kind: 'archive', title: 'Bholachhen pond', place: 'Bholachhen', theme: 'Ponds & squares', caption: 'Bholachhen pond, 1970s.' },
      { src: 'assets/6fd347234c918bc39d467ddb9b624fd5.jpg', w: 803, h: 591, era: 'Today', kind: 'today', title: 'Sweta Bhairab', place: 'Nag Pokhari', theme: 'Temples & shrines', caption: 'Sweta Bhairab, Nag Pokhari, today.' },
      { src: 'assets/7e791d7aaec4e8dd7200515010058de0.jpg', w: 886, h: 591, era: 'Today', kind: 'today', title: 'Ram Mandir', place: 'Bhaktapur', theme: 'Temples & shrines', caption: 'Ram Mandir, today. Two roofs now.' },
      { src: 'assets/6c8aba48a3fc3abe575668440923aac1.jpg', w: 2000, h: 1334, era: 'Today', kind: 'today', title: 'Bhaktapur Durbar Square', place: 'Bhaktapur Durbar Square', theme: 'Ponds & squares', caption: 'Bhaktapur Durbar Square at dawn, today.' }
    ];
    const THEMES = ['Heritage & monuments', 'Temples & shrines', 'Ponds & squares', 'Streets & water', 'Crafts & people'];
    const ERAS = [{ id: 'all', label: 'All' }, { id: 'archive', label: 'Archive, 1970s' }, { id: 'today', label: 'Today' }, { id: 'drawing', label: 'Drawings' }];
    const q = (this.state.q || '').trim().toLowerCase();
    const tf = this.state.themeFilter || 'all';
    const era = this.state.era || 'all';
    const matchQT = (p) => (tf === 'all' || p.theme === tf) && (!q || (p.title + ' ' + p.place + ' ' + p.caption + ' ' + p.theme).toLowerCase().indexOf(q) !== -1);
    const list = ITEMS.filter((p) => matchQT(p) && (era === 'all' || p.kind === era));
    const total = ITEMS.length;
    const eraTabs = ERAS.map((e) => {
      const on = e.id === era;
      return {
        label: e.label,
        count: ITEMS.filter((p) => matchQT(p) && (e.id === 'all' || p.kind === e.id)).length,
        on: on,
        bg: on ? c.pillBg : 'transparent',
        fg: on ? c.pillFg : c.text,
        border: on ? c.pillBg : c.stroke,
        pick: () => this.setState({ era: e.id, open: null })
      };
    });
    const look = (p) => ({
      ratio: p.w + ' / ' + p.h,
      filter: p.kind === 'archive' ? 'sepia(.18)' : 'none',
      fit: p.kind === 'drawing' ? 'contain' : 'cover',
      plate: p.plate || 'var(--bg2)',
      credit: p.kind === 'today' ? L : A,
      alt: p.caption
    });
    const shown = list.map((p, i) => Object.assign({}, p, look(p), {
      openLabel: 'View larger: ' + p.caption,
      open: () => this.setState({ open: i, shared: false })
    }));
    const openIdx = (this.state.open === null || this.state.open === undefined || this.state.open >= list.length) ? null : this.state.open;
    const sp = openIdx === null ? null : list[openIdx];
    const sel = sp ? Object.assign({}, sp, look(sp), { plate: sp.plate || 'transparent' })
      : { src: '', alt: '', title: '', place: '', theme: '', caption: '', era: '', credit: '', filter: 'none', plate: 'transparent' };
    const go = (d) => { if (openIdx === null || !list.length) return; this.setState({ open: (openIdx + d + list.length) % list.length, shared: false }); };
    const close = () => this.setState({ open: null });
    pageVals = {
      eraTabs: eraTabs,
      shown: shown,
      hasResults: shown.length > 0,
      noResults: shown.length === 0,
      headCount: (list.length === total ? total : list.length + ' of ' + total) + ' photographs',
      searchLabel: 'Search photographs by place or name',
      countNum: list.length === total ? '' + total : list.length + ' of ' + total,
      countWord: 'photographs',
      countLabel: list.length === total ? total + ' photographs' : list.length + ' of ' + total + ' photographs',
      q: this.state.q || '',
      setQ: (e) => this.setState({ q: e.target.value, open: null }),
      themeFilter: tf,
      themeOptions: [{ value: 'all', label: 'All themes' }].concat(THEMES.map((t) => ({ value: t, label: t }))),
      setThemeFilter: (e) => this.setState({ themeFilter: e.target.value, open: null }),
      clearFilters: () => this.setState({ q: '', themeFilter: 'all', era: 'all' }),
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
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      },
      shareLabel: this.state.shared ? 'Link copied' : 'Share',
      share: () => {
        const url = 'photo-archive/' + (openIdx === null ? '' : openIdx + 1);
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
