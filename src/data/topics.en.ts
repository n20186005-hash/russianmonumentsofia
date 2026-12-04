import type { TopicContent } from '@/lib/topics';

export const topicsEn: Record<string, TopicContent> = {
  // ───────────────────────── 1. history ─────────────────────────
  history: {
    title: 'History of the Russian Monument in Sofia',
    metaTitle: 'History of the Russian Monument Sofia – building and unveiling',
    metaDescription:
      'How the Russian Monument in Sofia was built: fundraising, unveiling on 29 June 1882, and a timeline of events.',
    intro:
      'The Russian Monument in Sofia was unveiled on 29 June 1882 and was the first monument raised in the city after the Liberation. It honours the Russian soldiers who fell during the Russo-Turkish War (1877–1878).',
    sections: [
      {
        id: 'fundraising',
        heading: 'Fundraising and concept',
        body:
          'Funds for the monument were collected through donations from the Russian public after the war. The idea was to honour the fallen, not to celebrate any single person or victory.',
      },
      {
        id: 'unveiling',
        heading: 'Unveiling on 29 June 1882',
        body:
          'The monument was solemnly unveiled on 29 June 1882 at the crossroads that is today Ploshtad Ruski Pametnik. It was the first monument in the new Bulgarian capital.',
      },
      {
        id: 'authorship',
        heading: 'Authorship — an open question',
        body:
          'Official documents leave the project’s authorship unclear. Historians often mention architect Vokar and academician V. I. Sherwood, but no attribution is firmly confirmed.',
      },
    ],
    faq: [
      { question: 'When was the Russian Monument unveiled?', answer: 'It was unveiled on 29 June 1882, just four years after the Liberation of Bulgaria.' },
      { question: 'Why was the Russian Monument built?', answer: 'It was raised in memory of the Russian soldiers who died in the Russo-Turkish War (1877–1878), which led to Bulgaria’s Liberation.' },
      { question: 'Who designed the monument?', answer: 'Authorship is not documented. Some sources attribute the project to architect Vokar or academician V. I. Sherwood.' },
    ],
    related: ['inscriptions', 'architecture', 'russian-monument-square', 'history/russo-turkish-war', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 2. inscriptions ─────────────────────────
  inscriptions: {
    title: 'The Inscriptions of the Russian Monument',
    metaTitle: 'Russian Monument inscriptions – text, translation and meaning',
    metaDescription:
      'What is written on the Russian Monument: the original text, English translation, the Russian coat of arms and historical context.',
    intro:
      'The sides of the monument carry inscriptions in Russian. They carry both religious and historical meaning connected to the 1877–1878 war.',
    sections: [
      {
        id: 'west',
        heading: 'The western inscription',
        body:
          'On the western side is engraved the text “Не нам, не нам, а имени Твоему” (“Not to us, not to us, but to Your name”) with the years 1877–1878 — words from Orthodox tradition.',
      },
      {
        id: 'east',
        heading: 'The eastern relief and coat of arms',
        body:
          'The eastern side bears a stone relief with the coat of arms of the Russian Empire and the Cross of St. George — a Russian military decoration for valour.',
      },
      {
        id: 'language',
        heading: 'Why they are in Russian',
        body:
          'All inscriptions on the monument are in Russian, since it was raised by Russian initiative and honours the Russian Army.',
      },
    ],
    faq: [
      { question: 'What is written on the Russian Monument?', answer: 'The west side reads “Not to us, not to us, but to Your name” with the years 1877–1878; the east side shows the Russian coat of arms and the Cross of St. George.' },
      { question: 'In what language are the inscriptions?', answer: 'All inscriptions are in Russian, because the monument commemorates the Russian Army.' },
      { question: 'What does “Not to us, not to us” mean?', answer: 'It is a quote from Orthodox tradition meaning “not to us, but to Your name” — an expression of humility and gratitude.' },
    ],
    related: ['history', 'architecture', 'russian-monument-square'],
  },

  // ───────────────────────── 3. architecture ─────────────────────────
  architecture: {
    title: 'Architecture and Design of the Russian Monument',
    metaTitle: 'Russian Monument architecture – form, materials, authors',
    metaDescription:
      'The form, materials and base of the Russian Monument in Sofia, and the dispute over its creators.',
    intro:
      'The Russian Monument is a truncated four-sided pyramid (obelisk) raised on a three-tier base. The design is austere and laconic, with clear sculptural accents.',
    sections: [
      {
        id: 'form',
        heading: 'Form and silhouette',
        body:
          'The monument is built as a truncated pyramid on a three-tier stone base. The silhouette is strict and vertical, easy to recognise from afar.',
      },
      {
        id: 'materials',
        heading: 'Materials',
        body:
          'The main materials are stone and bronze, including bronze details and reliefs. The surfaces have survived thanks to several restorations.',
      },
      {
        id: 'authors',
        heading: 'The authorship dispute',
        body:
          'As with its history, the authorship of the architectural project remains unconfirmed. The names of architect Vokar and academician V. I. Sherwood are often mentioned.',
      },
    ],
    faq: [
      { question: 'What is the Russian Monument made of?', answer: 'It is built of stone and bronze, with a three-tier base and bronze reliefs and details.' },
      { question: 'What is the shape of the monument?', answer: 'It is a truncated four-sided pyramid (obelisk) raised on a three-tier base.' },
      { question: 'Who was the architect?', answer: 'Authorship is not documented; it is attributed to architect Vokar or academician V. I. Sherwood.' },
    ],
    related: ['history', 'inscriptions', 'russian-monument-square'],
  },

  // ───────────────────────── 4. russian-monument-square ─────────────────────────
  'russian-monument-square': {
    title: 'Russian Monument Square in Sofia',
    metaTitle: 'Russian Monument Square Sofia – monument, square and district',
    metaDescription:
      'The difference between the Russian Monument and Russian Monument Square: the monument itself, the surrounding junction and the city context.',
    intro:
      'The Russian Monument and Russian Monument Square point to the same well-known spot in the heart of Sofia, but from two angles: the monument is the stone pyramid, and the square is the public space around it.',
    sections: [
      {
        id: 'monument',
        heading: 'The monument itself',
        body:
          'The monument is the historic structure from 1882, raised in honour of the Russo-Turkish War. It is the central object of the square.',
      },
      {
        id: 'square',
        heading: 'The junction and square',
        body:
          'Russian Monument Square is the circular junction and public space around the monument, where blvd. “Makedonia”, blvd. “Gen. M. Skobelev” and blvd. “Gen. E. Totleben” meet.',
      },
      {
        id: 'district',
        heading: 'Part of the city centre',
        body:
          'Today the square is perceived as part of central Sofia and is an important transport hub connecting the central neighbourhoods with the southern parts of the city.',
      },
    ],
    faq: [
      { question: 'Where is Russian Monument Square?', answer: 'At the junction of blvd. “Makedonia”, blvd. “Gen. M. Skobelev” and blvd. “Gen. E. Totleben” in Sofia Centre.' },
      { question: 'Are the monument and the square the same?', answer: 'They refer to the same place from two angles: the monument is the structure, the square is the public space around it.' },
      { question: 'Which boulevards cross the square?', answer: 'Blvd. “Makedonia”, blvd. “Gen. M. Skobelev” and blvd. “Gen. E. Totleben”.' },
    ],
    related: ['history', 'map', 'transport', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 5. map ─────────────────────────
  map: {
    title: 'Map and Exact Location of the Russian Monument',
    metaTitle: 'Russian Monument Sofia map – coordinates and address',
    metaDescription:
      'Exact coordinates, address and junction of the Russian Monument in Sofia, plus where to enter on foot.',
    intro:
      'The Russian Monument stands at the circular junction of Ploshtad Ruski Pametnik in Sofia Centre. Below are the coordinates and recommended pedestrian entrances.',
    sections: [
      {
        id: 'coords',
        heading: 'Coordinates and address',
        body:
          'The coordinates are approximately 42.6923° N, 23.3104° E. The address is blvd. “Makedonia” 51, 1606 Sofia, at the junction with the Skobelev and Totleben boulevards.',
      },
      {
        id: 'junction',
        heading: 'The junction',
        body:
          'The monument stands in the centre of a busy roundabout. Crossing is via underpasses and pedestrian crossings — always watch for traffic.',
      },
      {
        id: 'entrances',
        heading: 'Pedestrian entrances',
        body:
          'The most convenient approach is along the sidewalk of blvd. “Makedonia”. From the central pedestrian zone and Vitosha Boulevard it is about a 15–20 minute walk.',
      },
    ],
    faq: [
      { question: 'What is the exact address of the Russian Monument?', answer: 'Blvd. “Makedonia” 51, 1606 Sofia, Bulgaria, at Ploshtad Ruski Pametnik.' },
      { question: 'What are the coordinates?', answer: 'Approximately 42.6923° north latitude and 23.3104° east longitude.' },
      { question: 'Where is it easiest to enter on foot?', answer: 'Along the sidewalk of blvd. “Makedonia”; from the centre it is about a 15–20 minute walk.' },
    ],
    related: ['transport', 'russian-monument-square', 'accessibility', 'metro'],
  },

  // ───────────────────────── 6. transport ─────────────────────────
  transport: {
    title: 'How to Get to the Russian Monument',
    metaTitle: 'Transport to the Russian Monument – public, walking and taxi',
    metaDescription:
      'Comparison of transport options to the Russian Monument: tram, bus, metro, walking and taxi.',
    intro:
      'The Russian Monument is easy to reach by public transport, on foot or by taxi. Below are the advantages of each option so you can choose the most convenient.',
    sections: [
      {
        id: 'public',
        heading: 'Public transport',
        body:
          'Trams 4, 5 and 15 stop at “pl. Ruski Pametnik”. Bus lines and trolleybuses also stop along blvd. “Makedonia” nearby.',
      },
      {
        id: 'walking',
        heading: 'Walking',
        body:
          'From the Alexander Nevsky Cathedral it is about a 20–25 minute walk, and from the central pedestrian zone and Vitosha Boulevard about 15–20 minutes.',
      },
      {
        id: 'taxi',
        heading: 'Taxi and ride-sharing',
        body:
          'Taxis and ride-sharing services are readily available in Sofia. Check the route in advance, as the square is a busy junction.',
      },
    ],
    faq: [
      { question: 'Which tram goes to the Russian Monument?', answer: 'Trams 4, 5 and 15 stop at “pl. Ruski Pametnik” right on the square.' },
      { question: 'How far on foot from the centre?', answer: 'From the central pedestrian zone and Vitosha Boulevard it is about a 15–20 minute walk.' },
      { question: 'Is there parking nearby?', answer: 'There is on-street paid parking on surrounding streets; see the parking page for details.' },
    ],
    related: ['metro', 'map', 'from-sofia-airport', 'parking', 'accessibility'],
  },

  // ───────────────────────── 7. metro ─────────────────────────
  metro: {
    title: 'Metro to the Russian Monument',
    metaTitle: 'Metro to the Russian Monument – stations and final walk',
    metaDescription:
      'Which metro stations are closest to the Russian Monument and how far the final walk to the square is.',
    intro:
      'The metro does not stop exactly at Ploshtad Ruski Pametnik, but several stations are within walking distance. Below are the most convenient options.',
    sections: [
      {
        id: 'lines',
        heading: 'Metro lines',
        body:
          'Sofia Metro Line 3 runs through the central part of the city. The nearest stations to the monument are about a 10–15 minute walk away.',
      },
      {
        id: 'last-walk',
        heading: 'The final walking segment',
        body:
          'After the metro, follow signs to blvd. “Makedonia” and walk along the sidewalk toward the square. Use the pedestrian crossings.',
      },
      {
        id: 'combine',
        heading: 'Combine with a tram',
        body:
          'For a shorter walk, you can leave the metro and take tram 4, 5 or 15 to the square stop.',
      },
    ],
    faq: [
      { question: 'Is there a metro station at the Russian Monument?', answer: 'Not directly on the square; the nearest Line 3 stations are about a 10–15 minute walk away.' },
      { question: 'How far on foot from the metro?', answer: 'About a 10–15 minute walk along the sidewalk of blvd. “Makedonia”.' },
      { question: 'Can I combine metro and tram?', answer: 'Yes — from the metro take tram 4, 5 or 15 to “pl. Ruski Pametnik”.' },
    ],
    related: ['transport', 'map', 'from-sofia-airport'],
  },

  // ───────────────────────── 8. from-sofia-airport ─────────────────────────
  'from-sofia-airport': {
    title: 'From Sofia Airport to the Russian Monument',
    metaTitle: 'Sofia Airport to Russian Monument transport: metro and transfers',
    metaDescription:
      'How to get from Sofia Airport to the Russian Monument by metro, with a transfer and luggage tips.',
    intro:
      'From Sofia Airport to the Russian Monument the most common route is by metro. The journey requires one transfer but is direct and convenient.',
    sections: [
      {
        id: 'metro-line',
        heading: 'Metro Line 4 (airport line)',
        body:
          'From the airport take Metro M4 (the airport line) to “Serdike” station. There transfer to Line 2 or continue with a tram/bus toward the monument.',
      },
      {
        id: 'transfer',
        heading: 'Transfer at “Serdike”',
        body:
          'At “Serdike” you can continue with surface public transport (trams 4, 5, 15 or buses) toward Ploshtad Ruski Pametnik.',
      },
      {
        id: 'luggage',
        heading: 'Luggage tips',
        body:
          'The metro has stairs and escalators; with heavier luggage plan a little extra time for the transfer. A taxi is more direct but more expensive.',
      },
    ],
    faq: [
      { question: 'Metro from the airport to the monument?', answer: 'Yes: Metro M4 to “Serdike”, then transfer to tram 4, 5 or 15 toward Ploshtad Ruski Pametnik.' },
      { question: 'How many transfers are needed?', answer: 'One transfer — at “Serdike”, between the airport line and surface transport.' },
      { question: 'Is a taxi from the airport convenient?', answer: 'Yes, a taxi is more direct but more expensive; the metro is the economical choice.' },
    ],
    related: ['transport', 'metro', 'map'],
  },

  // ───────────────────────── 9. parking ─────────────────────────
  parking: {
    title: 'Parking near the Russian Monument',
    metaTitle: 'Russian Monument parking Sofia – zones and rules',
    metaDescription:
      'Where to park near the Russian Monument: on-street paid zones, rules and a link to the official check.',
    intro:
      'Around Ploshtad Ruski Pametnik there is mostly on-street paid parking. Spaces are limited and the area is busy, so public transport is often more convenient.',
    sections: [
      {
        id: 'street',
        heading: 'On-street paid parking',
        body:
          'Surrounding streets have blue and green paid zones. Parking is free on Sundays and outside paid hours.',
      },
      {
        id: 'availability',
        heading: 'Availability of spaces',
        body:
          'Free spaces are limited, especially during weekday hours. Arrive outside peak times if you travel by car.',
      },
      {
        id: 'official',
        heading: 'Official check',
        body:
          'Check the current zones, tariffs and hours on the official website of Sofia Municipality before you travel.',
      },
    ],
    faq: [
      { question: 'Is there free parking?', answer: 'On-street parking is free on Sundays and outside paid hours, depending on the zone.' },
      { question: 'Is it hard to find a space?', answer: 'Yes, spaces are limited on weekdays; public transport is the more reliable option.' },
      { question: 'Where do I check the tariffs?', answer: 'On the official Sofia Municipality site (sofia.bg) for current zones and hours.' },
    ],
    related: ['transport', 'map', 'accessibility'],
  },

  // ───────────────────────── 10. accessibility ─────────────────────────
  accessibility: {
    title: 'Accessibility of Visiting the Russian Monument',
    metaTitle: 'Russian Monument accessibility – pavements, crossing, routes',
    metaDescription:
      'How to visit the Russian Monument with reduced mobility: pavements, crossing and recommended approach.',
    intro:
      'The Russian Monument is an open-air attraction on a public square and is accessible from the surrounding sidewalks. Some crossings may be uneven.',
    sections: [
      {
        id: 'surfaces',
        heading: 'Pavements and surfaces',
        body:
          'The square is an open space with sidewalks along the boulevards. The surfaces around the junction are uneven in places.',
      },
      {
        id: 'crossing',
        heading: 'Crossing',
        body:
          'The junction is busy; use the underpasses and pedestrian crossings. A companion may be useful during peak hours.',
      },
      {
        id: 'approach',
        heading: 'Recommended approach',
        body:
          'For visitors with reduced mobility we recommend approaching from the main sidewalk of blvd. “Makedonia”, where the pavement is most even.',
      },
    ],
    faq: [
      { question: 'Is the Russian Monument wheelchair accessible?', answer: 'Yes, as an open square with sidewalks; the approach from blvd. “Makedonia” is the most even.' },
      { question: 'Are there stairs to the monument?', answer: 'There are no stairs to the monument itself, but the junction crossing requires attention to traffic.' },
      { question: 'Where is the easiest crossing?', answer: 'At the pedestrian crossings and underpasses around blvd. “Makedonia”.' },
    ],
    related: ['map', 'transport', 'parking'],
  },

  // ───────────────────────── 11. nearby/tsar-liberator-monument ─────────────────────────
  'nearby/tsar-liberator-monument': {
    title: 'Monument to the Tsar Liberator',
    metaTitle: 'Tsar Liberator Monument – history and difference from the Russian',
    metaDescription:
      'The Tsar Liberator Monument in Sofia: history, author and how it differs from the Russian Monument.',
    intro:
      'The Monument to the Tsar Liberator is one of Sofia’s most recognisable monuments, raised in honour of Emperor Alexander II. It differs from the Russian Monument in both scale and concept.',
    sections: [
      {
        id: 'history',
        heading: 'History and author',
        body:
          'The monument was unveiled in 1907 after a design by Italian sculptor Arnoldo Zocchi. It is dedicated to the Russian emperor Alexander II, the “Tsar Liberator” of Bulgaria.',
      },
      {
        id: 'location',
        heading: 'Location',
        body:
          'It stands on blvd. “Tsar Osvoboditel”, about 2 km north of the Russian Monument — a pleasant walk or tram ride through the centre.',
      },
      {
        id: 'difference',
        heading: 'Difference from the Russian Monument',
        body:
          'The Russian Monument marks the specific Russo-Turkish War (1877–1878), while the Tsar Liberator Monument is dedicated to the person of Alexander II and is larger in scale.',
      },
    ],
    faq: [
      { question: 'Who was the Tsar Liberator?', answer: 'Emperor Alexander II of Russia, whose reign is associated with the Liberation of Bulgaria in 1878.' },
      { question: 'How far from the Russian Monument?', answer: 'About 2 km north, or roughly a 25-minute walk through the centre.' },
      { question: 'Who was the author?', answer: 'Italian sculptor Arnoldo Zocchi; unveiled in 1907.' },
    ],
    related: ['history', 'russian-monument-square', 'nearby/unknown-soldier-monument', 'routes/liberation-memorials'],
  },

  // ───────────────────────── 12. nearby/doctors-monument ─────────────────────────
  'nearby/doctors-monument': {
    title: 'Monument to the Doctors',
    metaTitle: 'Monument to the Doctors – medical personnel and memory',
    metaDescription:
      'The Monument to the Doctors in Sofia: the role of medical personnel during the wars and how to visit.',
    intro:
      'The Monument to the Doctors honours the contribution of medical personnel who died caring for the wounded during the wars. It complements the theme of memory around the Russian Monument.',
    sections: [
      {
        id: 'meaning',
        heading: 'Meaning',
        body:
          'The monument honours doctors and medics who lost their lives in the line of duty. It recalls the humane side of war.',
      },
      {
        id: 'context',
        heading: 'Historical context',
        body:
          'Medical personnel are part of Bulgaria’s military history; the monument is among several memorials dedicated to their service.',
      },
      {
        id: 'visit',
        heading: 'How to visit',
        body:
          'The monument is in central Sofia and combines easily with a tour of the other liberation memorials.',
      },
    ],
    faq: [
      { question: 'To whom is the Monument to the Doctors dedicated?', answer: 'To doctors and medics who died caring for the wounded during the wars.' },
      { question: 'Where is it located?', answer: 'In central Sofia; it combines easily with other memorials.' },
      { question: 'Is it connected to the Russian Monument?', answer: 'It shares the war-and-memory theme, but is a separate monument with a different focus.' },
    ],
    related: ['history', 'routes/liberation-memorials', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 13. nearby/unknown-soldier-monument ─────────────────────────
  'nearby/unknown-soldier-monument': {
    title: 'Monument to the Unknown Soldier',
    metaTitle: 'Unknown Soldier Monument Sofia – location and ritual',
    metaDescription:
      'Where the Unknown Soldier Monument in Sofia is, what it symbolises and how to visit it respectfully.',
    intro:
      'The Monument to the Unknown Soldier honours the memory of those who fell whose names remain unknown. It is among Sofia’s central memorials and a place for official ceremonies.',
    sections: [
      {
        id: 'location',
        heading: 'Location',
        body:
          'The monument stands beside Saint Sofia Basilica on Oborishte Street, a short walk from Alexander Nevsky Cathedral.',
      },
      {
        id: 'symbol',
        heading: 'Symbolism',
        body:
          'It symbolises respect for all unknown soldiers who died for the country. An eternal flame is often lit before it on official dates.',
      },
      {
        id: 'etiquette',
        heading: 'Visiting with respect',
        body:
          'This is a place of quiet remembrance. Keep silent, do not climb on the monument and respect any ceremonies taking place.',
      },
    ],
    faq: [
      { question: 'Where is the Unknown Soldier Monument?', answer: 'In central Sofia, near the Alexander Nevsky Cathedral.' },
      { question: 'What does it symbolise?', answer: 'Respect for the unknown-by-name soldiers who died for the country.' },
      { question: 'Is there an eternal flame?', answer: 'On official dates wreaths are often laid; the presence of an eternal flame depends on the event.' },
    ],
    related: ['nearby/tsar-liberator-monument', 'history', 'routes/liberation-memorials', 'nearby/alexander-nevsky-cathedral'],
  },

  // ───────────────────────── 14. nearby/alexander-nevsky-cathedral ─────────────────────────
  'nearby/alexander-nevsky-cathedral': {
    title: 'Alexander Nevsky Cathedral',
    metaTitle: 'Alexander Nevsky Cathedral Sofia – history and visit',
    metaDescription:
      'The Alexander Nevsky Cathedral in Sofia: history, architecture and how it connects to the Russian Monument.',
    intro:
      'The Alexander Nevsky Cathedral is one of the symbols of Sofia and the largest Orthodox church in the Balkans. It was built in memory of those who fell in the Russo-Turkish War.',
    sections: [
      {
        id: 'history',
        heading: 'History',
        body:
          'The cathedral was built in the late 19th and early 20th centuries as a thanksgiving church for the Liberation of Bulgaria. It was consecrated in 1924.',
      },
      {
        id: 'architecture',
        heading: 'Architecture',
        body:
          'The church is in Neo-Byzantine style with gilded domes and a spacious interior of mosaics and icons. The bell tower offers a city panorama.',
      },
      {
        id: 'connection',
        heading: 'Connection to the Russian Monument',
        body:
          'Both sites mark the Russo-Turkish War (1877–1878). The cathedral is about a 20–25 minute walk north of the monument.',
      },
    ],
    faq: [
      { question: 'Why was the cathedral built?', answer: 'As a thanksgiving church for those who fell in the Russo-Turkish War and in memory of the Liberation.' },
      { question: 'How far from the Russian Monument?', answer: 'About a 20–25 minute walk north, in central Sofia.' },
      { question: 'Is there an entrance fee?', answer: 'The cathedral is free to visit. The Museum of Christian Art in the crypt sells separate tickets.' },
    ],
    related: ['nearby/saint-sofia-church', 'nearby/saint-george-rotunda', 'routes/historic-churches', 'nearby/unknown-soldier-monument'],
  },

  // ───────────────────────── 15. nearby/saint-sofia-church ─────────────────────────
  'nearby/saint-sofia-church': {
    title: 'St. Sofia Church',
    metaTitle: 'St. Sofia Church – history, crypt and visit',
    metaDescription:
      'St. Sofia Church: early-Christian history, archaeological crypt and how to visit from the Russian Monument.',
    intro:
      'St. Sofia Church is among the oldest in Sofia and gave the city its name. Beneath it lies an excavated early-Christian crypt.',
    sections: [
      {
        id: 'history',
        heading: 'History',
        body:
          'A Christian church has stood here since the 4th century. The present building is from the 5th–6th centuries and is among the most valuable early-Christian monuments in the city.',
      },
      {
        id: 'crypt',
        heading: 'Archaeological crypt',
        body:
          'Beneath the church early tombs and foundations have been excavated. The crypt is museum-presented and can be visited.',
      },
      {
        id: 'visit',
        heading: 'Visit from the monument',
        body:
          'The church is about a 10-minute walk south of the Russian Monument, near the Alexander Nevsky Cathedral.',
      },
    ],
    faq: [
      { question: 'Why is Sofia called that?', answer: 'The city’s name comes from St. Sofia Church, one of the oldest in the region.' },
      { question: 'Is there a crypt?', answer: 'Yes, an excavated early-Christian crypt with tombs is accessible during a visit.' },
      { question: 'How far from the Russian Monument?', answer: 'About a 10-minute walk south, near the Alexander Nevsky Cathedral.' },
    ],
    related: ['nearby/alexander-nevsky-cathedral', 'nearby/saint-george-rotunda', 'nearby/ancient-serdica', 'routes/historic-churches'],
  },

  // ───────────────────────── 16. nearby/saint-george-rotunda ─────────────────────────
  'nearby/saint-george-rotunda': {
    title: 'St. George Rotunda',
    metaTitle: 'St. George Rotunda Sofia – Roman heritage and frescoes',
    metaDescription:
      'The St. George Rotunda in Sofia: Roman origin, early frescoes and how to visit.',
    intro:
      'The St. George Rotunda is among the oldest preserved buildings in Sofia, built in the Roman era and rebuilt through the centuries.',
    sections: [
      {
        id: 'roman',
        heading: 'Roman origin',
        body:
          'The building dates from the 4th century, from the time of the Roman city of Serdica. It was originally part of public or palace structures.',
      },
      {
        id: 'frescoes',
        heading: 'Early frescoes',
        body:
          'The interior preserves layers of frescoes from different eras — from early-Christian to later. They tell the building’s story.',
      },
      {
        id: 'visit',
        heading: 'Visit',
        body:
          'The rotunda is in the centre, near the Presidency and St. Sofia Church. It fits easily into a Roman tour of the city.',
      },
    ],
    faq: [
      { question: 'How old is the rotunda?', answer: 'It dates from the 4th century, from the Roman era of Serdica.' },
      { question: 'Where is it located?', answer: 'In the centre of Sofia, near the Presidency and St. Sofia Church.' },
      { question: 'Are there frescoes?', answer: 'Yes, preserved layers of frescoes from different historical periods.' },
    ],
    related: ['nearby/saint-sofia-church', 'nearby/ancient-serdica', 'routes/roman-sofia', 'routes/historic-churches'],
  },

  // ───────────────────────── 17. nearby/saint-nedelya-church ─────────────────────────
  'nearby/saint-nedelya-church': {
    title: 'St. Nedelya Church',
    metaTitle: 'St. Nedelya Church Sofia – history and significance',
    metaDescription:
      'St. Nedelya Church in Sofia: its role in the city’s history and how to visit.',
    intro:
      'St. Nedelya Church is an important temple in central Sofia with a long history and great significance for city life.',
    sections: [
      {
        id: 'history',
        heading: 'History',
        body:
          'The church is mentioned as far back as the Middle Ages and has been rebuilt many times. The present building is from the early 20th century.',
      },
      {
        id: 'role',
        heading: 'Role in the city',
        body:
          'The church is among the central Orthodox temples of Sofia and a place for important civic and national events.',
      },
      {
        id: 'visit',
        heading: 'Visit',
        body:
          'It is in the central part, near other landmarks, and combines easily with a walking tour of the churches.',
      },
    ],
    faq: [
      { question: 'Where is St. Nedelya Church?', answer: 'In the central part of Sofia, near other central landmarks.' },
      { question: 'How old is it?', answer: 'Mentioned since the Middle Ages; the present building is from the early 20th century.' },
      { question: 'Is it good for a church tour?', answer: 'Yes, it fits easily into a walking route of the central temples.' },
    ],
    related: ['routes/historic-churches', 'nearby/saint-sofia-church', 'nearby/palace-of-justice'],
  },

  // ───────────────────────── 18. nearby/ancient-serdica ─────────────────────────
  'nearby/ancient-serdica': {
    title: 'Ancient Serdica',
    metaTitle: 'Ancient Serdica – remains, route and entrance',
    metaDescription:
      'What to see of Ancient Serdica in Sofia: excavated streets, fortress walls and how to walk it.',
    intro:
      'Ancient Serdica is the Roman city upon whose remains modern Sofia grew. In the centre, streets, buildings and fortress walls have been excavated.',
    sections: [
      {
        id: 'remains',
        heading: 'What is preserved',
        body:
          'In the centre are visible sections of Roman streets, houses and fortress walls. Some are museum-presented and open to visitors.',
      },
      {
        id: 'route',
        heading: 'Viewing route',
        body:
          'The excavated sectors are scattered around the central area. It is best to walk them, starting from Independence Square.',
      },
      {
        id: 'entry',
        heading: 'Entrance',
        body:
          'Start in the free public area below Independence Square. Continue to the ticketed archaeological exhibition on Maria Luiza Boulevard for the excavated objects.',
      },
    ],
    faq: [
      { question: 'What is Ancient Serdica?', answer: 'The Roman city upon whose remains Sofia was built.' },
      { question: 'Where are the remains visible?', answer: 'In the central area — around Independence Square and Serdike metro station.' },
      { question: 'Is there an entrance fee?', answer: 'The public passage below Independence Square is free. The archaeological exhibition requires a ticket.' },
    ],
    related: ['nearby/saint-george-rotunda', 'routes/roman-sofia', 'nearby/archaeological-museum', 'nearby/sofia-history-museum'],
  },

  // ───────────────────────── 19. nearby/sofia-history-museum ─────────────────────────
  'nearby/sofia-history-museum': {
    title: 'Sofia History Museum',
    metaTitle: 'Sofia History Museum – exhibition and visit',
    metaDescription:
      'The Sofia History Museum: what it shows about the city’s development and how to visit.',
    intro:
      'The Sofia History Museum tells the story of the city from antiquity to the present. It is a good starting point for understanding Sofia’s development.',
    sections: [
      {
        id: 'exhibits',
        heading: 'Exhibition',
        body:
          'The museum presents archaeological finds, objects from the Ottoman period and modern city history, including its development as a capital.',
      },
      {
        id: 'branches',
        heading: 'Branches',
        body:
          'The museum has several branches with different collections. For the permanent city history exhibition, go to the former bathhouse at 1 Banski Square.',
      },
      {
        id: 'visit',
        heading: 'Visit',
        body:
          'The museum is in the central part and combines easily with a tour of Ancient Serdica and other museums.',
      },
    ],
    faq: [
      { question: 'What does the museum present?', answer: 'The history of Sofia from antiquity to today — archaeology, Ottoman period and modern history.' },
      { question: 'Does it have branches?', answer: 'Yes, the institution has several branches with different focuses.' },
      { question: 'Where is it located?', answer: 'In the central part of Sofia, near other museums and Ancient Serdica.' },
    ],
    related: ['nearby/ancient-serdica', 'nearby/archaeological-museum', 'routes/rainy-day-museums'],
  },

  // ───────────────────────── 20. nearby/archaeological-museum ─────────────────────────
  'nearby/archaeological-museum': {
    title: 'National Archaeological Museum',
    metaTitle: 'Archaeological Museum Sofia – exhibition and visit',
    metaDescription:
      'The National Archaeological Museum in Sofia: main exhibition themes and how to visit.',
    intro:
      'The National Archaeological Museum is among the oldest museums in Bulgaria and holds a rich collection of ancient and medieval finds.',
    sections: [
      {
        id: 'exhibits',
        heading: 'Exhibition',
        body:
          'The collections span prehistory, antiquity and the Middle Ages — gold, coins, sculpture and inscriptions from the territory of modern Bulgaria.',
      },
      {
        id: 'building',
        heading: 'Building',
        body:
          'The museum is housed in the former Grand Mosque (Kurshumlu Mosque) in central Sofia.',
      },
      {
        id: 'visit',
        heading: 'Visit',
        body:
          'It is in the centre, near Independence Square. It combines well with other museums on a rainy day.',
      },
    ],
    faq: [
      { question: 'What is in the archaeological museum?', answer: 'Prehistory, antiquity and the Middle Ages — finds, coins, sculpture and inscriptions.' },
      { question: 'Where is the building?', answer: 'In the former Grand Mosque in central Sofia, by Independence Square.' },
      { question: 'Is it good for a rainy day?', answer: 'Yes, together with other central museums it is a good choice for a rainy day.' },
    ],
    related: ['nearby/sofia-history-museum', 'nearby/ancient-serdica', 'routes/rainy-day-museums'],
  },

  // ───────────────────────── 21. nearby/palace-of-justice ─────────────────────────
  'nearby/palace-of-justice': {
    title: 'Palace of Justice',
    metaTitle: 'Palace of Justice Sofia – architecture and meeting point',
    metaDescription:
      'The Palace of Justice in Sofia: architecture, history and why it is a convenient walking meeting point.',
    intro:
      'The Palace of Justice is a representative building in central Sofia with a distinctive mass and clock tower. It is an easy meeting point for walking tours.',
    sections: [
      {
        id: 'architecture',
        heading: 'Architecture',
        body:
          'The building is in Neoclassical style with a massive facade and a clock tower. It was built in the early 20th century.',
      },
      {
        id: 'role',
        heading: 'Role',
        body:
          'It houses judicial institutions and is one of the recognisable silhouettes of central Sofia.',
      },
      {
        id: 'meeting',
        heading: 'Meeting point',
        body:
          'Thanks to its central location and recognisable tower, the palace is a convenient starting point for walking routes.',
      },
    ],
    faq: [
      { question: 'Where is the Palace of Justice?', answer: 'In the central part of Sofia, with a distinctive clock tower.' },
      { question: 'Can you visit inside?', answer: 'The building is an active judicial institution; visitors focus on the exterior architecture.' },
      { question: 'Why is it a good meeting point?', answer: 'Central, easy to recognise and close to other landmarks.' },
    ],
    related: ['nearby/saint-nedelya-church', 'routes/historic-centre', 'routes/monument-to-vitosha'],
  },

  // ───────────────────────── 22. nearby/five-corners ─────────────────────────
  'nearby/five-corners': {
    title: 'The Five Corners',
    metaTitle: 'Five Corners Sofia – district, streets and history',
    metaDescription:
      '“The Five Corners” in Sofia: what this district is, which streets meet and how it has changed.',
    intro:
      '"The Five Corners" is a known name for a junction and district in Sofia, connected to city life and the history of the street network.',
    sections: [
      {
        id: 'place',
        heading: 'The place',
        body:
          'The name refers to a junction where several streets meet. It is part of the everyday urban fabric of Sofia.',
      },
      {
        id: 'streets',
        heading: 'Streets and district',
        body:
          'The area is a densely built district with shops and a transport hub. The streets here reflect the historical development of the city.',
      },
      {
        id: 'change',
        heading: 'Change over time',
        body:
          'Like many Sofia districts, “The Five Corners” has changed over the decades along with the growth of the city.',
      },
    ],
    faq: [
      { question: 'Where are “The Five Corners”?', answer: 'In the central part of Sofia, at a junction of several streets.' },
      { question: 'Why is it called that?', answer: 'The name comes from the shape of the junction where several streets meet.' },
      { question: 'Is it close to the Russian Monument?', answer: 'It is in the centre and fits easily into a walking tour.' },
    ],
    related: ['history/skobelev-totleben', 'routes/historic-centre', 'russian-monument-square'],
  },

  // ───────────────────────── 23. history/russo-turkish-war ─────────────────────────
  'history/russo-turkish-war': {
    title: 'The Russo-Turkish War (1877–1878)',
    metaTitle: 'Russo-Turkish War 1877–1878 – causes and outcome',
    metaDescription:
      'The essentials you need to know about the Russo-Turkish War (1877–1878) to understand the Russian Monument.',
    intro:
      'The Russo-Turkish War (1877–1878) is the conflict that led to the Liberation of Bulgaria from Ottoman rule. The Russian Monument was raised precisely in its memory.',
    sections: [
      {
        id: 'causes',
        heading: 'Causes',
        body:
          'The war is part of a series of conflicts between Russia and the Ottoman Empire, with the fate of the Balkan peoples under Ottoman rule as a key factor.',
      },
      {
        id: 'course',
        heading: 'Course of the war',
        body:
          'The fighting included the crossing of the Danube, battles in the Balkan Mountains and an advance toward Sofia and Edirne. Many events are tied to present-day Bulgarian towns.',
      },
      {
        id: 'outcome',
        heading: 'Outcome and the Treaty of San Stefano',
        body:
          'The war ended in 1878 with the Treaty of San Stefano (3 March), which laid the foundations of the Third Bulgarian State.',
      },
    ],
    faq: [
      { question: 'When was the Russo-Turkish War?', answer: 'In 1877–1878; it ended with the Treaty of San Stefano on 3 March 1878.' },
      { question: 'Why is it important for Bulgaria?', answer: 'It led to the Liberation of Bulgaria from Ottoman rule.' },
      { question: 'Why is the Russian Monument linked to it?', answer: 'The monument was raised in memory of the Russian soldiers who died in that war.' },
    ],
    related: ['history', 'history/sofia-1878', 'history/russian-vs-soviet-monument', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 24. history/sofia-1878 ─────────────────────────
  'history/sofia-1878': {
    title: 'Sofia in 1878',
    metaTitle: 'Liberation of Sofia 1878 – events and places',
    metaDescription:
      'What happened in Sofia in 1878 at the Liberation and which places are connected to the event.',
    intro:
      'In 1878 Sofia was liberated from Ottoman rule and shortly after was chosen as the capital of the new Bulgarian state.',
    sections: [
      {
        id: 'liberation',
        heading: 'The Liberation',
        body:
          'The city was liberated in the course of the Russo-Turkish War. The events are marked at several spots in today’s centre.',
      },
      {
        id: 'capital',
        heading: 'Choice as capital',
        body:
          'After the Liberation Sofia was chosen as the capital, which changed the city’s character and importance irreversibly.',
      },
      {
        id: 'places',
        heading: 'Connected places',
        body:
          'The Russian Monument, the Tsar Liberator Monument and other memorials mark this period and are convenient for a tour.',
      },
    ],
    faq: [
      { question: 'When was Sofia liberated?', answer: 'In 1878, in the course of the Russo-Turkish War.' },
      { question: 'Why did Sofia become the capital?', answer: 'After the Liberation the city was chosen as the capital of the Third Bulgarian State.' },
      { question: 'Which places mark 1878?', answer: 'The Russian Monument, the Tsar Liberator Monument and other liberation memorials.' },
    ],
    related: ['history', 'history/russo-turkish-war', 'routes/liberation-memorials'],
  },

  // ───────────────────────── 25. history/russian-vs-soviet-monument ─────────────────────────
  'history/russian-vs-soviet-monument': {
    title: 'The Russian Monument and the Soviet Monument – the difference',
    metaTitle: 'Russian vs Soviet monument – difference and confusion',
    metaDescription:
      'Why the Russian Monument in Sofia is not “Soviet”: the difference in era, occasion and meaning.',
    intro:
      'The Russian Monument is often confused with the “Soviet Monument”. The two are from different eras and mark different events; this page clarifies the difference.',
    sections: [
      {
        id: 'russian',
        heading: 'The Russian Monument (1882)',
        body:
          'Raised in 1882 in memory of the Russian soldiers of the Russo-Turkish War (1877–1878) and the Liberation of Bulgaria.',
      },
      {
        id: 'soviet',
        heading: 'The Soviet Monument (20th century)',
        body:
          'Soviet monuments are linked to the later era and the Second World War. They are separate objects with a different context.',
      },
      {
        id: 'why-confused',
        heading: 'Why they are confused',
        body:
          'The two notions mix because of the shared word “Russian/Soviet” and the Russian theme, but historically they are different periods and occasions.',
      },
    ],
    faq: [
      { question: 'Is the Russian Monument Soviet?', answer: 'No. It is from 1882 and marks the 1878 Liberation, not the Soviet era.' },
      { question: 'What is the difference?', answer: 'Different eras and occasions: the Russo-Turkish War versus the Second World War and the Soviet period.' },
      { question: 'Why are the two confused?', answer: 'Because of the shared Russian theme and similar names, but historically they are separate periods.' },
    ],
    related: ['history', 'history/russo-turkish-war', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 26. history/skobelev-totleben ─────────────────────────
  'history/skobelev-totleben': {
    title: 'Skobelev and Totleben – the street names',
    metaTitle: 'Skobelev and Totleben – origin of the boulevard names',
    metaDescription:
      'Where the names of the “Skobelev” and “Totleben” boulevards around the Russian Monument come from.',
    intro:
      'The boulevards “Gen. M. Skobelev” and “Gen. E. Totleben”, which meet at the Russian Monument, bear the names of Russian commanders from the Russo-Turkish War.',
    sections: [
      {
        id: 'skobelev',
        heading: 'General Mikhail Skobelev',
        body:
          'Mikhail Skobelev was a Russian general, a prominent commander in the Russo-Turkish War (1877–1878), honoured in Bulgaria.',
      },
      {
        id: 'totleben',
        heading: 'General Eduard Totleben',
        body:
          'Eduard Totleben was a Russian engineer-general, known for his fortification skills during the same war.',
      },
      {
        id: 'streets',
        heading: 'The boulevard names',
        body:
          'The two boulevards around Ploshtad Ruski Pametnik are named after them — one more link of the district to the memory of the war.',
      },
    ],
    faq: [
      { question: 'Who are Skobelev and Totleben?', answer: 'Russian commanders from the Russo-Turkish War (1877–1878).' },
      { question: 'Why are the boulevards named after them?', answer: 'In honour of their contribution during the war that led to the Liberation.' },
      { question: 'Where do they meet?', answer: 'At Ploshtad Ruski Pametnik, together with blvd. “Makedonia”.' },
    ],
    related: ['history', 'russian-monument-square', 'nearby/five-corners'],
  },

  // ───────────────────────── 27. history/old-photographs ─────────────────────────
  'history/old-photographs': {
    title: 'Old Photographs of Russian Monument Square',
    metaTitle: 'Old photos of Russian Monument – past and present',
    metaDescription:
      'How Russian Monument Square has changed over the decades according to old photographs and archives.',
    intro:
      'Old photographs show how Russian Monument Square changed from a junction at the end of the 19th century into a busy city centre today.',
    sections: [
      {
        id: 'early',
        heading: 'Early photographs',
        body:
          'The earliest photos show the monument shortly after its 1882 unveiling, in still-undeveloped surroundings.',
      },
      {
        id: 'growth',
        heading: 'Growth of the city',
        body:
          'Through the 20th century the surrounding space filled with buildings and transport, and the junction became a key hub.',
      },
      {
        id: 'today',
        heading: 'Past and present',
        body:
          'Comparison of archival and modern photos reveals the continuity of the place as a centre of Sofia.',
      },
    ],
    faq: [
      { question: 'Since when are there photos of the monument?', answer: 'From shortly after its 1882 unveiling, early photographs are preserved.' },
      { question: 'Where can I see old photos?', answer: 'In public archives and museum collections; check their sources for usage.' },
      { question: 'Has the square changed much?', answer: 'Yes — from an open junction to a busy city centre, but the monument remains.' },
    ],
    related: ['history', 'russian-monument-square', 'history/skobelev-totleben'],
  },

  // ───────────────────────── 28. guides/memorial-etiquette ─────────────────────────
  'guides/memorial-etiquette': {
    title: 'Etiquette for Visiting Memorials',
    metaTitle: 'How to visit memorials in Sofia – etiquette',
    metaDescription:
      'Practical tips for visiting memorials in Sofia: laying flowers, photography and ceremonies.',
    intro:
      'Memorials are places of memory and respect. A few simple rules make a visit respectful and pleasant for everyone.',
    sections: [
      {
        id: 'flowers',
        heading: 'Laying flowers',
        body:
          'Laying wreaths and flowers is a tradition on official dates. If you lay flowers, do so quietly and without blocking movement.',
      },
      {
        id: 'photos',
        heading: 'Photography',
        body:
          'Photograph with respect — avoid poses that trivialise the place, and do not climb on the monument.',
      },
      {
        id: 'rituals',
        heading: 'Ceremonies',
        body:
          'During official ceremonies keep your distance and silence. Respect barriers and organisers’ instructions.',
      },
    ],
    faq: [
      { question: 'Can I photograph the monument?', answer: 'Yes, with respect — without climbing on it and without disturbing ceremonies.' },
      { question: 'When are flowers laid?', answer: 'On official dates such as 3 March (Liberation Day).' },
      { question: 'How should I behave at a ceremony?', answer: 'Keep silence and distance and follow the organisers’ instructions.' },
    ],
    related: ['history', 'nearby/unknown-soldier-monument', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 29. routes/historic-centre ─────────────────────────
  'routes/historic-centre': {
    title: 'Walking Route through the Historic Centre',
    metaTitle: 'Historic Centre route Sofia from the Russian Monument',
    metaDescription:
      'A walking route from the Russian Monument through Sofia’s centre: distances, crossings and stops.',
    intro:
      'This route starts at the Russian Monument and passes through key historic sites in Sofia’s centre in about 1.5–2 hours of relaxed walking.',
    sections: [
      {
        id: 'start',
        heading: 'Start: Russian Monument',
        body:
          'Begin at the monument itself. Examine the inscriptions and head north on foot along blvd. “Makedonia”.',
      },
      {
        id: 'mid',
        heading: 'Through the centre',
        body:
          'Continue to St. Sofia Church and the Alexander Nevsky Cathedral. Distances between stops are 10–25 minutes on foot.',
      },
      {
        id: 'end',
        heading: 'Finish: the central churches',
        body:
          'End at the Alexander Nevsky Cathedral and its square — a convenient spot for a rest and a coffee.',
      },
    ],
    faq: [
      { question: 'How long does the route take?', answer: 'About 1.5–2 hours of relaxed walking with sightseeing.' },
      { question: 'Is it hard on foot?', answer: 'No — the terrain is flat, but there are busy crossings; use the pedestrian crossings.' },
      { question: 'Where does it end?', answer: 'At the Alexander Nevsky Cathedral in the centre.' },
    ],
    related: ['russian-monument-square', 'routes/liberation-memorials', 'routes/historic-churches', 'food/restaurants-near-russian-monument'],
  },

  // ───────────────────────── 30. routes/liberation-memorials ─────────────────────────
  'routes/liberation-memorials': {
    title: 'Route of the Liberation Memorials',
    metaTitle: 'Liberation memorials route Sofia',
    metaDescription:
      'A tour of the memorials linked to the Liberation: Russian Monument, Tsar Liberator, Unknown Soldier and more.',
    intro:
      'This route connects the memorials that mark the Liberation of Bulgaria — from the Russian Monument to the Tsar Liberator Monument.',
    sections: [
      {
        id: 'start',
        heading: 'Russian Monument',
        body:
          'The start is at the Russian Monument — the first monument after the Liberation, raised for the 1877–1878 war.',
      },
      {
        id: 'mid',
        heading: 'Unknown Soldier and Tsar Liberator',
        body:
          'Continue to the Unknown Soldier Monument and the Tsar Liberator Monument, combining walking and tram.',
      },
      {
        id: 'theme',
        heading: 'The theme',
        body:
          'The route tells one continuous story of Liberation and memory, without duplicating the individual pages for each object.',
      },
    ],
    faq: [
      { question: 'Which memorials does it include?', answer: 'Russian Monument, Unknown Soldier Monument, Tsar Liberator Monument and others.' },
      { question: 'On foot or by transport?', answer: 'Combine — some legs are walking, others by tram.' },
      { question: 'How long does it take?', answer: 'About 2–3 hours with sightseeing and rests.' },
    ],
    related: ['nearby/tsar-liberator-monument', 'nearby/unknown-soldier-monument', 'nearby/doctors-monument', 'routes/historic-centre'],
  },

  // ───────────────────────── 31. routes/historic-churches ─────────────────────────
  'routes/historic-churches': {
    title: 'Route of the Historic Churches',
    metaTitle: 'Historic churches route in central Sofia',
    metaDescription:
      'A tour of the central churches of Sofia: St. Sofia, Alexander Nevsky, St. George, St. Nedelya.',
    intro:
      'Sofia is a city of temples with a millennial continuity. This route connects the most significant central churches on foot.',
    sections: [
      {
        id: 'start',
        heading: 'St. Sofia and the rotunda',
        body:
          'Start at St. Sofia Church and the St. George Rotunda — the oldest layers of the city.',
      },
      {
        id: 'cathedral',
        heading: 'Alexander Nevsky',
        body:
          'Continue to the Alexander Nevsky Cathedral, one of Sofia’s symbols and the largest Orthodox church in the Balkans.',
      },
      {
        id: 'nedelya',
        heading: 'St. Nedelya',
        body:
          'End at St. Nedelya Church in the centre — a convenient point for a rest and to continue the tour.',
      },
    ],
    faq: [
      { question: 'Which churches does the route include?', answer: 'St. Sofia, St. George (rotunda), Alexander Nevsky and St. Nedelya.' },
      { question: 'Is it on foot?', answer: 'Yes, all are in the centre at short walking distances.' },
      { question: 'How long does it take?', answer: 'About 2 hours with interior visits.' },
    ],
    related: ['nearby/alexander-nevsky-cathedral', 'nearby/saint-sofia-church', 'nearby/saint-george-rotunda', 'routes/roman-sofia'],
  },

  // ───────────────────────── 32. routes/roman-sofia ─────────────────────────
  'routes/roman-sofia': {
    title: 'Roman Sofia Tour',
    metaTitle: 'Roman Sofia route – Serdica and the rotunda',
    metaDescription:
      'A route of Sofia’s Roman heritage: Ancient Serdica, St. George Rotunda and museums.',
    intro:
      'Beneath modern Sofia lies the Roman city of Serdica. This route gathers the most visible remains and museums dedicated to that era.',
    sections: [
      {
        id: 'serdica',
        heading: 'Ancient Serdica',
        body:
          'Start at the excavated sectors of Ancient Serdica around Independence Square and Serdike metro station.',
      },
      {
        id: 'rotunda',
        heading: 'St. George Rotunda',
        body:
          'Continue to the St. George Rotunda — one of the oldest preserved buildings, from the Roman era.',
      },
      {
        id: 'museums',
        heading: 'Museums',
        body:
          'End at the National Archaeological Museum and the Sofia History Museum for finds from the era.',
      },
    ],
    faq: [
      { question: 'What is Roman Serdica?', answer: 'The Roman city upon whose remains Sofia was built.' },
      { question: 'Where are the remains visible?', answer: 'Around Independence Square and Serdike metro station, as well as in the museums.' },
      { question: 'Good for a rainy day?', answer: 'Yes — the museums are an excellent choice in rain, and the open sectors are free.' },
    ],
    related: ['nearby/ancient-serdica', 'nearby/saint-george-rotunda', 'routes/rainy-day-museums', 'routes/historic-churches'],
  },

  // ───────────────────────── 33. routes/rainy-day-museums ─────────────────────────
  'routes/rainy-day-museums': {
    title: 'Rainy Day Route: Museums',
    metaTitle: 'Museums in Sofia in the rain – indoor route',
    metaDescription:
      'How to spend a rainy day in Sofia: central museums that combine easily on foot.',
    intro:
      'If the weather is rainy, Sofia offers several central museums at short distances from each other. This route is “under a roof”.',
    sections: [
      {
        id: 'museums',
        heading: 'Central museums',
        body:
          'The National Archaeological Museum and the Sofia History Museum are in the centre and cover archaeology and city history.',
      },
      {
        id: 'indoor',
        heading: 'Why in the rain',
        body:
          'These institutions are entirely indoors, so they are ideal when it rains outside. Check the hours in advance.',
      },
      {
        id: 'combo',
        heading: 'Combining',
        body:
          'You can combine two or three museums in one afternoon, with short walks between them.',
      },
    ],
    faq: [
      { question: 'Which museums suit a rainy day?', answer: 'The National Archaeological Museum and the Sofia History Museum in the centre.' },
      { question: 'Are they close to each other?', answer: 'Yes, they are in the central part at short walking distances.' },
      { question: 'Do I need tickets?', answer: 'Most have an entrance fee, so check hours and prices in advance.' },
    ],
    related: ['nearby/sofia-history-museum', 'nearby/archaeological-museum', 'routes/roman-sofia'],
  },

  // ───────────────────────── 34. routes/monument-to-vitosha ─────────────────────────
  'routes/monument-to-vitosha': {
    title: 'From the Russian Monument to Vitosha Boulevard',
    metaTitle: 'Russian Monument to Vitosha walk',
    metaDescription:
      'A walking route from the Russian Monument to the pedestrian Vitosha Boulevard: city watching and rest.',
    intro:
      'This short route connects the Russian Monument with the lively pedestrian Vitosha Boulevard — ideal for a stroll and a coffee.',
    sections: [
      {
        id: 'start',
        heading: 'Starting at the monument',
        body:
          'Start at the Russian Monument and head toward the central pedestrian zone. The terrain is flat and pleasant to walk.',
      },
      {
        id: 'observe',
        heading: 'Watching the city',
        body:
          'Along the way you will see a mix of historic buildings and modern city life — a good opportunity for photos.',
      },
      {
        id: 'vitosha',
        heading: 'Vitosha Boulevard',
        body:
          'End on the pedestrian Vitosha Boulevard with shops, cafés and restaurants for a rest.',
      },
    ],
    faq: [
      { question: 'How far on foot to Vitosha?', answer: 'About 15–20 minutes from the Russian Monument.' },
      { question: 'Good for a stroll?', answer: 'Yes, flat terrain and a lively pedestrian zone at the end.' },
      { question: 'Where to rest?', answer: 'Vitosha Boulevard has cafés and restaurants.' },
    ],
    related: ['routes/historic-centre', 'food/cafes-and-bakeries', 'russian-monument-square'],
  },

  // ───────────────────────── 35. food/restaurants-near-russian-monument ─────────────────────────
  'food/restaurants-near-russian-monument': {
    title: 'Restaurants near the Russian Monument',
    metaTitle: 'Restaurants near the Russian Monument – by location and type',
    metaDescription:
      'Where to eat near the Russian Monument: restaurants by location and cuisine type, with current checks.',
    intro:
      'Around the Russian Monument there is a variety of places — from traditional Bulgarian cuisine to international options. The choice depends on distance and type of food.',
    sections: [
      {
        id: 'by-location',
        heading: 'By location',
        body:
          'The closest places are on blvd. “Makedonia” and the neighbouring streets. The centre and Vitosha Boulevard offer more options on a short walk.',
      },
      {
        id: 'by-type',
        heading: 'By cuisine type',
        body:
          'You can choose between traditional Bulgarian taverns and international-cuisine places, including vegetarian options.',
      },
      {
        id: 'verify',
        heading: 'Verification',
        body:
          'Hours and menus change — check the official pages of the venues before visiting.',
      },
    ],
    faq: [
      { question: 'Are there restaurants by the monument?', answer: 'Yes, on blvd. “Makedonia” and the neighbouring streets, as well as toward the centre.' },
      { question: 'Where is the best choice?', answer: 'Vitosha Boulevard and the centre offer more venues on a short walk.' },
      { question: 'Are there vegetarian options?', answer: 'Yes, many places offer vegetarian dishes — check the menu in advance.' },
    ],
    related: ['food/bulgarian-food', 'food/cafes-and-bakeries', 'routes/historic-centre', 'food/moma'],
  },

  // ───────────────────────── 36. food/bulgarian-food ─────────────────────────
  'food/bulgarian-food': {
    title: 'Bulgarian Food near the Russian Monument',
    metaTitle: 'Bulgarian food near the Russian Monument – traditional dishes',
    metaDescription:
      'What to try from Bulgarian cuisine during the walk: traditional dishes and snacks.',
    intro:
      'During a tour around the Russian Monument you can try Bulgarian cuisine — from snacks to warm dishes with local products.',
    sections: [
      {
        id: 'dishes',
        heading: 'Traditional dishes',
        body:
          'Typical dishes include bean soup, kavarma, sarma and stuffed peppers, as well as a fresh salad with cheese.',
      },
      {
        id: 'bakery',
        heading: 'Snacks and bread',
        body:
          'Banitsa, breads and freshly baked goods are easy to carry during a walk; cafés and bakeries are nearby.',
      },
      {
        id: 'drinks',
        heading: 'Drinks',
        body:
          'Try local drinks and ayran as a side. Wine is part of the tradition and is offered in many places.',
      },
    ],
    faq: [
      { question: 'What is a must to try?', answer: 'Bean soup, banitsa and fresh salads with cheese are a good introduction to the cuisine.' },
      { question: 'Are there vegetarian dishes?', answer: 'Yes, many dishes are based on vegetables, beans and cheese.' },
      { question: 'Where to find them?', answer: 'In the traditional taverns and bakeries around the centre and blvd. “Makedonia”.' },
    ],
    related: ['food/restaurants-near-russian-monument', 'food/cafes-and-bakeries', 'food/sun-moon'],
  },

  // ───────────────────────── 37. food/cafes-and-bakeries ─────────────────────────
  'food/cafes-and-bakeries': {
    title: 'Cafés and Bakeries near the Russian Monument',
    metaTitle: 'Cafés and bakeries Russian Monument – breakfast and rest',
    metaDescription:
      'Where to have coffee and fresh bakery near the Russian Monument.',
    intro:
      'For breakfast, coffee and a short rest near the Russian Monument there are cafés and bakeries at a short distance.',
    sections: [
      {
        id: 'coffee',
        heading: 'Coffee',
        body:
          'You can find both classic and specialised cafés. Most operate in the morning for breakfast and during the day.',
      },
      {
        id: 'bakery',
        heading: 'Bakeries',
        body:
          'Bakeries offer freshly baked bread, banitsa and pastries — convenient for a quick breakfast while walking.',
      },
      {
        id: 'rest',
        heading: 'Rest',
        body:
          'Cafés are a good intermediate stop on a walking route, especially toward Vitosha Boulevard.',
      },
    ],
    faq: [
      { question: 'Are there cafés by the monument?', answer: 'Yes, on blvd. “Makedonia” and toward the centre there are several options.' },
      { question: 'Where to have breakfast?', answer: 'In the bakeries and cafés around the square and on the way to Vitosha.' },
      { question: 'Are they open in the morning?', answer: 'Most cafés and bakeries open in the morning; check their hours.' },
    ],
    related: ['food/restaurants-near-russian-monument', 'food/bulgarian-food', 'routes/monument-to-vitosha'],
  },

  // ───────────────────────── 38. food/moma ─────────────────────────
  'food/moma': {
    title: 'MOMA',
    metaTitle: 'MOMA Restaurant Sofia – Bulgarian cuisine and culture',
    metaDescription:
      'MOMA in Sofia: traditional Bulgarian cuisine with a cultural element, address and how to visit.',
    intro:
      'MOMA is a Sofia venue that combines Bulgarian cuisine with an interior and cultural element. It is one of the dining options near the centre.',
    sections: [
      {
        id: 'concept',
        heading: 'Concept',
        body:
          'The venue relies on traditional Bulgarian recipes, served in a contemporary setting with accents on culture.',
      },
      {
        id: 'location',
        heading: 'Location',
        body:
          'According to the official website the address is 28 Solunska Street. Check the current location and hours before visiting.',
      },
      {
        id: 'visit',
        heading: 'Visit',
        body:
          'MOMA is a short walk from the central landmarks and can be included in a city tour.',
      },
    ],
    faq: [
      { question: 'Where is MOMA?', answer: 'According to the official website — 28 Solunska Street in Sofia; check before visiting.' },
      { question: 'What cuisine does it offer?', answer: 'Traditional Bulgarian cuisine with a contemporary and cultural presentation.' },
      { question: 'Is it close to the Russian Monument?', answer: 'A short walk from the centre; it combines well with a tour.' },
    ],
    related: ['food/restaurants-near-russian-monument', 'food/bulgarian-food', 'food/sun-moon'],
  },

  // ───────────────────────── 39. food/sun-moon ─────────────────────────
  'food/sun-moon': {
    title: 'Sun Moon (Слънце Луна)',
    metaTitle: 'Sun Moon Sofia – restaurant, shop and bakery',
    metaDescription:
      'Sun Moon (Слънце Луна) in Sofia: restaurant, shop and bakery, with vegetarian options and address.',
    intro:
      'Sun Moon (Слънце Луна) is a Sofia venue with several formats — restaurant, shop and bakery. Check the specific branch on the official site.',
    sections: [
      {
        id: 'formats',
        heading: 'Formats',
        body:
          'The venue offers restaurant, shop and bakery through separate entrances. Clarify which branch is most convenient for you.',
      },
      {
        id: 'veggie',
        heading: 'Vegetarian options',
        body:
          'The menu includes vegetarian and plant-based dishes suitable for different diets.',
      },
      {
        id: 'location',
        heading: 'Location',
        body:
          'According to available data one branch is at 18B William Gladstone Street. Confirm the exact branch and hours via the official website.',
      },
    ],
    faq: [
      { question: 'Where is Sun Moon?', answer: 'It has several formats; one branch is at 18B William Gladstone Street. Check the official site.' },
      { question: 'Is there a vegetarian menu?', answer: 'Yes, vegetarian and plant-based options are offered.' },
      { question: 'Restaurant, shop or bakery?', answer: 'All formats are available, but through separate entrances — clarify the branch.' },
    ],
    related: ['food/bulgarian-food', 'food/moma', 'food/casavino-skobelev'],
  },

  // ───────────────────────── 40. food/casavino-skobelev ─────────────────────────
  'food/casavino-skobelev': {
    title: 'CASAVINO Skobelev',
    metaTitle: 'CASAVINO Skobelev Sofia – wine shop',
    metaDescription:
      'CASAVINO Skobelev in Sofia: a wine shop, address and how to include it in a tour.',
    intro:
      'CASAVINO Skobelev is a Sofia wine shop — a suitable stop for lovers of Bulgarian wines during a walk.',
    sections: [
      {
        id: 'shop',
        heading: 'Wine shop',
        body:
          'The venue is a wine shop where you can browse and buy Bulgarian wines. Check tastings in advance.',
      },
      {
        id: 'location',
        heading: 'Location',
        body:
          'According to the merchant’s current information the address is 59B Gen. Skobelev Boulevard. This is the latest location they list.',
      },
      {
        id: 'visit',
        heading: 'Visit',
        body:
          'The shop is on Gen. Skobelev Boulevard, near Ploshtad Ruski Pametnik, and fits easily into a walking tour.',
      },
    ],
    faq: [
      { question: 'Where is CASAVINO Skobelev?', answer: 'According to the merchant’s current information — 59B Gen. Skobelev Boulevard.' },
      { question: 'Are there tastings?', answer: 'Check in advance through the merchant’s official channels.' },
      { question: 'Is it close to the Russian Monument?', answer: 'Yes, on Gen. Skobelev Boulevard, a short walk from the square.' },
    ],
    related: ['food/bulgarian-food', 'food/sun-moon', 'history/skobelev-totleben'],
  },
};
