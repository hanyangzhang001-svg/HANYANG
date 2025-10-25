// 语言与文案字典
let currentLang = 'zh';
const i18nStatic = {
  zh: {
    brand_title: '三人故事 · 地图与时间线',
    tagline: '把故事放在时间与空间中去看见',
    timeline_title: '关键事件时间线',
    hint: '上下滚动浏览，点击事件查看详情与地图定位',
    details_title: '事件详情',
    details_placeholder: '点击时间线或地图上的任意事件，查看详细说明与地图解析。',
    stories_title: '受访者故事',
    legend_text: '颜色对应时间线与地图标记',
    footer: '© 2025 叙事实验 · 基于 OpenStreetMap 与 Leaflet 构建'
  },
  en: {
    brand_title: 'Three Stories · Map and Timeline',
    tagline: 'See the stories in time and space',
    timeline_title: 'Timeline of Key Events',
    hint: 'Scroll vertically to browse; click events to view details and focus the map',
    details_title: 'Event Details',
    details_placeholder: 'Click any event on the timeline or map to see details and map analysis.',
    stories_title: 'Interviewee Stories',
    legend_text: 'Color matches timeline and map markers',
    footer: '© 2025 Narrative Lab · Built with OpenStreetMap and Leaflet'
  }
};
// 为数据一览添加文案键
i18nStatic.zh.data_title = '采访信息一览';
i18nStatic.zh.data_legend = '说明：时间与地点严格依据采访材料；坐标为近似定位，待受访者确认。';
i18nStatic.zh.table_person = '受访者';
i18nStatic.zh.table_event = '事件';
i18nStatic.zh.table_time = '时间';
i18nStatic.zh.table_place = '地点';
i18nStatic.zh.table_coords = '坐标';
i18nStatic.en.data_title = 'Interview Information';
i18nStatic.en.data_legend = 'Note: Time and place strictly follow interview materials; coordinates are approximate pending confirmation.';
i18nStatic.en.table_person = 'Person';
i18nStatic.en.table_event = 'Event';
i18nStatic.en.table_time = 'Time';
i18nStatic.en.table_place = 'Place';
i18nStatic.en.table_coords = 'Coordinates';
// 新增子标题与列名键
i18nStatic.zh.data_title_persons = '分人物表：时间 / 地点 / 故事';
i18nStatic.zh.data_title_ashu = '阿叔地点摘要：地点 / 关联事件 / 说明';
i18nStatic.zh.table_story = '故事';
i18nStatic.zh.table_note = '说明';
i18nStatic.en.data_title_persons = 'Per-person list: Time / Place / Story';
i18nStatic.en.data_title_ashu = 'Uncle\'s place summary: Place / Associated Event / Notes';
i18nStatic.en.table_story = 'Story';
i18nStatic.en.table_note = 'Notes';
i18nStatic.zh.year_collapse = '点击年份可展开/收起当年事件';
i18nStatic.en.year_collapse = 'Click year to expand/collapse events';
i18nStatic.zh.expand_all = '展开全部年份';
i18nStatic.zh.collapse_all = '收起全部年份';
i18nStatic.en.expand_all = 'Expand all years';
i18nStatic.en.collapse_all = 'Collapse all years';
function t(obj) { if (!obj) return ''; if (typeof obj === 'string') return obj; return obj[currentLang] || obj.zh || ''; }

// 默认折叠阈值（可调整）
const DEFAULT_COLLAPSE_BEFORE_YEAR = 2005;

// 数据：三位受访者与关键事件（中英双语；坐标为近似位置）
const persons = [
  {
    id: 'amei',
    name: { zh: '阿梅（化名）', en: 'Amei (alias)' },
    color: '#e84e36',
    theme: {
      zh: '移民女性的自立与成长——从缝纫机旁的工人到社区志愿者，从恐惧与孤单走向平静和归属。',
      en: "An immigrant woman's self-reliance and growth—from the garment factory to community volunteering, from fear and loneliness to calm and belonging."
    },
    events: [
      { id: 'amei-1995-thanksgiving', label: { zh: '1995 感恩节', en: '1995 Thanksgiving' }, title: { zh: '抵达纽约，感受异乡节日', en: 'Arrived in New York, first taste of the holiday' }, description: { zh: '她带着13岁的儿子从中国来到美国，抵达当天正逢感恩节，亲戚接机、家人团聚，第一次感受到异乡的节日气氛。', en: 'She arrived from China with her 13-year-old son on Thanksgiving. Relatives picked them up; family gathering gave her the first sense of the holiday in a foreign land.' }, place: { zh: '纽约皇后区 Jamaica', en: 'Jamaica, Queens' }, lat: 40.7027, lon: -73.7889, yearStart: 1995, yearEnd: 1995, analysis: { zh: 'Jamaica 作为皇后区交通枢纽，很多新移民初到此地落脚，与机场接驳便利相关。', en: 'Jamaica is a transit hub in Queens; many newcomers first settle here due to convenient airport connections.' } },
      { id: 'amei-1996-1999-garment', label: { zh: '1996–1999', en: '1996–1999' }, title: { zh: '在制衣厂“车衣”，晚上学英文', en: 'Sewing in a garment factory; English classes at night' }, description: { zh: '住在学校附近，开始在工厂车衣，学会操作缝纫机。白天上班、晚上去社区中心学英文。生活辛苦但充满希望。', en: 'Lived near the school, worked as a sewer in a garment factory, learned to operate sewing machines. Worked by day; took English classes at a community center at night.' }, place: { zh: '皇后区制衣厂（近似）', en: 'Queens (approx.)' }, lat: 40.7282, lon: -73.7949, yearStart: 1996, yearEnd: 1999, analysis: { zh: '90年代皇后区与布鲁克林有大量华人制衣工厂，工作与学习并行是典型路径。', en: 'In the 1990s, many Chinese garment factories operated in Queens and Brooklyn; working while studying English was a common path.' } },
      { id: 'amei-2000-les', label: { zh: '2000年前后', en: 'circa 2000' }, title: { zh: '搬入下东城旧公寓', en: 'Moved into an old Lower East Side apartment' }, description: { zh: '因经济原因搬入唐人街附近的旧公寓，与几户人共住。那时治安差，经常听到街头争斗。她第一次体会到城市的复杂。', en: 'For financial reasons, moved into an old apartment near Chinatown, sharing with several households. Safety was poor, and street fights were common; she felt the complexity of the city for the first time.' }, place: { zh: '曼哈顿下东城', en: 'Lower East Side, Manhattan' }, lat: 40.7150, lon: -73.9869, yearStart: 2000, yearEnd: 2000 },
      { id: 'amei-2001-911', label: { zh: '2001年9月11日', en: '2001-09-11' }, title: { zh: '亲眼看到飞机撞入世贸', en: 'Saw planes crash into the World Trade Center' }, description: { zh: '正准备陪丈夫去餐馆面试时，眼看飞机撞入世贸大楼。四处封锁、烟雾弥漫，她一整天联系不上朋友。', en: 'While about to accompany her husband to a restaurant interview, she saw the planes hit the World Trade Center. Streets were sealed; smoke everywhere; she couldn’t reach friends all day.' }, place: { zh: '前往下曼哈顿途中', en: 'Lower Manhattan (near WTC)' }, lat: 40.7115, lon: -74.0134, yearStart: 2001, yearEnd: 2001 },
      { id: 'amei-2005-after-restaurant', label: { zh: '2005年后', en: '2005+ restaurant work' }, title: { zh: '进入日本料理店，从清洁员做起', en: 'Joined a Japanese restaurant, starting as a cleaner' }, description: { zh: '经培训后进入一家日本料理店打工，从清洁员做起，慢慢学做前台。因勤快被老板看重。', en: 'After training, she worked at a Japanese restaurant, starting as a cleaner and gradually learning front-of-house duties. Her diligence was valued.' }, place: { zh: '曼哈顿餐饮业', en: 'Manhattan restaurant area (approx.)' }, lat: 40.7580, lon: -73.9855, yearStart: 2005, yearEnd: 2010 },
      { id: 'amei-2010s-chinatown', label: { zh: '2010年代', en: '2010s' }, title: { zh: '孩子毕业、买下公寓，回社区做志愿者', en: 'Child graduated; bought an apartment; volunteered in the community' }, description: { zh: '孩子大学毕业、找到工作，她终于松口气。用多年积蓄买下公寓。偶尔还回社区中心当志愿者，帮新移民报名课程。', en: 'Her child graduated and found a job; she finally breathed easier. With years of savings, she bought an apartment. She occasionally volunteered at the community center, helping new immigrants register for classes.' }, place: { zh: '曼哈顿唐人街', en: 'Chinatown, Manhattan' }, lat: 40.7157, lon: -73.9970, yearStart: 2010, yearEnd: 2019 }
    ]
  },
  {
    id: 'alian',
    name: { zh: '阿莲（化名）', en: 'Alian (alias)' },
    color: '#2e7d32',
    theme: {
      zh: '唐人街生意人的时代变迁——从嘈杂与帮派到茶楼与宴席，从繁华到疫情后街区的沉寂。',
      en: 'A Chinatown businesswoman through changing times—from noise and gangs to teahouses and banquets; from prosperity to post-pandemic quiet.'
    },
    events: [
      { id: 'alian-1995-eldridge', label: { zh: '1995年前后', en: 'circa 1995' }, title: { zh: '抵达并住在爱烈治街老楼', en: 'Arrived; lived in an old tenement on Eldridge St' }, description: { zh: '她和丈夫一起偷渡来美，初住在爱烈治街的老楼，一间房挤六人。那时街区嘈杂、帮派横行，常听到枪声。', en: 'She and her husband arrived irregularly and first lived in an old tenement on Eldridge Street—six people in one room. The neighborhood was noisy; gangs were active; gunshots were often heard.' }, place: { zh: '纽约曼哈顿唐人街（爱烈治街）', en: 'Chinatown · Eldridge St' }, lat: 40.7152, lon: -73.9912, yearStart: 1995, yearEnd: 1995 },
      { id: 'alian-2000s-golden-phoenix', label: { zh: '2000年代初', en: 'early 2000s' }, title: { zh: '在金凤大酒楼做服务员，见证婚宴盛况', en: 'Worked at Golden Phoenix, witnessing grand wedding banquets' }, description: { zh: '她在金凤大酒楼做服务员，见证了无数婚宴。她说：“那时候中国人结婚都请十几桌，场面大得很。”', en: 'As a server at Golden Phoenix, she witnessed countless wedding banquets: “Back then, Chinese weddings set more than ten tables—such grand scenes.”' }, place: { zh: '唐人街餐馆区', en: 'Chinatown restaurant area (approx.)' }, lat: 40.7139, lon: -73.9973, yearStart: 2001, yearEnd: 2004 },
      { id: 'alian-2001-after-911', label: { zh: '911之后', en: 'after 9/11' }, title: { zh: '经济萧条、酒楼停业三年', en: 'Economic downturn; the restaurant closed for three years' }, description: { zh: '经济萧条、顾客减少。她所在的酒楼也停业三年。很多熟人回国或改行。她靠帮朋友清理餐厅维生。', en: 'Customer numbers fell in the downturn. The restaurant she worked at closed for three years. Many acquaintances returned to China or changed professions; she got by helping friends clean restaurants.' }, place: { zh: '曼哈顿唐人街', en: 'Chinatown, Manhattan' }, lat: 40.7157, lon: -73.9970, yearStart: 2001, yearEnd: 2003 },
      { id: 'alian-2005-owner', label: { zh: '2005年', en: '2005 became an owner' }, title: { zh: '餐饮恢复后合伙开小吃铺', en: 'Co-founded a snack shop as dining revived' }, description: { zh: '餐饮业慢慢恢复，她被旧老板邀请回来。后来合伙开了家小吃铺，卖港式点心。她第一次做“老板”，每天守店。', en: 'As the dining scene slowly recovered, her former boss invited her back. Later she co-founded a snack shop selling Hong Kong-style dim sum—her first time becoming an “owner,” keeping the shop daily.' }, place: { zh: '曼哈顿（近似）', en: 'Manhattan (approx.)' }, lat: 40.7580, lon: -73.9855, yearStart: 2005, yearEnd: 2006 },
      { id: 'alian-2020-pandemic', label: { zh: '疫情前后（约2020年）', en: 'around 2020 (pandemic)' }, title: { zh: '一东楼与金凤相继关闭，街区变安静', en: 'One East Broadway and Golden Phoenix closed; the neighborhood quieted' }, description: { zh: '她看着“一东楼”和“金凤大酒楼”相继关闭。街上变安静，她说：“我们那一代拼了一辈子，现在茶楼没了，人也散了。”', en: 'She saw both One East Broadway and Golden Phoenix close; the streets turned quiet. “Our generation struggled for a lifetime; now the teahouses are gone, and people scattered.”' }, place: { zh: '曼哈顿唐人街', en: 'Chinatown, Manhattan' }, lat: 40.7157, lon: -73.9970, yearStart: 2020, yearEnd: 2021 }
    ]
  },
  {
    id: 'ashu',
    name: { zh: '阿叔（化名）', en: 'Uncle (alias)' },
    color: '#1e88e5',
    theme: {
      zh: '从留学生到八大道社区参与者——穿越身份办理与疫情冲击，连接布鲁克林与唐人街的日常观察。',
      en: 'From student to Eighth Avenue community participant—through immigration processing and the pandemic, connecting daily life between Brooklyn and Chinatown.'
    },
    events: [
      { id: 'ashu-2016-08-21-arrival', label: { zh: '2016年8月21日', en: '2016-08-21' }, title: { zh: '抵达美国（留学生）', en: 'Arrived in the U.S. as an international student' }, description: { zh: '以留学生身份出国，抵达纽约。', en: 'Came to the U.S. as a student; arrived in New York.' }, place: { zh: '纽约皇后区 Jamaica（近似）', en: 'Jamaica, Queens (approx.)' }, lat: 40.7027, lon: -73.7889, yearStart: 2016, yearEnd: 2016 },
      { id: 'ashu-2016-2018-stjohns-esl', label: { zh: '2016–2018年', en: '2016–2018' }, title: { zh: '就读圣约翰大学MBA，参加ESL', en: 'MBA at St. John’s; ESL program' }, description: { zh: '2016–2018年在圣约翰大学攻读MBA，同时进入ESL（英语强化课程）。', en: 'From 2016 to 2018 studied MBA at St. John’s and attended the ESL program.' }, place: { zh: '圣约翰大学（Jamaica, Queens）', en: 'St. John’s University (Jamaica, Queens)' }, lat: 40.7219, lon: -73.7958, yearStart: 2016, yearEnd: 2018 },
      { id: 'ashu-2017-2018-varie-tutor', label: { zh: '2017–2018年', en: '2017–2018' }, title: { zh: '校内语言辅导结识俄罗斯朋友 Varie', en: 'Met Russian friend Varie via campus language tutoring' }, description: { zh: '通过校内语言辅导项目结识 Varie，对方帮助其融入纽约生活。', en: 'Met Varie through campus language tutoring; she helped him integrate into life in NYC.' }, place: { zh: '圣约翰大学（Jamaica, Queens）', en: 'St. John’s University (Jamaica, Queens)' }, lat: 40.7219, lon: -73.7958, yearStart: 2017, yearEnd: 2018 },
      { id: 'ashu-2018-2019-marriage-greencard', label: { zh: '约2018–2019年', en: 'circa 2018–2019' }, title: { zh: '结婚并获得绿卡', en: 'Married and received a green card' }, description: { zh: '结识现任妻子（美国公民），结婚后获得绿卡；结婚时还邀请了那位俄罗斯朋友。', en: 'Met his current wife (U.S. citizen); after marriage he received a green card; invited the Russian friend to the wedding.' }, place: { zh: '纽约（近似）', en: 'New York City (approx.)' }, lat: 40.7128, lon: -74.0060, yearStart: 2018, yearEnd: 2019 },
      { id: 'ashu-2020-pandemic-masks', label: { zh: '2020年前后', en: 'around 2020' }, title: { zh: '疫情期间参与购买口罩寄回中国，餐馆受冲击', en: 'Pandemic: bought masks to send to China; restaurants hit hard' }, description: { zh: '疫情爆发期间参与购买口罩寄回中国；同时经营餐馆陷入困难。', en: 'During the pandemic, helped purchase masks to send to China; restaurant operations faced difficulties.' }, place: { zh: '纽约（近似）', en: 'New York City (approx.)' }, lat: 40.7128, lon: -74.0060, yearStart: 2020, yearEnd: 2020 },
      { id: 'ashu-2020-2023-8th-ave-owner', label: { zh: '2020–2023年间', en: '2020–2023' }, title: { zh: '成为八大道餐馆股东（老板）', en: 'Restaurant shareholder/owner on 8th Avenue' }, description: { zh: '生活主要在布鲁克林八大道（Sunset Park），并多次出现在 Bay Ridge、Prospect Park 等地。', en: 'Lived mainly around Brooklyn’s 8th Avenue (Sunset Park), with frequent visits to Bay Ridge and Prospect Park.' }, place: { zh: '八大道（Sunset Park, Brooklyn）', en: '8th Avenue, Sunset Park (approx.)' }, lat: 40.6419, lon: -74.0045, yearStart: 2020, yearEnd: 2023 },
      { id: 'ashu-2023-bayridge-home', label: { zh: '约2023年前后', en: 'circa 2023' }, title: { zh: '在 Bay Ridge 购房（九十几街）', en: 'Bought a home in Bay Ridge (90s streets)' }, description: { zh: '购买住房，住在 Bay Ridge（布鲁克林九十几街）。', en: 'Purchased a home and lived in Bay Ridge (90s streets, Brooklyn).' }, place: { zh: 'Bay Ridge（布鲁克林）', en: 'Bay Ridge, Brooklyn' }, lat: 40.6260, lon: -74.0326, yearStart: 2023, yearEnd: 2023 },
      { id: 'ashu-present-lispenard-store', label: { zh: '目前', en: 'present' }, title: { zh: '在 1 Lispenard St 经营日料店', en: 'Operating a Japanese restaurant at 1 Lispenard St' }, description: { zh: '目前在 1 Lispenard St, New York, NY 10013 经营日料店。', en: 'Currently operating a Japanese restaurant at 1 Lispenard St, New York, NY 10013.' }, place: { zh: '1 Lispenard St（近似）', en: '1 Lispenard St (approx.)' }, lat: 40.7206, lon: -74.0032, yearStart: 2024, yearEnd: 2024 }
    ]
  }
];

// 计算时间范围
const years = persons.flatMap(p => p.events.flatMap(e => [e.yearStart, e.yearEnd]));
const minYear = Math.min(...years);
const maxYear = Math.max(...years);

// 初始化地图（Leaflet）
const map = L.map('map', { center: [40.716, -73.996], zoom: 12, scrollWheelZoom: true });
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(map);

// 每人物图层分组（便于筛选显示/隐藏）
const personLayers = new Map();
function ensurePersonLayer(personId) {
  if (!personLayers.has(personId)) {
    personLayers.set(personId, L.layerGroup().addTo(map));
  }
  return personLayers.get(personId);
}

// 颜色工具：hex 转 rgba
function hexToRgba(hex, alpha) {
  const h = hex.replace('#','');
  const r = parseInt(h.substring(0,2),16);
  const g = parseInt(h.substring(2,4),16);
  const b = parseInt(h.substring(4,6),16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// 自定义圆形标记
function circleMarker(color) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${color};box-shadow:0 0 0 3px rgba(0,0,0,0.08)"></span>`,
    iconSize: [12, 12], iconAnchor: [6, 6], popupAnchor: [0, -6]
  });
}

// 渲染故事卡片
function renderStories() {
  const wrap = document.getElementById('stories');
  wrap.innerHTML = '';
  persons.forEach(p => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.innerHTML = `
      <div class="title">${t(p.name)}</div>
      <div class="theme">${t(p.theme)}</div>
      <div class="legend"><span class="swatch" style="background:${p.color}"></span>${i18nStatic[currentLang].legend_text}</div>
    `;
    wrap.appendChild(card);
  });
}

// 数据一览渲染
const personsListEl = document.getElementById('data-list-persons');
const ashuListEl = document.getElementById('data-list-ashu');
function renderPersonTables() {
  if (!personsListEl) return;
  personsListEl.innerHTML = '';
  persons.forEach(p => {
    const table = document.createElement('table');
    table.className = 'data-table';
    const caption = document.createElement('caption');
    caption.textContent = t(p.name);
    table.appendChild(caption);
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    const headers = [i18nStatic[currentLang].table_time, i18nStatic[currentLang].table_place, i18nStatic[currentLang].table_story];
    headers.forEach(h => { const th = document.createElement('th'); th.textContent = h; headerRow.appendChild(th); });
    thead.appendChild(headerRow);
    const tbody = document.createElement('tbody');
    p.events.forEach(e => {
      const tr = document.createElement('tr');
      const cells = [t(e.label), t(e.place), t(e.description)];
      cells.forEach(val => { const td = document.createElement('td'); td.textContent = val; tr.appendChild(td); });
      tbody.appendChild(tr);
    });
    table.appendChild(thead);
    table.appendChild(tbody);
    personsListEl.appendChild(table);
  });
}
function renderAshuPlaceSummary() {
  if (!ashuListEl) return;
  ashuListEl.innerHTML = '';
  const p = persons.find(x => x.id === 'ashu');
  if (!p) return;
  const table = document.createElement('table');
  table.className = 'data-table';
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const headers = [i18nStatic[currentLang].table_place, i18nStatic[currentLang].table_event, i18nStatic[currentLang].table_note];
  headers.forEach(h => { const th = document.createElement('th'); th.textContent = h; headerRow.appendChild(th); });
  thead.appendChild(headerRow);
  const tbody = document.createElement('tbody');
  p.events.forEach(e => {
    const tr = document.createElement('tr');
    const cells = [t(e.place), t(e.title), t(e.description)];
    cells.forEach(val => { const td = document.createElement('td'); td.textContent = val; tr.appendChild(td); });
    tbody.appendChild(tr);
  });
  table.appendChild(thead);
  table.appendChild(tbody);
  ashuListEl.appendChild(table);
}

// 渲染时间线
const timelineEl = document.getElementById('timeline');

// 事件元素与地图标记映射
const eventIdToMarker = new Map();
const eventIdToChip = new Map();
const eventIdToData = new Map();

// 详情面板
const detailsEl = document.getElementById('details');
function renderDetails(e, person) {
  detailsEl.innerHTML = `
    <div class="title">${t(e.title)}</div>
    <div class="meta">${t(person.name)} · ${t(e.label)} · ${t(e.place)}</div>
    <div class="analysis">${t(e.analysis) || t(e.description)}</div>
  `;
}

// 纵向时间线渲染
function renderTimelineVertical() {
  timelineEl.innerHTML = '';
  const yearsSorted = Array.from(new Set(persons.flatMap(p => p.events.map(e => e.yearStart)))).sort((a,b) => a - b);
  yearsSorted.forEach(y => {
    const yearBlock = document.createElement('div');
    yearBlock.className = 'v-year';
    const yearLabel = document.createElement('div');
    yearLabel.className = 'v-year-label';
    yearLabel.textContent = y;
    yearLabel.setAttribute('title', i18nStatic[currentLang].year_collapse || '');
    yearLabel.setAttribute('role', 'button');
    yearLabel.setAttribute('tabindex', '0');
    yearLabel.setAttribute('aria-expanded', 'true');
    const eventsContainer = document.createElement('div');
    eventsContainer.className = 'v-events';
    // 初始化折叠：阈值之前的年份默认折叠
    if (y < DEFAULT_COLLAPSE_BEFORE_YEAR) {
      yearBlock.classList.add('collapsed');
      eventsContainer.style.display = 'none';
      yearLabel.setAttribute('aria-expanded', 'false');
    }
    const items = [];
    persons.forEach(p => {
      p.events.filter(e => e.yearStart === y).forEach(e => items.push({ e, person: p }));
    });
    items.forEach(({ e, person }) => {
      const ev = document.createElement('div');
      ev.className = 'v-event';
      ev.dataset.person = person.id;
      ev.style.borderLeft = `3px solid ${person.color}`;
      const chip = document.createElement('div');
      chip.className = 'chip';
      chip.style.borderColor = person.color;
      chip.innerHTML = `<b>${t(person.name)}</b> · ${t(e.label)} · ${t(e.title)}`;
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = t(e.place);
      ev.appendChild(chip);
      ev.appendChild(meta);
      eventsContainer.appendChild(ev);

      // 地图标记
      const layer = ensurePersonLayer(person.id);
      const marker = L.marker([e.lat, e.lon], { icon: circleMarker(person.color) })
        .bindPopup(`<strong>${t(person.name)}</strong><br>${t(e.label)} · ${t(e.title)}<br><small>${t(e.place)}</small>`)
        .addTo(layer);
      eventIdToMarker.set(e.id, marker);
      eventIdToChip.set(e.id, chip);
      eventIdToData.set(e.id, { e, person });

      // 点击联动
      function activate() { highlightEvent(e.id); flyToEvent(e.id); renderDetails(e, person); }
      chip.addEventListener('click', activate);
      ev.addEventListener('click', activate);
      marker.on('click', () => { highlightEvent(e.id); scrollEventIntoViewVertical(ev); renderDetails(e, person); });
    });

    yearBlock.appendChild(yearLabel);
    yearBlock.appendChild(eventsContainer);
    timelineEl.appendChild(yearBlock);
  });

  // 绘制路径（按时间排序）
  persons.forEach(p => {
    const latlngs = p.events.slice().sort((a,b) => a.yearStart - b.yearStart).map(e => [e.lat, e.lon]);
    const layer = ensurePersonLayer(p.id);
    L.polyline(latlngs, { color: p.color, weight: 3, opacity: 0.65 }).addTo(layer);
  });
}

renderTimelineVertical();
insertTimelineControls();

// 委托事件：年份点击展开/收起（更稳健）
document.addEventListener('click', (e) => {
  const lbl = e.target.closest('.v-year-label');
  if (!lbl) return;
  const yb = lbl.parentElement;
  const cont = yb.querySelector('.v-events');
  yb.classList.toggle('collapsed');
  if (cont) cont.style.display = yb.classList.contains('collapsed') ? 'none' : '';
  lbl.setAttribute('aria-expanded', yb.classList.contains('collapsed') ? 'false' : 'true');
});
// 键盘可访问性：Enter/Space 切换年份展开
document.addEventListener('keydown', (e) => {
  const lbl = e.target.closest('.v-year-label');
  if (!lbl) return;
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbl.click(); }
});

// 高亮与联动
function clearActive() { document.querySelectorAll('.v-event').forEach(el => el.classList.remove('active')); }
function highlightEvent(eventId) { clearActive(); const chip = eventIdToChip.get(eventId); const evEl = chip?.parentElement; if (evEl) evEl.classList.add('active'); }
function flyToEvent(eventId) { const mk = eventIdToMarker.get(eventId); if (mk) { map.flyTo(mk.getLatLng(), 14, { duration: 0.9 }); mk.openPopup(); } }
function scrollEventIntoViewVertical(evEl) { const rect = evEl.getBoundingClientRect(); const tlRect = timelineEl.getBoundingClientRect(); const offset = rect.top - tlRect.top - (tlRect.height / 2) + rect.height / 2; timelineEl.scrollBy({ top: offset, behavior: 'smooth' }); }

// 人物筛选：联动时间线与地图图层
function setPersonVisibility(personId, visible) {
  document.querySelectorAll(`.v-event[data-person="${personId}"]`).forEach(el => { el.style.display = visible ? '' : 'none'; });
  const layer = personLayers.get(personId);
  if (layer) { if (visible) layer.addTo(map); else map.removeLayer(layer); }
}

document.querySelectorAll('.filter').forEach(label => {
  const personId = label.getAttribute('data-person');
  const input = label.querySelector('input');
  input.addEventListener('change', () => setPersonVisibility(personId, input.checked));
});

// 初始视图：根据全部点自适应
const allCoords = persons.flatMap(p => p.events.map(e => [e.lat, e.lon]));
const bounds = L.latLngBounds(allCoords);
map.fitBounds(bounds.pad(0.2));

renderStories();

// 静态文案与筛选名称更新
function applyStaticTexts() {
  document.getElementById('brand-title').textContent = i18nStatic[currentLang].brand_title;
  document.getElementById('tagline').textContent = i18nStatic[currentLang].tagline;
  document.getElementById('timeline-title').textContent = i18nStatic[currentLang].timeline_title;
  document.getElementById('hint-text').textContent = i18nStatic[currentLang].hint;
  document.getElementById('details-title').textContent = i18nStatic[currentLang].details_title;
  const ph = document.getElementById('details-placeholder'); if (ph) ph.textContent = i18nStatic[currentLang].details_placeholder;
  document.getElementById('stories-title').textContent = i18nStatic[currentLang].stories_title;
  document.getElementById('footer-text').textContent = i18nStatic[currentLang].footer;
  const dt = document.getElementById('data-title'); if (dt) dt.textContent = i18nStatic[currentLang].data_title;
  const dl = document.getElementById('data-legend'); if (dl) dl.textContent = i18nStatic[currentLang].data_legend;
  const dtp = document.getElementById('data-title-persons'); if (dtp) dtp.textContent = i18nStatic[currentLang].data_title_persons;
  const dta = document.getElementById('data-title-ashu'); if (dta) dta.textContent = i18nStatic[currentLang].data_title_ashu;
}
function updateFilterLabels() {
  document.querySelectorAll('.filter').forEach(label => {
    const pid = label.getAttribute('data-person');
    const person = persons.find(p => p.id === pid);
    const nameEl = label.querySelector('.filter-name');
    if (nameEl && person) nameEl.textContent = t(person.name);
  });
}
function updateChipsAndPopups() {
  eventIdToData.forEach(({ e, person }, id) => {
    const chip = eventIdToChip.get(id);
    if (chip) chip.innerHTML = `<b>${t(person.name)}</b> · ${t(e.label)} · ${t(e.title)}`;
    const marker = eventIdToMarker.get(id);
    if (marker) marker.setPopupContent(`<strong>${t(person.name)}</strong><br>${t(e.label)} · ${t(e.title)}<br><small>${t(e.place)}</small>`);
  });
}
function applyYearLabelHint() {
  document.querySelectorAll('.v-year-label').forEach(lbl => {
    lbl.setAttribute('title', i18nStatic[currentLang].year_collapse || '');
  });
}
// 全局年份展开/收起控制
function toggleAllYears(collapse) {
  document.querySelectorAll('.v-year').forEach(block => {
    const cont = block.querySelector('.v-events');
    const lbl = block.querySelector('.v-year-label');
    block.classList.toggle('collapsed', collapse);
    if (cont) cont.style.display = collapse ? 'none' : '';
    if (lbl) lbl.setAttribute('aria-expanded', collapse ? 'false' : 'true');
  });
}
function updateTimelineControlTexts() {
  const eb = document.getElementById('expand-all-btn');
  const cb = document.getElementById('collapse-all-btn');
  if (eb) eb.textContent = i18nStatic[currentLang].expand_all;
  if (cb) cb.textContent = i18nStatic[currentLang].collapse_all;
}
function insertTimelineControls() {
  const controlsEl = document.querySelector('.controls');
  if (!controlsEl) return;
  let wrap = document.getElementById('year-toggle-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'year-toggle-wrap';
    wrap.className = 'lang-switch';
    const expandBtn = document.createElement('button');
    expandBtn.id = 'expand-all-btn';
    expandBtn.className = 'lang-btn';
    const collapseBtn = document.createElement('button');
    collapseBtn.id = 'collapse-all-btn';
    collapseBtn.className = 'lang-btn';
    wrap.appendChild(expandBtn);
    wrap.appendChild(collapseBtn);
    controlsEl.appendChild(wrap);
    expandBtn.addEventListener('click', () => toggleAllYears(false));
    collapseBtn.addEventListener('click', () => toggleAllYears(true));
  }
  updateTimelineControlTexts();
}
function updateLanguageUI() {
  applyStaticTexts();
  updateFilterLabels();
  renderStories();
  updateChipsAndPopups();
  renderPersonTables();
  renderAshuPlaceSummary();
  applyYearLabelHint();
  updateTimelineControlTexts();
}
updateLanguageUI();

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    updateLanguageUI();
  });
});