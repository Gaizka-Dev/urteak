// eslint-disable-next-line @typescript-eslint/no-unused-vars
export interface Translations {
  intro: { buttonText: string; subtitle: string }
  lang: { eu: string; es: string }
  hero: { age: string; ageLabel: string; tagline: string }
  event: {
    title: string
    date: string
    time: string
    countdownTitle: string
    days: string
    hours: string
    minutes: string
    seconds: string
    past: string
  }
  activities: {
    title: string
    items: { icon: string; title: string; desc: string }[]
  }
  location: {
    title: string
    name: string
    address: string
    directionsText: string
    directionsUrl: string
  }
  footer: { message: string }
}

const eu: Translations = {
  intro: {
    buttonText: 'Sakatu hemen ta zerbait gertatuko da!',
    subtitle: '⚡ Klik egin! ⚡',
  },
  lang: {
    eu: 'EU',
    es: 'ES',
  },
  hero: {
    age: '10',
    ageLabel: 'URTE',
    tagline: 'Urtebete zoriontsu, Adele!',
  },
  event: {
    title: 'Noiz da festa? 🗓️',
    date: 'Ekainaren 22a, 2026',
    time: '16:30ean',
    countdownTitle: 'Zenbat falta da?',
    days: 'egun',
    hours: 'ordu',
    minutes: 'min',
    seconds: 'seg',
    past: '🎉 Jada gertatu da!',
  },
  activities: {
    title: 'Zer egingo dugu? 🛹',
    items: [
      {
        icon: '🛹',
        title: 'Skate Klase',
        desc: '1 orduko ikasgaia irakasle batekin',
      },
      {
        icon: '🏟️',
        title: 'Skate Park Librea',
        desc: 'Parke osoa guretzat!',
      },
      {
        icon: '⚽',
        title: 'Futbolina',
        desc: 'Txapelduna nor izango da?',
      },
      {
        icon: '🏓',
        title: 'Ping-Pong',
        desc: 'Nor da hoberena? Ikusiko dugu!',
      },
      {
        icon: '🤸',
        title: 'Kama Elastikoak',
        desc: 'Jauzi, jauzi eta jauzi!',
      },
    ],
  },
  location: {
    title: 'Non? 📍',
    name: 'UK Skatepark',
    address: 'Bilbao, Bizkaia',
    directionsText: 'Nola iritsi',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=43.372478950409125,-2.9982588874477636',
  },
  footer: {
    message: 'Han itxarongo zaituztegu!!!',
  },
} as const

export default eu
