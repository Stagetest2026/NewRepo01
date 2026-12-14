export const BAKERY_ITEMS = [
  {
    id: 'morning-bun',
    name: 'Honey morning bun',
    description: 'Flaky layers, cinnamon sugar, a little local honey.',
    priceCents: 550,
    icon: '🥐',
    tone: 'peach',
  },
  {
    id: 'sourdough',
    name: 'Country sourdough',
    description: 'Slow-fermented, crackly crust, naturally leavened.',
    priceCents: 900,
    icon: '🍞',
    tone: 'sage',
  },
  {
    id: 'cookie-box',
    name: 'Sunday cookie box',
    description: 'Six brown-butter cookies with dark chocolate.',
    priceCents: 1450,
    icon: '🍪',
    tone: 'lavender',
  },
] as const

export const PICKUP_TIMES = [
  '9:00 – 10:00 AM',
  '10:00 – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 – 1:00 PM',
] as const

export interface BookingDraft {
  itemId: string
  quantity: number
  pickupDate: string
  pickupTime: string
  name: string
  email: string
}

export type BookingErrors = Partial<Record<keyof BookingDraft, string>>

export function getLocalDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function validateBooking(
  draft: BookingDraft,
  today = getLocalDateString(new Date()),
): BookingErrors {
  const errors: BookingErrors = {}

  if (!BAKERY_ITEMS.some((item) => item.id === draft.itemId)) {
    errors.itemId = 'Choose something delicious from the menu.'
  }

  if (!Number.isInteger(draft.quantity) || draft.quantity < 1 || draft.quantity > 12) {
    errors.quantity = 'Choose between 1 and 12 items.'
  }

  const date = new Date(`${draft.pickupDate}T12:00:00`)
  const validDate =
    /^\d{4}-\d{2}-\d{2}$/.test(draft.pickupDate) &&
    !Number.isNaN(date.getTime()) &&
    getLocalDateString(date) === draft.pickupDate

  if (!validDate || draft.pickupDate <= today) {
    errors.pickupDate = 'Choose a pickup day from tomorrow onward.'
  }

  if (!PICKUP_TIMES.includes(draft.pickupTime as (typeof PICKUP_TIMES)[number])) {
    errors.pickupTime = 'Choose one of the available pickup windows.'
  }

  if (!draft.name.trim()) {
    errors.name = 'Add the name for your pickup.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  return errors
}
