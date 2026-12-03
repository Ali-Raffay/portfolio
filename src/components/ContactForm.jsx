import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { Check, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

// EmailJS IDs are public by design (they ship in the browser bundle either way),
// so they live here as defaults and the live site works with no extra setup.
// A VITE_ variable in .env or Vercel overrides any of them.
const env = import.meta.env
const SERVICE_ID = env.VITE_EMAILJS_SERVICE_ID || 'service_2zlro3b'
const TEMPLATE_ID = env.VITE_EMAILJS_TEMPLATE_ID || 'template_7qyb1jm'
const AUTOREPLY_TEMPLATE_ID = env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || 'template_rgw4gp3'
const PUBLIC_KEY = env.VITE_EMAILJS_PUBLIC_KEY || 'pFGNIB6v_sFbWm2nZ'
const SHEET_WEBHOOK_URL = env.VITE_SHEET_WEBHOOK_URL || ''
const emailjsReady = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
const sheetReady = Boolean(SHEET_WEBHOOK_URL)

const sendEmails = async (params) => {
  await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY })
  // The auto-reply is a courtesy: if it fails, the lead still reached you.
  if (AUTOREPLY_TEMPLATE_ID) {
    emailjs
      .send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, params, { publicKey: PUBLIC_KEY })
      .catch((err) => console.error('EmailJS auto-reply failed', err))
  }
}

// Apps Script web apps don't answer CORS preflights, so this posts as plain text
// with no-cors. The response is opaque; a network error is the only failure we see.
const saveToSheet = (params) =>
  fetch(SHEET_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(params),
  })

const input =
  'w-full rounded-[10px] border bg-ink-900 px-4 text-[15px] text-fg placeholder:text-fg-3 transition-colors duration-150 focus:border-accent/60 focus:outline-none'

const Field = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-sm text-fg-2">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-[13px] text-[#e5484d]">
        {error.message}
      </p>
    )}
  </div>
)

export const ContactForm = () => {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    // Bots fill the hidden field; people never see it.
    if (data.website) return

    if (!emailjsReady && !sheetReady) {
      const body = `${data.message}

${data.user_name} · ${data.user_email}`
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`
      return
    }

    const params = {
      user_name: data.user_name.trim(),
      user_email: data.user_email.trim(),
      reply_to: data.user_email.trim(),
      subject: data.subject.trim(),
      message: data.message.trim(),
      to_email: personalInfo.email,
      page: window.location.href,
      submitted_at: new Date().toISOString(),
    }
    // Same values under EmailJS's default template names, so any template fills in.
    Object.assign(params, {
      name: params.user_name,
      from_name: params.user_name,
      email: params.user_email,
      from_email: params.user_email,
      title: params.subject,
      time: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
    })

    setStatus('sending')
    const jobs = []
    if (emailjsReady) jobs.push(sendEmails(params))
    if (sheetReady) jobs.push(saveToSheet(params))
    const results = await Promise.allSettled(jobs)
    results
      .filter((r) => r.status === 'rejected')
      .forEach((r) => console.error('Contact form delivery failed', r.reason))

    // One channel getting through is enough: the lead is not lost.
    if (results.some((r) => r.status === 'fulfilled')) {
      setStatus('sent')
      reset()
    } else {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start py-8" role="status">
        <span className="flex size-10 items-center justify-center rounded-[10px] bg-accent text-ink-950">
          <Check size={18} strokeWidth={1.5} />
        </span>
        <h3 className="mt-6 text-xl font-medium">Message sent</h3>
        <p className="mt-2 text-[15px] text-fg-2">I’ll get back to you within 24 hours.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm text-fg-2 underline-offset-4 hover:text-fg hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  const border = (name) => (errors[name] ? 'border-[#e5484d]/60' : 'border-line')
  const aria = (name) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {status === 'error' && (
        <p role="alert" className="rounded-[10px] border border-[#e5484d]/30 bg-[#e5484d]/10 px-4 py-3 text-sm text-fg">
          The message didn’t go through. Try again, or email {personalInfo.email} directly.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="user_name" label="Name" error={errors.user_name}>
          <input
            id="user_name"
            autoComplete="name"
            className={`${input} h-11 ${border('user_name')}`}
            {...aria('user_name')}
            {...register('user_name', { required: 'Add your name', minLength: { value: 2, message: 'Add your full name' } })}
          />
        </Field>
        <Field id="user_email" label="Email" error={errors.user_email}>
          <input
            id="user_email"
            type="email"
            autoComplete="email"
            className={`${input} h-11 ${border('user_email')}`}
            {...aria('user_email')}
            {...register('user_email', {
              required: 'Add your email',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'That email doesn’t look right' },
            })}
          />
        </Field>
      </div>

      <Field id="subject" label="What do you need" error={errors.subject}>
        <input
          id="subject"
          placeholder="Funnel build, workflow audit, CRM setup"
          className={`${input} h-11 ${border('subject')}`}
          {...aria('subject')}
          {...register('subject', { required: 'Add a short subject' })}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="Where do leads drop off today?"
          className={`${input} resize-none py-3 leading-6 ${border('message')}`}
          {...aria('message')}
          {...register('message', {
            required: 'Add a message',
            minLength: { value: 20, message: 'A little more detail helps, at least 20 characters' },
          })}
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : 'Send message'}
        {status !== 'sending' && <Send size={16} strokeWidth={1.5} />}
      </button>
    </form>
  )
}
