// Illustrations
const illustrations = import.meta.glob('/src/assets/images/illustration-stay-*.svg', {
  eager: true,
  import: 'default',
})

// Icons
const icons = import.meta.glob('/src/assets/images/icon-stay-*.svg', {
  eager: true,
  import: 'default',
})

export const data = {
  pageHeader: {
    label: 'Booking · confirmed',
    content: 'Bienvenue, <i>Lucia</i>.',
    buttonPrimary: {
      label: 'Print receipt',
      toastLabel: 'Receipt sent to printer',
    },
    buttonSecondary: {
      label: 'Add to calendar',
      toastLabel: 'Added to your calendar',
    },
  },
  cardList: {
    header: {
      label: 'Receipt · № MS-2026 0421-AH',
      content: 'Your stay',
    },
    type: 'standard',
    items: [
      { label: 'Check-in', value: '2 Dec' },
      { label: 'Check-out', value: '6 Dec' },
      { label: 'Room · La Garrigue × 4 nights', value: '€ 620.00' },
      { label: 'Breakfast × 2 guests', value: '€ 96.00' },
      { label: 'Tourist tax', value: '€ 14.40' },
      { label: 'Total paid', value: '€ 730.40' },
    ],
  },
  cardHost: {
    header: {
      label: 'Welcome card',
      content: 'A note from your host, Margaux.',
    },
    description:
      "We're so glad you're coming. The shutters will be open, the lemonade cold, and the cat — Poivre — pretending not to notice you.",
    footer: {
      label: 'Room',
      content: 'La Garrigue',
    },
  },
  cardGroup: {
    cards: [
      {
        labelPrimary: 'Arrival',
        labelSecondary: 'Wed, 2 December',
        labelColor: 'hsl(18, 62%, 47%)',
        title: 'Check-in from 15:00',
        description:
          "Ring the brass bell by the blue door. If we're at the market, the key is in the terracotta pot by the olive tree.",
        image: illustrations['/src/assets/images/illustration-stay-arrival.svg'],
        icon: icons['/src/assets/images/icon-stay-arrival.svg'],
      },
      {
        labelPrimary: 'Wifi',
        labelSecondary: 'password below',
        labelColor: 'hsl(265, 87%, 48%)',
        title: 'Le Soleil · Guest',
        description: 'Network: Le Soleil · Guest<br>Password: soleil-2026',
        image: illustrations['/src/assets/images/illustration-stay-wifi.svg'],
        icon: icons['/src/assets/images/icon-stay-wifi.svg'],
      },
      {
        labelPrimary: 'Breakfast',
        labelSecondary: 'on the terrace',
        labelColor: 'hsl(340, 48%, 52%)',
        title: 'Served 8:00 – 10:30',
        description:
          'Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before.',
        image: illustrations['/src/assets/images/illustration-stay-breakfast.svg'],
        icon: icons['/src/assets/images/icon-stay-breakfast.svg'],
      },
    ],
  },
}
