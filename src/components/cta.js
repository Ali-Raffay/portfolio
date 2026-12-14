import { personalInfo } from '../data/portfolioData'

// The site's main call to action. With a booking page set it books a call;
// without one it goes to the contact form, so no button promises something it can't do.
export const cta = personalInfo.bookingUrl
  ? { label: 'Book a call', href: personalInfo.bookingUrl, external: true }
  : { label: 'Get in touch', href: '#contact', external: false }

export const ctaProps = cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
