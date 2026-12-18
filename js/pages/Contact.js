/* Contact: page template + behaviour */
(function () {
var TEMPLATE = ["\n\n",["div",{"style":"--tex: {{ c.tex }}; --bg: {{ c.bg }}; --bg2: {{ c.bg2 }}; --text: {{ c.text }}; --body: {{ c.body }}; --muted: {{ c.muted }}; --label: {{ c.label }}; --dim: {{ c.dim }}; --accent: {{ c.accent }}; --accent-sm: {{ c.accentSm }}; --accent-bar: #E40429; --stroke: {{ c.stroke }}; --btn-bg: {{ c.btnBg }}; --btn-fg: {{ c.btnFg }}; --line-filter: {{ c.lineFilter }}; --art-filter: {{ c.artFilter }}; width: 100%; background: var(--bg); color: var(--text); transition: background-color .25s ease, color .25s ease;"},["\n\n","\n",["div",{"class":"ld","aria-hidden":"true"},["\n  ",["div",{"class":"ld-in"},["\n    ",["span",{"class":"ld-stack"},[["span",{"class":"ld-b f"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b o"},[]],["span",{"class":"ld-b f"},[]]]],"\n  "]],"\n"]],"\n\n","\n",["header",{"class":"{{ hdrClass }}","style":"position: sticky; top: 0; z-index: 30; background: var(--bg);"},["\n  ",["div",{"class":"mainrow"},["\n    ",["a",{"href":"Project.html","class":"logo-cell","aria-label":"Bhaktapur Development Project, home","style":"display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--nav-fg); padding: 8px 0;"},["\n      ",["span",{"aria-hidden":"true","style":"display: grid; grid-template-columns: 26px 26px; grid-template-rows: 13px 13px; column-gap: 3px; row-gap: 3px;"},["\n        ",["span",{"style":"background: currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"border: 1px solid currentColor;"},[]],"\n        ",["span",{"style":"background: currentColor;"},[]],"\n      "]],"\n      ",["span",{"style":"line-height: 1;"},["\n        ",["span",{"style":"display: block; font-size: 17px; font-weight: 500; letter-spacing: .2em; margin-right: -.2em;"},["BHAKTAPUR"]],"\n        ",["span",{"aria-hidden":"true","style":"display: flex; justify-content: space-between; font-size: 9px; font-weight: 500; margin-top: 5px;"},[["span",{},["D"]],["span",{},["E"]],["span",{},["V"]],["span",{},["E"]],["span",{},["L"]],["span",{},["O"]],["span",{},["P"]],["span",{},["M"]],["span",{},["E"]],["span",{},["N"]],["span",{},["T"]],["span",{"style":"width: 4px;"},[]],["span",{},["P"]],["span",{},["R"]],["span",{},["O"]],["span",{},["J"]],["span",{},["E"]],["span",{},["C"]],["span",{},["T"]]]],"\n      "]],"\n    "]],"\n    ",["nav",{"aria-label":"Main","class":"nav-main scrollx"},["\n      ",["ul",{"style":"list-style: none; margin: 0; padding: 0; display: flex; align-items: stretch; gap: 0; white-space: nowrap;"},["\n        ",["sc-for",{"list":"{{ navL }}","as":"n"},["\n          ",["li",{"style":"display: flex;"},[["a",{"class":"nl","href":"{{ n.href }}","aria-current":"{{ n.current }}","style":"display: inline-flex; align-items: center; min-height: 59px; height: 100%; box-sizing: border-box; padding: 0 12px; font-size: 16px; font-weight: {{ n.weight }}; color: {{ n.color }}; background: {{ n.bg }}; outline: 1px solid {{ n.outline }}; outline-offset: -1px;"},["{{ n.label }}"]]]],"\n        "]],"\n      "]],"\n    "]],"\n    ",["a",{"href":"Visit.html","class":"visit nl","style":"color: {{ visitColor }}; background: {{ visitBg }};"},["PLAN YOUR VISIT"]],"\n  "]],"\n"]],"\n\n",["section",{"style":"background: var(--bg); padding: 100px clamp(16px, 4.2vw, 80px) 40px;"},["\n  ",["p",{"style":"margin: 0 0 16px; font-size: 18px; font-style: italic; font-weight: 500; text-transform: uppercase; color: var(--muted);"},["Enquiries · Research · Shared memories"]],"\n  ",["h1",{"class":"serif","style":"margin: 0; font-size: clamp(48px, 4.4vw, 64px); font-weight: 700; line-height: 1.1;"},["Contact"]],"\n  ",["p",{"style":"margin: 20px 0 0; max-width: 48rem; font-size: 22px; font-weight: 500; line-height: 32px; color: var(--muted);"},["Get in touch about the exhibition, explore the archive, or share your own connection to Bhaktapur."]],"\n"]],"\n\n",["section",{"aria-labelledby":"ct-h","style":"background: var(--bg); padding: 60px clamp(16px, 4.2vw, 80px) 120px;"},["\n  ",["div",{"style":"display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 12px; margin-bottom: 36px;"},["\n    ",["h2",{"id":"ct-h","class":"serif","style":"margin: 0; font-size: 36px; font-weight: 600;"},["Send a message"]],"\n    ",["sc-if",{"value":"{{ notSent }}"},["\n      ",["span",{"style":"font-size: 15px; color: var(--muted);"},["* Required fields"]],"\n    "]],"\n  "]],"\n  ",["sc-if",{"value":"{{ notSent }}"},["\n    ",["form",{"onSubmit":"{{ submit }}","novalidate":""},["\n      ",["div",{"class":"ct-grid"},["\n        ",["div",{"class":"ct-field"},["\n          ",["label",{"class":"ct-label","for":"ct-name"},["Your name *"]],"\n          ",["input",{"id":"ct-name","class":"ct-in","type":"text","autocomplete":"name","placeholder":"Full name","value":"{{ name }}","onInput":"{{ setName }}","onChange":"{{ setName }}","aria-required":"true","aria-invalid":"{{ nameInvalid }}","aria-describedby":"ct-name-err"},[]],"\n          ",["sc-if",{"value":"{{ showNameErr }}"},[["p",{"id":"ct-name-err","class":"ct-err"},["Please enter your name."]]]],"\n        "]],"\n        ",["div",{"class":"ct-field"},["\n          ",["label",{"class":"ct-label","for":"ct-email"},["Email address *"]],"\n          ",["input",{"id":"ct-email","class":"ct-in","type":"email","autocomplete":"email","placeholder":"you@example.com","value":"{{ email }}","onInput":"{{ setEmail }}","onChange":"{{ setEmail }}","aria-required":"true","aria-invalid":"{{ emailInvalid }}","aria-describedby":"ct-email-err"},[]],"\n          ",["sc-if",{"value":"{{ showEmailErr }}"},[["p",{"id":"ct-email-err","class":"ct-err"},["Please enter an email address like name@example.com."]]]],"\n        "]],"\n        ",["div",{"class":"ct-field full"},["\n          ",["label",{"class":"ct-label","for":"ct-org"},["Organisation (optional)"]],"\n          ",["input",{"id":"ct-org","class":"ct-in","type":"text","autocomplete":"organization","placeholder":"Organisation or institution","value":"{{ org }}","onInput":"{{ setOrg }}","onChange":"{{ setOrg }}"},[]],"\n        "]],"\n        ",["div",{"class":"ct-field full"},["\n          ",["label",{"class":"ct-label","for":"ct-msg"},["Your message"]],"\n          ",["textarea",{"id":"ct-msg","class":"ct-in","rows":"6","placeholder":"Tell us a little more about your enquiry…","value":"{{ msg }}","onInput":"{{ setMsg }}","onChange":"{{ setMsg }}"},[]],"\n        "]],"\n      "]],"\n      ",["div",{"style":"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; margin-top: 32px;"},["\n        ",["p",{"style":"margin: 0; font-size: 16px; color: var(--body);"},["Please don’t include sensitive personal information."]],"\n        ",["button",{"type":"submit","class":"ct-send"},["Send message ",["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M5 12h14M13 6l6 6-6 6"},[]]]]]],"\n      "]],"\n    "]],"\n  "]],"\n  ",["sc-if",{"value":"{{ sent }}"},["\n    ",["div",{"role":"status","style":"border: 1px solid var(--stroke); padding: 48px 40px; max-width: 760px;"},["\n      ",["p",{"class":"serif","style":"margin: 0; font-size: 30px; font-weight: 600;"},["Thank you, {{ firstName }}"]],"\n      ",["p",{"style":"margin: 12px 0 28px; font-size: 18px; font-weight: 500; line-height: 28px; color: var(--muted);"},["Your message has been sent. We’ll reply to {{ email }}."]],"\n      ",["button",{"type":"button","class":"btn","onClick":"{{ reset }}","style":"background: var(--btn-bg); color: var(--btn-fg);"},["Send another message"]],"\n    "]],"\n  "]],"\n"]],"\n\n\n","\n",["footer",{"style":"background: var(--bg); padding: 100px clamp(16px, 4vw, 80px) 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden;"},["\n  ",["div",{"style":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 40px;"},["\n    ",["ul",{"aria-label":"Partners","style":"list-style: none; margin: 0; padding: 16px 0; width: 183px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 32px;"},["\n      ",["li",{"style":"width: 120px;"},[["img",{"src":"assets/ea54d9b8cc0b4677bc9a24989d2bb07a.webp","alt":"Bhaktapur Municipality","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 175px;"},[["img",{"src":"assets/38aa6f73f26339a7310a6e337ab8d90a.png","alt":"German Cooperation, implemented by GIZ","style":"width: 100%; height: auto; display: block;"},[]]]],"\n      ",["li",{"style":"width: 130px;"},[["img",{"src":"assets/842420277eb1081bd8a7a7ed16173f9f.png","alt":"Federal Ministry for Economic Cooperation and Development (BMZ)","style":"width: 100%; height: auto; display: block;"},[]]]],"\n    "]],"\n    ",["nav",{"aria-label":"Quick links","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Quick Links"]],"\n      ",["a",{"href":"Project.html"},["Project"]],"\n      ",["a",{"href":"Exhibition.html"},["Exhibition"]],"\n      ",["a",{"href":"Resources.html"},["Resources"]],"\n      ",["a",{"href":"Photo-Archive.html"},["Gallery"]],"\n      ",["a",{"href":"Visit.html"},["Plan your visit"]],"\n    "]],"\n    ",["address",{"aria-label":"Contact","class":"foot-col","style":"font-style: normal;"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Contact"]],"\n      ",["span",{"style":"font-weight: 500;"},["Bhaktapur Municipality",["br",{},[]],"Bhaktapur, Nepal"]],"\n      ",["a",{"href":"tel:+97710000000"},["+977 1 000 0000"]],"\n      ",["a",{"href":"mailto:info@example.com"},["info@example.com"]],"\n    "]],"\n    ",["nav",{"aria-label":"Others","class":"foot-col"},["\n      ",["h2",{"style":"margin: 0; font-size: 16px; font-weight: 700; line-height: 28px; color: var(--label);"},["Others"]],"\n      ",["a",{"href":"#privacy"},["Privacy Policy"]],"\n      ",["a",{"href":"#terms"},["Terms & Conditions"]],"\n      ",["a",{"href":"#cookies"},["Cookies Policies"]],"\n    "]],"\n  "]],"\n  ",["img",{"src":"assets/893a7afdc3ada5b2cd8aa1f4723ea53f.png","alt":"","aria-hidden":"true","style":"display: block; width: 100%; max-width: 1760px; height: auto; margin: 40px auto 0; filter: var(--line-filter); opacity: .3;"},[]],"\n"]],"\n\n"]],"\n"];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ lang: 'en', theme: null }, { name: '', email: '', org: '', msg: '', tried: false, sent: false });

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
    const ACTIVE = 'contact';
    const mk = (n) => ({ label: ne ? n.ne : n.en, href: n.href, current: n.id === ACTIVE ? 'page' : 'false', color: n.id === ACTIVE ? c.accentSm : 'var(--nav-fg)', weight: n.id === ACTIVE ? 700 : 500, bg: n.id === ACTIVE ? c.activeBg : 'transparent', outline: n.id === ACTIVE ? c.stroke : 'transparent' });
    let pageVals = {};
    const name = this.state.name || '', email = this.state.email || '';
    const nameBad = !name.trim();
    const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const tried = !!this.state.tried;
    pageVals = {
      name: name, email: email, org: this.state.org || '', msg: this.state.msg || '',
      setName: (e) => this.setState({ name: e.target.value }),
      setEmail: (e) => this.setState({ email: e.target.value }),
      setOrg: (e) => this.setState({ org: e.target.value }),
      setMsg: (e) => this.setState({ msg: e.target.value }),
      showNameErr: tried && nameBad, showEmailErr: tried && emailBad,
      nameInvalid: tried && nameBad ? 'true' : 'false', emailInvalid: tried && emailBad ? 'true' : 'false',
      submit: (e) => {
        e.preventDefault();
        if (nameBad || emailBad) { this.setState({ tried: true }); try { const id = nameBad ? 'ct-name' : 'ct-email'; const el = e.target.querySelector('#' + id); if (el) el.focus(); } catch (err) {} return; }
        this.setState({ sent: true, tried: false });
      },
      sent: !!this.state.sent, notSent: !this.state.sent,
      firstName: name.trim().split(/\s+/)[0] || '',
      reset: () => this.setState({ sent: false, name: '', email: '', org: '', msg: '', tried: false })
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
