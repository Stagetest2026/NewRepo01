import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../src/App'

afterEach(cleanup)

describe('cake booking flow', () => {
  it('requires customer and pickup details', () => {
    render(<App />)

    const form = screen.getByRole('form', { name: 'Let’s make it yours' })
    expect((form as HTMLFormElement).checkValidity()).toBe(false)
  })

  it('prepares a request preview with the selected cake and pickup details', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('radio', { name: /6-inch/ }))
    await user.selectOptions(screen.getByLabelText('Pick a flavor *'), 'chocolate')
    await user.type(screen.getByLabelText('Your name *'), 'Sam Baker')
    await user.type(screen.getByLabelText('Email address *'), 'sam@example.test')
    await user.selectOptions(screen.getByLabelText('Pickup time *'), '2:00 pm')

    const pickupDate = new Date()
    pickupDate.setDate(pickupDate.getDate() + 7)
    const dateValue = new Date(pickupDate.getTime() - pickupDate.getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 10)
    fireEvent.change(screen.getByLabelText('Pickup date *'), { target: { value: dateValue } })

    await user.click(screen.getByRole('button', { name: /review cake request/i }))

    expect(screen.getByRole('heading', { name: /your cake request is ready, sam/i })).toBeTruthy()
    expect(screen.getByText(/6-inch · chocolate fudge/i)).toBeTruthy()
    expect(screen.getByText(/2:00 pm/i)).toBeTruthy()
    expect(screen.getByText(/nothing has been submitted/i)).toBeTruthy()
  })
})
