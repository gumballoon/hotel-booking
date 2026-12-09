// Icons
import iconBed from '@/assets/images/icon-bed.svg?component'
import iconHouse from '@/assets/images/icon-house.svg?component'
import iconPin from '@/assets/images/icon-pin.svg?component'
import iconBreakfast from '@/assets/images/icon-breakfast-outline.svg?component'
import iconMail from '@/assets/images/icon-mail.svg?component'

export const navEntries = [
  {
    icon: iconBed,
    label: 'Your stay',
    route: '/stay',
  },
  {
    icon: iconHouse,
    label: 'The house',
    route: '/house',
  },
  {
    icon: iconPin,
    label: 'Around town',
    route: '/town',
  },
  {
    icon: iconBreakfast,
    label: 'Breakfast',
    route: '/breakfast',
  },
  {
    icon: iconMail,
    label: 'Messages',
    route: '/messages',
  },
]
