import { describe, expect, it } from 'vitest'
import { validateBooking, type BookingDraft } from './booking'

const validDraft: BookingDraft = {
  itemId: 'morning-bun',
  quantity: 2,
  pickupDate: '2026-04-18',
  pickupTime: '10:00 – 11:00 AM',
  name: 'Sam Baker',
  email: 'sam@example.com',
}

describe('validateBooking', () => {
  it('accepts a complete booking for a future pickup day', () => {
    expect(validateBooking(validDraft, '2026-04-17')).toEqual({})
  })

  it('rejects invalid menu, quantity, date, and pickup window values', () => {
    expect(
      validateBooking(
        {
          ...validDraft,
          itemId: 'not-on-the-menu',
          quantity: 13,
          pickupDate: '2026-04-17',
          pickupTime: 'after closing',
        },
        '2026-04-17',
      ),
    ).toEqual({
      itemId: 'Choose something delicious from the menu.',
      quantity: 'Choose between 1 and 12 items.',
      pickupDate: 'Choose a pickup day from tomorrow onward.',
      pickupTime: 'Choose one of the available pickup windows.',
    })
  })

  it('requires a name and a valid email address', () => {
    expect(validateBooking({ ...validDraft, name: '  ', email: 'not-an-email' }, '2026-04-17')).toEqual({
      name: 'Add the name for your pickup.',
      email: 'Enter a valid email address.',
    })
  })
})
