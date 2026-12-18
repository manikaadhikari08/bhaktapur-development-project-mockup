/* Resources: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n","\n",["section",{"id":"publications","aria-label":"Publications","style":"background: var(--bg); padding: 100px clamp(16px, 4.2vw, 80px) 110px; scroll-margin-top: 110px;"},["\n  ",["h1",{"class":"serif","style":"margin: 0 0 56px; font-size: clamp(40px, 4.4vw, 64px); font-weight: 700; line-height: 1.1;"},["Publications"]],"\n\n  ",["ul",{"class":"oz-shelf"},["\n    ",["sc-for",{"list":"{{ shelf }}","as":"b"},["\n      ",["li",{"class":"oz-book reveal"},["\n        ",["div",{"class":"oz-book-art"},["\n          ",["sc-if",{"value":"{{ b.hasCover }}"},["\n            ",["img",{"src":"{{ b.cover }}","alt":"{{ b.alt }}"},[]],"\n          "]],"\n          ",["sc-if",{"value":"{{ b.noCover }}"},["\n            ",["span",{"class":"pub-blank"},["\n              ",["span",{"class":"serif","style":"font-size: 24px; font-weight: 600; line-height: 1.15; color: #FFFFFF;"},["Every Brick Tells a Story"]],"\n              ",["span",{"style":"font-size: 13px; color: #E6D9C8;"},["Exhibition booklet"]],"\n            "]],"\n          "]],"\n        "]],"\n        ",["h3",{"class":"corm","style":"margin: 0; font-size: 28px; font-weight: 500; line-height: 1.12;"},["{{ b.title }}"]],"\n        ",["p",{"style":"margin: 0; font-size: 15px; line-height: 23px; color: var(--muted);"},["{{ b.sub }}"]],"\n        ",["p",{"class":"oz-file"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M12 4v11M7 10l5 5 5-5M5 20h14"},[]]]],"{{ b.file }}"]],"\n      "]],"\n    "]],"\n  "]],"\n"]],"\n\n\n\n\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3;"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, { newsFilter: 'all' });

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
    const ACTIVE = 'resources';
    const mk = (n) => ({ label: ne ? n.ne : n.en, href: n.href, current: n.id === ACTIVE ? 'page' : 'false', color: n.id === ACTIVE ? c.accentSm : 'var(--nav-fg)', weight: n.id === ACTIVE ? 700 : 500, bg: n.id === ACTIVE ? c.activeBg : 'transparent', outline: n.id === ACTIVE ? c.stroke : 'transparent' });
    let pageVals = {};
    const PUBS = [
      { meta: 'Project booklet · October 1997', title: 'Bhaktapur Development Project', sub: 'A joint programme of His Majesty’s Government of Nepal and the Federal Republic of Germany', text: 'The project’s own account of its phases, the follow-up programme from 1986 to 1991, and the work handed to Bhaktapur’s institutions.', cover: 'assets/8855f1b815a6d53d6f3cbb2b0fa4e591.jpg', alt: 'Red cover of the 1997 Bhaktapur Development Project booklet with a line drawing of a two-tiered temple', lang: 'English', status: 'PDF to be added' , file: 'PDF · 10 MB' },
      { meta: 'Report · GTZ Office Kathmandu · 2011', title: 'Courage to walk new paths', sub: 'Bhaktapur: Outcomes of a GTZ project', text: 'How one restored building led to a programme of renovation, planning, infrastructure, health, education and community work, with interviews and photographs.', cover: 'assets/c23a23c2793f61aac1a04946119749ec.jpg', alt: 'Cover of Courage to walk new paths, with Taumadhi Square at night', lang: 'English', status: 'PDF to be added' , file: 'PDF · 10 MB' },
      { meta: 'Photo book', title: 'A Living Testament', sub: '50 Years of Nepal–Germany Technical Cooperation', text: 'Archive and present-day photographs of more than thirty places from the project, side by side, with short texts.', cover: 'assets/66a775a097040c38d5d0e7be2778e138.jpg', alt: 'Cover of A Living Testament: Bhaktapur Durbar Square at dawn with pigeons rising', lang: 'English and Nepali', status: 'PDF to be added' , file: 'PDF · 10 MB' },
      { meta: 'Exhibition booklet · January 2027', title: 'Every Brick Tells a Story', sub: 'Bhaktapur Development Project: Then, Now and Next', text: 'Four pages: why the exhibition exists, the forty photographs, and the walking route. Handed out at Bhaktapur Durbar Square.', cover: '', alt: '', lang: 'English and Nepali', status: 'From 19 January 2027', soon: true , file: 'PDF · 10 MB' }
    ];
    const NEWS = [
      { img: 'assets/b6442532dc78999db815d43e2079cf30.jpg', kind: 'event', day: '29', month: 'Dec 2026', tag: 'Painting competition', title: 'Thirty students paint Bhaktapur in ten years', text: 'Two students from each of fifteen Bhaktapur schools, grades 8 to 10, answer one question in paint: how do you want to see Bhaktapur in the next ten years? Ten paintings will hang in the exhibition.', cta: 'See the paintings', href: '#exhibition' },
      { img: 'assets/18c12dd9f447d57a9d1525b89e6e6657.jpg', kind: 'announcement', day: '9', month: 'Jan 2027', tag: 'Open call', title: 'Share your old Bhaktapur photograph', text: 'An open call for family photographs of the city from before and during the project years.', cta: 'How to share', href: '#contact' },
      { img: 'assets/5d8166b467f27cc0daf1a2bd59e4b965.jpg', kind: 'announcement', day: '16', month: 'Jan 2027', tag: 'Website', title: 'The archive goes online', text: 'The Then and Now pairs, the photo archive and the Voices page open to everyone, three days before the exhibition.', cta: 'Then and Now', href: 'Then-and-Now.html' },
      { img: 'assets/6c8aba48a3fc3abe575668440923aac1.jpg', kind: 'event', day: '19', month: 'Jan 2027', tag: 'Opening', title: 'The opening at Bhaktapur Durbar Square', text: 'From 13:30. The panas are lit, the student awards are presented, and the Mayor, the German Ambassador and a Bhaktapur student each lay one brick in place of a ribbon cutting.', cta: 'Plan your visit', href: '#visit' },
      { img: 'assets/1804d13761ef20d812e1b0f64fa92b6b.jpg', kind: 'event', day: '19–24', month: 'Jan 2027', tag: 'Exhibition', title: 'Six days, free entry', text: 'Forty photographs from the 1970s and from today, and ten paintings by Bhaktapur students of the city they want in 2037.', cta: 'About the exhibition', href: '#exhibition' }
    ];
    const nf = this.state.newsFilter || 'all';
    const TABS = [{ id: 'all', label: 'All' }, { id: 'event', label: 'Events' }, { id: 'announcement', label: 'Announcements' }];
    pageVals = {
      pubs: PUBS.map((b) => Object.assign({}, b, { hasCover: !!b.cover, noCover: !b.cover, statusColor: b.soon ? c.accentSm : c.muted })),
      feat: Object.assign({}, PUBS[2], { statusColor: PUBS[2].soon ? c.accentSm : c.muted }),
      shelf: [PUBS[2], PUBS[0], PUBS[1], PUBS[3]].map((b) => Object.assign({}, b, { hasCover: !!b.cover, noCover: !b.cover, statusColor: b.soon ? c.accentSm : c.muted })),
      newsTabs: TABS.map((t) => {
        const on = t.id === nf;
        return { label: t.label, on: on, fg: on ? c.accentSm : c.text, line: on ? c.accentSm : 'transparent', pick: () => this.setState({ newsFilter: t.id }) };
      }),
      news: NEWS.filter((n) => nf === 'all' || n.kind === nf)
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
