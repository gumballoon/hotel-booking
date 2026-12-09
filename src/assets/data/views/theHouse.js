// Illustrations
const illustrations = import.meta.glob('/src/assets/images/illustration-house-*.svg', {
  eager: true,
  import: 'default',
})

export const data = {
  pageHeader: {
    label: 'The house',
    content: 'Make yourself at <i>home</i>.',
    buttonPrimary: {
      label: 'Download house manual',
      toastLabel: 'House manual downloading...',
    },
  },
  cardList: {
    header: {
      label: 'House manual · № HM-04',
      content: 'Quick facts, before you settle in',
    },
    type: 'bullet',
    items: [
      { label: 'Check-out', value: '11:00, no rush before that' },
      { label: 'Quiet hours', value: '22:00 – 08:00' },
      { label: 'Smoking', value: 'Terrace only, please' },
      { label: 'Pets', value: 'Welcome on the ground floor' },
      { label: 'Air con', value: 'Bedroom only, switch by door' },
      { label: 'Bins', value: 'Blue crate, collected Mondays' },
    ],
  },
  cardHost: {
    header: {
      label: 'A note from your host',
      content: 'Margaux',
    },
    description:
      "The house is older than it looks and the floors creak a little — that's just the olive wood settling in for the night, nothing to worry about.",
  },
  cardTab: {
    header: {
      title: 'Practicalities',
      helper: 'Tap a room',
    },
    cards: [
      {
        label: 'Keys & entry',
        labelColor: 'hsl(18, 62%, 47%)',
        title: 'Front door & shutters',
        description:
          'The big iron key opens the blue door; the small brass one is for the shutters. Please close them each evening — the mistral picks up after dark.',
        image: illustrations['/src/assets/images/illustration-house-keys.svg'],
      },
      {
        label: 'Parking',
        labelColor: 'hsl(265, 87%, 48%)',
        title: 'Where to leave your car',
        description:
          "Free parking behind the chapel, two minutes' walk. The gravel drive by the front gate is reserved for deliveries only.",
        image: illustrations['/src/assets/images/illustration-house-parking.svg'],
      },
      {
        label: 'Laundry',
        labelColor: 'hsl(340, 48%, 52%)',
        title: 'Washer & line-drying',
        description:
          "The washer is under the stairs, detergent's in the blue tin. Line-dry on the terrace — the dryer is noisy and rarely used.",
        image: illustrations['/src/assets/images/illustration-house-laundry.svg'],
      },
    ],
  },
  carouselGeneric: {
    label: 'The house',
    items: [
      {
        title: 'The blue door',
        image: illustrations['/src/assets/images/illustration-house-door.svg'],
      },
      {
        title: 'Kitchen & morning light',
        image: illustrations['/src/assets/images/illustration-house-kitchen.svg'],
      },
      {
        title: 'La Garrigue, your room',
        image: illustrations['/src/assets/images/illustration-house-room.svg'],
      },
      {
        title: 'Terrace, after sundown',
        image: illustrations['/src/assets/images/illustration-house-terrace.svg'],
      },
    ],
  },
}
