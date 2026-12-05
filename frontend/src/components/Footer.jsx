import { Mail, Phone } from 'lucide-react'
import { brand, contact, footerColumns, socials } from '../data/content.js'
import { useAction } from '../hooks/useAction.js'
import Logo from './ui/Logo.jsx'

/* Lucide no longer ships brand marks, so these are simple inline glyphs. */
const socialIcons = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.93c0-1.18-.02-2.7-1.64-2.7-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75Z" />
  ),
  x: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z" />,
  instagram: (
    <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.6c2.73 0 3.05.01 4.13.06 2.77.13 4.06 1.44 4.19 4.19.05 1.08.06 1.4.06 4.15s-.01 3.07-.06 4.15c-.13 2.74-1.42 4.06-4.19 4.19-1.08.05-1.4.06-4.13.06-2.74 0-3.06-.01-4.14-.06-2.78-.13-4.06-1.45-4.19-4.19C3.62 15.07 3.6 14.75 3.6 12s.02-3.07.07-4.15c.13-2.75 1.42-4.06 4.19-4.19C8.94 3.61 9.26 3.6 12 3.6ZM12 2c-2.72 0-3.06.01-4.13.06C4.2 2.23 2.24 4.18 2.07 7.86 2.01 8.94 2 9.28 2 12s.01 3.06.07 4.14c.17 3.67 2.12 5.63 5.8 5.8 1.07.05 1.41.06 4.13.06s3.06-.01 4.14-.06c3.66-.17 5.64-2.12 5.8-5.8.05-1.08.06-1.42.06-4.14s-.01-3.06-.06-4.14c-.16-3.66-2.13-5.63-5.8-5.8C15.06 2.01 14.72 2 12 2Z" />
  ),
  facebook: (
    <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
  ),
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  const run = useAction()

  const onLink = (e, action) => {
    e.preventDefault()
    run(action)
  }

  return (
    <footer id="contact" className="relative bg-navy-900 text-slate-300">
      <div className="h-1 bg-gradient-to-r from-royal via-royal to-accent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-4 text-sm font-semibold text-white">{brand.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">{brand.description}</p>

            <ul className="mt-6 grid gap-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-accent" aria-hidden="true" />
                <span>
                  {contact.email} <span className="text-xs text-slate-500">(placeholder)</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-accent" aria-hidden="true" />
                <span>
                  {contact.phone} <span className="text-xs text-slate-500">(placeholder)</span>
                </span>
              </li>
            </ul>

            <ul className="mt-6 flex gap-2.5" aria-label="Social media">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href="#"
                    onClick={(e) =>
                      onLink(e, {
                        type: 'placeholder',
                        title: social.label,
                        message: `Logigo's ${social.label} profile will be linked here soon.`,
                      })
                    }
                    aria-label={`Logigo on ${social.label}`}
                    className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/5 hover:text-accent"
                  >
                    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
                      {socialIcons[social.icon]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-bold tracking-[0.18em] text-white uppercase">{column.title}</h3>
                <ul className="mt-5 grid gap-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.action.type === 'scroll' ? `#${link.action.target}` : '#'}
                        onClick={(e) => onLink(e, link.action)}
                        className="text-slate-400 transition hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} Logigo. All rights reserved.</p>
          <p>Smart Logistics. Seamless Deliveries.</p>
        </div>
      </div>
    </footer>
  )
}
