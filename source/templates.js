// The HTML of each page, as in the prototype. build.mjs runs this with js/data.js and writes the files.
const GRIP = '<button class="grip" type="button" aria-expanded="false" aria-label="Show the whole list"><i></i></button>';
// Only the Explore Map is shown for now. Set STORY_MAP to true and run the build to bring back the Story Map and the switch in the top corner of each map
const STORY_MAP = false;
const tourSwitch = (on) =>
  !STORY_MAP
    ? ""
    : `<div class="switch onmap" role="group" aria-label="Show the tour as">${[
    ["explore", "Explore Map"],
    ["story", "Story Map"],
  ]
    .map(([id, t]) => `<a href="#${id}"${id === on ? ' aria-current="page"' : ""}>${t}</a>`)
    .join("")}</div>`;
const pair = (v) => {
  const m = PAIR.exec(v);
  return m && { f: m[1], r: m[2] };
};

const HTML = {
  exhibition: () => `
    <section class="hero"><div><h1>Every Brick<br>Tells a Story</h1><div class="row">
      <button class="btn dark" id="see">See the Photographs ${icon("down")}</button></div></div>
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="nored" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 .983 0 0 0 0 .919 0 0 0 0 -4 4 0 1 0"/></filter></svg>
      <picture id="house" role="button" tabindex="0" aria-pressed="false" aria-label="Animated drawing of masons repairing a traditional Bhaktapur house, brick by brick. Press to play or pause."><img style="filter:url(#nored)" src="img/house-still.png" width="720" height="612" alt="Line drawing of masons repairing a traditional Bhaktapur house, brick by brick"></picture></section>
    <section class="split"><div><h2>About the exhibition</h2>
      <div class="listen" role="group" aria-label="Audio narration"><button class="btn" data-say="en" aria-pressed="false">${icon("sound")} <span>Listen in English</span></button><button class="btn" data-say="ne" aria-pressed="false" lang="ne">${icon("sound")} <span>नेपालीमा सुन्नुहोस्</span></button></div>
      <p>The exhibition brings together archival photographs from the restoration period of the 1970s and contemporary photographs of Bhaktapur, presenting a visual dialogue between the past and present. Through images of temples, public spaces, traditional crafts, courtyards and community life, it showcases how heritage conservation has protected Bhaktapur’s cultural identity while allowing the city to continue evolving. More than a look back, the exhibition invites reflection on Bhaktapur as a living heritage, shaped by its people, craftsmanship and shared stewardship. It also highlights the enduring partnership between Nepal and Germany, and the important role of local leadership and community ownership in keeping the city’s heritage vibrant and relevant for future generations.</p>
      <p><em>The exhibition will be open to the public on 20–23 January 2027, from 10:00 AM to 4:00 PM daily.<br>Free guided tours will also be available throughout the exhibition period.</em></p></div>${CREDIT}</section>
    <section class="sec" id="photographs"><div class="headby"><h2>The photographs</h2>${CREDIT_ALL}</div><div class="cards" id="cards"></div>
      <div class="more"><p id="pcount"></p><button class="btn dark" id="pmore"></button></div></section>
    <section class="sec"><div class="headside start"><h2>My Hopes for Bhaktapur—<br>A City I Call Home</h2><p>Held on 29 December 2026 under the theme “My Hopes for Bhaktapur—A City I Call Home,” the painting competition brought together 30 students from 15 community schools across Bhaktapur. Through their artwork, students shared their ideas and hopes for the city’s future, focusing on heritage conservation, environmental protection and sustainable urban development.</p></div>
      <div class="cards" id="paint"></div><div class="more"><p id="acount"></p><button class="btn dark" id="amore"></button></div></section>`,

  project: () => `
    <section class="split" id="intro"><div><h1>Bhaktapur Development Project<br>(1974–1986)</h1><p>The Bhaktapur Development Project was a joint Nepali-German initiative, implemented by German Development Cooperation – GIZ on behalf of the German Federal Ministry for Economic Cooperation and Development (BMZ), in partnership with the Government of Nepal.</p></div>${CREDIT}</section>
    <section class="tri">
      <div><h2>Building Urban Foundations</h2><p>The project facilitated the systematic development of Bhaktapur’s urban infrastructure through comprehensive town planning, road and housing improvements, and the expansion of essential services, including water supply, sewerage, and sanitation.</p></div>
      <div><h2>Preserving for the Future</h2><p>More than 250 historic and religious monuments were restored, alongside traditional <i>patti</i>, <i>hiti</i>, and <i>pokhari</i>, contributing to the conservation of Bhaktapur’s cultural heritage.</p></div>
      <div><h2>Empowering Local Ownership</h2><p>The project strengthened local institutions and community development committees by promoting public participation and gradually transferring programme implementation responsibilities to local offices and institutions.</p></div></section>
    <section class="story"><h2>About the Project</h2><p class="lead">The Bhaktapur Development Project (1974–1986) was a landmark Germany-Nepal development cooperation initiative that combined heritage conservation with sustainable urban development. It restored historic monuments while improving infrastructure, livelihoods and school education for local communities.</p><div class="in"><figure>${img("pujari", "Carved timber windows in a brick façade")}${CREDIT}</figure><div><h3>A ROYAL GIFT</h3>
      <p>In 1970 Germany restored the Pujari Math at Dattatreya Square as a wedding gift for Crown Prince Birendra. It had been the home of the priests of the Dattatreya temple. It is the Woodcarving Museum today. The work proved that the skills to rebuild the city were still here.</p>
      <p>The project was divided into four phases. The first phase focused on restoring the Pujari Math and areas surrounding it, in the east part of the city. The second phase focused on infrastructure development, while the third phase shifted towards incorporating more Nepali locals and was the first time to evaluate the phases from Nepal. The fourth phase completed the remaining activities of the third phase and gradually handed over the programs to the locals. The project restored the old city and improved how people lived in it. It also trained the people and the institutions that would carry the work on. They have looked after Bhaktapur since.</p></div></div></section>
    <section class="areas"><h2>The work covered <br>nine areas.</h2>
      <ul><li>${icon("temple")}Restoring historic and religious monuments.</li><li>${icon("water")}Water supply and sewerage.</li><li>${icon("school")}Schools.</li><li>${icon("city")}Basic urban social infrastructure.</li><li>${icon("health")}Health education.</li></ul>
      <ul><li>${icon("people")}Community development.</li><li>${icon("growth")}Economic promotion.</li><li>${icon("house")}Land development and housing.</li><li>${icon("repair")}Repairs and maintenance, with the Municipality and the Department of Archaeology.</li></ul></section>
    <section class="time" aria-label="Project timeline"><div class="phases" role="tablist" aria-label="Phases">${PHASES.map((p, i) => `<button role="tab" id="tab-${i}" aria-controls="events">${p.name} <small>${p.years}</small></button>`).join("")}</div><div class="phase"><div id="events" role="tabpanel"></div><div class="pic" id="pic"></div></div></section>
    <section class="themes"><h2>Themes of the Project</h2><ol class="cards">${THEMES.map((t, i) => `<li class="card"><div class="mount">${img(t[0], ALT[t[0]], 'loading="lazy"')}</div><div class="name"><h3>${t[1]}</h3></div><p>${t[2]}</p></li>`).join("")}</ol></section>`,

  resources: () =>
    `<section class="page"><div class="pubhead"><h1>Publications</h1><label class="search">${icon("search")}<input id="pubsearch" type="search" placeholder="Search pdf by title" aria-label="Search PDF by title"></label></div><div class="pubs" id="pubs"></div></section>`,

  gallery: () =>
    `<section class="page gal"><div class="pubhead"><h1>${GALLERY.length} Archival Images</h1><label class="search">${icon("search")}<input id="galsearch" type="search" placeholder="Search image by title" aria-label="Search images by title"></label></div>${CREDIT_ALL}<div class="wall">${GALLERY.map((p) => `<a class="shot" href="#photo-${p.id}">${img(p.views[0], p.title, `style="aspect-ratio:${p.ratio}" loading="lazy"`)}<h2>${p.title}</h2>${p.credit ? `<p>Credit: ${p.credit}</p>` : ""}</a>`).join("")}</div><p class="none" id="galnone" role="status" hidden>No image has that title. Try a shorter word.</p></section>`,

  story: () => {
    const links = (p) =>
      `<p class="links">${p.page ? `<a href="#photo-${p.page}">See photographs</a>` : ""}<a href="${mapsLink(p)}" target="_blank" rel="noopener">Google Maps</a></p>`;
    return `<section class="visit storypage"><div class="tourhead"><h1>Guided Tour Route</h1></div>
      <div class="trail app" id="trail"><a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a><div class="trailmap" id="trailmap">${TOUR_MAP}${tourSwitch("story")}<nav class="jump" aria-label="Stops">${PLACES.map((p, i) => (p.code.length > 1 ? "" : `<button data-to="${i}" aria-label="Stop ${p.code}, ${p.name}">${p.code}</button>`)).join("")}</nav></div>
      <div class="trailcards"><article class="tcard open" data-i="-1"><h2>Walk the Route</h2><p>Eight stops and ${PLACES.length - 8} places close to them, from Durbar Square in the west to the Peacock Window in the east.</p><p>1.4 km on foot. 20 to 25 minutes walking, before any stopping time.</p><p class="hint"><span class="onwide">Scroll to start</span><span class="onsmall">Swipe to start</span></p></article>
        ${PLACES.map((p, i) => {
          const sub = p.code.length > 1,
            pic = sub ? p.img : WIDE[p.code] || p.img;
          return `<article class="tcard${sub ? " sub" : ""}" data-i="${i}"><figure>${pic ? img(pic, p.name, 'loading="lazy"') : ""}</figure><div><h2><span>${p.code}</span>${p.name}</h2>${p.sub ? `<p class="sub">${p.sub}</p>` : ""}<p>${p.text}</p>${links(p)}</div></article>`;
        }).join("")}
      </div></div><p class="credit">Map data © OpenStreetMap contributors, ODbL. Illustrations are not to scale. Lettered places are shown approximately. Photographs: German Development Cooperation – GIZ, unless stated otherwise.</p></section>`;
  },

  explore:
    () => `<section class="visit explorepage"><div class="tourhead"><h1>Guided Tour Route</h1><div class="tourinfo"><p><b>1.4 km, 20 to 25 minutes on foot</b></p><p>Eight stops and ${PLACES.length - 8} places close to them, from Durbar Square to the Peacock Window.</p></div></div><p class="note" id="visitnote" role="status" hidden></p>
      <div class="xstage app" id="xstage">${tourSwitch("explore")}<div class="xmap" id="xmap"><svg role="group" aria-label="Street map of Bhaktapur with a small drawing at each place on the guided tour" preserveAspectRatio="xMidYMid slice"><image href="img/map-sharp.webp" x="150" y="0" width="1280" height="713"/><g class="xroute" aria-hidden="true"></g><g id="xpins"></g></svg>
          <div class="gzoom"><button data-z="1" aria-label="Zoom in">+</button><button data-z="-1" aria-label="Zoom out">−</button><button data-z="0" aria-label="Show the whole route"><span class="onwide">Fit</span><svg class="onsmall" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 7V2h5M15 2h5v5M20 15v5h-5M7 20H2v-5"/><circle cx="11" cy="11" r="2.5" fill="currentColor" stroke="none"/></svg></button></div></div>
        <button class="xfind" id="xfind">${icon("search")}<span>Search places</span><small>List</small></button>
        <a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
        <aside class="xpanel sheet" id="xpanel">${GRIP}<div class="sheethead"><b>Guided Tour Route</b><button data-shut>Close</button><span>1.4 km, 20 to 25 minutes on foot</span></div><label class="xsearch">${icon("search")}<input id="xq" type="search" placeholder="Search the map" aria-label="Search the places on the map" autocomplete="off"></label>
          <h2 class="unseen">Places on the tour</h2><div id="xlist"><h3 id="xcount" aria-live="polite">All ${PLACES.length} Places</h3><ul class="xitems">${PLACES.map((p, i) => `<li${p.code.length > 1 ? ' class="sub"' : ""}><button data-i="${i}">${p.code.length > 1 ? `<span class="xt"><b>${p.name}</b><span class="xof">Close to stop ${p.code[0]}, ${PLACES.find((m) => m.code === p.code[0]).name}</span></span>` : `<span class="xthumb">${p.img ? img(p.img, "", 'loading="lazy"') : p.code}</span><span class="xt"><b><em>${p.code}</em>${p.name}</b>${p.sub ? `<span class="xwhere">${icon("mapPin")}${p.sub}</span>` : ""}</span>`}</button></li>`).join("")}</ul></div>
          <div id="xone" tabindex="-1" hidden></div></aside></div>
      <p class="credit">Map data © OpenStreetMap contributors, ODbL. Illustrations are not to scale. Places without a number are shown approximately. Photographs: German Development Cooperation – GIZ, unless stated otherwise.</p></section>`,
};

function imageHTML(id) {
  const inEx = PHOTOS.some((p) => p.id === id),
    isArt = ART.some((a) => a.id === id),
    list = inEx ? PHOTOS : isArt ? ART : GALLERY,
    i = list.findIndex((p) => p.id === id),
    p = list[i];
  if (!p) return null;
  const back = inEx
    ? '<a href="#exhibition">Exhibition</a><span>/</span><a href="#exhibition" id="tophotos">The Photographs</a>'
    : isArt
      ? '<a href="#exhibition">Exhibition</a><span>/</span><a href="#exhibition" id="tophotos">The Paintings</a>'
      : '<a href="#gallery">Gallery</a>';

  return (() => `
    <div class="bar"><nav class="crumbs" aria-label="Breadcrumb">${back}<span>/</span><span aria-current="page">${p.title}</span></nav>
      <div class="step"><button class="btn" id="prev" ${i ? "" : "disabled"}>${icon("left")} Previous</button><span>${i + 1} / ${list.length}</span><button class="btn" id="next" ${i < list.length - 1 ? "" : "disabled"}>Next ${icon("left")}</button></div></div>
    <section class="view${inEx || isArt ? "" : " solo"}">${
      inEx || isArt
        ? `<div class="thumbs">${p.views
            .map((v, j) => {
              const c = pair(v);
              return `<button data-v="${j}"${c ? ' class="tn"' : ""} aria-label="${c ? "Then and now comparison" : `View ${j + 1} of ${p.views.length}`}">${c ? img(c.f + "-now") + img(c.f + "-then", "", 'class="then"') : img(v)}</button>`;
            })
            .join("")}</div>`
        : ""
    }
      <div class="frame"><div id="stage"></div></div>
      <aside class="info"><h1>${p.title}</h1>${inEx || isArt ? `<p>${p.text}</p>` : ""}${isArt ? "" : `<dl><dt>Credit</dt><dd>${p.credit || "German Development Cooperation – GIZ"}</dd></dl>`}<div class="acts">${!inEx ? "" : `<button class="btn p" id="onmap">${icon("mapPin")} See on the map</button>`}<button class="btn" id="share">${icon("share")} Share</button></div></aside></section>`)();
}
