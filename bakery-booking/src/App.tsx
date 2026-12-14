import { useState, type FormEvent } from 'react'
import {
  BAKERY_ITEMS,
  PICKUP_TIMES,
  getLocalDateString,
  validateBooking,
  type BookingDraft,
  type BookingErrors,
} from './booking'
import './App.css'

const emptyBooking: BookingDraft = {
  itemId: BAKERY_ITEMS[0].id,
  quantity: 1,
  pickupDate: '',
  pickupTime: '',
  name: '',
  email: '',
}

const fieldIds: Record<keyof BookingDraft, string> = {
  itemId: 'product-morning-bun',
  quantity: 'quantity',
  pickupDate: 'pickup-date',
  pickupTime: 'pickup-time',
  name: 'customer-name',
  email: 'customer-email',
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function formatDate(value: string): string {
  if (!value) return 'Choose a day'
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function FieldError({ id, children }: { id: string; children: string | undefined }) {
  if (!children) return null
  return (
    <span className="field-error" id={id} role="alert">
      {children}
    </span>
  )
}

function App() {
  const [draft, setDraft] = useState<BookingDraft>(emptyBooking)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [confirmation, setConfirmation] = useState<BookingDraft | null>(null)
  const [minPickupDate] = useState(() => {
    const earliestPickup = new Date()
    earliestPickup.setDate(earliestPickup.getDate() + 1)
    return getLocalDateString(earliestPickup)
  })
  const selectedItem = BAKERY_ITEMS.find((item) => item.id === draft.itemId) ?? BAKERY_ITEMS[0]
  const total = selectedItem.priceCents * draft.quantity

  function updateDraft<K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateBooking(draft)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0] as keyof BookingDraft | undefined
    if (firstError) {
      const target = document.getElementById(fieldIds[firstError])
      const firstProduct = document.querySelector<HTMLElement>('[data-product-option]')
      ;(target ?? firstProduct)?.focus()
      return
    }

    setConfirmation({ ...draft, name: draft.name.trim(), email: draft.email.trim() })
  }

  function startAnotherBooking() {
    setDraft(emptyBooking)
    setErrors({})
    setConfirmation(null)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Honey & Crumb home">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>honey <b>&</b> crumb</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#menu">Today’s bakes</a>
          <a className="nav-book-link" href="#booking-form">Book a pickup <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Small-batch bakery · Maple Street</p>
            <h1 id="hero-title">Good things<br />take <em>kneading.</em></h1>
            <p className="hero-description">
              A little something warm, flaky, and made just for your day. Pick your favorites and we’ll have them ready at the counter.
            </p>
            <a className="hero-cta" href="#booking-form">Save me a treat <span aria-hidden="true">↓</span></a>
            <div className="hero-note">
              <span className="note-stars" aria-hidden="true">★★★★★</span>
              <span>Made fresh each morning, with a little extra love.</span>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Fresh bakery favorites">
            <div className="art-sun" />
            <div className="art-label art-label-top">Baked slow,<br />shared often.</div>
            <div className="art-bread" aria-hidden="true">🥖</div>
            <div className="art-croissant" aria-hidden="true">🥐</div>
            <div className="art-plate" />
            <div className="art-label art-label-bottom"><span>FLOUR · BUTTER · JOY</span><b>Est. 2018</b></div>
            <span className="art-sparkle sparkle-one" aria-hidden="true">✳</span>
            <span className="art-sparkle sparkle-two" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="booking-layout" aria-label="Book your bakery pickup">
          <div className="booking-main">
            <div className="section-heading" id="menu">
              <div>
                <p className="eyebrow">A VERY GOOD PLACE TO START</p>
                <h2>Choose your bake</h2>
              </div>
              <p className="menu-freshness"><span aria-hidden="true">✦</span> Baked fresh daily</p>
            </div>

            {confirmation ? (
              <section className="confirmation-card" aria-labelledby="confirmation-title" role="status">
                <div className="confirmation-icon" aria-hidden="true">✓</div>
                <p className="eyebrow">A LITTLE NOTE FROM US</p>
                <h2 id="confirmation-title">You’re on our pickup list, {confirmation.name.split(' ')[0]}!</h2>
                <p className="confirmation-copy">
                  We’ve set aside {confirmation.quantity} × {BAKERY_ITEMS.find((item) => item.id === confirmation.itemId)?.name} for {formatDate(confirmation.pickupDate)} at {confirmation.pickupTime}.
                </p>
                <div className="confirmation-detail">
                  <span>Pickup under</span><b>{confirmation.name}</b>
                  <span>Confirmation email</span><b>{confirmation.email}</b>
                </div>
                <p className="demo-notice">This is a demo booking. It stays in this browser and hasn’t been sent to a bakery.</p>
                <button className="button-secondary" type="button" onClick={startAnotherBooking}>Make another booking</button>
              </section>
            ) : (
              <form id="booking-form" className="booking-form" noValidate onSubmit={handleSubmit}>
                <fieldset className="form-section product-section" aria-describedby={errors.itemId ? 'item-error' : undefined}>
                  <legend className="step-legend"><span className="step-number">01</span><span>Pick something lovely</span></legend>
                  <div className="product-grid">
                    {BAKERY_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        id={`product-${item.id}`}
                        className={`product-card ${draft.itemId === item.id ? 'is-selected' : ''}`}
                        type="button"
                        aria-pressed={draft.itemId === item.id}
                        data-product-option
                        onClick={() => updateDraft('itemId', item.id)}
                      >
                        <span className={`product-art product-art--${item.tone}`} aria-hidden="true">{item.icon}</span>
                        <span className="product-info">
                          <span className="product-name">{item.name}</span>
                          <span className="product-description">{item.description}</span>
                          <span className="product-price">{currency.format(item.priceCents / 100)}</span>
                        </span>
                        <span className="selection-mark" aria-hidden="true">✓</span>
                      </button>
                    ))}
                  </div>
                  <FieldError id="item-error">{errors.itemId}</FieldError>
                  <div className="quantity-row">
                    <label htmlFor="quantity">How many?</label>
                    <div className="quantity-control">
                      <button type="button" aria-label="Remove one item" disabled={draft.quantity <= 1} onClick={() => updateDraft('quantity', Math.max(1, draft.quantity - 1))}>−</button>
                      <input
                        id="quantity"
                        type="number"
                        min="1"
                        max="12"
                        step="1"
                        inputMode="numeric"
                        value={draft.quantity}
                        aria-invalid={Boolean(errors.quantity)}
                        aria-describedby={errors.quantity ? 'quantity-error' : undefined}
                        onChange={(event) => updateDraft('quantity', Number(event.target.value))}
                      />
                      <button type="button" aria-label="Add one item" disabled={draft.quantity >= 12} onClick={() => updateDraft('quantity', Math.min(12, draft.quantity + 1))}>+</button>
                    </div>
                  </div>
                  <FieldError id="quantity-error">{errors.quantity}</FieldError>
                </fieldset>

                <fieldset className="form-section">
                  <legend className="step-legend"><span className="step-number">02</span><span>Choose a pickup time</span></legend>
                  <div className="field-grid">
                    <div className="field-group">
                      <label htmlFor="pickup-date">Pickup day</label>
                      <input
                        id="pickup-date"
                        type="date"
                        min={minPickupDate}
                        value={draft.pickupDate}
                        aria-invalid={Boolean(errors.pickupDate)}
                        aria-describedby={errors.pickupDate ? 'pickup-date-error' : 'pickup-date-hint'}
                        onChange={(event) => updateDraft('pickupDate', event.target.value)}
                      />
                      <span className="field-hint" id="pickup-date-hint">Please book at least one day ahead.</span>
                      <FieldError id="pickup-date-error">{errors.pickupDate}</FieldError>
                    </div>
                    <div className="field-group">
                      <label htmlFor="pickup-time">Pickup window</label>
                      <select
                        id="pickup-time"
                        value={draft.pickupTime}
                        aria-invalid={Boolean(errors.pickupTime)}
                        aria-describedby={errors.pickupTime ? 'pickup-time-error' : undefined}
                        onChange={(event) => updateDraft('pickupTime', event.target.value)}
                      >
                        <option value="">Choose a time</option>
                        {PICKUP_TIMES.map((time) => <option key={time} value={time}>{time}</option>)}
                      </select>
                      <FieldError id="pickup-time-error">{errors.pickupTime}</FieldError>
                    </div>
                  </div>
                  <div className="pickup-address"><span className="address-pin" aria-hidden="true">⌖</span><span><b>Pick up at the shop</b><small>18 Maple Street · Open 8am–2pm</small></span><span className="address-arrow" aria-hidden="true">↗</span></div>
                </fieldset>

                <fieldset className="form-section">
                  <legend className="step-legend"><span className="step-number">03</span><span>Who should we look for?</span></legend>
                  <div className="field-grid">
                    <div className="field-group">
                      <label htmlFor="customer-name">Your name</label>
                      <input
                        id="customer-name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        placeholder="The name on your pickup"
                        value={draft.name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        onChange={(event) => updateDraft('name', event.target.value)}
                      />
                      <FieldError id="name-error">{errors.name}</FieldError>
                    </div>
                    <div className="field-group">
                      <label htmlFor="customer-email">Email address</label>
                      <input
                        id="customer-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={draft.email}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        onChange={(event) => updateDraft('email', event.target.value)}
                      />
                      <FieldError id="email-error">{errors.email}</FieldError>
                    </div>
                  </div>
                </fieldset>
              </form>
            )}
          </div>

          {!confirmation && (
            <aside className="order-summary" aria-labelledby="summary-title">
              <div className="summary-topline"><span>YOUR LITTLE ORDER</span><span className="summary-sparkle" aria-hidden="true">✳</span></div>
              <h2 id="summary-title">The good stuff</h2>
              <div className="summary-item">
                <span className={`summary-art product-art--${selectedItem.tone}`} aria-hidden="true">{selectedItem.icon}</span>
                <span className="summary-product"><b>{selectedItem.name}</b><small>Qty {draft.quantity}</small></span>
                <b className="summary-item-price">{currency.format(total / 100)}</b>
              </div>
              <div className="summary-rule" />
              <div className="summary-line"><span>Pickup day</span><b>{formatDate(draft.pickupDate)}</b></div>
              <div className="summary-line"><span>Pickup window</span><b>{draft.pickupTime || 'Choose a time'}</b></div>
              <div className="summary-total"><span>Total</span><b>{currency.format(total / 100)}</b></div>
              <button className="button-primary" type="submit" form="booking-form">Reserve my pickup <span aria-hidden="true">→</span></button>
              <p className="summary-footnote"><span aria-hidden="true">♡</span> No payment today. We’ll have it ready at the counter.</p>
              <div className="demo-note-small">Demo only — your booking stays in this browser and isn’t sent to the bakery.</div>
            </aside>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#top"><span className="brand-mark" aria-hidden="true">✳</span><span>honey <b>&</b> crumb</span></a>
        <p>Good bread. Good people. Good days.</p>
        <span className="footer-hours">Maple Street · Tue–Sun, 8am–2pm</span>
      </footer>
    </div>
  )
}

export default App
