// Illustrations
const illustrations = import.meta.glob('/src/assets/images/illustration-town-*.svg', {
  eager: true,
  import: 'default',
})

// Icons
const icons = import.meta.glob('/src/assets/images/icon-town-*.svg', {
  eager: true,
  import: 'default',
})

export const data = {
  pageHeader: {
    label: 'Around town',
    content: 'Cassis, the way <i>Margaux</i> sees it.',
    buttonPrimary: {
      label: 'Open in Maps',
      toastLabel: 'Opening in Maps...',
    },
  },
  timelineHorizontal: {
    image: illustrations['/src/assets/images/illustration-town-map.svg'],
    imageLegend: 'Drag to see the full route',
    entries: [
      {
        color: 'hsl(18, 62%, 47%)',
        title: 'Marché de Cassis',
        description: '20 min',
      },
      {
        color: 'hsl(175, 33%, 37%)',
        title: "Calanque d'En-Vau",
        description: '35 min',
      },
      {
        color: 'hsl(340, 48%, 52%)',
        title: 'La Villa Madie',
        description: '55 min',
      },
    ],
    entriesLabel: 'Suggested walk',
  },
  cardGroup: {
    cards: [
      {
        labelPrimary: 'Market',
        labelSecondary: 'from 7:30',
        labelColor: 'hsl(18, 62%, 47%)',
        title: 'Marché de Cassis',
        description:
          'Place Baragnon, Tuesdays, Thursdays and Sunday mornings. Go early for the good tomatoes — the fig stall sells out by 9:00.',
        image: illustrations['/src/assets/images/illustration-town-market.svg'],
        icon: icons['/src/assets/images/icon-town-market.svg'],
      },
      {
        labelPrimary: 'Calanques',
        labelSecondary: '35 min on foot',
        labelColor: 'hsl(175, 33%, 37%)',
        title: "Calanque d'En-Vau",
        description:
          'The most striking of the three. Arrive before 10:00 in summer, or take the little boat from the port instead.',
        image: illustrations['/src/assets/images/illustration-town-calanques.svg'],
        icon: icons['/src/assets/images/icon-town-calanques.svg'],
      },
      {
        labelPrimary: 'Dinner',
        labelSecondary: 'book 2 weeks ahead',
        labelColor: 'hsl(340, 48%, 52%)',
        title: 'La Villa Madie',
        description:
          "For the terrace, book early. If they're full, Chez Nino by the port does a fine bouillabaisse instead.",
        image: illustrations['/src/assets/images/illustration-town-dinner.svg'],
        icon: icons['/src/assets/images/icon-town-dinner.svg'],
      },
    ],
  },
  cardHost: {
    header: {
      label: 'A tip from your host',
      content: 'Margaux',
    },
    description:
      "Take the little boat to the calanques instead of walking in the heat — ask for Fernand at the port, he's my cousin and he'll wait for you.",
  },
}
