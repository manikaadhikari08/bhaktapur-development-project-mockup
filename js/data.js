// Project, timeline, themes and exhibition text: "VALIDATED BDP Website Content". Other text comes from the Figma screens unless a comment says otherwise.
// Photographs and text from the book "A Living Testament", one entry per spread (pages 4 to 34)
const PHOTOS = [
  {"id": "bolachhen", "title": "Lattice Window of Bolachhen", "text": "The project not only preserved the intricate craftsmanship but also highlighted the cultural significance of traditional Newari windows in Bhaktapur’s architectural heritage.", "views": ["book/bolachhen-1", "book/bolachhen-2", "book/bolachhen-3", "cmp:book/bolachhen:1384/899"]},
  {"id": "mahakali", "title": "Lattice Window of Mahakali Dyochhen", "text": "The lattice window of Mahakali Dyochhen, a fine example of Newari wood carving, was restored to its former glory.", "views": ["book/mahakali-1", "book/mahakali-2", "book/mahakali-3", "book/mahakali-4", "book/mahakali-5", "cmp:book/mahakali-cmp:1202/845"]},
  {"id": "ganesh", "title": "Ganesh Mandir", "text": "The Ganesh Mandir at Bholachhen, built in the Shikhara style with terra cotta bricks, was restored under the project. The restoration showcased superior craftsmanship in carving and brick shaping while maintaining the temple’s spiritual and cultural importance. The temple now stands as a testament to the artistic traditions of Bhaktapur.", "views": ["book/ganesh-1", "book/ganesh-2", "book/ganesh-3", "book/ganesh-4", "cmp:book/ganesh-cmp:835/1218"]},
  {"id": "nagpokhari", "title": "Nag Pokhari", "text": "The restoration at Nag Pokhari included the Saraswati and Shiva temples, Sweta Bhairav shrine, and Chibadyo, ensuring these sacred sites continued to serve religious purposes while enhancing their structural stability.", "views": ["book/nagpokhari-1", "book/nagpokhari-4", "book/nagpokhari-2", "book/nagpokhari-3", "cmp:book/nagpokhari-cmp:1144/1142"]},
  {"id": "saraswati", "title": "Saraswati Temple at Nag Pokhari", "text": "The Saraswati Temple at Nag Pokhari was restored using traditional materials and techniques, following its original foundation, with new bricks and recreated carvings.", "views": ["book/saraswati-1", "book/saraswati-2", "book/saraswati-3", "cmp:book/saraswati-cmp:1087/782"]},
  {"id": "sweta", "title": "Sweta Bhairab at Nag Pokhari", "text": "The Sweta Bhairab Temple at Nag Pokhari was carefully restored. Damaged bricks were replaced, decorative elements were revived and its brick cupola was preserved to maintain the temple’s historic character.", "views": ["book/sweta-1", "book/sweta-2", "book/sweta-3", "book/sweta-4", "book/sweta-5", "cmp:book/sweta-cmp:1087/780"]},
  {"id": "shiva", "title": "Shiva Temple at Nag Pokhari", "text": "The Shiva Temple at Nag Pokhari was reconstructed by anastylosis, carefully reassembling its original carved stone and terracotta elements to preserve its authenticity and stability.", "views": ["book/shiva-1", "book/shiva-2", "book/shiva-3", "book/shiva-4", "cmp:book/shiva-cmp:630/1244"]},
  {"id": "chiba-dyos", "title": "Chiba Dyos at Nag Pokhari", "text": "Chiba dyos (small shrines) around Nag Pokhari were restored to their original form using traditional materials and craftsmanship.", "views": ["book/chiba-dyos-1", "book/chiba-dyos-2"]},
  {"id": "dipankar", "title": "Dipankar Mahabihar & Wakupati Narayan", "text": "Dipankar Mahabihar and the Wakupati Narayan temples were restored to support both local worship and attract cultural tourism, showcasing Bhaktapur’s rich heritage.", "views": ["book/dipankar-1", "book/dipankar-2", "book/dipankar-3", "book/dipankar-4"]},
  {"id": "brahmyani", "title": "Brahmyani Dyochhen", "text": "The Brahmyani Dyochhen restoration involved preserving ancient iconography and improving access for devotees, contributing to Bhaktapur’s religious and cultural continuity.", "views": ["book/brahmyani-1", "book/brahmyani-2", "book/brahmyani-3", "book/brahmyani-4", "cmp:book/brahmyani-cmp:957/1146", "cmp:book/brahmyani-cmp2:959/846"]},
  {"id": "nasamana", "title": "Nasamana Square", "text": "At Nasamana Square, the Debul and Lokeshwar (Laskadyo) sites were restored, integrating heritage conservation with the practical needs of worshippers and locals.", "views": ["book/nasamana-1", "book/nasamana-2", "book/nasamana-3", "cmp:book/nasamana-cmp:992/1289"]},
  {"id": "bholachhen", "title": "Bholachhen", "text": "Historic monuments, including Mahakali Dyochhen in Bholachhen, were carefully restored under the Bhaktapur Development Project, preserving original architectural elements such as carved window frames and traditional brickwork. The project enhanced their aesthetic and cultural value, ensuring continued community use.", "views": ["book/bholachhen-1", "book/bholachhen-2", "book/bholachhen-3", "book/bholachhen-4", "cmp:book/bholachhen-cmp:768/507"]},
  {"id": "bhaildyo", "title": "Bhaildyo Sattal", "text": "Bhaildyo Sattal was restored by removing alterations, revealing its original facade and restructuring the second floor into a restaurant while preserving traditional elements such as clay tiles and timber grilles. It has been a tourist attraction since 1978.", "views": ["book/bhaildyo-1", "book/bhaildyo-2", "book/bhaildyo-3", "cmp:book/bhaildyo-cmp:901/1219"]},
  {"id": "tilmahadev", "title": "Tilmahadev Narayan Temple", "text": "The restoration of Tilmahadev Narayan Temple focused on repairing the leaking roof, replacing damaged rafters, and restoring traditional Jhingati tiles. Rusted metal and rotten wood were replaced, while carved wooden supports were cleaned, treated, and put back in place.", "views": ["book/tilmahadev-1", "book/tilmahadev-2", "book/tilmahadev-3", "book/tilmahadev-4", "book/tilmahadev-5", "book/tilmahadev-6", "cmp:book/tilmahadev-cmp:761/1055", "cmp:book/tilmahadev-cmp2:861/660"]},
  {"id": "taja", "title": "Taja Math", "text": "Taja Math, this 275-year-old priest house, was restored by preserving its historic parts and rebuilding altered sections to match the original design. Decorative windows were recreated; damaged brick and wood repaired; and new spaces added to finally turn the house into a handicraft centre.", "views": ["book/taja-1", "book/taja-2", "book/taja-3", "book/taja-4", "cmp:book/taja-cmp:709/1091"]},
  {"id": "thathu", "title": "Thathu Bahi", "text": "This 350-year-old Buddhist monastery was restored after nearly collapsing and partly repurposed as a government school. The restoration of Thathu Bahi preserved its original design, wooden staircases and carvings.", "views": ["book/thathu-1"]},
  {"id": "schools", "title": "Saraswati & Balmandir Schools", "text": "As part of the community development initiatives, the Balmandir and other schools were renovated, providing safe and resilient educational facilities.", "views": ["book/schools-1", "book/schools-2", "book/schools-3", "book/schools-4", "cmp:book/schools-cmp:1300/751", "cmp:book/schools-cmp2:640/708"]},
  {"id": "pujahari", "title": "Pujahari Math & Peacock Window", "text": "The Pujahari Math, home to the iconic Peacock Window, was restored as part of the project’s efforts to preserve Newari craftsmanship. It now serves as a museum for traditional wood carvings.", "views": ["book/pujahari-1", "book/pujahari-2", "book/pujahari-3", "cmp:book/pujahari-cmp:1000/731"]},
  {"id": "sukul-dhoka", "title": "Sukul Dhoka Math", "text": "The restoration of Sukul Dhoka Math maintained its traditional rest house functionality while preserving historical design elements. The Math now hosts community and cultural activities.", "views": ["book/sukul-dhoka-1", "book/sukul-dhoka-2", "cmp:book/sukul-dhoka-cmp:815/1057"]},
  {"id": "golmadhi", "title": "Golmadhi Square", "text": "Golmadhi Square’s restoration included the Hiti (water spout), the Fucha, and Shiva Mandir, supporting cultural preservation and the needs of the community.", "views": ["book/golmadhi-1", "book/golmadhi-2", "book/golmadhi-3", "book/golmadhi-4", "cmp:book/golmadhi-cmp:1300/948"]},
  {"id": "durbar-square", "title": "Durbar Square (Mandap)", "text": "Bhaktapur’s Durbar Square, a UNESCO World Heritage Site, saw extensive restoration. The focus was on enhancing the structural integrity of historic buildings and improving urban infrastructure.", "views": ["book/durbar-square-1"]},
  {"id": "lokeshwar", "title": "Lokeshwar (Laskadyo)", "text": "The Lokeshwar site, associated with the Laskadyo deity, underwent careful restoration to maintain its sacred significance. The work balanced heritage preservation with the practical needs of worshippers and the local community.", "views": ["book/lokeshwar-1", "book/lokeshwar-2", "book/lokeshwar-3", "book/lokeshwar-4", "book/lokeshwar-5", "book/lokeshwar-6", "cmp:book/lokeshwar-cmp:536/636", "cmp:book/lokeshwar-cmp2:826/779"]},
  {"id": "salang", "title": "Salang Ganesh & Pokhari", "text": "The Salang Ganesh site and its sacred pond (Pokhari) were revitalized to enhance their role in religious rituals and community activities. The restoration included improvements to water management.", "views": ["book/salang-1", "book/salang-2", "cmp:book/salang-cmp:1073/1300"]},
  {"id": "godavari", "title": "Godavari Math", "text": "The Godavari Math underwent careful restoration to maintain its architectural integrity, contributing to the cultural fabric of Dattatreya Square.", "views": ["book/godavari-1", "book/godavari-2", "book/godavari-3", "cmp:book/godavari-cmp:886/1297"]},
  {"id": "bardali", "title": "Bardali Math", "text": "Restoration of Bardali Math included structural reinforcement and the preservation of historical elements, ensuring its longevity as a community and cultural space.", "views": ["book/bardali-1"]},
  {"id": "chikampha", "title": "Chikampha Math", "text": "The Chikampha Math was restored with a focus on maintaining its traditional design while adapting the space for contemporary community use.", "views": ["book/chikampha-1", "book/chikampha-2", "book/chikampha-3", "book/chikampha-4", "cmp:book/chikampha-cmp:1300/1057"]},
  {"id": "dattatreya-mandir", "title": "Dattatreya Mandir", "text": "The Dattatreya Mandir, a prominent temple in Bhaktapur, was restored with an emphasis on preserving sacred art and architecture. The project supported religious practices and enhanced the temple’s resilience to natural elements.", "views": ["book/dattatreya-mandir-1", "book/dattatreya-mandir-2", "cmp:book/dattatreya-mandir-cmp:1300/877"]},
  {"id": "puranchota", "title": "Puranchota Math", "text": "The Puranchota Math restoration provided a space for both cultural preservation and community engagement, maintaining its historical and architectural integrity.", "views": ["book/puranchota-1"]},
  {"id": "ram-mandir", "title": "Ram Mandir (Two-Storey after Restoration)", "text": "The Ram Mandir, initially a single-tier structure, was transformed into a double-tiered temple through restoration efforts. The project unearthed historical architectural elements such as lion heads, cornice bricks, and a serpentine timber piece, which were incorporated into the reconstruction. The restoration respected the temple’s original design while reinforcing its structural stability.", "views": ["book/ram-mandir-1", "book/ram-mandir-2", "book/ram-mandir-3", "book/ram-mandir-4", "cmp:book/ram-mandir-cmp:630/740"]},
  {"id": "works", "title": "Restoration Works", "text": "Caption to be added.", "views": ["book/works-1", "book/works-2", "book/works-3", "cmp:book/works-cmp:1300/877"]},
  {"id": "sewage-paving", "title": "Installation of Sewage System & Brick Paving", "text": "As part of urban planning, streets, squares and courtyards were paved with locally produced bricks. The manhole cover over the sewage system carries the BDP stamp.", "views": ["book/sewage-paving-1", "book/sewage-paving-2", "book/sewage-paving-3", "book/sewage-paving-4", "cmp:book/sewage-paving-cmp:1110/720"]}
];
// The best-known landmarks open the exhibition; every other photograph follows in the book's order
const FIRST = ['durbar-square', 'pujahari', 'dattatreya-mandir', 'nagpokhari', 'bhaildyo', 'tilmahadev', 'golmadhi', 'lokeshwar', 'bolachhen'];
const rank = p => { const i = FIRST.indexOf(p.id); return i < 0 ? FIRST.length : i; };
PHOTOS.sort((a, b) => rank(a) - rank(b));
// Archive photographs from "A Living Testament": file, title, shape. Each site's text comes from its entry in PHOTOS.
const GALLERY = [
  ['dattatreya-mandir-2', 'Dattatreya Square', 1.32],
  ['bolachhen-3', 'Lattice Window of Bolachhen', 1.37],
  ['nagpokhari-3', 'Nag Pokhari', 1.28],
  ['ganesh-2', 'Ganesh Mandir, Bholachhen', 0.74],
  ['saraswati-2', 'Saraswati Temple in Scaffolding', 1.38],
  ['pujahari-3', 'Courtyard Windows, Pujahari Math', 1.44],
  ['ram-mandir-3', 'Ram Mandir, Single Storey', 0.85],
  ['sewage-paving-3', 'Laying the Sewage System', 1.57],
  ['brahmyani-3', 'Brahmyani Dyochhen', 0.84],
  ['mahakali-5', 'Lattice Windows of Mahakali Dyochhen', 1.35],
  ['godavari-2', 'Godavari Math', 0.72],
  ['bholachhen-3', 'Bholachhen, across the Water', 1.36],
  ['shiva-2', 'Shiva Temple, Nag Pokhari', 0.72],
  ['works-3', 'Craftsmen at Work', 1.37],
  ['tilmahadev-4', 'Tilmahadev Narayan Temple', 0.72],
  ['lokeshwar-4', 'Carved Archway, Lokeshwar', 1.27],
  ['chikampha-2', 'Chikampha Math in Scaffolding', 1.43],
  ['nasamana-2', 'Nasamana Square', 0.78],
  ['ganesh-4', 'Brickwork at Ganesh Mandir', 1.31],
  ['bhaildyo-3', 'Bhaildyo Sattal', 0.74],
  ['sweta-2', 'Sweta Bhairab Temple, Nag Pokhari', 1.39],
  ['taja-4', 'Taja Math', 0.72],
  ['ram-mandir-4', 'Ram Mandir under Reconstruction', 0.90],
  ['golmadhi-3', 'Golmadhi Square', 1.34],
  ['salang-2', 'Salang Ganesh', 0.88],
  ['schools-4', 'Saraswati & Balmandir Schools', 1.51],
  ['sukul-dhoka-2', 'Sukul Dhoka Math', 0.72],
  ['tilmahadev-5', 'Carved Detail, Tilmahadev Narayan', 1.37],
  ['lokeshwar-6', 'Lokeshwar (Laskadyo)', 0.80],
  ['godavari-3', 'Godavari Math in Scaffolding', 0.72]
].map(([file, title, ratio]) => { const site = PHOTOS.find(p => p.id === file.replace(/-\d+$/, ''));
  return { id:'archive-' + file, title, ratio, site:site.id, views:['book/' + file], text:site.id === 'works' ? 'Craftsmen working on carved timber for the restoration.' : site.text }; });
const PUBS = [
  ['testament','A Living Testament','50 Years of Nepal–Germany Technical Cooperation'],
  ['redbook','Bhaktapur Development Project','A joint programme of His Majesty’s Government of Nepal and the Federal Republic of Germany']
];
// The 30 paintings of the school competition: student, school, what the picture shows (read out by screen readers).
// The first three are the winners, in order; the rest follow the alphabet. Pictures: img/paintings/painting-1.jpg to painting-30.jpg, each with a smaller -card.jpg
const STUDENTS = [
  ['Caroline Prajapati','Bagiswari Secondary School','A Bhaktapur street with temples, a tourism office and solar panels on the roofs, beside a hospital scene and a farm watched over by drones'],
  ['Shristi Rai','Suryabinayak English Secondary School','A woman sketching on a drawing board above a busy temple square, with a potter and a child at work beside her'],
  ['Aalok Koju','Bal Vikash English Secondary School','Bhaktapur Durbar Square with its palace front, golden gate and a statue on a tall stone column'],
  ['Aagaman Mandal','Suryabinayak English Secondary School','A potter, an artist at an easel and people waving in a square in front of a tiered temple'],
  ['Aarogya Tamrakar','Basu Secondary School','A five-tiered temple with a fountain and a pond, houses with solar panels and snowy mountains behind'],
  ['Ambika Mahato','Oxford Practical School','Pencil drawing of a five-tiered temple in an open square lined with old and modern buildings'],
  ['Anusha Ghole','Everest English School','Golden brick palaces and a tiered temple around a sunny square, with people at a sunken water spout'],
  ['Cute Rose Kusi','Lisha Secondary School','A tiered temple and colourful houses beside a road, a river and a small bridge under green hills'],
  ['Dewan Shrestha','Bhaktapur Modern English Secondary School','A pink lotus whose petals hold scenes of temples, buses, a classroom, a solar-powered house and a road crossing'],
  ['Hewan Gwachha','Bagiswari Secondary School','A person looking out over a five-tiered temple, modern buildings with solar panels and flying drones'],
  ['Karlin Ranjitkar','Genuine Secondary School','Golden-roofed temples with a cable car, a drone and a raised railway above the city'],
  ['Khusi Shrestha','Learners Academy','A woman in traditional dress among temples, a peacock, a train, tall buildings and an aeroplane'],
  ['Luza Suwal','Vidhyarthi Niketan Secondary School','A stone bridge over a clean blue river, with trees, a shrine and a tiered temple on the banks'],
  ['Namkel Tamang','Oxford Practical School','Pencil drawing of temples in a square with a hotel, a school and houses with solar panels'],
  ['Neha Kumari Sharma','Basu Secondary School','A student walking across a brick square towards tiered temples, with a cable car overhead'],
  ['Nispal Dhukhwa','Shining Students Academy','A drummer, a potter and a boy drinking from a stone water spout, with an electric bus, wind turbines and a tiered temple behind'],
  ['Pankaj Mahato','Ganesh Secondary School','A five-tiered temple beside a stream with street lamps, an art gallery and a car park'],
  ['Pramis Ghemosu','Vidhyarthi Niketan Secondary School','A potter at work and a graduate in cap and gown on either side of a five-tiered temple'],
  ['Prashamsa Tamang','Shining Students Academy','Two people walking to a small temple between colourful buildings under green hills and snowy mountains'],
  ['Rishika Khadka','Bhaktapur Modern English Secondary School','A green bus on a clean road past brick temples at sunset, with the face of a girl in a red headdress in the sky'],
  ['Ronith Datheputhe','Learners Academy','Two people looking at a five-tiered temple surrounded by a modern city with roads, towers and mountains'],
  ['Ruben Basnet','Sharada Secondary School','Pencil drawing of a temple surrounded by five captioned circles, showing a river, a school and hospital, a solar-powered house, a university and a clean street'],
  ['Rupanjal Bala Shrestha','Bal Vikash English Secondary School','A white temple above a blue pool with stone figures, between brick buildings under a bright sky'],
  ['Sakila Syangtan','Ganesh Secondary School','Temples, a public toilet and a fountain beside a stream crossed by a bridge, under green hills'],
  ['Saksham Bhomi','Genuine Secondary School','A tiered temple among a red train, a green double-decker bus, a cable car, drones and paragliders'],
  ['Samit Bajracharya','Everest English School','People flying kites and a photographer in a wide square, with a white stupa and tiered temples behind'],
  ['Sapana Khadka','Prabhat English Secondary School','A tall tiered temple above a round fountain, with a hospital, a train, a red car and snowy mountains'],
  ['Suhan Basukala','Prabhat English Secondary School','A five-tiered temple rising in front of tall buildings, mountains and an aeroplane'],
  ['Tejit Manandhar','Lisha Secondary School','Two children beside a river between a tiered temple, brick buildings and green hills'],
  ['Urmila Shrestha','Sharada Secondary School','Drawing of a stone temple between a hospital and a university, with green trees in front']];
const POSITIONS = ['First Position','Second Position','Third Position'];
const ART = STUDENTS.map(([title, text, alt], i) => ({ id:'painting-' + (i + 1), title, text, badge:POSITIONS[i] || '', views:['paintings/painting-' + (i + 1)], alt }));
const PHASES = [
  { name:'Phase I', years:'1974–1976', img:'book/works-3', events:[
    ['1974: The project begins','Repair the heritage buildings, and improve the lives of the people living in them.'],
    ['1975: Work begins across the city','Across ten sites, more than 100 local workers contributed to reviving traditional craftsmanship, including woodcarving, mudbrick roofing, and traditional painting.'],
    ['1975: Bhaktapur Development Board','The Board is formally set up as the Nepali counterpart. From here the two sides run the project together.'],
    ['1976: Phase I ends','Rest houses (pati), stone spouts (hiti) and ponds (pokhari) are restored. A master plan is drafted for town planning. The plan is prepared, built on the basis of extensive studies of the city’s economy, human resources economy and surrounding region.']]},
  { name:'Phase II', years:'1976–1980', img:'book/sewage-paving-3', events:[
    ['1977: Urban renewal and economic promotion','Land pooling, a German planning method, produces the first planned housing area for low-income families.'],
    ['1976–1980: An industrial area','An industrial area opens on the edge of the city. It created around 1000 jobs.'],
    ['1979: Infrastructure work peaks','The priorities have shifted from monuments to the everyday city. Between 600 and 800 people work on road paving, solid waste, sewerage and water supply.'],
    ['1979: UNESCO World Heritage listing','Bhaktapur is inscribed as one of the seven monument zones of the Kathmandu Valley World Heritage Site.']]},
  { name:'Phase III', years:'1980–1983', img:'book/ganesh-4', events:[
    ['1980–1983: From the project to the citizens','Phase III begins. The German team pulls back, and neighbourhood committees are revived. Within a few years, the community unit worked with 446 neighbourhood committees across 17 wards, on schools, roads and temples.']]},
  { name:'Phase IV', years:'1983–1986', img:'book/works-2', at:'50% 32%', events:[
    ['1983–1986: Handing over','Training passes over what the project learned to local institutions. The Bhaktapur Development Project formally ended in July 1986.']]},
  { name:'Post 1986', years:'1986–1991', img:'book/dattatreya-mandir-1', events:[
    ['1986–1991: The work continues','A five year follow-up phase runs through Urban Development Through Local Efforts (UDLE) established to support similar projects across Nepal. German support goes to the Municipality, the Department of Archaeology, the Department of Cottage and Small Industries, and the Water Supply and Sewerage Board.']]}
];
// Theme images. No image repeats between the timeline and the themes: book/ganesh-4 (brickwork on a neighbourhood temple) is used for Phase III, and book/works-2 (a local woodcarver) for Phase IV; at is the part of a tall picture to keep in view. Community, health and water are cleaned scans from GTZ, "Courage to walk new paths" (2011). Landslide is a drawing, until a photograph arrives. The book/ ones are placeholders.
// Image, title, text
const THEMES = [
  ['book/sewage-paving-card','Town Development Planning and Housing','The project facilitated planned urban growth through comprehensive town development planning, land-use regulations, building design standards, and the preparation of a town extension scheme.'],
  ['theme-administration','Support to Local Town Administration','The project strengthened municipal capacity through improvements in solid waste management, public sanitation facilities, road maintenance, and essential urban infrastructure.'],
  ['theme-community','Community Development','The project promoted community participation through the formation and support of local development committees, self-help groups, and school committees involved in implementing development activities.'],
  ['theme-health','Health Education','The project advanced health education initiatives focusing on personal hygiene, sanitation, and safe drinking water, including the development of a health education curriculum for primary schools.'],
  ['theme-schools','Schools and Road Construction','The project provided technical and financial assistance for school reconstruction and improvements, alongside the development of roads, traditional brick and stone pavements, lanes, and courtyards.'],
  ['book/works-card','Restoration and Heritage Conservation','The project supported the restoration of more than 250 historic and religious monuments, including temples, traditional <i>patti</i>, <i>hiti</i>, and <i>pokhari</i>, while promoting the continued use of restored historic buildings.'],
  ['theme-water','Water and Sanitation','The project improved urban water supply and sanitation through the development of drinking water networks, sewerage infrastructure, wastewater treatment facilities, and household toilet installations.'],
  ['book/puranchota-card','Economic Promotion','The project supported the establishment of an industrial area in Byasi, an economic promotion fund for local entrepreneurs, and business consulting and entrepreneurship development programmes.'],
  ['theme-landslide','Landslide Protection','The project supported catchment area conservation and erosion control measures, including afforestation, dam construction, and gully control works around the Mahadev Khola water source.']
];
// What the timeline and theme images show, for screen readers and while an image loads
const ALT = {
  'book/works-3':'Craftsmen working on carved timber for the restoration',
  'book/sewage-paving-3':'Laying the sewage system in Bhaktapur',
  'book/ganesh-4':'Brickwork at the Ganesh Mandir',
  'book/works-2':'A local woodcarver at work',
  'book/dattatreya-mandir-1':'Dattatreya Mandir',
  'book/sewage-paving-card':'Sewage system and brick paving works in Bhaktapur',
  'theme-administration':'Bhimsen Temple and its lion pillar, with people sitting below',
  'theme-community':'Residents working together on carved building pieces',
  'theme-health':'School pupils in Bhaktapur',
  'theme-schools':'Red school building with painted flower panels beside a courtyard',
  'book/works-card':'Restoration works in Bhaktapur',
  'theme-water':'A woman rinsing water vessels',
  'book/puranchota-card':'Puranchota Math',
  'theme-landslide':'Drawing of a planted hillside with stone check dams in a gully'
};
// Every place on the guided tour, in walking order, named as in the guide list. The drawing is in tour-map.js.
// code, name, second line, photograph, photograph page, text
const PLACES = [
  ['1','Chyasilin Mandap','Durbar Square','book/durbar-square-card','durbar-square','The tour starts at the eight-sided pavilion on Durbar Square.'],
  ['2','Pottery Square','Talako Tole','','','The potters’ square, where clay pots are made and dried in the open.'],
  ['2a','Lattice Window of Bolachhen','Outside Pottery Square','book/bolachhen-card','bolachhen','A row of carved lattice windows, kept as an example of traditional Newari craft.'],
  ['3','Taumadhi Square','Nyatapola, Bhairabnath','taumadhi-card','','The square of the five-roofed Nyatapola temple.'],
  ['3a','Bhaildyo Sattal','The Harati café building','book/bhaildyo-card','bhaildyo','Later alterations were removed to show the original front. The second floor became a restaurant.'],
  ['4','Sukuldhoka Math','','book/sukul-dhoka-card','sukul-dhoka','A priests’ house with a carved timber upper floor.'],
  ['5','Golmadhi Square','','book/golmadhi-card','golmadhi','A small square with a water spout and shrines.'],
  ['5a','Hiti behind Bishnu Mandir','Golmadhi Square','book/golmadhi-2','golmadhi','The sunken water spout of Golmadhi, part of the restoration of the square.'],
  ['5b','Fucha and Shiva Mandir','Golmadhi Square','book/golmadhi-1','golmadhi','The shrines restored together with the square.'],
  ['6','Dattatraya Square','By the pond','book/salang-card','salang','The tour reaches Dattatraya Square on its north side, by the pond.'],
  ['6a','Aagam Dyo Chhen','Dattatraya Square','','','The god house of Salan Ganesh, on the lane north of the pond.'],
  ['6b','Yatachhen Pukhu Hiti','Dattatraya Square','','','The water spout by the pond.'],
  ['6c','Salan Ganesh Temple','Dattatraya Square','book/salang-1','salang','The temple and its pond were restored for rituals and community life.'],
  ['7','Dattatraya Square','Tachupal Tole','book/dattatreya-mandir-card','dattatreya-mandir','The main square, with the Dattatraya Temple and the priests’ houses around it.'],
  ['7a','Taja Math','Dattatraya Square','book/taja-card','taja','A 275-year-old priests’ house, restored and turned into a handicraft centre.'],
  ['7b','Godavari Math','Dattatraya Square','book/godavari-card','godavari','A priests’ house at the turn to Salan Ganesh.'],
  ['7c','Bardali Math','Tachapa','book/bardali-card','bardali','A priests’ house named after the balcony under its roof.'],
  ['7d','Chikampha Math','Dattatraya Square','book/chikampha-card','chikampha','A priests’ house across the street from the Pujari Math.'],
  ['7e','Dattatraya Temple','Dattatraya Square','book/dattatreya-mandir-1','dattatreya-mandir','The temple that gives the square its name.'],
  ['7f','Puranchota Math','Dattatraya Square','book/puranchota-card','puranchota','A priests’ house, now used for culture and community.'],
  ['7g','Pujari Math','Dattatraya Square','book/pujahari-2','pujahari','The first building restored, in 1970. It is the Woodcarving Museum today.'],
  ['8','Peacock Window','Pujari Math, last stop','book/pujahari-card','pujahari','The carved window on the side of the Pujari Math. The tour ends here.']
].map(([code, name, sub, img, page, text]) => ({ code, name, sub, img, page, text }));
// Large photograph of each place for the photo walk. A place without one shows its drawing
const WIDE = { '1':'book/durbar-square-1', '3':'taumadhi', '2a':'book/bolachhen-1', '3a':'book/bhaildyo-1', '4':'book/sukul-dhoka-1', '5':'book/golmadhi-1', '5a':'book/golmadhi-2', '5b':'book/golmadhi-4', '6':'book/salang-1', '6c':'book/salang-2', '7':'walk-square', '7a':'book/taja-1', '7b':'book/godavari-1', '7c':'book/bardali-1', '7d':'book/chikampha-1', '7e':'book/dattatreya-mandir-1', '7f':'book/puranchota-1', '7g':'book/pujahari-2', '8':'book/pujahari-1' };
const mapsLink = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ', Bhaktapur, Nepal')}`;
// Minutes on foot from each stop to the next, measured along the route on the map at an easy pace
const WALK = [5, 4, 3, 2, 7, 1, 1];
// Where each place stands on img/map-base.jpg: x, y, the side its name goes and, where names would touch, how far up. Lettered places are set by eye
const PINS = { '1':[383,308,'r'], '2':[295,594,'r'], '2a':[362,602,'r'], '3':[487,425,'r'], '3a':[520,440,'r'], '4':[632,289,'r',-6], '5':[764,248,'r'], '5a':[736,268,'l'], '5b':[806,268,'r'],
  '6':[1153,90,'l'], '6a':[1100,58,'l'], '6b':[1096,97,'l'], '6c':[1140,97,'l'], '7':[1174,114,'r',8], '7a':[1126,137,'l'], '7b':[1161,103,'l'], '7c':[1190,99,'r'], '7d':[1226,102,'r'], '7e':[1194,133,'r'], '7f':[1208,99,'r'], '7g':[1198,141,'l'], '8':[1209,150,'r'] };

// Pictures that are not in img/ yet (js/missing.js, written by source/build.mjs) are left out, and the card picture stands in for a site with none
const here = file => !MISSING.includes(file);
const PAIR = /^cmp:(.+):(.+)$/;
for (const p of PHOTOS) { p.views = p.views.filter(v => { const m = PAIR.exec(v); return m ? here(m[1] + '-now') && here(m[1] + '-then') : here(v); }); if (!p.views.length) p.views = ['book/' + p.id + '-card']; }
for (const code in WIDE) if (!here(WIDE[code])) delete WIDE[code];
