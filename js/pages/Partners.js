/* Partners: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n",["section",{"style":"background: var(--bg); padding: 100px clamp(16px, 4.2vw, 80px) 56px;"},["\n  ",["p",{"style":"margin: 0 0 16px; font-size: 18px; font-style: italic; font-weight: 500; text-transform: uppercase; color: var(--muted);"},["Organisers · Local partners · Media"]],"\n  ",["h1",{"class":"serif","style":"margin: 0; font-size: clamp(48px, 4.4vw, 64px); font-weight: 700; line-height: 1.1;"},["Partners"]],"\n  ",["p",{"style":"margin: 20px 0 0; max-width: 48rem; font-size: 22px; font-weight: 500; line-height: 32px; color: var(--muted);"},["This exhibition is organised by Bhaktapur Municipality and German Development Cooperation in Nepal, working with local partners."]],"\n"]],"\n\n","\n",["section",{"aria-labelledby":"org-h","style":"background: var(--bg); padding: 0 clamp(16px, 4.2vw, 80px) 100px;"},["\n  ",["h2",{"id":"org-h","style":"margin: 0 0 28px; font-size: 16px; font-weight: 700; letter-spacing: .02em; text-transform: uppercase; color: var(--label);"},["The organisers"]],"\n  ",["div",{"class":"pt-org"},["\n    ",["sc-for",{"list":"{{ orgs }}","as":"o"},["\n      ",["article",{"class":"pt-card reveal"},["\n        ",["div",{"class":"pt-logo"},["\n          ",["sc-if",{"value":"{{ o.hasLogo }}"},[["img",{"src":"{{ o.logo }}","alt":"{{ o.logoAlt }}"},[]]]],"\n          ",["sc-if",{"value":"{{ o.noLogo }}"},[["span",{"style":"font-size: 14px; color: #6B6B6B; text-align: center;"},["{{ o.logoNote }}"]]]],"\n        "]],"\n        ",["div",{"class":"pt-body"},["\n          ",["p",{"style":"margin: 0; font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--accent-sm);"},["{{ o.role }}"]],"\n          ",["h3",{"class":"serif","style":"margin: 0; font-size: 28px; font-weight: 600; line-height: 1.2;"},["{{ o.name }}"]],"\n          ",["p",{"style":"margin: 0; font-size: 17px; line-height: 26px; color: var(--body);"},["{{ o.text }}"]],"\n          ",["p",{"style":"margin: auto 0 0; padding-top: 12px; font-size: 14px; color: var(--muted);"},["{{ o.person }}"]],"\n        "]],"\n      "]],"\n    "]],"\n  "]],"\n  ",["p",{"style":"margin: 20px 0 0; font-size: 14px; color: var(--muted);"},["German Development Cooperation in Nepal brings together GIZ, KfW, PTB and the German Embassy."]],"\n"]],"\n\n","\n",["section",{"aria-labelledby":"yrs-h","style":"background: var(--bg); padding: 0 clamp(16px, 4.2vw, 80px) 100px;"},["\n  ",["div",{"style":"display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px 80px; align-items: end; margin-bottom: 40px;"},["\n    ",["h2",{"id":"yrs-h","class":"serif","style":"margin: 0; font-size: 40px; font-weight: 700; line-height: 1.2; color: var(--accent);"},["Nepal and Germany since 1958"]],"\n    ",["p",{"style":"margin: 0; font-size: 18px; font-weight: 500; line-height: 28px; color: var(--body);"},["In June 2026 the two governments agreed a further EUR 37.6 million in technical and financial cooperation for 2026 and 2027, focused on energy, sustainable economic development and health."]],"\n  "]],"\n  ",["div",{"class":"pt-years"},["\n    ",["sc-for",{"list":"{{ years }}","as":"y"},["\n      ",["div",{},["\n        ",["p",{"class":"serif","style":"margin: 0 0 10px; font-size: 30px; font-weight: 600; color: var(--accent-sm);"},["{{ y.y }}"]],"\n        ",["p",{"style":"margin: 0; font-size: 15px; line-height: 22px; color: var(--body);"},["{{ y.t }}"]],"\n      "]],"\n    "]],"\n  "]],"\n  ",["a",{"class":"btn","href":"Timeline.html","style":"margin-top: 40px; background: var(--btn-bg); color: var(--btn-fg);"},["See the full timeline ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M7 17L17 7M8 7h9v9"},[]]]]]],"\n"]],"\n\n","\n",["section",{"aria-labelledby":"loc-h","style":"background: var(--bg); padding: 0 clamp(16px, 4.2vw, 80px) 100px;"},["\n  ",["h2",{"id":"loc-h","class":"serif","style":"margin: 0 0 32px; font-size: 40px; font-weight: 700; line-height: 1.2; color: var(--accent);"},["Working with Bhaktapur"]],"\n  ",["div",{"class":"pt-local"},["\n    ",["sc-for",{"list":"{{ locals }}","as":"l"},["\n      ",["div",{},["\n        ",["h3",{"style":"margin: 0 0 8px; font-size: 18px; font-weight: 700; line-height: 26px;"},["{{ l.name }}"]],"\n        ",["p",{"style":"margin: 0; font-size: 16px; line-height: 24px; color: var(--body);"},["{{ l.text }}"]],"\n      "]],"\n    "]],"\n  "]],"\n"]],"\n\n","\n\n\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3;"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, {});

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
    const ACTIVE = 'partners';
    const mk = (n) => ({ label: ne ? n.ne : n.en, href: n.href, current: n.id === ACTIVE ? 'page' : 'false', color: n.id === ACTIVE ? c.accentSm : 'var(--nav-fg)', weight: n.id === ACTIVE ? 700 : 500, bg: n.id === ACTIVE ? c.activeBg : 'transparent', outline: n.id === ACTIVE ? c.stroke : 'transparent' });
    let pageVals = {};
    pageVals = {
      orgs: [
        { role: 'Host city', name: 'Bhaktapur Municipality', hasLogo: false, noLogo: true, logo: '', logoAlt: '', logoNote: '[Bhaktapur Municipality logo]',
          text: 'Since the project ended in 1986, the Municipality has led the city’s own repair work, and it led the rebuilding after the 2015 earthquake. The Story Brick laid at the opening stays in its care.',
          person: 'Mayor Sunil Prajapati · Deputy Mayor Rajani Joshi' },
        { role: 'Co-organiser', name: 'Embassy of the Federal Republic of Germany', hasLogo: false, noLogo: true, logo: '', logoAlt: '', logoNote: '[Embassy of Germany logo]',
          text: 'Nepal and Germany established diplomatic relations in 1958 and began development cooperation in 1961. The Embassy opened in Kathmandu in 1963.',
          person: 'Ambassador Udo Eugen Volz' },
        { role: 'Co-organiser', name: 'GIZ', hasLogo: true, noLogo: false, logo: 'assets/38aa6f73f26339a7310a6e337ab8d90a.png', logoAlt: 'German cooperation, implemented by GIZ',
          text: 'Deutsche Gesellschaft für Internationale Zusammenarbeit works in Nepal as part of German Development Cooperation, today on energy, sustainable economic development and health.',
          person: 'Country Representative Paulina Campos' }
      ],
      years: [
        { y: '1958', t: 'Nepal and Germany establish diplomatic relations' },
        { y: '1961', t: 'Development cooperation begins' },
        { y: '1963', t: 'The Embassy opens in Kathmandu. Financial cooperation through KfW begins' },
        { y: '1970', t: 'A wedding gift restores the Pujari Math' },
        { y: '1974', t: 'The Bhaktapur Development Project begins' },
        { y: '1986', t: 'The project ends. Bhaktapur carries on' }
      ],
      locals: [
        { name: 'Artisans of Bhaktapur', text: 'The masons, carpenters and carvers who have repaired this city since 1986.' },
        { name: 'Fifteen community schools', text: 'Thirty students in grades 8 to 10 painted the city they want in 2037.' },
        { name: 'The jury', text: 'A local artist, a heritage professional and a teacher chose the ten paintings on show.' },
        { name: 'Alliance Asia Nepal and Business Advantage', text: 'Content and communications for the exhibition.' }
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
