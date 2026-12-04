type VisitNotes = readonly [arrival: string, walk: string, photo: string, tip: string];
type LocalizedNotes = readonly [bg: VisitNotes, en: VisitNotes, zh: VisitNotes];

export const sofiaWalks: Record<string, LocalizedNotes> = {
  'banya-bashi-mosque': [
    ['От Сердика тръгнете на север по „Мария Луиза“ до Централните хали.', 'Разгледайте джамията от тротоара и завийте към пл. „Бански“ и минералната баня.', 'От страната на банята включете купола и минарето в един вертикален кадър.', 'Ако започва молитва, продължете до банята и се върнете за посещение отвътре.'],
    ['From Serdika, head north up Maria Luiza Boulevard to Central Market Hall.', 'See the mosque from the pavement, then turn into Banski Square for the mineral baths.', 'From the baths side, frame the dome and minaret together in a vertical shot.', 'If prayers are about to start, visit the baths first and return for the interior.'],
    ['从塞尔迪卡站沿玛丽亚·路易莎大道北行，到中央市场大厅一带。', '在人行道看清真寺外观，再转入班斯基广场看矿泉浴场。', '站在浴场一侧，用竖幅把圆顶和宣礼塔放进同一张照片。', '赶上礼拜时，先去看浴场，等礼拜结束再回来询问是否可入内。'],
  ],
  'sofia-synagogue': [
    ['От Сердика минете край Централните хали и завийте по „Екзарх Йосиф“.', 'Спрете при №16, после продължете на запад към Женския пазар.', 'Снимайте от отсрещния тротоар, за да хванете арките и тухлените ивици.', 'Оставете време за проверката на входа и съобразете посещението с религиозния календар.'],
    ['Walk past Central Market Hall from Serdika and turn onto Ekzarh Yosif Street.', 'Stop at No. 16, then continue west toward the Women’s Market.', 'Use the opposite pavement to fit the arches and bands of brickwork into the frame.', 'Allow time for security and plan around the synagogue’s religious calendar.'],
    ['从塞尔迪卡站经过中央市场大厅，转进埃克萨尔赫·约瑟夫街。', '在 16 号看会堂，再往西走到女子市场。', '在对侧人行道取景，把拱窗和彩色砖带一起拍进去。', '入内预留安检时间，出发前按会堂的宗教活动日历安排参观。'],
  ],
  'catholic-cathedral-st-joseph': [
    ['От Сердика вървете на запад по „Тодор Александров“ до „Княз Борис I“.', 'Посетете №146 и продължете по същата улица към румънската църква на №152.', 'Вземете широк кадър от площада пред катедралата с фасадата и камбанарията.', 'Сравнете двата храма на улицата и оставете интериора на катедралата за след литургията.'],
    ['From Serdika, go west on Todor Alexandrov Boulevard to Knyaz Boris I Street.', 'Visit No. 146, then follow the same street to the Romanian church at No. 152.', 'Take a wide shot from the forecourt, with both the modern façade and bell tower.', 'Compare the two churches along the street and save the cathedral interior for after Mass.'],
    ['从塞尔迪卡站沿托多尔·亚历山德罗夫大道向西，转入鲍里斯一世街。', '先到 146 号，再沿原街到 152 号罗马尼亚东正教堂。', '从堂前空地用广角同时拍下现代立面和钟楼。', '可以在同一条街比较两座教堂。若正在举行弥撒，结束后再参观堂内。'],
  ],
  'st-petka-saddlers': [
    ['От станция Сердика следвайте подлеза под бул. „Мария Луиза“.', 'Спрете при каменната църква и продължете към останките на антична Сердика.', 'Снимайте от горното ниво на подлеза, за да се види разликата във височината.', 'Уточнете достъпа със стълби или асансьор още на изхода от метрото.'],
    ['From Serdika station, take the underpass beneath Maria Luiza Boulevard.', 'Stop at the stone church, then continue to the remains of Ancient Serdica.', 'Shoot from the upper edge of the underpass to show how far below the street the church sits.', 'Check the station exit for steps or lift access before heading into the underpass.'],
    ['从塞尔迪卡站进入玛丽亚·路易莎大道下方的通道。', '先看石砌小教堂，再沿通道去看古塞尔迪卡遗址。', '站在通道上缘向下拍，让教堂和现代路面的高差出现在画面里。', '推婴儿车时先在地铁出口看电梯指示，选方便进入地下通道的出口。'],
  ],
  'st-paraskeva-church': [
    ['От „Лъвов мост“ тръгнете по „Сливница“ на изток и завийте по „Раковски“.', 'При №58 сравнете входа и купола, после продължете по „Раковски“ към центъра.', 'Снимайте леко косо от отсрещния тротоар, за да се отдели куполът от фасадата.', 'За купола и външната зидария отделете кратка спирка, дори ако храмът е зает за служба.'],
    ['From Lavov Most, head east on Slivnitsa and turn onto Rakovski Street.', 'At No. 58, compare the entrance and dome, then continue down Rakovski toward the centre.', 'Shoot diagonally from the opposite pavement to separate the dome from the front wall.', 'Set aside a short exterior stop for the dome and brickwork even when a service occupies the church.'],
    ['从狮桥站沿斯利夫尼察大道向东，再转进拉科夫斯基街。', '在 58 号对照入口和圆顶，从原街继续往市中心走。', '在对面人行道斜拍，让圆顶轮廓从正墙后方露出来。', '赶上礼拜也值得在外面停一下，圆顶和外墙砖饰从街上就能看清。'],
  ],
  'romanian-holy-trinity-church': [
    ['От Сердика се насочете към ул. „Княз Борис I“ и потърсете №152.', 'След фасадата се върнете по улицата до катедралата „Св. Йосиф“.', 'От отсрещния тротоар снимайте арката на входа и колоните в един кадър.', 'За служби и посещения използвайте контактите на румънската православна общност.'],
    ['From Serdika, make for Knyaz Boris I Street and look for No. 152.', 'After seeing the façade, walk back down the street to St Joseph Cathedral.', 'From the opposite pavement, frame the entrance arch and columns together.', 'Use the Romanian Orthodox community’s contact details for services and visits.'],
    ['从塞尔迪卡站走到鲍里斯一世街，找 152 号。', '看完立面，沿街往回走到圣若瑟主教座堂。', '站到对街人行道，把入口拱门和两侧柱子一起拍进去。', '打算入内或参加礼拜，可先用罗马尼亚东正教社群公布的电话咨询。'],
  ],
  'russian-church-st-nicholas': [
    ['От метростанция „СУ“ вървете на запад по „Цар Освободител“.', 'Вижте куполите при №3 и продължете към площад „Княз Александър I“.', 'Кадрирайте от тротоара по булеварда с ниския зелен покрив под позлатените кубета.', 'За криптата следвайте обозначения вход и пазете тишина, ако има чакащи поклонници.'],
    ['From Sofia University metro station, walk west along Tsar Osvoboditel Boulevard.', 'See the domes at No. 3, then continue toward Knyaz Alexander I Square.', 'Frame from the boulevard pavement with the low green roof beneath the gilded domes.', 'Follow signs for the crypt and keep quiet if worshippers are waiting.'],
    ['从索菲亚大学地铁站沿沙皇解放者大道向西走。', '在 3 号看金顶，再沿大道走到亚历山大一世广场。', '从大道的人行道取景，把低处绿屋顶和上方金色洋葱顶分层拍进去。', '想去地下祈祷室就按入口标识走，遇上等候的信众时保持安静。'],
  ],
  'st-nicholas-of-sofia': [
    ['От „Опълченска“ излезте към ул. „Пиротска“ и потърсете №76.', 'Огледайте входа и продължете на изток по „Пиротска“ към стария център.', 'Използвайте диагонал от тротоара за кадър с входа и страничната стена.', 'Проверете името на улицата и номера, защото софийските храмове „Св. Николай“ са няколко.'],
    ['From Opalchenska metro station, head for Pirotska Street and find No. 76.', 'See the entrance, then follow Pirotska east toward the old centre.', 'From the pavement take an oblique view with the entrance and side wall in frame.', 'Check the street and house number, since Sofia has several churches named St Nicholas.'],
    ['从奥帕尔琴斯卡站朝皮罗茨卡街走，找 76 号。', '看完入口，沿皮罗茨卡街向东走回老城。', '从人行道斜拍，把入口和侧墙一起收入画面。', '索菲亚有几座圣尼古拉教堂，找这座时认准皮罗茨卡街 76 号。'],
  ],
  'sveti-sedmochislenitsi': [
    ['От „Патриарх Евтимий“ следвайте „Граф Игнатиев“ към площад „Славейков“.', 'Влезте през градинката при №25 и след храма продължете по същата улица към бронзовата пейка.', 'Снимайте от края на алеята, за да оставите място около купола и кулите.', 'Градинката е удобна спирка, ако част от групата предпочита да остане навън.'],
    ['From Patriarch Evtimiy, follow Graf Ignatiev Street toward Slaveykov Square.', 'Enter through the garden at No. 25, then continue to the bronze bench on the same street.', 'Frame from the end of a garden path to leave space around the dome and towers.', 'The garden makes a convenient meeting point for anyone in the group who stays outside.'],
    ['从牧首埃夫蒂米站沿格拉夫·伊格纳季耶夫街朝斯拉维科夫广场走。', '从 25 号的小花园进教堂，出来后沿原街走到广场上的青铜长椅。', '站在园路尽头拍全景，给圆顶和两侧塔楼留足空间。', '同行人想在外面等，可以约在小花园会合。'],
  ],
  'boyana-church': [
    ['До Бояна планирайте автобус или такси за последната отсечка от метрото.', 'Влезте през двора на ул. „Боянско езеро“ и огледайте зидовете преди часа за стенописите.', 'От двора направете страничен кадър, който показва различните височини на пристройките.', 'Проверете часовия прием в музея и съчетайте с Историческия музей само ако имате време за отделно придвижване.'],
    ['Plan a bus or taxi for the final leg from the metro to Boyana.', 'Enter from Boyansko Ezero Street and look around the courtyard before your fresco visit.', 'Use an angled courtyard shot to show the different roof heights of the building phases.', 'Check timed entry and leave separate travel time if pairing the church with the National History Museum.'],
    ['到博亚纳区的最后一段单独安排公交或出租车。', '从博亚纳湖街进入院子，等壁画参观时段前先从外面辨认各期墙体。', '在院里斜拍，让各期建筑高低不同的屋顶一起入镜。', '先查分时入场安排。若还要逛国家历史博物馆，两处之间另留交通时间。'],
  ],
  'national-natural-history-museum': [
    ['От Сердика минете през пл. „Княз Александър I“ към бул. „Цар Освободител“ №1.', 'Започнете от минералите, продължете към животинските колекции и излезте към Руската църква.', 'За външен кадър снимайте табелата и фасадата от тротоара. При разрешено снимане избягвайте отраженията във витрините.', 'За посещение с деца изберете една група животни, за да оставите време за етикетите и сравненията.'],
    ['Walk from Serdika via Knyaz Alexander I Square to 1 Tsar Osvoboditel Boulevard.', 'Start at the minerals, continue to the animal collections and finish next door at the Russian Church.', 'Photograph the sign and façade from the pavement. Where photos are permitted, angle away from reflections in the cases.', 'With children, choose one animal group and make time for its labels and comparisons.'],
    ['从塞尔迪卡站经过亚历山大一世广场，走到沙皇解放者大道 1 号。', '先看矿物，再看动物藏品，离馆后顺路到隔壁的俄罗斯教堂。', '外景带上馆名和立面。允许拍摄的展厅里，斜对玻璃柜避开反光。', '带孩子时挑一组动物细看，留出时间读标签、比较标本。'],
  ],
  'national-polytechnic-museum': [
    ['От „Опълченска“ вървете на север по улицата до №66.', 'В залите сравнете механизми от една и съща категория и завършете при транспорта.', 'За външен кадър включете вратата и музейната табела. Вътре следвайте правилата за снимане.', 'За кратко посещение изберете комуникации или транспорт, вместо да преминавате набързо през всички витрини.'],
    ['From Opalchenska station, follow the street north to No. 66.', 'Compare machines of similar purpose in the displays and finish with transport.', 'Include the door and museum sign in your exterior shot. Follow the photo rules indoors.', 'On a short visit, pick communications or transport and give that collection time.'],
    ['从奥帕尔琴斯卡站沿同名街道北行到 66 号。', '进馆对照用途相同的几代设备，最后看交通类展品。', '外景把门和馆名一起拍进去，室内按展厅拍摄规则操作。', '时间短就专看通信或交通其中一组，方便比较技术怎样演变。'],
  ],
  'national-military-history-museum': [
    ['От „Театрална“ намерете ул. „Черковна“ и следвайте адрес №92.', 'Разгледайте двора с техниката, после влезте в залите за униформи и документи.', 'От посетителската алея снимайте машините косо, за да се виждат корпусът и ходовата част.', 'При силно слънце започнете от двора сутрин и пазете закритите зали за по-късно.'],
    ['From Teatralna, find Cherkovna Street and follow it to No. 92.', 'See the equipment in the yard before the uniforms and documents indoors.', 'From the visitor path, shoot vehicles diagonally to show both the body and running gear.', 'On a bright day, start outdoors in the morning and save the indoor galleries for later.'],
    ['从剧院站走到切尔科夫纳街，沿街找 92 号。', '先看院里的装备，再进展馆看军服与文书。', '站在游客通道斜拍车辆，让车身和底盘同时可见。', '天气晴热时一早先走室外，晚一点再进室内看展。'],
  ],
  'national-history-museum': [
    ['Планирайте наземния транспорт до ул. „Витошко лале“ №16 в Бояна.', 'Минете през подхода пред сградата и проследете залите по периоди.', 'Снимайте симетричната фасада от центъра на подхода, като оставите място за широките стъпала.', 'Съчетайте с Боянската църква само с отделно време за придвижване и вход там.'],
    ['Plan the surface transit leg to 16 Vitoshko Lale Street in Boyana.', 'Cross the main forecourt and follow the galleries by period.', 'Centre the symmetrical façade from the main approach and include the broad steps in the frame.', 'Pair this museum with Boyana Church only if you have time for the transfer and the church’s admission slot.'],
    ['提前安排到博亚纳区维托什科郁金香街 16 号的地面交通。', '穿过馆前空地进馆，按年代走各个展厅。', '站在正面通道的中轴线上拍对称立面，留出宽台阶的空间。', '同日去博亚纳教堂时，算上两处间的交通和教堂分时入场时间。'],
  ],
  'national-ethnographic-museum': [
    ['От Сердика вървете към бившия дворец на пл. „Княз Александър I“.', 'Потърсете обозначението за етнографския музей, после обиколете пл. „Княз Александър I“.', 'От площада вземете широко изображение на дворцовата фасада и отделно снимайте входната табела.', 'На входа посочете, че отивате в етнографския музей, тъй като в двореца има и художествена галерия.'],
    ['From Serdika, walk to the former royal palace on Knyaz Alexander I Square.', 'Follow the signs for the ethnographic museum, then take a loop around the square.', 'Take a wide view of the former palace from the square and a separate shot of the entrance sign.', 'Specify the ethnographic museum at the entrance because the palace also houses an art gallery.'],
    ['从塞尔迪卡站走到亚历山大一世广场上的旧王宫。', '认准民族志博物馆的指示再进门，出来可绕广场一圈。', '在广场拍旧王宫全景，入口标牌另拍一张便于辨认。', '旧王宫里还有美术馆，问路或买票时直接说要去民族志博物馆。'],
  ],
  'sofia-arsenal': [
    ['От „Европейски съюз“ се насочете по „Черни връх“ към №2.', 'След сградата на Арсенала продължете пеша към Музея „Земята и хората“.', 'Снимайте с диагонал отвън, за да включите фасадата и откритото пространство пред музея.', 'Проверете текущата изложба и часа на отваряне, преди да комбинирате двата музея.'],
    ['From European Union station, follow Cherni Vrah Boulevard to No. 2.', 'After the Arsenal, continue on foot toward the Earth and Man Museum.', 'Shoot diagonally outside to include the façade and open space in front of the museum.', 'Check the current exhibition and opening time before combining both museums.'],
    ['从欧洲联盟站沿黑峰大道走到 2 号。', '看完兵工厂当代艺术展，再步行去地球与人类博物馆。', '从室外斜拍，把兵工厂建筑立面和门前空地放进画面。', '想连逛两馆，先看兵工厂有没有当期展览和当天何时开门。'],
  ],
  'kvadrat-500': [
    ['От „СУ“ минете край катедралния площад до ул. „19 февруари“ №1.', 'Изберете българска и международна зала, после се върнете пеша към катедралата.', 'Снимайте широко от подхода към входа, за да се виждат крилата и централната част на сградата.', 'Ориентирайте се по плана на залите на входа, ако търсите конкретен художник.'],
    ['From Sofia University, cross the cathedral area to 1 19 Februari Street.', 'Choose a Bulgarian and an international gallery, then walk back toward the cathedral.', 'Use a wide angle on the entrance approach to show the wings and central part of the building.', 'Read the floor plan near the entrance if you are visiting for a specific artist.'],
    ['从索菲亚大学站经过大教堂广场，走到二月十九日街 1 号。', '馆内各选一间保加利亚艺术和国际艺术展厅，离馆后沿原路回大教堂。', '在入口前用广角，让中央部分和两翼都入镜。', '冲着某位艺术家去时，进门先看展厅平面图。'],
  ],
  'sofia-city-art-gallery': [
    ['От Сердика преминете през Градската градина до музея на ул. „Гурко“ №1.', 'След залите излезте към скулптурите в градината и продължете към театъра.', 'От пътеката в градината снимайте входа с дърветата по краищата.', 'При кратък престой изберете временната изложба и оставете време за скулптурите отвън.'],
    ['From Serdika, cross the City Garden to the gallery at 1 Gurko Street.', 'After the galleries, see the outdoor sculptures and walk toward the National Theatre.', 'Frame the gallery entrance from a garden path with trees at the sides.', 'For a short stop, choose the current exhibition and leave time for the outdoor sculptures.'],
    ['从塞尔迪卡站穿过城市花园，到古尔科街 1 号进馆。', '出馆在园里看雕塑，再走到国家剧院。', '从花园步道拍美术馆入口，用两旁树木收住画面。', '停留时间短可选一场当期展览，把余下时间留给室外雕塑。'],
  ],
  'vaska-emanuilova-gallery': [
    ['От „Театрална“ следвайте „Янко Сакъзов“ към №15.', 'След скулптурите и рисунките излезте към парк „Заимов“ за обиколка по централната алея.', 'За ориентир снимайте табелата откъм подхода до парка. В залата следвайте указанията за снимане.', 'За достъп с инвалидна количка потърсете рампата при главния вход.'],
    ['From Teatralna, follow Yanko Sakazov Boulevard to No. 15.', 'After the sculpture and drawings, take the central path through Zaimov Park.', 'Photograph the sign from the park-side approach and follow the gallery’s rules inside.', 'Wheelchair users can look for the ramp at the main entrance.'],
    ['从剧院站沿扬科·萨克佐夫大道到 15 号。', '看完雕塑和素描，走到扎伊莫夫公园，沿中轴步道绕一圈。', '从靠公园的通道拍馆牌，室内按馆方拍摄规定操作。', '轮椅到访可找正门坡道。'],
  ],
  'battenberg-tomb': [
    ['От „СУ“ продължете на юг по бул. „Васил Левски“ до №81.', 'Огледайте входа на мавзолея и се върнете към университетския площад.', 'Снимайте по оста на входа, с фронтона и подхода в един кадър.', 'За интериора планирайте според музейния режим. Кратката спирка отвън е удобна между други посещения.'],
    ['From Sofia University, walk south along Vasil Levski Boulevard to No. 81.', 'See the mausoleum entrance, then return toward the university square.', 'Frame from the entrance axis with the approach and front gable in one shot.', 'Plan an interior visit around museum hours. A quick exterior stop fits easily between other visits.'],
    ['从索菲亚大学站沿瓦西尔·列夫斯基大道南行到 81 号。', '看完陵墓入口和正立面，沿大道回大学广场。', '在入口轴线上取景，把通道和正立面山墙一起拍进去。', '想入内须按博物馆参观时段安排，外观可以插在两站之间看。'],
  ],
  'slaveykov-sculpture': [
    ['Вървете по „Граф Игнатиев“ от „Патриарх Евтимий“ до пл. „Славейков“.', 'Намерете пейката и продължете по площада към ул. „Раковски“.', 'Снимайте от височината на седящите фигури, за да се вижда жестът между тях.', 'Ако площадът е оживен, изчакайте да се освободи пейката за чист кадър.'],
    ['Follow Graf Ignatiev Street from Patriarch Evtimiy to Slaveykov Square.', 'Find the bench, then cross the square toward Rakovski Street.', 'Shoot at the seated figures’ eye level so the gesture between them is visible.', 'If the square is busy, wait for the bench to clear before taking a photo.'],
    ['从牧首埃夫蒂米站沿格拉夫·伊格纳季耶夫街走到斯拉维科夫广场。', '找到长椅后，可以穿过广场往拉科夫斯基街走。', '把镜头放到坐姿人物的视线高度，比较容易拍到父子之间的姿态。', '广场人多时，等长椅周边空下来再拍。'],
  ],
  'patriarch-evtimiy-monument': [
    ['Излезте от едноименната метростанция към пл. „Патриарх Евтимий“.', 'След паметника тръгнете по „Граф Игнатиев“ към „Св. Седмочисленици“.', 'От площадната настилка снимайте леко встрани, за да се четат фигурата и постаментът.', 'Използвайте паметника за точка на среща, преди групата да поеме към „Граф Игнатиев“.'],
    ['Leave the metro at Patriarch Evtimiy and head onto the namesake square.', 'From the monument, follow Graf Ignatiev toward Sveti Sedmochislenitsi Church.', 'Shoot slightly off-centre from the square to show the figure and pedestal clearly.', 'Use the monument as a meeting point before your group continues down Graf Ignatiev Street.'],
    ['从牧首埃夫蒂米站走到同名广场。', '看完纪念碑，沿格拉夫·伊格纳季耶夫街去圣七使徒教堂。', '站在广场铺装区略微偏一侧拍，人物和台座都会更清楚。', '同行人分头到站时，可以约在纪念碑旁会合再沿街走。'],
  ],
  'vasil-levski-monument': [
    ['От метростанция „СУ“ следвайте бул. „Васил Левски“ на север.', 'Разгледайте обелиска от тротоара и продължете към „Квадрат 500“.', 'От тротоара снимайте вертикално, първо целия обелиск, после релефа с увеличение.', 'За близък кадър използвайте увеличение вместо да слизате на кръговото движение.'],
    ['From Sofia University metro station, follow Vasil Levski Boulevard north.', 'View the obelisk from the pavement, then continue to Kvadrat 500.', 'Take a vertical shot of the entire obelisk from the pavement, then zoom in on the relief.', 'Use zoom for a close-up and stay on the pavement by the roundabout.'],
    ['从索菲亚大学站沿瓦西尔·列夫斯基大道北行。', '在路侧人行道看方尖碑，再步行前往 Kvadrat 500。', '先用竖幅拍完整方尖碑，再拉近拍浮雕。', '环岛车流多，拍细节时留在人行道上用变焦。'],
  ],
  'statue-of-saint-sofia': [
    ['Излезте от Сердика към площад „Независимост“.', 'Огледайте високата статуя от тротоара, после слезте към античните останки.', 'Снимайте от пешеходната част с вертикален кадър за целия постамент.', 'За бухала и венеца използвайте увеличение от тротоара.'],
    ['Exit Serdika toward Nezavisimost Square.', 'See the tall statue from the pavement, then descend toward the ancient ruins.', 'From the pedestrian area, use a vertical frame to fit the entire pedestal.', 'Zoom from the pavement to see the owl and wreath.'],
    ['从塞尔迪卡站朝独立广场出口走。', '在人行道仰看雕像，再下到古塞尔迪卡遗址。', '站在步行区取竖幅，把高台座和像身一并拍下。', '拍猫头鹰和花环时在人行道上拉近镜头。'],
  ],
  'sofia-city-garden': [
    ['От Сердика вървете към пл. „Княз Александър I“ и влезте откъм двореца.', 'Минете през фонтана до Народния театър, после завийте към художествената галерия.', 'Снимайте театъра от далечния край на фонтана, като използвате ръба му за преден план.', 'За кратка почивка изберете пейка по страничните алеи, където основният поток към театъра е по-слаб.'],
    ['From Serdika, walk to Knyaz Alexander I Square and enter from the palace side.', 'Pass the fountain to the National Theatre, then turn toward the City Art Gallery.', 'Frame the theatre from the far end of the fountain and use its rim in the foreground.', 'For a quiet pause, pick a bench on a side path away from the main theatre approach.'],
    ['从塞尔迪卡站走到亚历山大一世广场，从旧王宫一侧进园。', '经过喷泉走到国家剧院，再转去市立美术馆。', '站在喷泉远离剧院的一端，把喷泉边当作前景拍剧院。', '想坐下来休息，可以选侧边园路的长椅，避开直通剧院的人流。'],
  ],
  'borisova-gradina': [
    ['От „СУ“ тръгнете към Орлов мост и използвайте пешеходния подход към „Ариана“.', 'Обиколете близкия край на езерото и продължете по широката алея, преди да се върнете по нея.', 'От брега на „Ариана“ снимайте покрай водата, за да включите дърветата и отраженията.', 'С деца използвайте широките алеи около входа и решете на място дали да удължите маршрута.'],
    ['From Sofia University, walk to Eagles’ Bridge and use the pedestrian approach to Ariana Lake.', 'Round the near end of the lake and continue up the broad path before returning the same way.', 'Shoot along the water at Ariana to include the trees and their reflections.', 'With children, start on the broad paths by the entry and decide there whether to extend the walk.'],
    ['从索菲亚大学站走向鹰桥，经步行通道到阿里亚娜湖。', '先绕湖的近端，再沿宽步道往园内走一段，之后原路折返。', '在阿里亚娜湖边沿水面斜拍，把树线和倒影放在同一画面里。', '带孩子时从入口附近的大路走起，再按体力决定要不要深入。'],
  ],
  'south-park': [
    ['От „Витоша“ се насочете към „Хенрик Ибсен“ и влезте откъм южния край.', 'Направете обиколка през поляната и се върнете по успоредна алея към входа.', 'От ръба на поляната снимайте ниско, с откритата трева пред линията на дърветата.', 'В горещо време изберете сенчестата алея за връщане вместо още една обиколка на поляните.'],
    ['From Vitosha station, walk to Henrik Ibsen Street and enter from the south.', 'Loop past the lawn and return toward the entrance on a parallel path.', 'At the edge of the lawn, shoot low across the grass toward the tree line.', 'On hot days, choose the shaded path for the return leg.'],
    ['从维托沙站走到亨里克·易卜生街，由南侧进园。', '走过草地旁的小路，再沿一条平行步道返回入口。', '在草地边缘放低镜头，让开阔草坪铺向远处树线。', '天气炎热时，返程选林荫路。'],
  ],
  'zaimov-park': [
    ['От „Театрална“ влезте в парка откъм бул. „Янко Сакъзов“.', 'Следвайте централната алея и завършете при галерия „Васка Емануилова“.', 'Застанете встрани от централната алея и използвайте дърветата за рамка.', 'Съчетайте парка с галерията, като проверите нейния график преди да тръгнете.'],
    ['From Teatralna, enter the park from Yanko Sakazov Boulevard.', 'Follow the central path and finish at Vaska Emanuilova Gallery.', 'Stand just off the central path and let the trees frame the view.', 'Pair the walk with the gallery once you have checked its exhibition schedule.'],
    ['从剧院站沿扬科·萨克佐夫大道进公园。', '沿中轴步道走，最后到瓦斯卡·埃马努伊洛娃美术馆。', '站到中轴步道边上，用两排树框住纵深。', '想串逛公园和美术馆，先查展馆当天的安排。'],
  ],
  'university-botanical-garden': [
    ['От „СУ“ вървете към ул. „Московска“ и влезте през №49.', 'Проследете етикети по алеите, после се върнете на „Московска“ към катедралата.', 'Снимайте на нивото на растенията от алеята, с етикета в отделен кадър.', 'За кратка обиколка изберете една група растения и потърсете различията във формата на листата.'],
    ['From Sofia University station, head to Moskovska Street and enter at No. 49.', 'Read the labels along the paths, then return to Moskovska Street toward the cathedral.', 'Photograph plants at their level from the path and take a separate shot of the label.', 'On a short visit, choose one plant group and compare the leaf shapes.'],
    ['从索菲亚大学站走到莫斯科街，由 49 号进园。', '沿路读植物牌，出园后在莫斯科街继续往大教堂方向走。', '在园路上把镜头降到植物高度，名牌可以另外拍一张。', '时间有限时，挑同一组植物观察，比较叶形比匆忙绕完整园更有意思。'],
  ],
  'west-park': [
    ['Излезте от „Западен парк“ и се насочете към градския вход по картата.', 'Изберете широка алея за разходка навътре и се върнете по същия път към метрото.', 'Потърсете отсечка, където редицата дървета се вижда в дълбочина от края на алеята.', 'За първа разходка запазете входа като ориентир и оставете горските отклонения за по-дълъг престой.'],
    ['Leave Zapaden Park station and use the map to reach the entrance on the city side.', 'Choose a broad path into the park and return along it to the metro.', 'From the edge of the path, look for a long view down a line of trees.', 'Use your entrance as a landmark on a first visit and save the wooded side paths for a longer walk.'],
    ['从西公园站出来，按地图走到靠城区的一侧入口。', '选一条宽步道向内走，再沿原路回到地铁方向。', '在步道边找一段树列笔直的地方，让远处树线形成纵深。', '第一次逛可把进园口当作折返参照，有余裕再走林间支路。'],
  ],
  'bells-park': [
    ['От „Бизнес парк“ планирайте наземна връзка до входа в местността „Камбаните“.', 'Започнете от централния монумент и направете кръг покрай камбаните, за да сравните надписите.', 'От външната алея снимайте широка композиция с камбаните отпред и кулата отзад.', 'За семейна спирка изберете по няколко държави и потърсете имената им върху камбаните.'],
    ['From Business Park station, plan a surface connection to the Bells park entrance.', 'Start at the central monument and circle the bells to compare their inscriptions.', 'From the outer path, compose a wide shot with bells in front and the tower behind.', 'With children, choose a few countries and look for their names on the bells.'],
    ['从商务园地铁站出来后，另安排地面交通到钟之公园入口。', '从中心纪念塔起步，绕各国的钟走一圈，对照铭文。', '从外围步道拍横幅，以赠钟作前景、纪念塔作背景。', '带孩子时可以先选几个国家，再一起在钟上找出它们的名字。'],
  ],
};

export const establishedSofiaWalks: Record<string, LocalizedNotes> = {
  'tsar-liberator-monument': [
    ['От метростанция „СУ“ тръгнете на запад по „Цар Освободител“ до Народното събрание.', 'Огледайте конната фигура и релефите от тротоара и завийте към катедралата „Александър Невски“.', 'Погледнете към паметника от края на площада за общ кадър с конника и постамента.', 'Използвайте пешеходните пресичания около булеварда.'],
    ['From Sofia University metro, walk west along Tsar Osvoboditel Boulevard to Parliament.', 'See the equestrian figure and reliefs from the pavement, then turn toward Alexander Nevsky Cathedral.', 'Use the edge of the square to fit the rider and pedestal in the same shot.', 'Use the marked crossings around the boulevard.'],
    ['从索菲亚大学站沿沙皇解放者大道向西走到国民议会广场。', '在人行道看骑马像和基座浮雕，再转往亚历山大·涅夫斯基大教堂。', '从广场边缘取景，把骑马像和基座一起拍完整。', '沿大道走时使用标明的过街点。'],
  ],
  'doctors-monument': [
    ['От „СУ“ минете по ул. „Шипка“ към Докторската градина.', 'Влезте по парковата алея, обиколете пирамидата и излезте към бул. „Янко Сакъзов“.', 'Снимайте каменните блокове косо, за да се четат имената и да се вижда формата на пирамидата.', 'Отделете време за имената от различните страни на паметника.'],
    ['From Sofia University metro, take Shipka Street toward the Doctors’ Garden.', 'Take the garden path, circle the pyramid and leave toward Yanko Sakazov Boulevard.', 'Frame the stone blocks at an angle so the inscriptions and pyramid profile are both visible.', 'Read the names on more than one side of the monument.'],
    ['从索菲亚大学站沿希普卡街走到医生花园。', '沿园路绕石砌金字塔走一圈，再从扬科·萨克佐夫大道方向离开。', '斜拍石块，让姓名铭文和金字塔轮廓都可见。', '纪念碑几侧都可看铭文，留时间绕一圈。'],
  ],
  'unknown-soldier-monument': [
    ['От „СУ“ се насочете към ул. „Оборище“ и базиликата „Св. София“.', 'Спрете при вечния огън и бронзовия лъв, после заобиколете към катедралния площад.', 'Снимайте лъва отстрани, с тухлената стена на базиликата на заден план.', 'При церемония спазвайте огражденията и оставете свободен подход за участниците.'],
    ['From Sofia University metro, head toward Oborishte Street and Saint Sofia Basilica.', 'Pause at the eternal flame and bronze lion, then walk around to the cathedral square.', 'Photograph the lion from the side with the basilica’s brick wall behind it.', 'During ceremonies, respect barriers and keep the approach clear for participants.'],
    ['从索菲亚大学站朝奥博里什泰街和圣索菲亚教堂走。', '在长明火和青铜狮旁停留，再绕到大教堂广场。', '从侧面拍青铜狮，以圣索菲亚教堂的砖墙为背景。', '遇到纪念仪式时遵照围栏与现场安排，给参与者留出通道。'],
  ],
  'alexander-nevsky-cathedral': [
    ['От „СУ“ преминете покрай Народното събрание към катедралния площад.', 'Обиколете фасадата, посетете наоса и оставете отделно време за музея в криптата.', 'От срещуположния край на площада вземете широк кадър, който побира куполите и камбанарията.', 'Ако искате и криптата, планирайте музея в неговото работно време.'],
    ['From Sofia University metro, pass Parliament and approach the cathedral square.', 'Circle the exterior, step into the nave and allow separate time for the crypt museum.', 'Use a wide view from across the square to fit the domes and bell tower.', 'If you want to visit the crypt, plan that stop around the museum’s own hours.'],
    ['从索菲亚大学站经过国民议会，走向大教堂广场。', '先绕看立面，再进入中殿；地下艺术馆另留参观时间。', '到广场对面用广角拍全景，把穹顶和钟楼都收进去。', '想看地下艺术馆时，按博物馆自己的开放时段另作安排。'],
  ],
  'saint-sofia-church': [
    ['От „СУ“ преминете към пл. „Александър Невски“, после към ул. „Париж“.', 'Сравнете тухлената базилика с катедралата и предвидете отделно слизане в археологическото ниво.', 'Снимайте от ул. „Оборище“, за да покажете стъпаловидните обеми на тухлената базилика.', 'За подземното ниво си оставете време за стъпалата и отделния вход.'],
    ['From Sofia University metro, cross toward Alexander Nevsky Square and Paris Street.', 'Compare the brick basilica with the cathedral and make a separate stop at the archaeological level.', 'From Oborishte Street, frame the stepped forms of the brick basilica.', 'Allow time for the stairs and separate entrance at the underground exhibition.'],
    ['从索菲亚大学站走向亚历山大·涅夫斯基广场，再转进巴黎街。', '先看砖砌教堂与旁边大教堂的外观对比，再安排地下考古展。', '从奥博里什泰街拍，取进砖砌堂体高低相接的层次。', '地下展区要走楼梯并另入口，安排行程时多留一点时间。'],
  ],
  'saint-george-rotunda': [
    ['От Сердика излезте към бул. „Дондуков“ и намерете прохода към вътрешния двор.', 'Огледайте ротондата и откритите антични зидове, после се върнете към пл. „Независимост“.', 'Снимайте от края на двора с ниските римски зидове в предния план.', 'Търсете прохода към двора, защото ротондата остава скрита зад уличните фасади.'],
    ['From Serdika, exit toward Dondukov Boulevard and find the passage into the inner courtyard.', 'See the rotunda and exposed Roman walls, then return toward Independence Square.', 'Shoot from the courtyard edge with the low Roman walls in the foreground.', 'Look for the courtyard passage, as the rotunda sits behind the street façades.'],
    ['从塞尔迪卡站朝顿杜科夫大道走，找通往内院的过道。', '看圆形教堂和庭院里的罗马墙基，再回独立广场。', '从院子边缘取景，让低矮的罗马墙基作前景。', '教堂在沿街建筑背后，走到门牌附近留意通向内院的过道。'],
  ],
  'saint-nedelya-church': [
    ['Излезте от Сердика към пл. „Света Неделя“ и огледайте фасадата от пешеходната част.', 'След храма тръгнете на юг по бул. „Витоша“ към Съдебната палата.', 'От края на площада снимайте купола и входната стълба в един вертикален кадър.', 'Посетете наоса между службите и оставете централната пътека свободна.'],
    ['Leave Serdika toward Sveta Nedelya Square and approach the façade from the pedestrian area.', 'After the church, head south along Vitosha Boulevard toward the Palace of Justice.', 'From the edge of the square, use a vertical frame for the dome and entrance stairs.', 'Visit the nave between services and keep the central aisle clear.'],
    ['从塞尔迪卡站走向圣内德利娅广场，在步行区看教堂立面。', '看完教堂，沿维托沙大道向南走到司法宫。', '从广场边用竖幅拍圆顶和入口台阶。', '选择礼拜间隙进堂，把中央通道留给来做礼拜的人。'],
  ],
  'ancient-serdica': [
    ['От метростанция Сердика следвайте указанията към подлеза при пл. „Независимост“.', 'Започнете от свободната зона под Ларгото, после потърсете входа на археологическата експозиция по „Мария Луиза“.', 'Снимайте по протежение на останките от римската улица, за да се види нейната посока.', 'Разделете времето между свободния проход и билетната експозиция.'],
    ['From Serdika station, follow signs for the underpass at Independence Square.', 'Start in the free Largo area, then find the exhibition entrance along Maria Luiza Boulevard.', 'Photograph along the Roman street remains to show their direction through the complex.', 'Set aside separate time for the public passage and ticketed exhibition.'],
    ['从塞尔迪卡站按指示进入独立广场地下通道。', '先走广场下方的免费区，再找玛丽亚·路易莎大道上的考古展入口。', '顺着罗马街道遗迹的方向拍，突出石铺路的延伸感。', '公共通道和售票展区分开，想细看出土文物就给展区另留时间。'],
  ],
  'sofia-history-museum': [
    ['От Сердика вървете към джамията „Баня Баши“ и завийте към пл. „Бански“ 1.', 'Влезте в бившата минерална баня и след залите се върнете на площада.', 'От средата на площада кадрирайте арките и керамичните пояси на бившата баня.', 'Започнете от постоянната експозиция, ако искате общ поглед върху историята на София.'],
    ['From Serdika, walk toward Banya Bashi Mosque and turn into 1 Banski Square.', 'Enter the former bathhouse and return to the square after the galleries.', 'From the middle of the square, frame the arches and ceramic bands of the bathhouse.', 'Start with the permanent galleries for an overview of Sofia’s history.'],
    ['从塞尔迪卡站往巴尼亚巴希清真寺走，再转入班斯基广场 1 号。', '从旧浴场的馆门进入，看完展厅再回广场。', '站在广场中部拍旧浴场的拱窗和彩色陶砖。', '想先弄清索菲亚的城市历史，优先逛常设展。'],
  ],
  'archaeological-museum': [
    ['От Сердика преминете към ул. „Съборна“ и входа на музея при №2.', 'Започнете от основната зала, после продължете към останките на Сердика като отделна спирка.', 'Снимайте от отсрещната страна на улицата, за да се четат куполите на бившата джамия.', 'За кратко посещение изберете една епоха и се задръжте при нейните находки.'],
    ['From Serdika, walk to Saborna Street and enter at No. 2.', 'Start in the main hall and make the remains of Serdica a separate stop afterward.', 'Use the opposite pavement to frame the former mosque’s domes.', 'For a short visit, choose one period and spend time on its finds.'],
    ['从塞尔迪卡站走到萨博尔纳街，博物馆入口在 2 号。', '先看主展厅，出馆后再另走一段看塞尔迪卡原址。', '从对侧人行道拍旧清真寺的圆顶群。', '时间短可挑一个时代细看，留意文物标签上的出土地。'],
  ],
  'palace-of-justice': [
    ['От Сердика минете покрай „Света Неделя“ към бул. „Витоша“ 2.', 'Спрете пред лъвовете и продължете по пешеходната част на булеварда.', 'От срещуположната страна на пешеходната зона кадрирайте стълбището и колоните.', 'Планирайте спирка за фасадата и не пречете на служебния вход.'],
    ['From Serdika, pass St Nedelya Church for 2 Vitosha Boulevard.', 'Pause by the lions, then continue down the pedestrian stretch of the boulevard.', 'From across the pedestrian area, frame the front steps and columns together.', 'Plan an exterior stop and keep the working courthouse entrance clear.'],
    ['从塞尔迪卡站经过圣内德利娅教堂，走到维托沙大道 2 号。', '在石狮前停一下，再沿步行段继续逛。', '从步行区另一侧拍，把台阶和柱廊放进同一画面。', '安排看建筑外观即可，留出司法宫办公入口。'],
  ],
  'five-corners': [
    ['От „НДК“ вървете на запад към кръстовището на „Христо Ботев“ и „Скобелев“.', 'Останете на тротоара, проследете улиците и продължете по „Скобелев“ към Руския паметник.', 'Снимайте косо от уличния ъгъл, за да се виждат пресичането и трамвайните линии.', 'Спрете встрани от спирките и оставете място за пешеходци.'],
    ['From NDK metro, head west to the Hristo Botev and Skobelev junction.', 'Trace the streets from the pavement, then follow Skobelev toward the Russian Monument.', 'Shoot diagonally from a street corner to show the junction and tram tracks.', 'Pause away from the stops and leave room for people passing.'],
    ['从国家文化宫地铁站向西走到赫里斯托·博特夫大道与斯科别列夫大道的路口。', '在人行道辨认各条道路，再沿斯科别列夫大道走往俄罗斯纪念碑。', '从街角斜拍，构图同时带进交叉口和电车轨道。', '停下来观察时避开站台人流，给路过的行人留出空间。'],
  ],
};
