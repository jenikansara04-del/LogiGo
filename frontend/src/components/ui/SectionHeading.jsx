import Reveal from './Reveal.jsx'

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-xl'} ${className}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase ${
            dark ? 'text-accent' : 'text-royal'
          }`}
        >
          <span className={`h-px w-6 ${dark ? 'bg-accent' : 'bg-royal'}`} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`mt-4 text-3xl leading-[1.15] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
