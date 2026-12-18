/* Exhibition: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n","\n",["section",{"class":"xb-hero","style":"background: var(--bg); padding: 100px clamp(16px, 4.2vw, 80px) 48px; padding-top: 60px"},["\n  ",["div",{"style":"box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; min-width: 0;"},[["div",{"style":"box-sizing: border-box; display: flex; flex-direction: column; gap: 0px"},[["h1",{"class":"serif","style":"margin: 0; max-width: 16ch; font-size: 56px; font-weight: 600; line-height: 1.1; font-family: Playfair Display, serif; width: 913px"},["Every Brick Tells a Story"]],["p",{"style":"margin: 28px 0 0; max-width: 100%; font-size: 20px; font-weight: 500; line-height: 30px; color: var(--body); width: 846px"},["Forty photographs at Bhaktapur Durbar Square, from the project archive and from today, hung along the corridor and in the courtyard. Beside them, ten paintings by Bhaktapur schoolchildren of the city they want in 2037."]]]],["div",{"style":"margin-top: 40px; display: flex; flex-wrap: wrap; gap: 16px"},["\n    ",["a",{"class":"btn","href":"Visit.html","style":"background: var(--btn-bg); color: var(--btn-fg);"},["Plan your visit ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M7 17L17 7M8 7h9v9"},[]]]]]],"\n  "]]]],"\n  ",["div",{"class":"intro2-art","role":"img","aria-label":"Line drawing of a Newar house under repair: bamboo scaffolding, carved windows and two craftspeople at work"},["\n    ",["img",{"src":"assets/dead253c65d6c804d9189bef9c94aca8.png","alt":"","style":"position: absolute; left: 26.64%; top: 8.68%; width: 67.01%; height: auto; filter: var(--art-filter);"},[]],"\n    ","\n    ",["svg",{"class":"bld","viewBox":"0 0 654 555","aria-hidden":"true"},["\n      ",["g",{"fill":"none","stroke":"#F2384F","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},["\n        ","\n        ",["line",{"x1":"78","y1":"178","x2":"78","y2":"440","stroke-dasharray":"3 4","stroke-width":"1.4"},[]],"\n        ",["circle",{"cx":"78","cy":"172","r":"6"},[]],"\n        ",["g",{"class":"bld-lift"},[["rect",{"x":"68","y":"404","width":"20","height":"14","fill":"rgba(224,122,60,.22)"},[]],["path",{"d":"M68 404 L78 394 L88 404"},[]]]],"\n        ","\n        ",["rect",{"class":"bld-brick","x":"122","y":"484","width":"22","height":"10","fill":"rgba(224,122,60,.3)"},[]],"\n        ",["g",{"class":"bld-tap"},[["path",{"d":"M248 412 l7 -6 M252 424 l9 0 M248 436 l7 6"},[]]]],"\n        ","\n        ",["circle",{"class":"bld-dust d1","cx":"140","cy":"503","r":"5","stroke-width":"1.4"},[]],"\n        ",["circle",{"class":"bld-dust d2","cx":"158","cy":"508","r":"4","stroke-width":"1.4"},[]],"\n        ","\n        ",["g",{"class":"bld-hammer"},[["path",{"d":"M484 392 L500 366","stroke-width":"2.6"},[]],["rect",{"x":"493","y":"356","width":"16","height":"9","rx":"1","transform":"rotate(30 501 360)","fill":"rgba(224,122,60,.35)"},[]]]],"\n        ",["g",{"class":"bld-spark"},[["path",{"d":"M512 356 l8 -6 M516 366 l10 0 M512 376 l8 6"},[]]]],"\n        ","\n        ",["rect",{"class":"bld-wall w1","x":"548","y":"398","width":"24","height":"11"},[]],"\n        ",["rect",{"class":"bld-wall w2","x":"575","y":"398","width":"24","height":"11"},[]],"\n        ",["rect",{"class":"bld-wall w3","x":"561","y":"412","width":"24","height":"11"},[]],"\n        ",["rect",{"class":"bld-wall w4","x":"548","y":"426","width":"24","height":"11"},[]],"\n        ",["rect",{"class":"bld-wall w5","x":"575","y":"426","width":"24","height":"11"},[]],"\n      "]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n",["section",{"id":"about","aria-label":"About the exhibition","style":"background: var(--bg); padding: 60px clamp(16px, 4.2vw, 80px) 20px; scroll-margin-top: 110px;"},["\n    ",["article",{"class":"vo-row","aria-labelledby":"about-h","style":"margin-bottom: 0;"},["\n      ",["div",{"class":"vo-media"},["\n        ",["sc-if",{"value":"{{ ab.hasImg }}"},["\n          ",["img",{"src":"{{ ab.img }}","alt":"{{ ab.alt }}","style":"width: 100%; height: 100%; object-fit: cover; display: block;"},[]],"\n        "]],"\n        ",["sc-if",{"value":"{{ ab.noImg }}"},["\n          ",["span",{"style":"font-size: 14px; color: #6B6B6B; padding: 24px; text-align: center;"},["{{ ab.imgNote }}"]],"\n        "]],"\n      "]],"\n      ",["div",{"class":"vo-side","style":"display: flex; flex-direction: column; gap: 16px; min-width: 0;"},["\n        ",["div",{"style":"box-sizing: border-box; display: flex; flex-direction: column; gap: 12px"},[["h2",{"id":"about-h","class":"corm","style":"margin: 0; font-size: clamp(28px, 2.2vw, 34px); font-weight: 600; line-height: 1.15; color: var(--accent)"},["{{ ab.title }}"]]]],"\n        \n        ",["div",{"class":"player","role":"group","aria-label":"{{ ab.playerLabel }}"},["\n          ",["div",{"style":"display: flex; justify-content: space-between; align-items: center; gap: 12px;"},["\n            ",["span",{"style":"font-size: 15px; font-weight: 500; color: #FFFFFF;"},["Audio guide"]],"\n            ",["div",{"role":"group","aria-label":"Recording language","style":"display: flex; gap: 4px;"},["\n              ",["button",{"type":"button","class":"pl-chip","onClick":"{{ ab.setNe }}","aria-pressed":"{{ ab.isNe }}","style":"background: {{ ab.neBg }}; color: {{ ab.neFg }};"},["Nepali"]],"\n              ",["button",{"type":"button","class":"pl-chip","onClick":"{{ ab.setEn }}","aria-pressed":"{{ ab.isEn }}","style":"background: {{ ab.enBg }}; color: {{ ab.enFg }};"},["English"]],"\n            "]],"\n          "]],"\n          ",["div",{"style":"display: flex; align-items: center; gap: 14px; margin-top: 14px;"},["\n            ",["button",{"type":"button","class":"pl-play","onClick":"{{ ab.toggle }}","aria-label":"{{ ab.playLabel }}","aria-pressed":"{{ ab.playing }}"},["\n              ",["sc-if",{"value":"{{ ab.notPlaying }}"},["\n                ",["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M7 4.5v15l12-7.5z"},[]]]],"\n              "]],"\n              ",["sc-if",{"value":"{{ ab.playing }}"},["\n                ",["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},[["rect",{"x":"6","y":"5","width":"4","height":"14"},[]],["rect",{"x":"14","y":"5","width":"4","height":"14"},[]]]],"\n              "]],"\n            "]],"\n            ",["div",{"style":"flex: 1 1 auto; min-width: 0;"},["\n              ",["div",{"style":"display: flex; justify-content: space-between; font-size: 13px; color: #BABABA;"},[["span",{},["0:00"]],["span",{},["{{ ab.length }}"]]]],"\n              ",["div",{"class":"pl-track"},[["span",{"class":"pl-dot"},[]]]],"\n            "]],"\n          "]],"\n          ",["div",{"style":"display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 14px;"},["\n            ",["span",{"style":"font-size: 13px; color: #BABABA; margin-right: 6px;"},["Speed"]],"\n            ",["sc-for",{"list":"{{ ab.speeds }}","as":"v"},["\n              ",["button",{"type":"button","class":"pl-chip","onClick":"{{ v.pick }}","aria-pressed":"{{ v.on }}","style":"background: {{ v.bg }}; color: {{ v.fg }};"},["{{ v.label }}"]],"\n            "]],"\n          "]],"\n          ",["sc-if",{"value":"{{ ab.playing }}"},["\n            ",["p",{"aria-live":"polite","style":"margin: 12px 0 0; font-size: 13px; color: #F2384F;"},["{{ ab.pendingNote }}"]],"\n          "]],"\n        "]],"\n        ",["p",{"style":"margin: 8px 0 0; font-size: 13px; color: var(--muted);"},["{{ ab.transcriptLabel }}"]],"\n        ",["div",{"class":"vo-transcript"},["\n          ",["sc-for",{"list":"{{ ab.paras }}","as":"p"},["\n            ",["p",{},["{{ p }}"]],"\n          "]],"\n        "]],"\n      "]],"\n    "]],"\n"]],"\n\n\n",["section",{"aria-label":"Bhaktapur Durbar Square","style":"background: var(--bg); padding: 0 30px;"},["\n  \n"]],"\n\n","\n",["section",{"aria-label":"Visiting","style":"background: var(--bg); padding: 48px clamp(16px, 4.2vw, 80px) 0;"},["\n  \n"]],"\n\n","\n",["section",{"id":"photographs","aria-labelledby":"photos-h","style":"background: var(--bg); padding: 100px clamp(16px, 4.2vw, 80px) 40px; scroll-margin-top: 110px;"},["\n  ",["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px 80px; align-items: end; margin-bottom: 48px;"},["\n    ",["div",{},["\n      \n      ",["h2",{"id":"photos-h","class":"serif","style":"margin: 0; font-size: 40px; font-weight: 700; line-height: 1.2; color: var(--accent);"},["The photographs"]],"\n    "]],"\n    ",["p",{"style":"margin: 0; font-size: 18px; font-weight: 500; line-height: 28px; color: var(--body);"},["Each panel hangs a photograph from the project archive beside the same place today. Open a panel to see both photographs and read its caption."]],"\n  "]],"\n  ",["ul",{"class":"xp-grid","id":"xp-list"},["\n    ",["sc-for",{"list":"{{ panels }}","as":"p"},["\n      ",["li",{"class":"xp-card reveal"},["\n        ",["a",{"class":"xp-open","href":"{{ p.href }}","onClick":"{{ p.pick }}","aria-label":"{{ p.openLabel }}"},["\n          ",["img",{"class":"xp-img","src":"{{ p.now }}","alt":""},[]],"\n          ",["span",{"class":"xp-num"},["{{ p.num }}"]],"\n        "]],"\n        ",["h3",{"class":"corm","style":"margin: 8px 0 0; font-size: 28px; font-weight: 500; line-height: 1.15;"},["{{ p.title }}"]],"\n        ",["p",{"style":"margin: 0; font-size: 15px; line-height: 23px; color: var(--muted);"},["{{ p.caption }}"]],"\n        ",["div",{"class":"xp-row"},["\n          ",["a",{"class":"xp-more","href":"{{ p.href }}","onClick":"{{ p.pick }}","style":"display: inline-flex; align-items: center; text-decoration: none;"},["Open panel →"]],"\n        "]],"\n      "]],"\n    "]],"\n  "]],"\n  ",["sc-if",{"value":"{{ pMore }}"},["\n    ",["div",{"class":"xp-morebar"},["\n      ",["p",{"role":"status","style":"margin: 0; font-size: 15px; color: var(--muted);"},["Showing {{ pShown }} of {{ pTotal }} photographs"]],"\n      ",["button",{"type":"button","class":"btn","onClick":"{{ pToggle }}","aria-expanded":"{{ pAllOn }}","aria-controls":"xp-list","style":"background: transparent; color: var(--text); border: 1px solid var(--stroke);"},["{{ pToggleLabel }}",["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true","style":"transform: rotate({{ pChevRot }}); transition: transform .2s ease;"},[["path",{"d":"M6 9l6 6 6-6"},[]]]]]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n",["section",{"id":"paintings","aria-labelledby":"paint-h","style":"background: var(--bg); padding: 110px clamp(16px, 4.2vw, 80px) 40px; scroll-margin-top: 110px;"},["\n  ",["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 32px 80px; align-items: end; margin-bottom: 48px;"},["\n    ",["div",{},["\n      ",["p",{"style":"margin: 0 0 12px; font-size: 16px; font-weight: 700; letter-spacing: .02em; text-transform: uppercase; color: var(--label);"},["Students’ vision"]],"\n      ",["h2",{"id":"paint-h","class":"serif","style":"margin: 0; font-size: 40px; font-weight: 700; line-height: 1.2; color: var(--accent);"},["How I want to see Bhaktapur in the next ten years"]],"\n    "]],"\n    ",["p",{"style":"margin: 0; font-size: 18px; font-weight: 500; line-height: 28px; color: var(--body);"},["On 29 December, thirty students in grades 8 to 10, two from each of fifteen community schools in Bhaktapur, half of them girls, painted an answer to one question. A jury of a local artist, a heritage professional and a teacher chose three winners and seven special mentions. All ten hang beside the photographs."]],"\n  "]],"\n  \n  ",["div",{"class":"xb-paint"},["\n    ",["sc-for",{"list":"{{ paintings }}","as":"p"},["\n      ",["figure",{"style":"margin: 0; display: flex; flex-direction: column; gap: 10px;"},["\n        ",["div",{"class":"{{ p.frameCls }}"},["\n          ",["sc-if",{"value":"{{ p.hasImg }}"},[["img",{"src":"{{ p.img }}","alt":"{{ p.alt }}"},[]]]],"\n          ",["sc-if",{"value":"{{ p.noImg }}"},[["span",{"style":"font-size: 13px; line-height: 19px; color: var(--muted);"},["[Painting to be photographed after the jury]"]]]],"\n        "]],"\n        ",["figcaption",{"style":"display: flex; flex-direction: column; gap: 2px;"},["\n          ",["span",{"style":"font-size: 13px; font-weight: 700; color: var(--accent-sm);"},["{{ p.award }}"]],"\n          ",["span",{"style":"font-size: 15px; font-weight: 500;"},["{{ p.who }}"]],"\n          ",["span",{"style":"font-size: 13px; color: var(--muted);"},["{{ p.school }}"]],"\n        "]],"\n      "]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n",["section",{"style":"background: var(--bg); padding: 100px clamp(16px, 4.2vw, 80px) 120px;"},["\n  ",["div",{"style":"border-top: 1px solid var(--stroke); padding-top: 56px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 32px;"},["\n    ",["p",{"class":"serif","style":"margin: 0; max-width: 34rem; font-size: 32px; line-height: 1.3;"},["Every brick in this square was made by hand. When one fails, somebody makes another."]],"\n    ",["div",{"style":"display: flex; gap: 16px; flex-wrap: wrap;"},["\n      ",["a",{"class":"btn","href":"Visit.html","style":"background: var(--btn-bg); color: var(--btn-fg);"},["Walk the route ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M7 17L17 7M8 7h9v9"},[]]]]]],"\n      ",["a",{"class":"btn","href":"#about","style":"background: transparent; color: var(--text); border: 1px solid var(--stroke);"},["Listen to the narration"]],"\n    "]],"\n  "]],"\n"]],"\n\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, { pf: 'all', qrOpen: null, qrPrint: 'all', dOpen: null, view: 'compare', pos: 50, aLang: 'en', speed: '1×', playId: null, shared: false });

  }
  qrKit() {
    if (this._qrKit) return this._qrKit;
    // QR encoder (byte mode, error correction M, versions 1-10), written for this page
    const QR = (function () {
  const ECC = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  const BLK = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; };
  const rsDiv = (d) => { const r = new Array(d).fill(0); r[d - 1] = 1; let root = 1; for (let i = 0; i < d; i++) { for (let j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; };
  const rsRem = (data, div) => { const r = div.map(() => 0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; };
  const rawMods = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
  const dataCap = (v) => Math.floor(rawMods(v) / 8) - ECC[v] * BLK[v];
  const alignPos = (v) => { if (v === 1) return []; const n = Math.floor(v / 7) + 2; const size = v * 4 + 17; const step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2; const r = [6]; for (let p = size - 7; r.length < n; p -= step) r.splice(1, 0, p); return r; };
  function encode(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    let v = 1;
    for (; v <= 10; v++) { const cb = v < 10 ? 8 : 16; if (4 + cb + bytes.length * 8 <= dataCap(v) * 8) break; }
    if (v > 10) throw new Error('Text too long for QR');
    const cap = dataCap(v) * 8;
    const bits = [];
    const put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach((b) => put(b, 8));
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }
    // Split into blocks, add error correction, interleave
    const nb = BLK[v], el = ECC[v], raw = Math.floor(rawMods(v) / 8), nShort = nb - raw % nb, sLen = Math.floor(raw / nb);
    const div = rsDiv(el); const blocks = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k + sLen - el + (i < nShort ? 0 : 1)); k += d.length; const e = rsRem(d, div); if (i < nShort) d.push(0); blocks.push(d.concat(e)); }
    const cw = []; for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== sLen - el || j >= nShort) cw.push(b[i]); });
    // Function patterns
    const size = v * 4 + 17;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, d) => { m[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([x, y]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) { const dist = Math.max(Math.abs(dx), Math.abs(dy)); set(xx, yy, dist !== 2 && dist !== 4); } } });
    const ap = alignPos(v), na = ap.length;
    for (let i = 0; i < na; i++) for (let j = 0; j < na; j++) { if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ap[i] + dx, ap[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
    const drawFormat = (mask) => {
      const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((d << 10) | r) ^ 0x5412; const g = (i) => ((b >>> i) & 1) === 1;
      for (let i = 0; i <= 5; i++) set(8, i, g(i));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i));
      set(8, size - 8, true);
    };
    drawFormat(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const bit = ((b >>> i) & 1) === 1; const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bit); set(c, a, bit); } }
    // Data placement
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!fn[y][x] && i < cw.length * 8) { m[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const applyMask = (k) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[k](x, y)) m[y][x] = !m[y][x]; };
    const penalty = () => {
      let p = 0, dark = 0;
      for (let a = 0; a < size; a++) {
        let rr = 1, rc = 1;
        for (let b = 1; b < size; b++) {
          if (m[a][b] === m[a][b - 1]) { rr++; if (rr === 5) p += 3; else if (rr > 5) p++; } else rr = 1;
          if (m[b][a] === m[b - 1][a]) { rc++; if (rc === 5) p += 3; else if (rc > 5) p++; } else rc = 1;
        }
      }
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (m[y][x]) dark++;
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    };
    let best = 0, bestP = Infinity;
    for (let k = 0; k < 8; k++) { applyMask(k); drawFormat(k); const p = penalty(); if (p < bestP) { bestP = p; best = k; } applyMask(k); }
    applyMask(best); drawFormat(best);
    return m;
  }
  // SVG markup, dark modules on white, with a four-module quiet zone
  function svg(text, px) {
    const m = encode(text), n = m.length, q = 4, s = n + q * 2;
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" width="' + (px || s * 8) + '" height="' + (px || s * 8) + '" shape-rendering="crispEdges"><rect width="' + s + '" height="' + s + '" fill="#FFFFFF"/><path d="' + d + '" fill="#000000"/></svg>';
  }
  return { encode, svg };
})();
    // Placeholder domain until the site's own domain is registered: change it here and every code follows
    const SITE = 'bhaktapurdevelopmentproject.org';
    const cache = {};
    const kit = {
      url: (slug) => 'https://' + SITE + '/exhibition/' + slug,
      short: (slug) => SITE + '/exhibition/' + slug,
      src: (text) => cache[text] || (cache[text] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(QR.svg(text))),
      save: (blob, name) => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); } catch (e) {} },
      svgFile: (text, name) => kit.save(new Blob([QR.svg(text, 1024)], { type: 'image/svg+xml' }), name + '.svg'),
      pngFile: (text, name, lines) => {
        try {
          const m = QR.encode(text), n = m.length, q = 4, mod = Math.floor(960 / (n + q * 2)), qs = mod * (n + q * 2);
          const W = qs + 120, H = qs + 120 + 220;
          const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
          const g = cv.getContext('2d');
          g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
          g.fillStyle = '#000000';
          for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) g.fillRect(60 + (x + q) * mod, 60 + (y + q) * mod, mod, mod);
          g.textAlign = 'center';
          g.fillStyle = '#171717'; g.font = '600 46px "Cormorant Garamond", Georgia, serif'; g.fillText(lines[0], W / 2, 60 + qs + 40);
          g.fillStyle = '#5C5C5C'; g.font = '500 28px "DM Sans", Arial, sans-serif'; g.fillText(lines[1], W / 2, 60 + qs + 95);
          g.fillStyle = '#E40429'; g.font = '500 26px "DM Mono", monospace'; g.fillText(lines[2], W / 2, 60 + qs + 145);
          cv.toBlob((b) => { if (b) kit.save(b, name + '.png'); }, 'image/png');
        } catch (e) {}
      },
      print: () => setTimeout(() => { try { window.print(); } catch (e) {} }, 150)
    };
    this._qrKit = kit;
    return kit;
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
    const ACTIVE = 'exhibition';
    const mk = (n) => ({ label: ne ? n.ne : n.en, href: n.href, current: n.id === ACTIVE ? 'page' : 'false', color: n.id === ACTIVE ? c.accentSm : 'var(--nav-fg)', weight: n.id === ACTIVE ? 700 : 500, bg: n.id === ACTIVE ? c.activeBg : 'transparent', outline: n.id === ACTIVE ? c.stroke : 'transparent' });
    let pageVals = {};
    const PAINTINGS = [
      { award: 'Winner', who: '[Student name], grade [8 to 10]', school: '[Community school], Bhaktapur', img: 'assets/b6442532dc78999db815d43e2079cf30.jpg', alt: 'Painting of children flying kites in a Bhaktapur square, with solar panels on the temple roofs' },
      { award: 'Winner', who: '[Student name], grade [8 to 10]', school: '[Community school], Bhaktapur' },
      { award: 'Winner', who: '[Student name], grade [8 to 10]', school: '[Community school], Bhaktapur' }
    ];
    for (let k = 0; k < 7; k++) PAINTINGS.push({ award: 'Special mention', who: '[Student name], grade [8 to 10]', school: '[Community school], Bhaktapur' });
    const pf = this.state.pf || 'all';
    const plist = PAINTINGS.filter((p) => pf === 'all' || (pf === 'win' ? p.award === 'Winner' : p.award === 'Special mention'));
    const PANELS = [
      ["latice-window-of-bolachhen", "Latice Window of Bolachhen", "Archive", "8e3961df7add885c6a116a83a3bd6bbb", "41b38d750ade5a290aecb089dffe31fe", "The project not only preserved the intricate craftsmanship but also highlighted the cultural significance of traditional Newari windows in Bhaktapur’s architectural heritage.", ["The project not only preserved the intricate craftsmanship but also highlighted the cultural significance of traditional Newari windows in Bhaktapur’s architectural heritage."], "Heritage & monuments", "Latice Window of Bolachhen"],
      ["latice-window-of-mahakali-dyochhen", "Latice Window of Mahakali Dyochhen", "Archive", "dac4a46198dc0b453a45ed72e39731d3", "5e039843500d143af20c8f47c3701bf2", "The latice window of Mahakali Dyochhen, a fine example of Newari wood carving, was restored to its former glory.", ["The latice window of Mahakali Dyochhen, a fine example of Newari wood carving, was restored to its former glory."], "Heritage & monuments", "Latice Window of Mahakali Dyochhen"],
      ["ganesh-mandir", "Ganesh Mandir", "Archive", "93530a62587bf736f30dfda1be96302b", "ba7fcb145356e2717d3a0e1763df6049", "The Ganesh Mandir at Bholachhen, built in the Shikhara style with terra cotta bricks, was restored under the project. The restoration showcased superior craftsmanship in carving and brick shaping while maintaining the temple’s spiritual and cultural importance. The temple now stands as a testament to the artistic traditions of Bhaktapur.", ["The Ganesh Mandir at Bholachhen, built in the Shikhara style with terra cotta bricks, was restored under the project. The restoration showcased superior craftsmanship in carving and brick shaping while maintaining the temple’s spiritual and cultural importance. The temple now stands as a testament to the artistic traditions of Bhaktapur."], "Temples & shrines", "Ganesh Mandir"],
      ["nag-pokhari", "Nag Pokhari", "Archive", "608aa71ecf1521fe71e464f28b06479d", "abc395d1513747b3796c88e4d370f3fd", "The restoration at Nag Pokhari included the Saraswati and Shiva temples, Sweta Bhairav shrine, and Chibadyo, ensuring these sacred sites continued to serve religious purposes while enhancing their structural stability.", ["The restoration at Nag Pokhari included the Saraswati and Shiva temples, Sweta Bhairav shrine, and Chibadyo, ensuring these sacred sites continued to serve religious purposes while enhancing their structural stability."], "Ponds & squares", "Nag Pokhari"],
      ["saraswati-temple-at-nag-pokhari", "Saraswati Temple at Nag Pokhari", "Archive", "62e2b44a8b50429c2eaacd91bab82892", "971f8c8ad2c25dff4e4b30650f305665", "The Saraswati Temple at Nag Pokhari was restored using traditional materials and techniques, following its original foundation, with new bricks and recreated carvings.", ["The Saraswati Temple at Nag Pokhari was restored using traditional materials and techniques, following its original foundation, with new bricks and recreated carvings."], "Temples & shrines", "Saraswati Temple at Nag Pokhari"],
      ["sweta-bhairab-at-nag-pokhari", "Sweta Bhairab at Nag Pokhari", "Archive", "99be003579ff9898e8bbb58b2c658155", "27f5334dfc6aaf442a6744cf2e7456b7", "The Sweta Bhairab Temple at Nag Pokhari was carefully restored. Damaged bricks were replaced, decorative elements were revived and its brick cupola was preserved to maintain the temple’s historic character.", ["The Sweta Bhairab Temple at Nag Pokhari was carefully restored. Damaged bricks were replaced, decorative elements were revived and its brick cupola was preserved to maintain the temple’s historic character."], "Temples & shrines", "Sweta Bhairab at Nag Pokhari"],
      ["shiva-temple-at-nag-pokhari", "Shiva Temple at Nag Pokhari", "Archive", "036797dbff815c2441dc26347dcc284c", "08f422a38015b25147b3e1fffa0911e1", "The Shiva Temple at Nag Pokhari was reconstructed by anastylosis, carefully reassembling its original carved stone and terracotta elements to preserve its authenticity and stability.", ["The Shiva Temple at Nag Pokhari was reconstructed by anastylosis, carefully reassembling its original carved stone and terracotta elements to preserve its authenticity and stability."], "Temples & shrines", "Shiva Temple at Nag Pokhari"],
      ["chiba-dyos-at-nag-pokhari", "Chiba Dyos at Nag Pokhari", "Archive", "6c27c6b6696eb098a2ef0d5c777c7488", "e56eb61bf08ee8903ae8cd8382b10762", "Chiba dyos (small shrines) around Nag Pokhari were restored to their original form using traditional materials and craftsmanship.", ["Chiba dyos (small shrines) around Nag Pokhari were restored to their original form using traditional materials and craftsmanship."], "Temples & shrines", "Chiba Dyos at Nag Pokhari"],
      ["dipankar-mahabihar-wakupati-narayan", "Dipankar Mahabihar & Wakupati Narayan", "Archive", "f7debd140986b79a54e5a86f0c32073d", "34425c3e694cfe44a73b68d662d12eff", "Dipankar Mahabihar and the Wakupati Narayan temples were restored to support both local worship and attract cultural tourism, showcasing Bhaktapur’s rich heritage.", ["Dipankar Mahabihar and the Wakupati Narayan temples were restored to support both local worship and attract cultural tourism, showcasing Bhaktapur’s rich heritage."], "Temples & shrines", "Dipankar Mahabihar & Wakupati Narayan"],
      ["brahmyani-dyochhen", "Brahmyani Dyochhen", "Archive", "3cfb07dd8bf6e0798b3e64c54ac191f4", "d55cf4a370b2eeb3643a4139dd35b929", "The Brahmyani Dyochhen restoration involved preserving ancient iconography and improving access for devotees, contributing to Bhaktapur’s religious and cultural continuity.", ["The Brahmyani Dyochhen restoration involved preserving ancient iconography and improving access for devotees, contributing to Bhaktapur’s religious and cultural continuity."], "Temples & shrines", "Brahmyani Dyochhen"],
      ["nasamana-square", "Nasamana Square", "Archive", "8c5d104e3dd48c029e2f0a9d3a1c5308", "e19b0bbeabad4be4067c8ac63cdb495a", "At Nasamana Square, the Debul and Lokeshwar (Laskadyo) sites were restored, integrating heritage conservation with the practical needs of worshippers and locals.", ["At Nasamana Square, the Debul and Lokeshwar (Laskadyo) sites were restored, integrating heritage conservation with the practical needs of worshippers and locals."], "Ponds & squares", "Nasamana Square"],
      ["bholachhen", "Bholachhen", "Archive", "685bd5d29b6df125684ff713a6d64b6a", "6d54d84f528e97f67c8f47333354d838", "Historic monuments, including Mahakali Dyochhen in Bholachhen, were carefully restored under the Bhaktapur Development Project, preserving original architectural elements such as carved window frames and traditional brickwork. The project enhanced their aesthetic and cultural value, ensuring continued community use.", ["Historic monuments, including Mahakali Dyochhen in Bholachhen, were carefully restored under the Bhaktapur Development Project, preserving original architectural elements such as carved window frames and traditional brickwork. The project enhanced their aesthetic and cultural value, ensuring continued community use."], "Ponds & squares", "Bholachhen"],
      ["bhaildyo-sattal", "Bhaildyo Sattal", "Archive", "be5749e4cb4d80196c4e595bcebaad47", "faec2c1a3ebeaffb2fd765b2baff332e", "Bhaildyo Sattal was restored by removing alterations, revealing its original facade and restructuring the second floor into a restaurant while preserving traditional elements such as clay tiles and timber grilles. It has been a tourist attraction since 1978.", ["Bhaildyo Sattal was restored by removing alterations, revealing its original facade and restructuring the second floor into a restaurant while preserving traditional elements such as clay tiles and timber grilles. It has been a tourist attraction since 1978."], "Heritage & monuments", "Bhaildyo Sattal"],
      ["tilmahadev-narayan-temple", "Tilmahadev Narayan Temple", "Archive", "0e7141cab25ffa478812c79721f84d22", "f994e08e8ccdaba7ef7a1e91879ba290", "The restoration of Tilmahadev Narayan Temple focused on repairing the leaking roof, replacing damaged rafters, and restoring traditional Jhingati tiles. Rusted metal and rotten wood were replaced, while carved wooden supports were cleaned, treated, and put back in place.", ["The restoration of Tilmahadev Narayan Temple focused on repairing the leaking roof, replacing damaged rafters, and restoring traditional Jhingati tiles. Rusted metal and rotten wood were replaced, while carved wooden supports were cleaned, treated, and put back in place."], "Temples & shrines", "Tilmahadev Narayan Temple"],
      ["taja-math", "Taja Math", "Archive", "74bfe738f977211e21aba6a22cb12f89", "a1202085b7d3621fb2728b6fbe26e08b", "Taja Math, this 275-year-old priest house, was restored by preserving its historic parts and rebuilding altered sections to match the original design. Decorative windows were recreated; damaged brick and wood repaired; and new spaces added to finally turn the house into a handicraft centre.", ["Taja Math, this 275-year-old priest house, was restored by preserving its historic parts and rebuilding altered sections to match the original design. Decorative windows were recreated; damaged brick and wood repaired; and new spaces added to finally turn the house into a handicraft centre."], "Heritage & monuments", "Taja Math"],
      ["thathu-bahi", "Thathu Bahi", "Archive", "abcbc7d7e42496b24d6e8c031863158c", "abcbc7d7e42496b24d6e8c031863158c", "This 350-year-old Buddhist monastery, was restored after nearly collapsing and partly repurposed as a government school. The restoration of Thathu Bahi preserved its original design, wooden staircases and carvings.", ["This 350-year-old Buddhist monastery, was restored after nearly collapsing and partly repurposed as a government school. The restoration of Thathu Bahi preserved its original design, wooden staircases and carvings."], "Heritage & monuments", "Thathu Bahi"],
      ["saraswati-balmandir-schools", "Saraswati & Balmandir Schools", "Archive", "7dc1c37c0f7eeee4fa6ec574b611f71e", "4865e9e46313ec70e139bb3fa51d0933", "As part of the community development initiatives, the Balmandir and other schools were renovated, providing safe and resilient educational facilities.", ["As part of the community development initiatives, the Balmandir and other schools were renovated, providing safe and resilient educational facilities."], "Community", "Saraswati & Balmandir Schools"],
      ["pujahari-math-peacock-window", "Pujahari Math & Peacock Window", "Archive", "4695d4b39f4840aa0228419e4c884392", "5cb6dfef9bd8f788acbe03cdc0e93943", "The Pujahari Math, home to the iconic Peacock Window, was restored as part of the project’s efforts to preserve Newari craftsmanship. It now serves as a museum for traditional wood carvings.", ["The Pujahari Math, home to the iconic Peacock Window, was restored as part of the project’s efforts to preserve Newari craftsmanship. It now serves as a museum for traditional wood carvings."], "Heritage & monuments", "Pujahari Math & Peacock Window"],
      ["sukul-dhoka-math", "Sukul Dhoka Math", "Archive", "37c7d439ff8e73785c814ec89d084d5a", "3730de8b8a655c6c8e55da0a59c8b467", "The restoration of Sukul Dhoka Math maintained its traditional rest house functionality while preserving historical design elements. The Math now hosts community and cultural activities.", ["The restoration of Sukul Dhoka Math maintained its traditional rest house functionality while preserving historical design elements. The Math now hosts community and cultural activities."], "Heritage & monuments", "Sukul Dhoka Math"],
      ["golmadhi-square", "Golmadhi Square", "Archive", "9a15bfcc86c817b4aa56871bb918a37c", "c4f791d5600fff0c8f8b4841391fdfb0", "Golmadhi Square’s restoration included the Hiti (water spout), the Fucha, and Shiva Mandir, supporting cultural preservation and the needs of the community.", ["Golmadhi Square’s restoration included the Hiti (water spout), the Fucha, and Shiva Mandir, supporting cultural preservation and the needs of the community."], "Ponds & squares", "Golmadhi Square"],
      ["durbar-square-mandap", "Durbar Square (Mandap)", "Archive", "dcb95deffeea69f329e4a26855517854", "dcb95deffeea69f329e4a26855517854", "Bhaktapur’s Durbar Square, a UNESCO World Heritage Site, saw extensive restoration. The focus was on enhancing the structural integrity of historic buildings and improving urban infrastructure.", ["Bhaktapur’s Durbar Square, a UNESCO World Heritage Site, saw extensive restoration. The focus was on enhancing the structural integrity of historic buildings and improving urban infrastructure."], "Ponds & squares", "Durbar Square"],
      ["lokeshwar-laskadyo", "Lokeshwar (Laskadyo)", "Archive", "baaff1172f1290b0f34b7d29ab42f844", "fea728077e75fa8413f01eae69fcc89f", "The Lokeshwar site, associated with the Laskadyo deity, underwent careful restoration to maintain its sacred significance. The work balanced heritage preservation with the practical needs of worshippers and the local community.", ["The Lokeshwar site, associated with the Laskadyo deity, underwent careful restoration to maintain its sacred significance. The work balanced heritage preservation with the practical needs of worshippers and the local community."], "Temples & shrines", "Lokeshwar"],
      ["salang-ganesh-pokhari", "Salang Ganesh & Pokhari", "Archive", "2cba00e5251220d7bf44d4593e9a455a", "b97dd5c4bd061f40ebeda5d1010dc5f6", "The Salang Ganesh site and its sacred pond (Pokhari) were revitalized to enhance their role in religious rituals and community activities. The restoration included improvements to water management.", ["The Salang Ganesh site and its sacred pond (Pokhari) were revitalized to enhance their role in religious rituals and community activities. The restoration included improvements to water management."], "Ponds & squares", "Salang Ganesh & Pokhari"],
      ["godavari-math", "Godavari Math", "Archive", "200af0f9ab507cbea0ecd7aec0a4b1ba", "42884ede9eb976b8cde15aed0e92fab1", "The Godavari Math underwent careful restoration to maintain its architectural integrity, contributing to the cultural fabric of Dattatreya Square.", ["The Godavari Math underwent careful restoration to maintain its architectural integrity, contributing to the cultural fabric of Dattatreya Square."], "Heritage & monuments", "Godavari Math"],
      ["bardali-math", "Bardali Math", "Archive", "8c9132e485b21afc51e2512e815bc608", "8c9132e485b21afc51e2512e815bc608", "Restoration of Bardali Math included structural reinforcement and the preservation of historical elements, ensuring its longevity as a community and cultural space.", ["Restoration of Bardali Math included structural reinforcement and the preservation of historical elements, ensuring its longevity as a community and cultural space."], "Heritage & monuments", "Bardali Math"],
      ["chikampha-math", "Chikampha Math", "Archive", "99c86457314866e8cc86fc1d5ed75d14", "a6c204e20a6a6b3a5a8984673862c083", "The Chikampha Math was restored with a focus on maintaining its traditional design while adapting the space for contemporary community use.", ["The Chikampha Math was restored with a focus on maintaining its traditional design while adapting the space for contemporary community use."], "Heritage & monuments", "Chikampha Math"],
      ["dattatreya-mandir", "Dattatreya Mandir", "Archive", "a9a89027b53ed2be82ebe0cd22b8e336", "de9526d41a363d681c921621f537a5a9", "The Dattatreya Mandir, a prominent temple in Bhaktapur, was restored with an emphasis on preserving sacred art and architecture. The project supported religious practices and enhanced the temple’s resilience to natural elements.", ["The Dattatreya Mandir, a prominent temple in Bhaktapur, was restored with an emphasis on preserving sacred art and architecture. The project supported religious practices and enhanced the temple’s resilience to natural elements."], "Temples & shrines", "Dattatreya Mandir"],
      ["puranchota-math", "Puranchota Math", "Archive", "96cf8062a843b7d02be5c10ce432e104", "96cf8062a843b7d02be5c10ce432e104", "The Puranchota Math restoration provided a space for both cultural preservation and community engagement, maintaining its historical and architectural integrity.", ["The Puranchota Math restoration provided a space for both cultural preservation and community engagement, maintaining its historical and architectural integrity."], "Heritage & monuments", "Puranchota Math"],
      ["ram-mandir-two-storey-after-restoration", "Ram Mandir (Two-Storey after Restoration)", "Archive", "6cc6a23e0e8733e191ccad581c33c3ea", "0aeecfec06afd69f52101deed6125fa6", "The Ram Mandir, initially a single-tier structure, was transformed into a double-tiered temple through restoration efforts. The project unearthed historical architectural elements such as lion heads, cornice bricks, and a serpentine timber piece, which were incorporated into the reconstruction. The restoration respected the temple’s original design while reinforcing its structural stability.", ["The Ram Mandir, initially a single-tier structure, was transformed into a double-tiered temple through restoration efforts. The project unearthed historical architectural elements such as lion heads, cornice bricks, and a serpentine timber piece, which were incorporated into the reconstruction. The restoration respected the temple’s original design while reinforcing its structural stability."], "Temples & shrines", "Ram Mandir"],
      ["restoration-works", "Restoration Works", "Archive", "88b2e014c4dbc6fe96fbd31f1f2bcbcd", "f1003c9fa5483c4774477cb08d15b325", "", [], "Craft", "Restoration Works"],
      ["installation-of-sewage-system-brick-paving", "Installation of Sewage System & Brick Paving", "Archive", "7812f5e45be19f5b7b934156a9ffce22", "6ec66b069db49a1787e2a2c8013c8b09", "As part of urban planning, streets, squares and courtyards were paved with locally produced bricks. Manhole over sewage system with the BDP stamp.", ["As part of urban planning, streets, squares and courtyards were paved with locally produced bricks. Manhole over sewage system with the BDP stamp."], "Streets & water", "Installation of Sewage System & Brick Paving"]
    ].map((r) => ({ slug: r[0], title: r[1], year: r[2], then: DC.asset(r[3]), now: DC.asset(r[4]), caption: r[5], paras: r[6], theme: r[7], site: r[8] }));
    const NP = PANELS.length;
    const di = this.state.dOpen;
    const dp = typeof di === 'number' ? PANELS[di] : null;
    const aLang = this.state.aLang || 'en';
    const speed = this.state.speed || '1×';
    const playId = this.state.playId || null;
    const view = this.state.view || 'compare';
    const goPanel = (i) => this.setState({ dOpen: (i + NP) % NP, view: 'compare', pos: 50, shared: false, playId: null });
    const kit = this.qrKit();
    const QL = PANELS.map((p, i) => {
      const num = String(i + 1).padStart(2, '0'), url = kit.url(p.slug), name = 'qr-panel-' + num + '-' + p.slug, lines = [p.title, 'Scan to see this photograph and hear its story', kit.short(p.slug)];
      return { site: p.site, year: p.year, theme: p.theme,
        pngLabel: 'Download the QR code for panel ' + (i + 1) + ' as PNG', svgLabel: 'Download the QR code for panel ' + (i + 1) + ' as SVG', printLabel: 'Print the QR code for panel ' + (i + 1),
        slug: p.slug, num: num, title: p.title, short: kit.short(p.slug), src: kit.src(url),
        alt: 'QR code for panel ' + (i + 1) + ', ' + p.title + '. It opens ' + kit.short(p.slug),
        png: () => kit.pngFile(url, name, lines), svg: () => kit.svgFile(url, name),
        print: () => { this.setState({ qrPrint: p.slug }); kit.print(); } };
    });
    const qi = typeof this.state.qrOpen === 'number' ? this.state.qrOpen : -1;
    const qrPrint = this.state.qrPrint || 'all';
    pageVals = {
      qrOpen: qi >= 0,
      q: qi >= 0 ? QL[qi] : { num: '', title: '', short: '', src: '', alt: '', png: () => {}, svg: () => {}, print: () => {} },
      qmClose: () => this.setState({ qrOpen: null }),
      qmKey: (e) => { if (e.key === 'Escape') this.setState({ qrOpen: null }); },
      qrPrintAll: () => { this.setState({ qrPrint: 'all' }); kit.print(); },
      qrAllOpen: !!this.state.qrAll,
      qaOpen: () => this.setState({ qrAll: true }),
      qaClose: () => this.setState({ qrAll: false }),
      qaKey: (e) => { if (e.key === 'Escape') this.setState({ qrAll: false }); },
      allQr: QL,
      qaCount: String(QL.length),
      qrSheet: qrPrint === 'all' ? QL : QL.filter((l) => l.slug === qrPrint),
      qrSheetCls: qrPrint === 'all' ? 'qr-sheet' : 'qr-sheet one',
      panels: PANELS.map((p, i) => {
        const on = playId === p.slug;
        return { num: String(i + 1).padStart(2, '0') + ' / ' + NP, title: p.title, caption: p.caption, then: p.then, now: p.now, length: '1:00',
          openLabel: 'Open panel ' + (i + 1) + ': ' + p.title,
          href: 'Exhibition-Panel.html#' + p.slug,
          pick: () => { try { window.localStorage.setItem('bdp-panel', p.slug); } catch (e) {} },
          playing: on, notPlaying: !on,
          listenLabel: (on ? 'Pause the audio guide for ' : 'Listen to the audio guide for ') + p.title,
          qr: () => this.setState({ qrOpen: i }), qrLabel: 'QR code for panel ' + (i + 1) + ': ' + p.title,
          listen: () => this.setState({ playId: on ? null : p.slug }) };
      }).slice(0, this.state.pAll ? PANELS.length : 6),
      pMore: PANELS.length > 6,
      pAllOn: !!this.state.pAll,
      pTotal: String(PANELS.length),
      pShown: String(this.state.pAll ? PANELS.length : Math.min(6, PANELS.length)),
      pToggleLabel: this.state.pAll ? 'Show less' : 'Show all ' + PANELS.length + ' photographs',
      pChevRot: this.state.pAll ? '180deg' : '0deg',
      pToggle: () => {
        const open = !this.state.pAll;
        this.setState({ pAll: open });
        if (!open) { try { const el = document.getElementById('photographs'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
      },
      dOpen: !!dp,
      dClose: () => this.setState({ dOpen: null, playId: null }),
      dKey: (e) => { if (e.key === 'Escape') this.setState({ dOpen: null, playId: null }); else if (e.key === 'ArrowRight' && e.target.type !== 'range') goPanel(di + 1); else if (e.key === 'ArrowLeft' && e.target.type !== 'range') goPanel(di - 1); },
      d: dp ? (() => {
        const pl = playId === dp.slug;
        const pos = typeof this.state.pos === 'number' ? this.state.pos : 50;
        return {
          counter: (di + 1) + ' / ' + NP, title: dp.title, caption: dp.caption, theme: dp.theme, year: dp.year, then: dp.then, now: dp.now,
          altThen: 'Archive photograph of ' + dp.site, altNow: dp.site + ' after restoration', thenLabel: 'Archive photograph',
          credit: 'Bhaktapur Development Project archive / photograph 2026', paras: dp.paras, length: '1:00',
          isCompare: view === 'compare', isThen: view === 'then', isNow: view === 'now',
          vCompare: () => this.setState({ view: 'compare' }), vThen: () => this.setState({ view: 'then' }), vNow: () => this.setState({ view: 'now' }),
          pos: pos, setPos: (e) => this.setState({ pos: Number(e.target.value) }),
          isNe: aLang === 'ne', isEn: aLang === 'en',
          neBg: aLang === 'ne' ? '#FFFBF4' : 'transparent', neFg: aLang === 'ne' ? '#0D0D0D' : '#BABABA',
          enBg: aLang === 'en' ? '#FFFBF4' : 'transparent', enFg: aLang === 'en' ? '#0D0D0D' : '#BABABA',
          setNe: () => this.setState({ aLang: 'ne' }), setEn: () => this.setState({ aLang: 'en' }),
          playing: pl, notPlaying: !pl, playLabel: (pl ? 'Pause' : 'Play') + ' the audio guide',
          toggle: () => this.setState({ playId: pl ? null : dp.slug }),
          pending: 'The ' + (aLang === 'ne' ? 'Nepali' : 'English') + ' recording for this panel will be added before 19 January. The transcript is below.',
          speeds: ['0.75×', '1×', '1.25×', '1.5×', '2×'].map((v) => ({ label: v, on: v === speed, bg: v === speed ? '#FFFBF4' : 'transparent', fg: v === speed ? '#0D0D0D' : '#BABABA', pick: () => this.setState({ speed: v }) })),
          shareLabel: this.state.shared ? 'Link copied' : 'Share',
          share: () => { try { if (navigator.clipboard) navigator.clipboard.writeText(dp.title + ': ' + dp.caption).catch(() => {}); } catch (err) {} this.setState({ shared: true }); },
          prevTitle: PANELS[(di - 1 + NP) % NP].title, nextTitle: PANELS[(di + 1) % NP].title,
          prev: () => goPanel(di - 1), next: () => goPanel(di + 1)
        };
      })() : { counter: '', title: '', caption: '', theme: '', year: '', then: '', now: '', altThen: '', altNow: '', thenLabel: '', credit: '', paras: [], length: '', isCompare: false, isThen: false, isNow: false, pos: 50, speeds: [], playing: false, notPlaying: true },
      looks: [
        { n: '01', title: 'One building, three times', text: 'The same building photographed falling down, drawn in pencil by the project’s own team, and photographed standing today.', img: 'assets/deb902f11409c4c51749cc5131827ca4.png', alt: 'Pencil measured drawing of a shikhara temple', href: 'Then-and-Now.html' },
        { n: '02', title: 'The Wall of Stories', text: 'At the end of the corridor, visitors write what they want for the city. The cards are copied onto this website.', img: 'assets/18c12dd9f447d57a9d1525b89e6e6657.jpg', alt: 'An old Bhaktapur lane in the 1970s', href: 'Visit.html' },
        { n: '03', title: 'The Story Brick', text: 'Laid at the opening by the Mayor, the German Ambassador and a student, and kept afterwards by the Municipality.', img: 'assets/f2909d0e13748a68a5b7f5d55bb3f006.jpg', alt: 'A Bhaktapur craftsman at work', href: '#open-h' },
        { n: '04', title: 'Listen as you walk', text: 'Scan the code beside a photograph to hear from someone who was there, in Nepali with an English transcript.', img: 'assets/5d8166b467f27cc0daf1a2bd59e4b965.jpg', alt: 'Pujari Math at Dattatreya Square in 1971', href: '#about' }
      ],
      tabs: [['all', 'All ten'], ['win', 'Winners'], ['men', 'Special mentions']].map(([v, label]) => ({ label: label, on: pf === v,
        bg: pf === v ? c.btnBg : 'transparent', fg: pf === v ? c.btnFg : c.text, bd: pf === v ? c.btnBg : c.stroke,
        pick: () => this.setState({ pf: v }) })),
      paintCount: plist.length + (plist.length === 1 ? ' painting' : ' paintings'),
      paintings: plist.map((p) => ({ award: p.award, who: p.who, school: p.school, hasImg: !!p.img, noImg: !p.img, img: p.img || '', alt: p.alt || '', frameCls: p.img ? 'xb-frame has' : 'xb-frame' })),
      programme: [
        { time: '13:00', what: 'Guests arrive' },
        { time: '13:30', what: 'Lighting of the panas and opening remarks' },
        { time: '14:20', what: 'Painting competition awards, with the students present' },
        { time: '14:40', what: 'Laying the Story Brick' },
        { time: '14:55', what: 'Group photograph at the Wall of Stories' },
        { time: '15:05', what: 'Exhibition walk' },
        { time: '15:40', what: 'Close' }
      ]
    };

    const abP = this.state.abPlaying || false;
    const abLang = this.state.abLang || 'ne';
    const abSpeed = this.state.abSpeed || '1×';
    const abTitle = 'About the exhibition';
    pageVals.ab = {
      title: abTitle, length: '2:20', hasImg: true, noImg: false,
      img: 'assets/6c8aba48a3fc3abe575668440923aac1.jpg', alt: 'Bhaktapur Durbar Square at dawn, pigeons rising over the brick-paved square', imgNote: '',
      playerLabel: 'Audio player: ' + abTitle,
      isNe: abLang === 'ne', isEn: abLang === 'en',
      neBg: abLang === 'ne' ? '#FFFFFF' : 'transparent', neFg: abLang === 'ne' ? '#171717' : '#BABABA',
      enBg: abLang === 'en' ? '#FFFFFF' : 'transparent', enFg: abLang === 'en' ? '#171717' : '#BABABA',
      setNe: () => this.setState({ abLang: 'ne' }),
      setEn: () => this.setState({ abLang: 'en' }),
      playing: abP, notPlaying: !abP,
      playLabel: (abP ? 'Pause ' : 'Play ') + abTitle,
      toggle: () => this.setState({ abPlaying: !abP }),
      pendingNote: 'The ' + (abLang === 'ne' ? 'Nepali' : 'English') + ' recording will be added here before 19 January. The transcript is below.',
      speeds: ['0.75×', '1×', '1.25×', '1.5×', '2×'].map((v) => ({ label: v, on: v === abSpeed, bg: v === abSpeed ? '#FFFFFF' : 'transparent', fg: v === abSpeed ? '#171717' : '#BABABA', pick: () => this.setState({ abSpeed: v }) })),
      transcriptLabel: 'Transcript, English. Read in Nepali by a Bhaktapur voice.',
      paras: [
          'Stand still for a moment.',
          'A bell. A motorbike. Somebody’s radio. People have been making those sounds in this square for a very long time.',
          'Fifty years ago it did not look like this. The earthquake of 1934 had brought much of the city down. The trade with Tibet that once made Bhaktapur rich had dried up. Families with money had gone to Kathmandu, and most of those who stayed farmed. The buildings you came here to photograph were propped up with timber, or they were not there at all.',
          'Then something small and faintly unlikely happened. In 1970 Nepal’s Crown Prince married, and Germany needed a wedding present. Someone at the German embassy suggested that instead of sending a gift to put on a shelf, they should restore a building. They chose the Pujari Math at Dattatreya Square, a priests’ house that was close to falling down.',
          'It worked. And it grew.',
          'In 1974, Nepal and Germany began the Bhaktapur Development Project. It ran for twelve years. More than two hundred and fifty old buildings were repaired. But it also laid drains and water pipes, paved the streets and sorted out the rubbish, because the people running it understood that a heritage city is not a monument. It is somewhere people live. At its busiest, twelve hundred people from Bhaktapur were working on it every day.',
          'In 1986 the project ended. That is where this exhibition really begins.',
          'Look at the dates under these photographs. Most of what is standing around you was repaired after 1986. Not by a project. By this city’s own masons, carpenters and carvers, by the Municipality, and by families who mend these houses because the houses are theirs. When the earthquake came again in 2015, Bhaktapur did it again.',
          'That work is going on somewhere in this city this week.',
          'Forty photographs hang along this corridor. The old ones are black and white. The new ones were taken this year. In a few places you will see one building three times. Falling down. Drawn by hand, before any work began. And standing today.',
          'At the far end there are ten paintings by schoolchildren from here. We asked them one question. How do you want to see Bhaktapur in ten years.',
          'Every brick in this square was made by hand. When one fails, somebody makes another.',
          'That is the whole story.'
        ]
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
