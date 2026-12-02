import type {
  HomeContent,
  Ministry,
  SiteSettings,
  SpecialEvent,
} from "./types";

/**
 * Bundled content from the Charis Haus content brief.
 * Used when Sanity is not configured, and by scripts/seed-sanity.ts to
 * populate Sanity the first time. German copy: please have it reviewed.
 */

export const seedSettings: SiteSettings = {
  name: "Charis Haus Berlin",
  motto: { en: "Transforming Grace", de: "Transforming Grace" },
  tagline: {
    en: "A place for the young at heart.",
    de: "Ein Ort für alle, die jung im Herzen sind.",
  },
  address: {
    street: "Ziegelstraße 30",
    floor: { en: "2nd floor (2. OG)", de: "2. OG" },
    venue: "Hotel Dietrich-Bonhoeffer-Haus",
    postalCode: "10117",
    city: "Berlin",
    district: "Mitte",
  },
  geo: { lat: 52.52262, lng: 13.39232 },
  email: "thecharishaus@gmail.com",
  instagram: "thecharishaus",
  languagesNote: {
    en: "Our meetings are held in English and German.",
    de: "Unsere Treffen finden auf Englisch und Deutsch statt.",
  },
  openToAllNote: {
    en: "All meetings are open to everyone. You are welcome to simply show up.",
    de: "Alle Treffen sind für jeden offen. Komm einfach vorbei.",
  },
  noGatheringNote: {
    en: "No gatherings on fourth Saturdays.",
    de: "Am vierten Samstag im Monat finden keine Treffen statt.",
  },
  rhythm: [
    {
      key: "school-of-prayer",
      name: { en: "School of Prayer", de: "Gebetsschule" },
      short: {
        en: "Growing in prayer and learning to seek God together.",
        de: "Im Gebet wachsen und gemeinsam lernen, Gott zu suchen.",
      },
      weekday: 6,
      weeksOfMonth: [1],
      time: "10:00",
      durationMinutes: 120,
    },
    {
      key: "outreaches",
      name: { en: "Outreaches", de: "Outreach" },
      short: {
        en: "Sharing the love of Jesus Christ and the gospel through evangelism on the streets of Berlin.",
        de: "Die Liebe von Jesus Christus und das Evangelium auf den Straßen Berlins weitergeben.",
      },
      weekday: 6,
      weeksOfMonth: [2],
      time: "10:00",
      durationMinutes: 180,
    },
    {
      key: "school-of-leadership",
      name: { en: "School of Leadership", de: "Leiterschaftsschule" },
      short: {
        en: "Equipping and raising disciples to lead with faith, character and purpose.",
        de: "Jünger ausrüsten und fördern, damit sie mit Glauben, Charakter und Bestimmung leiten.",
      },
      weekday: 6,
      weeksOfMonth: [3],
      time: "10:00",
      durationMinutes: 120,
    },
    {
      key: "charis-experience",
      name: { en: "The Charis Experience", de: "Die Charis Experience" },
      short: {
        en: "Our weekly gathering centred on God’s Word, prayer, worship and community.",
        de: "Unser wöchentliches Treffen mit Gottes Wort, Gebet, Lobpreis und Gemeinschaft.",
      },
      weekday: 0,
      weeksOfMonth: [],
      time: "13:00",
      durationMinutes: 120,
      isMain: true,
    },
  ],
  seo: {
    title: {
      en: "Charis Haus Berlin – Christian Church & Community in Berlin Mitte",
      de: "Charis Haus Berlin – Christliche Gemeinde & Kirche in Berlin-Mitte",
    },
    description: {
      en: "Charis Haus Berlin is a Christian church and community for young people, families and professionals in Berlin Mitte. Sunday gatherings at 13:00 in English & German. Everyone is welcome.",
      de: "Charis Haus Berlin ist eine christliche Gemeinde und Kirche für junge Menschen, Familien und Berufstätige in Berlin-Mitte. Gottesdienst sonntags um 13:00 Uhr auf Deutsch & Englisch. Jeder ist willkommen.",
    },
  },
  heroImage: null,
};

export const seedHome: HomeContent = {
  whoWeAre: {
    title: { en: "Who we are", de: "Wer wir sind" },
    body: {
      en: "Charis Haus is a Christian community passionate about God, committed to growing in relationship with Him and dedicated to serving Him.",
      de: "Charis Haus ist eine christliche Gemeinschaft, die für Gott brennt, in der Beziehung zu Ihm wachsen möchte und sich Seinem Dienst hingibt.",
    },
  },
  story: {
    title: { en: "Our story", de: "Unsere Geschichte" },
    body: {
      en: "Charis Haus was born out of a deep hunger for God — a desire to know Him more, experience His presence and share that passion with others. We are a community of people who genuinely seek and serve God, and who inspire others to do the same.",
      de: "Charis Haus ist aus einem tiefen Hunger nach Gott entstanden – aus der Sehnsucht, Ihn mehr zu erkennen, Seine Gegenwart zu erleben und diese Leidenschaft mit anderen zu teilen. Wir sind eine Gemeinschaft von Menschen, die Gott von Herzen suchen und Ihm dienen – und die andere dazu ermutigen, dasselbe zu tun.",
    },
  },
  beliefs: {
    title: { en: "What we believe", de: "Was wir glauben" },
    intro: {
      en: "Our faith is rooted in Jesus Christ, grounded in God’s Word, expressed through love and community, and empowered by the Holy Spirit.\n\nWe believe in Jesus Christ, the Son of God, who died and rose again for the sins of the world.",
      de: "Unser Glaube ist in Jesus Christus verwurzelt, in Gottes Wort gegründet, wird in Liebe und Gemeinschaft gelebt und durch den Heiligen Geist gestärkt.\n\nWir glauben an Jesus Christus, den Sohn Gottes, der für die Sünden der Welt gestorben und auferstanden ist.",
    },
    items: [
      {
        title: { en: "The Word of God", de: "Das Wort Gottes" },
        text: {
          en: "We believe in the truth and authority of God’s Word, and we are committed to living by it.",
          de: "Wir glauben an die Wahrheit und Autorität von Gottes Wort und wollen danach leben.",
        },
      },
      {
        title: { en: "The Supernatural", de: "Das Übernatürliche" },
        text: {
          en: "We believe in the supernatural power of God and the work of the Holy Spirit in and through us.",
          de: "Wir glauben an die übernatürliche Kraft Gottes und an das Wirken des Heiligen Geistes in uns und durch uns.",
        },
      },
      {
        title: { en: "Community & Love", de: "Gemeinschaft & Liebe" },
        text: {
          en: "We are committed to building a loving community where everyone is welcomed, valued and encouraged to grow.",
          de: "Wir bauen eine liebevolle Gemeinschaft, in der jeder willkommen ist, wertgeschätzt wird und ermutigt wird zu wachsen.",
        },
      },
    ],
  },
  anchors: {
    title: { en: "Our four anchors", de: "Unsere vier Anker" },
    items: [
      {
        title: { en: "Raising Disciples", de: "Jünger fördern" },
        text: {
          en: "Raising people from every nation and tribe to follow Jesus Christ and grow in spiritual maturity in Him.",
          de: "Menschen aus allen Nationen und Stämmen fördern, Jesus Christus nachzufolgen und in Ihm geistlich zu reifen.",
        },
      },
      {
        title: { en: "Faith and the Word", de: "Glaube und das Wort" },
        text: {
          en: "Building a people grounded in God’s Word, growing in faith and equipped to live out His truth every day.",
          de: "Menschen, die in Gottes Wort gegründet sind, im Glauben wachsen und dafür ausgerüstet sind, Seine Wahrheit jeden Tag zu leben.",
        },
      },
      {
        title: { en: "The Supernatural", de: "Das Übernatürliche" },
        text: {
          en: "A people who walk in the power of the Holy Spirit and are led by Him, living out the supernatural life in Christ Jesus.",
          de: "Menschen, die in der Kraft des Heiligen Geistes leben, sich von Ihm leiten lassen und das übernatürliche Leben in Christus Jesus führen.",
        },
      },
      {
        title: { en: "A Community of Love", de: "Eine Gemeinschaft der Liebe" },
        text: {
          en: "A home for people from every nation and background, where everyone is welcomed, loved, valued and encouraged to grow together in Christ Jesus.",
          de: "Ein Zuhause für Menschen aus allen Nationen und Hintergründen, in dem jeder willkommen ist, geliebt und wertgeschätzt wird und ermutigt wird, gemeinsam in Christus Jesus zu wachsen.",
        },
      },
    ],
  },
  audience: {
    title: { en: "Who we are for", de: "Für wen wir da sind" },
    body: {
      en: "Our heart is to build a Christ-centred community in Berlin, and we have a special love for young people. Whether you’re a student, a professional, a family or simply young at heart and hungry for God, there’s a place for you at Charis Haus.",
      de: "Unser Herz schlägt dafür, in Berlin eine Gemeinschaft mit Christus im Mittelpunkt zu bauen – mit einer besonderen Liebe für junge Menschen. Ob du studierst, berufstätig bist, mit deiner Familie kommst oder einfach jung im Herzen und hungrig nach Gott bist: Im Charis Haus ist Platz für dich.",
    },
    groups: [
      {
        title: { en: "Young people", de: "Junge Menschen" },
        text: {
          en: "Teens and young adults looking to belong and grow in faith.",
          de: "Teenager und junge Erwachsene, die dazugehören und im Glauben wachsen möchten.",
        },
      },
      {
        title: { en: "Families & professionals", de: "Familien & Berufstätige" },
        text: {
          en: "Families and professionals seeking community and a place to grow together in faith.",
          de: "Familien und Berufstätige, die Gemeinschaft suchen und gemeinsam im Glauben wachsen möchten.",
        },
      },
      {
        title: { en: "The young at heart", de: "Jung im Herzen" },
        text: {
          en: "Anyone hungry for God and eager to grow in Him, regardless of age or background.",
          de: "Alle, die hungrig nach Gott sind und in Ihm wachsen möchten – unabhängig von Alter oder Herkunft.",
        },
      },
    ],
  },
  vision: {
    title: { en: "Our vision", de: "Unsere Vision" },
    intro: {
      en: "By the end of your first year, we hope you will have:",
      de: "Nach deinem ersten Jahr wünschen wir uns, dass du:",
    },
    items: [
      {
        title: { en: "A deeper relationship with God", de: "Eine tiefere Beziehung zu Gott" },
        text: {
          en: "Come to know God more deeply and developed a stronger relationship with Him.",
          de: "Gott tiefer kennengelernt und eine stärkere Beziehung zu Ihm aufgebaut hast.",
        },
      },
      {
        title: { en: "A life of the supernatural", de: "Ein Leben im Übernatürlichen" },
        text: {
          en: "Grown in your understanding of the supernatural and learned to walk in the power of the Holy Spirit.",
          de: "im Verständnis des Übernatürlichen gewachsen bist und gelernt hast, in der Kraft des Heiligen Geistes zu leben.",
        },
      },
      {
        title: { en: "A community to call home", de: "Eine Gemeinschaft als Zuhause" },
        text: {
          en: "Found a loving community where you belong, feel supported and keep growing in faith.",
          de: "eine liebevolle Gemeinschaft gefunden hast, in der du dazugehörst, getragen wirst und im Glauben weiter wächst.",
        },
      },
    ],
  },
  questions: {
    title: { en: "Ask your questions", de: "Stell deine Fragen" },
    body: {
      en: "Have questions about God, faith or the Bible? We are here to listen, explore God’s Word and grow in understanding together.",
      de: "Hast du Fragen zu Gott, zum Glauben oder zur Bibel? Wir hören zu, entdecken gemeinsam Gottes Wort und wachsen zusammen im Verständnis.",
    },
  },
  power: {
    title: {
      en: "Experience His power and love",
      de: "Erlebe Seine Kraft und Liebe",
    },
    body: {
      en: "Discover the power and love of God. Grow in faith, walk with the Holy Spirit and experience the supernatural life in Christ Jesus.",
      de: "Entdecke die Kraft und Liebe Gottes. Wachse im Glauben, lebe mit dem Heiligen Geist und erlebe das übernatürliche Leben in Christus Jesus.",
    },
  },
  firstVisit: {
    title: { en: "Your first visit", de: "Dein erster Besuch" },
    body: {
      en: "Coming alone? With friends or family? We’d love to welcome you.\n\nExpect a time of worship, God’s Word, prayer and fellowship.",
      de: "Du kommst allein? Mit Freunden oder Familie? Wir freuen uns darauf, dich willkommen zu heißen.\n\nFreu dich auf eine Zeit mit Lobpreis, Gottes Wort, Gebet und Gemeinschaft.",
    },
  },
  faqs: [
    {
      q: { en: "Do I need to register before I come?", de: "Muss ich mich vorher anmelden?" },
      a: {
        en: "No. All meetings are open to everyone — you are welcome to simply show up.",
        de: "Nein. Alle Treffen sind offen für jeden – komm einfach vorbei.",
      },
    },
    {
      q: { en: "What language are the meetings in?", de: "In welcher Sprache finden die Treffen statt?" },
      a: {
        en: "Our meetings are held in English and German.",
        de: "Unsere Treffen finden auf Englisch und Deutsch statt.",
      },
    },
    {
      q: { en: "What happens at a gathering?", de: "Was passiert bei einem Treffen?" },
      a: {
        en: "Expect a time of worship, God’s Word, prayer and fellowship.",
        de: "Freu dich auf eine Zeit mit Lobpreis, Gottes Wort, Gebet und Gemeinschaft.",
      },
    },
    {
      q: { en: "Can I come with my family or friends?", de: "Kann ich mit Familie oder Freunden kommen?" },
      a: {
        en: "Absolutely. Whether you come alone, with friends or with family, we’d love to welcome you.",
        de: "Auf jeden Fall. Ob allein, mit Freunden oder mit Familie – wir freuen uns auf dich.",
      },
    },
    {
      q: {
        en: "I have doubts and tough questions about faith. Is that okay?",
        de: "Ich habe Zweifel und schwierige Fragen zum Glauben. Ist das okay?",
      },
      a: {
        en: "Yes! Bring your questions about God, faith or the Bible. We are here to listen, explore God’s Word and grow in understanding together.",
        de: "Ja! Bring deine Fragen zu Gott, zum Glauben oder zur Bibel mit. Wir hören zu, entdecken gemeinsam Gottes Wort und wachsen zusammen im Verständnis.",
      },
    },
    {
      q: { en: "Where do you meet?", de: "Wo trefft ihr euch?" },
      a: {
        en: "At Ziegelstraße 30, 2nd floor (2. OG), in the Hotel Dietrich-Bonhoeffer-Haus, Berlin Mitte.",
        de: "In der Ziegelstraße 30, 2. OG, im Hotel Dietrich-Bonhoeffer-Haus, Berlin-Mitte.",
      },
    },
  ],
};

export const seedMinistries: Ministry[] = [
  {
    slug: "charis-experience",
    gatheringKey: "charis-experience",
    name: { en: "The Charis Experience", de: "Die Charis Experience" },
    summary: {
      en: "Our weekly gathering, every Sunday.",
      de: "Unser wöchentliches Treffen – jeden Sonntag.",
    },
    body: {
      en: "The Charis Experience is our weekly gathering, where our whole community comes together for worship, God’s Word, prayer and fellowship, in English and German. Come hungry for God and expect to encounter His power and love.",
      de: "Die Charis Experience ist unser wöchentliches Treffen, bei dem unsere ganze Gemeinschaft zu Lobpreis, Gottes Wort, Gebet und Gemeinschaft zusammenkommt – auf Deutsch und Englisch. Komm hungrig nach Gott und rechne damit, Seiner Kraft und Liebe zu begegnen.",
    },
    anchors: [2, 3, 4],
  },
  {
    slug: "school-of-prayer",
    gatheringKey: "school-of-prayer",
    name: { en: "School of Prayer", de: "Gebetsschule" },
    summary: {
      en: "Growing in a life of prayer, every first Saturday.",
      de: "Im Gebet wachsen – jeden ersten Samstag.",
    },
    body: {
      en: "Prayer is where the fire starts. In the School of Prayer we learn to seek God together, to hear His voice and to pray with faith — and we keep that fire burning in our hearts.",
      de: "Im Gebet entfacht das Feuer. In der Gebetsschule lernen wir, Gott gemeinsam zu suchen, Seine Stimme zu hören und im Glauben zu beten – damit dieses Feuer in unseren Herzen brennt.",
    },
    anchors: [2, 3],
  },
  {
    slug: "outreaches",
    gatheringKey: "outreaches",
    name: { en: "Outreaches", de: "Outreach" },
    summary: {
      en: "Spreading the fire across Berlin, every second Saturday.",
      de: "Das Feuer in Berlin weitertragen – jeden zweiten Samstag.",
    },
    body: {
      en: "We want to spread the fire of God to everyone who desires it. On outreach days we go out together into the city to share the love and power of Jesus with the people of Berlin.",
      de: "Wir möchten Gottes Feuer an alle weitergeben, die sich danach sehnen. An Outreach-Tagen gehen wir gemeinsam in die Stadt, um die Liebe und Kraft von Jesus mit den Menschen in Berlin zu teilen.",
    },
    anchors: [3, 4],
  },
  {
    slug: "school-of-leadership",
    gatheringKey: "school-of-leadership",
    name: { en: "School of Leadership", de: "Leiterschaftsschule" },
    summary: {
      en: "Raising disciples and leaders, every third Saturday.",
      de: "Jünger und Leiter fördern – jeden dritten Samstag.",
    },
    body: {
      en: "The School of Leadership helps people follow Jesus and grow in maturity — growing in faith, in understanding of God's Word, and in the character to lead and serve others.",
      de: "Die Leiterschaftsschule hilft Menschen, Jesus nachzufolgen und im Glauben zu reifen – im Vertrauen, im Verständnis von Gottes Wort und im Charakter, um anderen zu dienen und sie zu leiten.",
    },
    anchors: [1, 2],
  },
];

export const seedEvents: SpecialEvent[] = [];
