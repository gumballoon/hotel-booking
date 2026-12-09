// Illustrations
const illustrations = import.meta.glob('/src/assets/images/illustration-breakfast-*.svg', {
  eager: true,
  import: 'default',
})

export const data = {
  pageHeader: {
    label: 'Breakfast',
    content: 'Served warm, on the <i>terrace</i>.',
    buttonPrimary: {
      label: 'Leave a note',
    },
  },
  noteModal: {
    pageHeader: {
      label: 'Leave a note',
      content: "For tomorrow's breakfast",
      hasClosingButton: true,
    },
    description:
      'Margaux checks the pad each evening — anything you write here reaches her before morning.',
    textareaLabel: 'Your note',
    placeholder: 'e.g. Could we get oat milk and a gluten-free option tomorrow?',
    buttons: {
      buttonPrimary: {
        label: 'Cancel',
      },
      buttonSecondary: {
        label: 'Send note',
        toastLabel: 'Note sent to Margaux',
      },
    },
  },
  carouselGeneric: {
    label: 'Breakfast',
    items: [
      {
        title: 'On the terrace',
        image: illustrations['/src/assets/images/illustration-breakfast-terrace.svg'],
      },
      {
        title: 'Warm pastries',
        image: illustrations['/src/assets/images/illustration-breakfast-pastries.svg'],
      },
      {
        title: 'Fresh coffee, self-serve',
        image: illustrations['/src/assets/images/illustration-breakfast-coffee.svg'],
      },
      {
        title: 'Something for everyone',
        image: illustrations['/src/assets/images/illustration-breakfast-everyone.svg'],
      },
    ],
  },
  cardList: {
    header: {
      label: "Today's breakfast · № BF-25",
      content: 'Good to know',
    },
    type: 'bullet',
    items: [
      { label: 'Served', value: '8:00 – 10:30, on the terrace' },
      { label: 'Booking', value: 'None needed, just come down' },
      { label: 'Dietary', value: 'Gluten-free & oat milk on request' },
      { label: 'Menu', value: 'Levain, honey, figs, yoghurt, granola' },
      { label: 'Drinks', value: 'Espresso, tea, fresh orange juice' },
      { label: 'Running late', value: "Ask, we'll keep something warm" },
    ],
  },
  cardHost: {
    header: {
      label: 'A note from your host',
      content: 'Margaux',
    },
    description:
      "Come down whenever suits you — there's no schedule to keep. If you'd like something different, just write it on the pad by the stairs.",
  },
}
