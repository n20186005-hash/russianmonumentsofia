type Localized = readonly [bg: string, en: string, zh: string];
type Admission = { hours: Localized; tickets: Localized; url: string };

const galleryHours = [
  'Вт–нд 10:00–18:00, касата затваря в 17:30. Почивни дни в понеделник и на официални празници.',
  'Tue–Sun 10:00–18:00, ticket office closes at 17:30. Closed Mondays and public holidays.',
  '周二至周日 10:00–18:00，17:30 停止售票。周一和法定节假日闭馆。',
] as const;

export const sofiaAdmission: Partial<Record<string, Admission>> = {
  'russian-church-st-nicholas': {
    hours: ['Храмът е отворен всеки ден 08:00–18:30. За криптата потърсете страничния вход.', 'The church is open daily 08:00–18:30. Use the side entrance for the crypt.', '教堂每日 08:00–18:30 开放。前往地下祈祷室请找侧门。'],
    tickets: ['Посещението на храма е без входен билет.', 'No admission ticket is needed for the church.', '教堂免费参观。'],
    url: 'https://visitbulgaria.com/the-russian-church-st-nikolay-sofia-city/',
  },
  'sofia-synagogue': {
    hours: ['Нд–чт 09:00–17:00, пет 09:00–15:00. Затворено в събота и на религиозни и национални празници.', 'Sun–Thu 09:00–17:00, Fri 09:00–15:00. Closed Saturdays and on religious and public holidays.', '周日至周四 09:00–17:00，周五 09:00–15:00；周六、宗教节日及公众假日关闭。'],
    tickets: ['Индивидуален билет 10 €. Груповата цена е 6 € на човек за 10 или повече посетители.', 'Individual admission €10. Groups of 10 or more pay €6 per person.', '个人票 10 欧元；10 人及以上团体每人 6 欧元。'],
    url: 'https://www.sofiasynagogue.com/en/contacts/',
  },
  'national-ethnographic-museum': {
    hours: ['Работно време 10:00–18:00, билети до 17:30. Вижте календара на музея за почивни дни.', 'Visitor hours are 10:00–18:00, tickets until 17:30. Use the museum calendar for closed days.', '开放日 10:00–18:00，17:30 停止售票。闭馆日以馆方日历为准。'],
    tickets: ['Възрастни 5 €, семеен билет 7,50 €. Последният четвъртък от месеца е с безплатен вход.', 'Adults €5, family ticket €7.50. Admission is free on the last Thursday of the month.', '成人 5 欧元，家庭票 7.50 欧元；每月最后一个周四免费。'],
    url: 'https://nembg.com/visit/',
  },
  'alexander-nevsky-cathedral': {
    hours: ['Храмът е отворен всеки ден 07:00–19:00.', 'The cathedral is open daily 07:00–19:00.', '大教堂每天 07:00–19:00 开放。'],
    tickets: ['Входът в храма е свободен. Музеят на християнското изкуство в криптата е с отделен билет: 10 €, в четвъртък 2 €.', 'Cathedral admission is free. The Museum of Christian Art in the crypt is separately ticketed at €10, or €2 on Thursday.', '大教堂免费参观。地下室的基督教艺术博物馆单独售票，标准票 10 欧元，周四 2 欧元。'],
    url: 'https://www.cathedral.bg/en/visit-us',
  },
  'saint-sofia-church': {
    hours: ['Археологическото ниво: ноем–апр, вт–нд 10:00–17:30. Май–окт, всеки ден 10:00–18:00 без третия понеделник на месеца.', 'Archaeological level: Nov–Apr, Tue–Sun 10:00–17:30. May–Oct, daily 10:00–18:00 except the third Monday of the month.', '地下考古展：11 月至次年 4 月，周二至周日 10:00–17:30；5–10 月每天 10:00–18:00，每月第三个周一关闭。'],
    tickets: ['За подземната археологическа експозиция се купува отделен билет.', 'Buy a separate ticket for the underground archaeological exhibition.', '地下考古展单独购票，与地面教堂分开参观。'],
    url: 'https://www.sofiahistorymuseum.bg/bg/obekti/bazilika-sveta-sofia',
  },
  'ancient-serdica': {
    hours: ['Експозиция: ноем–апр, вт–нд 10:00–18:00. Май–окт, всеки ден 10:00–18:00.', 'Exhibition: Nov–Apr, Tue–Sun 10:00–18:00. May–Oct, daily 10:00–18:00.', '考古展：11 月至次年 4 月，周二至周日 10:00–18:00；5–10 月每天 10:00–18:00。'],
    tickets: ['Зоната под пл. „Независимост“ е свободна. Експозицията на бул. „Мария Луиза“ е с билет.', 'The section below Independence Square is free. The exhibition on Maria Luiza Boulevard requires a ticket.', '独立广场下方的公共遗址区免费。玛丽亚·路易莎大道的考古展另行购票。'],
    url: 'https://sofiahistorymuseum.bg/bg/obekti/kompleks-serdica',
  },
  'sofia-history-museum': {
    hours: ['Постоянната експозиция работи вт–нд 10:00–18:00.', 'The permanent exhibition is open Tue–Sun 10:00–18:00.', '常设展周二至周日 10:00–18:00 开放。'],
    tickets: ['Купете билет за постоянната експозиция на пл. „Бански“ 1. Филиалите имат отделни билети.', 'Buy a permanent exhibition ticket for 1 Banski Square. Branches have separate tickets.', '到班斯基广场 1 号购买常设展门票；各分馆分别售票。'],
    url: 'https://www.sofiahistorymuseum.bg/en/expositions/permanent-exposition',
  },
  'archaeological-museum': {
    hours: ['Май–окт: всеки ден 10:00–18:00. Ноем–апр: вт–нд 10:00–17:00. Последен вход 30 минути по-рано.', 'May–Oct: daily 10:00–18:00. Nov–Apr: Tue–Sun 10:00–17:00. Last admission 30 minutes before closing.', '5–10 月每天 10:00–18:00；11 月至次年 4 月周二至周日 10:00–17:00。闭馆前 30 分钟停止入场。'],
    tickets: ['Възрастни: 6 €.', 'Adults: €6.', '成人票 6 欧元。'],
    url: 'https://naim.bg/en/content/category/300/80/',
  },
  'battenberg-tomb': {
    hours: ['Вт–съб 09:00–17:00 според българската страница на музея.', 'Tue–Sat 09:00–17:00 according to the museum’s Bulgarian listing.', '按博物馆保加利亚语公告，周二至周六 09:00–17:00。'],
    tickets: ['От улицата фасадата се вижда свободно. За прием вътре използвайте информацията на музея.', 'View the façade freely from the street. For interior access, use the museum’s visitor information.', '从街边看外观免费；入内按博物馆当日接待安排。'],
    url: 'https://www.sofiahistorymuseum.bg/bg/obekti/grobniza-knjz-batenberg',
  },
  'boyana-church': {
    hours: ['Влизането е на 15-минутни интервали от 09:00. Графикът отделя часове за индивидуални посетители и организирани групи.', 'Admission is in 15-minute slots from 09:00. The timetable separates individual visitors and organised groups.', '09:00 起每 15 分钟一档，散客与团队使用不同批次。'],
    tickets: ['Индивидуален билет 10 €. Организираните групи влизат с потвърдена резервация.', 'Individual tickets are €10. Organised groups need a confirmed reservation.', '个人标准票 10 欧元。组织团队须提前取得预约确认。'],
    url: 'https://boyanachurch.info/en/visitors-information-en/',
  },
  'national-natural-history-museum': {
    hours: ['Всеки ден 10:00–18:00, последен вход 17:30. На 24 и 31 декември 10:00–13:00.', 'Daily 10:00–18:00, last admission 17:30. On 24 and 31 December, 10:00–13:00.', '每天 10:00–18:00，17:30 停止入场。12 月 24 日及 31 日缩短为 10:00–13:00。'],
    tickets: ['Възрастни 6,50 €, учащи и пенсионери 3,50 €, деца от 3 до 6 г. 2,50 €.', 'Adults €6.50, students and retirees €3.50, children aged 3–6 €2.50.', '成人 6.50 欧元，学生及退休人士 3.50 欧元，3–6 岁儿童 2.50 欧元。'],
    url: 'https://www.nmnhs.com/website-help-en.html',
  },
  'national-military-history-museum': {
    hours: ['Ср–нд 10:00–18:00, касата затваря в 17:00.', 'Wed–Sun 10:00–18:00, ticket office closes at 17:00.', '周三至周日 10:00–18:00，17:00 停止售票。'],
    tickets: ['Възрастни 5,11 €. В последната сряда на месеца входът е свободен.', 'Adults €5.11. Admission is free on the last Wednesday of each month.', '成人 5.11 欧元；每月最后一个周三免费。'],
    url: 'https://militarymuseum.bg/en/visit/',
  },
  'national-history-museum': {
    hours: ['Всеки ден: окт–март 09:30–18:00, апр–септ 09:30–19:00. Касата затваря 45 минути по-рано.', 'Daily: Oct–Mar 09:30–18:00, Apr–Sep 09:30–19:00. The ticket office closes 45 minutes earlier.', '每天开放：10 月至次年 3 月 09:30–18:00，4–9 月 09:30–19:00，售票提前 45 分钟结束。'],
    tickets: ['Индивидуален билет 9 €, ученици и студенти 2 €, пенсионери и посетители над 65 г. 3 €.', 'Individual ticket €9, school and university students €2, pensioners and visitors over 65 €3.', '个人标准票 9 欧元，学生 2 欧元，退休人士和 65 岁以上游客 3 欧元。'],
    url: 'https://historymuseum.org/prices-and-working-time/',
  },
  'national-polytechnic-museum': {
    hours: ['Вижте работния календар на музея, преди да тръгнете към ул. „Опълченска“.', 'Use the museum’s visitor calendar before heading to Opalchenska Street.', '出发去奥帕尔琴斯卡街前，先看科技博物馆当天的开放安排。'],
    tickets: ['За експозицията се купува билет. Музеят публикува отделна тарифа за посещения и услуги.', 'The exhibition requires a ticket. The museum publishes its admission and service tariffs separately.', '展厅需购票，普通参观与讲解等服务按馆方价目表分别计费。'],
    url: 'https://polytechnic-museum.com/ceni-i-pravila/',
  },
  'kvadrat-500': {
    hours: galleryHours,
    tickets: ['Основна експозиция 10 €, четвъртък 2 €. Имерсивната изложба е с отделен билет.', 'Main collection €10, Thursdays €2. The immersive exhibition is separately ticketed.', '常设展标准票 10 欧元，周四 2 欧元；沉浸式展览另行购票。'],
    url: 'https://nationalgallery.bg/visiting/kvadrat-500/',
  },
  'sofia-arsenal': {
    hours: galleryHours,
    tickets: ['Стандартен билет 4 €, в четвъртък 2 €.', 'Standard ticket €4, Thursdays €2.', '标准票 4 欧元，周四 2 欧元。'],
    url: 'https://nationalgallery.bg/visiting/sofia-arsenal-museum-of-contemporary-art/',
  },
  'sofia-city-art-gallery': {
    hours: ['Вт–съб 10:00–19:00, нд 11:00–18:00. Билети до 30 минути преди затваряне.', 'Tue–Sat 10:00–19:00, Sun 11:00–18:00. Ticket sales end 30 minutes before closing.', '周二至周六 10:00–19:00，周日 11:00–18:00，闭馆前 30 分钟停止售票。'],
    tickets: ['Възрастни 4 €, семеен билет 7,50 €. Вторият и четвъртият четвъртък от месеца са безплатни.', 'Adults €4, family ticket €7.50. Admission is free on the second and fourth Thursdays of each month.', '成人 4 欧元，家庭票 7.50 欧元；每月第二和第四个周四免费。'],
    url: 'https://sghg.bg/en/contacts/',
  },
  'vaska-emanuilova-gallery': {
    hours: ['Вт–съб 10:00–19:00, нд 11:00–18:00. Понеделник е почивен ден.', 'Tue–Sat 10:00–19:00, Sun 11:00–18:00. Closed Mondays.', '周二至周六 10:00–19:00，周日 11:00–18:00，周一闭馆。'],
    tickets: ['Вход свободен.', 'Free admission.', '免费入场。'],
    url: 'https://veg.sghg.bg/contacts/',
  },
  'university-botanical-garden': {
    hours: ['Ср–пет 09:00–17:00, съб–нд 09:00–18:00. Понеделник и вторник е затворено.', 'Wed–Fri 09:00–17:00, Sat–Sun 09:00–18:00. Closed Monday and Tuesday.', '周三至周五 09:00–17:00，周六、周日 09:00–18:00，周一及周二关闭。'],
    tickets: ['Възрастни 3,07 €, учащи и пенсионери 1,53 €. Касата затваря половин час по-рано.', 'Adults €3.07, students and retirees €1.53. Ticket sales end 30 minutes before closing.', '成人 3.07 欧元，学生及退休人士 1.53 欧元；闭园前 30 分钟停止售票。'],
    url: 'https://www.ubg-bg.com/en-services-ubg-sofia.html',
  },
};
