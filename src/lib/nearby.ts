import { sofiaPlaces, sofiaPlaceContext, sofiaPlaceHistory } from '@/data/sofia-places';
import { sofiaAdmission } from '@/data/sofia-admission';
import { establishedSofiaWalks, sofiaWalks } from '@/data/sofia-walks';
import photos from '@/data/sofia-photos.json';
import type { TopicContent, TopicLocale } from './topics';

export const nearbyLabels = {
  bg: { directory: 'Забележителности в София', info: 'Основна информация', address: 'Адрес', access: 'Работно време и билети', management: 'Управление', transport: 'Как да стигнете', map: 'Карта и упътване', reviews: 'Оценки и отзиви в Google Maps', photo: 'Снимка', listing: 'Посетителска информация' },
  en: { directory: 'Places to visit in Sofia', info: 'Visitor information', address: 'Address', access: 'Opening hours and admission', management: 'Management', transport: 'Getting there', map: 'Map and directions', reviews: 'Ratings and reviews on Google Maps', photo: 'Photo', listing: 'Visitor listing' },
  zh: { directory: '索菲亚周边景点', info: '基础信息', address: '地址', access: '开放时间与门票', management: '管理主体', transport: '交通方式', map: '地图与导航', reviews: 'Google 地图评分与游客评价', photo: '照片', listing: '景点游览信息' },
};

type VisitInfo = {
  address: string;
  map: string;
  directions: string;
  about?: { heading: string; history: string; stewardship: string };
  walk?: { heading: string; steps: readonly string[] };
  access: string;
  hours: string;
  admission: string;
  type: string;
  station: string;
  photoTip: string;
  advice: string;
  conduct: string;
  lodging: string;
  transit: string;
  management?: string;
  listing?: string;
  photo?: { path: string; source: string };
};

const existingPlaces: Record<string, [string, string, string, string?]> = {
  'tsar-liberator-monument': ['Паметник на Цар Освободител', 'пл. Народно събрание', 'Sofia University'],
  'doctors-monument': ['Докторски паметник', 'Докторска градина', 'Sofia University'],
  'unknown-soldier-monument': ['Паметник на Незнайния воин', 'ул. Оборище 1', 'Sofia University'],
  'alexander-nevsky-cathedral': ['Храм-паметник Св. Александър Невски', 'пл. Свети Александър Невски', 'Sofia University', 'temples'],
  'saint-sofia-church': ['Храм Света София', 'ул. Париж 2', 'Sofia University', 'temples'],
  'saint-george-rotunda': ['Ротонда Свети Георги', 'бул. Княз Александър Дондуков 2', 'Serdika', 'temples'],
  'saint-nedelya-church': ['Храм Света Неделя', 'пл. Света Неделя 20', 'Serdika', 'temples'],
  'ancient-serdica': ['Античен комплекс Сердика', 'бул. Княгиня Мария Луиза 2А', 'Serdika', 'museums'],
  'sofia-history-museum': ['Регионален исторически музей София', 'пл. Бански 1', 'Serdika', 'museums'],
  'archaeological-museum': ['Национален археологически музей', 'ул. Съборна 2', 'Serdika', 'museums'],
  'palace-of-justice': ['Съдебна палата София', 'бул. Витоша 2', 'Serdika'],
  'five-corners': ['Петте кьошета София', 'бул. Христо Ботев и бул. Ген. Скобелев', 'National Palace of Culture'],
};

const sofiaMetropolis = ['Софийската света митрополия', 'the Sofia Orthodox Metropolis', '索菲亚东正教都主教区'] as const;
const sofiaMunicipality = ['Столична община', 'Sofia Municipality', '索菲亚市政府'] as const;

const categories: Record<string, readonly [string, string, string]> = {
  temples: ['Религиозен обект', 'Religious site', '宗教建筑'],
  museums: ['Музей или археологическа експозиция', 'Museum or archaeological exhibition', '博物馆或考古展区'],
  'galleries-and-exhibition-halls': ['Художествена галерия', 'Art gallery', '美术馆'],
  monuments: ['Паметник или мемориал', 'Monument or memorial', '纪念碑或纪念建筑'],
  'green-sofia': ['Парк или градина', 'Park or garden', '公园或花园'],
  architecture: ['Градска архитектура', 'Urban landmark', '城市建筑与街区地标'],
};

const lodgingByArea = {
  centre: [
    'За маршрут пеша из стария град търсете настаняване около Сердика. Оттам се стига пеша и до Централните хали, и до началото на бул. „Витоша“.',
    'For a walking trip through the old centre, look around Serdika. The Central Market Hall and the start of Vitosha Boulevard are both within walking reach.',
    '以步行为主可住在塞尔迪卡站一带，中央市场大厅与维托沙大道北端都可步行抵达。',
  ],
  university: [
    'Районът на Софийския университет е удобна база за катедралния площад и галериите. При късно пристигане изберете място близо до вход на метрото.',
    'The Sofia University area works well for the cathedral square and nearby galleries. For a late arrival, look close to a metro entrance.',
    '主逛大教堂广场和附近展馆，可住索菲亚大学站一带。晚到时，选靠近地铁出口的住宿更省路。',
  ],
  south: [
    'Изберете район около НДК или метростанция „Витоша“ за южните спирки. За Бояна планирайте наземна връзка или такси от мястото за настаняване.',
    'Look around NDK or Vitosha metro station for the southern stops. For Boyana, plan a surface connection or taxi from your accommodation.',
    '游览城南可住国家文化宫或维托沙站附近；去博亚纳区当天，从住处另安排地面公交或出租车。',
  ],
  east: [
    'За източните квартали потърсете настаняване около „Театрална“ или „Орлов мост“. За „Камбаните“ планирайте отделна наземна връзка.',
    'For the eastern districts, look around Teatralna or Eagles’ Bridge. Allow a separate surface connection if you are visiting the Bells.',
    '走城东路线可选剧院站或鹰桥附近住宿。前往钟之公园时，把地面交通单独算进行程。',
  ],
  west: [
    'Ако съчетавате западната част на София със стария град, изберете настаняване близо до станция по западния участък на метрото.',
    'If you plan to visit western Sofia and the old centre, stay near a station on the western metro corridor.',
    '想兼顾城西和老城，可住在西向地铁沿线车站附近，进城和回住处都方便。',
  ],
} as const;

const operators: Record<string, readonly [string, string, string]> = {
  'alexander-nevsky-cathedral': ['Светият синод на Българската православна църква', 'the Holy Synod of the Bulgarian Orthodox Church', '保加利亚东正教会圣主教公会'],
  'saint-george-rotunda': sofiaMetropolis,
  'saint-nedelya-church': sofiaMetropolis,
  'ancient-serdica': ['Регионалният исторически музей – София', 'the Regional History Museum – Sofia', '索菲亚地区历史博物馆'],
  'banya-bashi-mosque': ['Мюсюлманското изповедание в България', 'the Muslim Denomination in Bulgaria', '保加利亚穆斯林宗教组织'],
  'sofia-synagogue': ['Централният израилтянски духовен съвет', 'the Central Israelite Spiritual Council', '中央犹太宗教事务委员会'],
  'catholic-cathedral-st-joseph': ['братята капуцини в Софийско-Пловдивската епархия', 'the Capuchin friars of the Diocese of Sofia and Plovdiv', '索菲亚暨普罗夫迪夫教区的嘉布遣会修士'],
  'st-petka-saddlers': sofiaMetropolis,
  'st-paraskeva-church': sofiaMetropolis,
  'romanian-holy-trinity-church': ['Румънската православна общност в София към Румънската патриаршия', 'the Romanian Orthodox community in Sofia under the Romanian Patriarchate', '罗马尼亚宗主教区驻索菲亚东正教社群'],
  'russian-church-st-nicholas': ['Подворието на Руската православна църква в София', 'the Russian Orthodox Church’s representation in Sofia', '俄罗斯东正教会驻索菲亚代表处'],
  'st-nicholas-of-sofia': sofiaMetropolis,
  'sveti-sedmochislenitsi': sofiaMetropolis,
  'national-polytechnic-museum': ['Националният политехнически музей', 'the National Polytechnic Museum', '保加利亚国家科技博物馆'],
  'national-military-history-museum': ['Националният военноисторически музей към Министерството на отбраната', 'the National Museum of Military History under the Ministry of Defence', '保加利亚国防部下属的国家军事历史博物馆'],
  'national-history-museum': ['Националният исторически музей', 'the National History Museum', '保加利亚国家历史博物馆'],
  'battenberg-tomb': ['Регионалният исторически музей – София', 'the Regional History Museum – Sofia', '索菲亚地区历史博物馆'],
  'sofia-city-garden': sofiaMunicipality,
  'borisova-gradina': sofiaMunicipality,
  'south-park': sofiaMunicipality,
  'zaimov-park': sofiaMunicipality,
  'west-park': sofiaMunicipality,
  'bells-park': ['Националният учебен комплекс по култура с Италиански лицей', 'the National Educational Complex for Culture with the Italian Lyceum', '设有意大利语学校的保加利亚国家文化教育中心'],
  'sofia-history-museum': ['Регионален исторически музей – София', 'Regional History Museum – Sofia', '索菲亚地区历史博物馆'],
  'archaeological-museum': ['НАИМ – БАН', 'National Archaeological Institute with Museum, Bulgarian Academy of Sciences', '保加利亚科学院国家考古研究所及博物馆'],
  'national-natural-history-museum': ['НПМ – БАН', 'National Museum of Natural History, Bulgarian Academy of Sciences', '保加利亚科学院国家自然史博物馆'],
  'boyana-church': ['Национален исторически музей', 'National History Museum', '保加利亚国家历史博物馆'],
  'national-ethnographic-museum': ['ИЕФЕМ – БАН', 'Institute of Ethnology and Folklore Studies with Ethnographic Museum, Bulgarian Academy of Sciences', '保加利亚科学院民族学、民俗学研究所暨民族志博物馆'],
  'sofia-arsenal': ['Национална галерия', 'National Gallery', '保加利亚国家美术馆'],
  'kvadrat-500': ['Национална галерия', 'National Gallery', '保加利亚国家美术馆'],
  'sofia-city-art-gallery': ['Софийска градска художествена галерия', 'Sofia City Art Gallery', '索菲亚市立美术馆'],
  'vaska-emanuilova-gallery': ['Софийска градска художествена галерия', 'Sofia City Art Gallery', '索菲亚市立美术馆'],
  'university-botanical-garden': ['Софийски университет „Св. Климент Охридски“', 'Sofia University St. Kliment Ohridski', '索菲亚圣克里门特·奥赫里德斯基大学'],
};

const monumentRecords: Record<string, string> = {
  'slaveykov-sculpture': 'https://registersofia.bg/index.php?Itemid=140&formdata%5Bid%5D=166&option=com_monuments&view=monument',
  'patriarch-evtimiy-monument': 'https://registersofia.bg/index.php?Itemid=140&formdata%5Bid%5D=43&option=com_monuments&view=monument',
  'statue-of-saint-sofia': 'https://www.sofia.bg/bg/web/guest/w/gotov-e-elektronniat-regist-r-na-pametnicite-v-sofia',
};

const visitorSites: Record<string, string> = {
  'banya-bashi-mosque': 'https://grandmufti.bg/',
  'sofia-synagogue': 'https://shalom.bg/en/for-members/religious-life/',
  'catholic-cathedral-st-joseph': 'https://sofia.capucini.bg/',
  'st-petka-saddlers': 'https://mitropolia-sofia.org/2015/02/19/hramove-v-sofiya/',
  'st-paraskeva-church': 'https://mitropolia-sofia.org/2015/02/19/hramove-v-sofiya/',
  'romanian-holy-trinity-church': 'https://patriarhia.ro/en/organization-of-the-romanian-orthodox-church/external-representations-and-communities/',
  'russian-church-st-nicholas': 'https://mospat.ru/en/news/92594/',
  'st-nicholas-of-sofia': 'https://mitropolia-sofia.org/2015/02/19/hramove-v-sofiya/',
  'sveti-sedmochislenitsi': 'https://mitropolia-sofia.org/2015/02/19/hramove-v-sofiya/',
  'battenberg-tomb': 'https://www.sofiahistorymuseum.bg/en/chain-offices/alexander-i-battenberg-tomb',
  'vasil-levski-monument': 'https://www.sofia.bg/w/7232540',
  'statue-of-saint-sofia': 'https://www.sofia.bg/en/web/sofia-municipality/w/the-statue-of-sofia',
  'sofia-history-museum': 'https://www.sofiahistorymuseum.bg/',
  'archaeological-museum': 'https://naim.bg/en/',
  'national-natural-history-museum': 'https://www.nmnhs.com/',
  'national-military-history-museum': 'https://militarymuseum.bg/en/visit/',
  'bells-park': 'https://www.parliament.bg/bg/plenaryst/ns/58/ID/10735',
  'national-history-museum': 'https://historymuseum.org/en/',
  'boyana-church': 'https://www.boyanachurch.org/',
  'national-ethnographic-museum': 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-see/museums/ethnographic-institute-and-museum',
  'sofia-arsenal': 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-see/museums/museum-of-contemporary-art',
  'kvadrat-500': 'https://nationalgallery.bg/visiting/kvadrat-500/',
  'sofia-city-art-gallery': 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-see/galleries-and-exhibition-halls/sofia-city-art-gallery',
  'vaska-emanuilova-gallery': 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-see/galleries-and-exhibition-halls/vaska-emanoilova-gallery',
};

const stations: Record<string, [string, string]> = {
  Serdika: ['Сердика', '塞尔迪卡'],
  'Sofia University': ['СУ „Св. Климент Охридски“', '索菲亚大学'],
  'Lavov Most': ['Лъвов мост', '狮桥'],
  Opalchenska: ['Опълченска', '奥帕尔琴斯卡'],
  'Patriarch Evtimiy': ['Патриарх Евтимий', '牧首埃夫蒂米'],
  Vitosha: ['Витоша', '维托沙'],
  Teatralna: ['Театрална', '剧院站'],
  'European Union': ['Европейски съюз', '欧洲联盟'],
  'Zapaden Park': ['Западен парк', '西公园'],
  'Business Park': ['Бизнес парк', '商务园'],
  'National Palace of Culture': ['НДК', '国家文化宫'],
};
const stationAt = (station: string, locale: TopicLocale) =>
  locale === 'bg' ? stations[station][0] : locale === 'zh' ? stations[station][1] : station;

const indexOf = (locale: TopicLocale) => ({ bg: 0, en: 1, zh: 2 })[locale];
const photoMap: Record<string, { path: string; source: string }> = photos;
const bySlug = new Map(sofiaPlaces.map(place => [place[0], place]));
export const nearbySlugs = [...Object.keys(existingPlaces), ...bySlug.keys()].map(slug => 'nearby/' + slug);

const visitorConduct = {
  worship: ['При служба стойте встрани от централната пътека. За снимки вътре следвайте указанията на входа.', 'During a service, stay clear of the central aisle. Follow the entrance signs for indoor photography.', '礼拜进行时避开中间通道。室内拍摄请按入口标示。'],
  exhibition: ['Вижте часа на последния вход, преди да оставите музея за края на деня. При снимки във витрините следвайте правилата на залата.', 'Check last admission before leaving the museum until late in the day. Follow the gallery’s rules for photographing displays.', '把室内展安排到傍晚前，先看最晚入场时间；拍展品时按展厅规定。'],
  park: ['Оставете алеята свободна, когато снимате. След дъжд изберете настиланите пътеки за по-лесно връщане.', 'Keep the path clear when stopping for photos. After rain, use surfaced paths for the return walk.', '停下拍照时给步道留出通行空间。雨后折返优先走有铺装的园路。'],
  street: ['За общ кадър използвайте пешеходната зона, а за подробности приближете с фотоапарата. При церемонии следвайте временните ограждения.', 'Use the pedestrian area for a wide view and zoom for details. During ceremonies, follow temporary barriers.', '拍全景站在步行区，细节可拉近镜头。遇纪念活动时按临时围栏通行。'],
} as const;

export function getVisitInfo(path: string, locale: TopicLocale): VisitInfo | undefined {
  if (!path.startsWith('nearby/')) return;
  const slug = path.slice('nearby/'.length);
  const place = bySlug.get(slug);
  const row = place ? [place[1][0], place[2], place[3], place[4]] : existingPlaces[slug];
  if (!row) return;
  const [name, address, stop, kind] = row;
  const station = stationAt(stop!, locale);
  const i = indexOf(locale);
  const outside = kind === 'monuments' || (!kind && slug !== 'palace-of-justice') || (kind === 'green-sofia' && slug !== 'university-botanical-garden');
  const notes = (sofiaWalks[slug] ?? establishedSofiaWalks[slug])[i];
  const schedule = sofiaAdmission[slug];
  const category = kind ?? (slug === 'five-corners' || slug === 'palace-of-justice' ? 'architecture' : 'monuments');
  const area = stop === 'Vitosha' || stop === 'European Union' || stop === 'National Palace of Culture' ? 'south'
    : stop === 'Business Park' || stop === 'Teatralna' ? 'east'
      : stop === 'Zapaden Park' || stop === 'Opalchenska' ? 'west'
        : stop === 'Sofia University' ? 'university' : 'centre';
  const exterior = outside || slug === 'palace-of-justice';
  const hours = schedule?.hours[i] ?? (exterior
    ? ['Разгледайте от обществената алея или тротоара по светло.', 'Use the public path or pavement in daylight.', '白天可从公共步道或人行道游览。'][i]
    : kind === 'temples'
      ? ['За посещение отвътре изберете време извън богослужение и ползвайте контактите на храма.', 'For an interior visit, choose a time between services and use the congregation’s visitor contact.', '想入内请避开礼拜时段，可先通过场所公布的联系方式询问。'][i]
      : ['Планирайте според обявения график на експозицията.', 'Plan around the exhibition’s published schedule.', '按展馆公布的当日展览时段安排到馆。'][i]);
  const admission = schedule?.tickets[i] ?? (exterior
    ? ['Свободен достъп до обществената зона.', 'Free access to the public viewing area.', '公共观赏区域免费。'][i]
    : kind === 'temples'
      ? ['Външният оглед е свободен. За посещение отвътре следвайте правилата на входа.', 'The exterior is free to view. Follow the admission arrangements at the entrance for an interior visit.', '外观可免费观赏，入内按场所入口的参观安排。'][i]
      : ['За експозицията се купува билет на входа.', 'Admission to the exhibition is ticketed.', '参观展厅需购票。'][i]);
  const operator = operators[slug]?.[i];
  const registry = monumentRecords[slug];
  const stewardship = slug === 'saint-sofia-church'
    ? ['Храмът е към Софийската света митрополия. Подземната експозиция се обслужва от Регионалния исторически музей – София.', 'The church belongs to the Sofia Orthodox Metropolis. The Regional History Museum – Sofia operates the underground exhibition.', '地面教堂属于索菲亚东正教都主教区，地下考古展由索菲亚地区历史博物馆运营。'][i]
    : operator
    ? [`За обекта отговаря ${operator}.`, `The site is overseen by ${operator}.`, `这里由${operator}负责管理或维护。`][i]
    : registry
      ? ['Паметникът е част от публичната скулптура на София. Регионалният исторически музей – София поддържа общинския регистър на паметниците.', 'This public sculpture is part of Sofia’s municipal collection of monument records, maintained by the Regional History Museum – Sofia.', '这座公共雕塑的市政纪念碑资料由索菲亚地区历史博物馆维护。'][i]
      : ['Столична община отговаря за обновяването на общественото пространство около паметника.', 'Sofia Municipality is responsible for improvements to the public space around the monument.', '纪念碑周边公共空间的更新由索菲亚市政府负责。'][i];
  const destination = encodeURIComponent(name + ', ' + address + ', София, България');
  return {
    address: address!,
    map: 'https://www.google.com/maps/search/?api=1&query=' + destination,
    directions: 'https://www.google.com/maps/dir/?api=1&destination=' + destination,
    about: place ? {
      heading: [`За ${place[1][i]}`, `About ${place[1][i]}`, `关于${place[1][i]}`][i],
      history: sofiaPlaceContext[slug][i],
      stewardship,
    } : (operator || slug === 'saint-sofia-church') ? {
      heading: ['За обекта', 'About the site', '关于景点'][i],
      history: '',
      stewardship,
    } : undefined,
    walk: { heading: ['Пешеходен маршрут', 'Walking route', '步行路线'][i], steps: notes.slice(0, 2) },
    photoTip: notes[2],
    advice: notes[3],
    conduct: visitorConduct[kind === 'temples' ? 'worship'
      : kind === 'museums' || kind === 'galleries-and-exhibition-halls' ? 'exhibition'
        : kind === 'green-sofia' ? 'park' : 'street'][i],
    transit: notes[0],
    hours,
    admission,
    access: hours + ' ' + admission,
    type: categories[category][i],
    station,
    lodging: lodgingByArea[area][i],
    listing: schedule?.url ?? visitorSites[slug] ?? registry ?? 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-see/' + category,
    management: operator,
    photo: photoMap[slug],
  };
}

export function getNearbyTopic(path: string, locale: TopicLocale): TopicContent | undefined {
  const i = indexOf(locale);
  const { directory, transport, access } = nearbyLabels[locale];
  if (path === 'nearby') {
    const intro = ['Тръгнете от Руския паметник към църкви, музеи, паметници и паркове из София.', 'Start at the Russian Monument and explore Sofia’s churches, museums, monuments and parks.', '从俄罗斯纪念碑出发，逛索菲亚的教堂、博物馆、纪念碑和公园。'][i];
    return { title: directory, metaTitle: directory, metaDescription: intro, intro, sections: [], faq: [], related: nearbySlugs };
  }
  const place = bySlug.get(path.slice('nearby/'.length));
  const visit = getVisitInfo(path, locale);
  if (!place || !visit) return;
  const [, names, , , , focus] = place;
  const title = names[i];
  const highlight = focus[i];
  const other = sofiaPlaces.filter(item => item[3] === place[3] && item !== place).slice(0, 3);
  const [, , photoTip, visitAdvice] = sofiaWalks[place[0]][i];
  const next = other.map(item => item[1][i]).join(locale === 'zh' ? '、' : ', ');
  return {
    title,
    metaTitle: [`${title} в София – адрес и посещение`, `${title}, Sofia – Visitor Guide & Map`, `${title}｜索菲亚游览与交通`][i],
    metaDescription: highlight + ' ' + visit.address,
    intro: highlight,
    sections: [
      { id: 'highlights', heading: ['Какво да видите', 'What to look for', '景点特色与观察重点'][i], body: sofiaPlaceHistory[place[0]][i] },
      { id: 'visit', heading: ['Съвет за посещение', 'Visiting tip', '游览建议'][i], body: visitAdvice },
      { id: 'photos', heading: ['Места за снимки', 'Photo spots', '拍照机位'][i], body: photoTip },
      { id: 'route', heading: ['Следваща спирка', 'Where to go next', '下一站'][i], body: [`За още спирки в района вижте ${next} в картите по-долу.`, `For more stops in the area, see ${next} in the links below.`, `想继续逛这一带，可从下方链接选择${next}。`][i] },
    ],
    faq: [
      { question: ['Къде се намира?', 'Where is it?', '景点在哪里？'][i], answer: visit.address },
      { question: ['Какво да видя първо?', 'What should I look for first?', '到了先看什么？'][i], answer: highlight },
      { question: [transport, transport, '如何从俄罗斯纪念碑到这里？'][i], answer: visit.transit },
      { question: [access, access, '开放时间和门票怎么查？'][i], answer: visit.access },
      { question: ['Откъде да снимам?', 'Where should I take a photo?', '从哪里拍照比较合适？'][i], answer: photoTip },
      { question: ['Как да планирам посещението?', 'How should I plan my visit?', '游览前要注意什么？'][i], answer: visitAdvice },
    ],
    related: ['nearby', ...other.map(item => 'nearby/' + item[0])],
  };
}
