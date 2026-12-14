import { useState, type FormEvent } from 'react'
import './App.css'

const cakeSizes = [
  { value: '6-inch', guests: '6–8 guests', price: 38 },
  { value: '8-inch', guests: '10–14 guests', price: 58 },
  { value: '10-inch', guests: '18–22 guests', price: 78 },
]

const flavors = [
  { value: 'vanilla', label: 'Vanilla bean' },
  { value: 'chocolate', label: 'Chocolate fudge' },
  { value: 'lemon', label: 'Lemon & raspberry' },
]

const pickupTimes = ['10:00 am', '12:00 pm', '2:00 pm', '4:00 pm']

type BookingForm = {
  name: string
  email: string
  flavor: string
  size: string
  date: string
  time: string
  notes: string
}

const initialForm: BookingForm = {
  name: '',
  email: '',
  flavor: 'vanilla',
  size: '8-inch',
  date: '',
  time: '',
  notes: '',
}

function localDateValue(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10)
}

function formattedDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`))
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [isPreviewReady, setIsPreviewReady] = useState(false)
  const [today] = useState(() => localDateValue(new Date()))
  const selectedSize = cakeSizes.find((size) => size.value === form.size)!
  const selectedFlavor = flavors.find((flavor) => flavor.value === form.flavor)!

  function updateForm(field: keyof BookingForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsPreviewReady(true)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Honey and Crumb bakery home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M20 32V12m0 7c-5 0-8-3-8-7 5 0 8 3 8 7Zm0 6c5 0 8-3 8-7-5 0-8 3-8 7Zm0-13c-4 0-6-2-6-5 4 0 6 2 6 5Zm0 4c4 0 6-2 6-5-4 0-6 2-6 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 33h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-copy">
            <strong>Honey &amp; Crumb</strong>
            <small>NEIGHBORHOOD BAKERY</small>
          </span>
        </a>
        <span className="header-note">Baked slowly. Shared gladly.</span>
      </header>

      <main className="booking-shell">
        <section className="intro">
          <p className="eyebrow">A CAKE FOR YOUR KIND OF DAY</p>
          <h1>Make a little<br /><span>room for cake.</span></h1>
          <p className="intro-copy">Choose your favorite, pick it up fresh, and let us take care of the sweet part.</p>
        </section>

        <div className="demo-notice" role="note">
          <span className="notice-dot" aria-hidden="true" />
          <span><strong>Bakery demo</strong> — requests are not sent or saved.</span>
        </div>

        <div className="booking-layout">
          {isPreviewReady ? (
            <section className="confirmation-card" aria-live="polite" aria-labelledby="confirmation-title">
              <div className="confirmation-icon" aria-hidden="true">✓</div>
              <p className="eyebrow">YOUR ORDER PREVIEW</p>
              <h2 id="confirmation-title">Your cake request is ready, {form.name.split(' ')[0]}.</h2>
              <p className="confirmation-copy">Here’s what you picked. In a real bakery, you’d send this request to confirm availability.</p>

              <dl className="order-summary">
                <div><dt>Cake</dt><dd>{selectedSize.value} · {selectedFlavor.label}</dd></div>
                <div><dt>Pickup</dt><dd>{formattedDate(form.date)} · {form.time}</dd></div>
                <div><dt>Prepared for</dt><dd>{form.name} · {form.email}</dd></div>
                {form.notes && <div><dt>Decoration notes</dt><dd>{form.notes}</dd></div>}
                <div className="summary-price"><dt>Sample estimate</dt><dd>${selectedSize.price}</dd></div>
              </dl>

              <p className="demo-reminder">This is only a preview — nothing has been submitted.</p>
              <button className="secondary-button" type="button" onClick={() => setIsPreviewReady(false)}>Edit your request</button>
            </section>
          ) : (
            <form className="booking-form" aria-labelledby="form-title" onSubmit={handleSubmit}>
              <div className="form-heading">
                <div>
                  <p className="eyebrow">01 — YOUR CAKE</p>
                  <h2 id="form-title">Let’s make it yours</h2>
                </div>
                <span className="required-note">* Required</span>
              </div>

              <fieldset className="size-fieldset">
                <legend>Choose a size <span>*</span></legend>
                <div className="size-options">
                  {cakeSizes.map((size) => (
                    <label className={`size-option${form.size === size.value ? ' selected' : ''}`} key={size.value}>
                      <input
                        type="radio"
                        name="size"
                        value={size.value}
                        checked={form.size === size.value}
                        onChange={(event) => updateForm('size', event.target.value)}
                      />
                      <span className="size-label">{size.value}</span>
                      <span className="size-guests">{size.guests}</span>
                      <span className="size-price">${size.price}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="field-block">
                <label htmlFor="flavor">Pick a flavor <span>*</span></label>
                <select id="flavor" value={form.flavor} onChange={(event) => updateForm('flavor', event.target.value)} required>
                  {flavors.map((flavor) => <option value={flavor.value} key={flavor.value}>{flavor.label}</option>)}
                </select>
              </div>

              <div className="section-divider" />

              <div className="form-heading pickup-heading">
                <div>
                  <p className="eyebrow">02 — PICKUP</p>
                  <h2>Choose your moment</h2>
                </div>
              </div>

              <div className="field-row">
                <div className="field-block">
                  <label htmlFor="pickup-date">Pickup date <span>*</span></label>
                  <input id="pickup-date" type="date" min={today} value={form.date} onChange={(event) => updateForm('date', event.target.value)} required />
                </div>
                <div className="field-block">
                  <label htmlFor="pickup-time">Pickup time <span>*</span></label>
                  <select id="pickup-time" value={form.time} onChange={(event) => updateForm('time', event.target.value)} required>
                    <option value="" disabled>Choose a time</option>
                    {pickupTimes.map((time) => <option value={time} key={time}>{time}</option>)}
                  </select>
                </div>
              </div>

              <div className="section-divider" />

              <div className="form-heading contact-heading">
                <div>
                  <p className="eyebrow">03 — YOUR DETAILS</p>
                  <h2>Where can we reach you?</h2>
                </div>
              </div>

              <div className="field-row">
                <div className="field-block">
                  <label htmlFor="customer-name">Your name <span>*</span></label>
                  <input id="customer-name" autoComplete="name" value={form.name} onChange={(event) => updateForm('name', event.target.value)} required />
                </div>
                <div className="field-block">
                  <label htmlFor="customer-email">Email address <span>*</span></label>
                  <input id="customer-email" type="email" autoComplete="email" value={form.email} onChange={(event) => updateForm('email', event.target.value)} required />
                </div>
              </div>

              <div className="field-block notes-field">
                <label htmlFor="decoration-notes">Decoration notes <span className="optional">Optional</span></label>
                <textarea id="decoration-notes" rows={3} value={form.notes} onChange={(event) => updateForm('notes', event.target.value)} placeholder="Colors, a short message, or anything else to know…" />
              </div>

              <div className="submit-row">
                <button className="primary-button" type="submit">Review cake request <span aria-hidden="true">→</span></button>
                <span>Your request stays on this screen.</span>
              </div>
            </form>
          )}

          <aside className="bakery-aside" aria-label="Bakery information and sample price">
            <div className="cake-art" aria-hidden="true">
              <svg viewBox="0 0 220 180" fill="none">
                <path d="M34 112c0-9 34-17 76-17s76 8 76 17v25c0 10-34 18-76 18s-76-8-76-18v-25Z" fill="#F3D8B8" stroke="#8E5038" strokeWidth="2" />
                <path d="M34 112c0 10 34 18 76 18s76-8 76-18-34-17-76-17-76 8-76 17Z" fill="#FFF8ED" stroke="#8E5038" strokeWidth="2" />
                <path d="M53 72c0-8 25-15 57-15s57 7 57 15v25c0 8-25 15-57 15s-57-7-57-15V72Z" fill="#E3A65E" stroke="#8E5038" strokeWidth="2" />
                <path d="M53 72c0 8 25 15 57 15s57-7 57-15-25-15-57-15-57 7-57 15Z" fill="#FFF8ED" stroke="#8E5038" strokeWidth="2" />
                <path d="M110 38v17m-7-8h14m-10-4 6 8m0-8-6 8" stroke="#B7543D" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="77" cy="72" r="3" fill="#C45D43" /><circle cx="109" cy="68" r="3" fill="#C45D43" /><circle cx="140" cy="74" r="3" fill="#C45D43" />
                <path d="M47 143c19 13 97 20 129 1" stroke="#C8814B" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <div className="aside-copy">
              <p className="eyebrow">A NOTE FROM OUR OVEN</p>
              <h2>Simple ingredients.<br />A little extra care.</h2>
              <p>Every cake is baked to order in our neighborhood kitchen, then finished by hand for your table.</p>
            </div>

            <div className="price-card">
              <div><span>Sample estimate</span><strong>${selectedSize.price}</strong></div>
              <p>{selectedSize.value} · serves {selectedSize.guests.replace(' guests', '')}</p>
              <small>Sample prices for this demo; no payment is collected.</small>
            </div>

            <div className="pickup-tip">
              <span className="tip-mark" aria-hidden="true">✳</span>
              <p><strong>Fresh is worth the wait.</strong><br />Pickup dates start today. Time slots are sample availability.</p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="site-footer">
        <span>Honey &amp; Crumb <span aria-hidden="true">·</span> A sample bakery experience</span>
        <span>Made with a little butter and a lot of heart.</span>
      </footer>
    </div>
  )
}

export default App
