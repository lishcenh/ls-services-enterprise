'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'

// ── Scroll-reveal hook ──────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.disconnect() } },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Taxation',
    desc: 'Timely income tax and SST/GST submissions with strategic planning to minimise your tax burden legally.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: 'Accounting',
    desc: 'Accurate bookkeeping, financial statements, and cash-flow reports so your books are always clean and audit-ready.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: 'Payroll',
    desc: 'End-to-end payroll processing, EPF/SOCSO/EIS contributions, and EA form preparation — all on time, every time.',
  },
]

const WHY_US = [
  {
    title: 'SME-focused',
    desc: 'We work exclusively with small and medium businesses, so our processes are built around your pace and budget.',
  },
  {
    title: 'Transparent Pricing',
    desc: 'Fixed monthly packages — no surprise invoices, no hidden fees.',
  },
  {
    title: 'Responsive Team',
    desc: 'Your dedicated account manager replies within one business day, guaranteed.',
  },
  {
    title: 'Cloud-Ready',
    desc: 'We work with Xero, QuickBooks, and SQL Accounting so you always have real-time access to your numbers.',
  },
]

const REVIEWS = [
  {
    name: 'Ahmad Razif',
    role: 'Founder, Razif Trading Sdn Bhd',
    avatar: 'AR',
    body: 'LS Services took over our messy books and had everything sorted within two weeks. Tax season is now stress-free for us.',
  },
  {
    name: 'Michelle Tan',
    role: 'Owner, Bloom Florals',
    avatar: 'MT',
    body: 'Finally an accounting firm that actually explains things in plain language. I finally understand my own financials!',
  },
  {
    name: 'Raj Kumar',
    role: 'Director, RK Tech Solutions',
    avatar: 'RK',
    body: 'Their payroll service has been flawless for 18 months running. EPF and SOCSO are always submitted before deadline.',
  },
]

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const servicesRef  = useReveal()
  const whyUsRef     = useReveal()
  const reviewsRef   = useReveal()
  const contactRef   = useReveal()

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">

      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-amber-100 flex items-center justify-center">
              <Image src="/logo.jpg" alt="LS Services Enterprise logo" fill className="object-cover" />
            </div>
            <div>
              <span className="font-semibold text-stone-900 text-sm leading-tight block">LS Services</span>
              <span className="text-xs text-stone-500 leading-tight block">Enterprise</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-stone-600 hover:text-amber-600 transition-colors duration-200">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-md"
          >
            Get a Free Quote
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ backgroundColor: '#FDF6EC' }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-14">
          <div className="flex-1 max-w-xl">
            <span
              className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 tracking-wide uppercase animate-fade-up"
              style={{ animationDelay: '0ms' }}
            >
              One-Stop Accounting Firm
            </span>
            <h1
              className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-6 animate-fade-up"
              style={{ animationDelay: '100ms' }}
            >
              We handle the numbers,{' '}
              <span className="text-amber-600">just focus on your business.</span>
            </h1>
            <p
              className="text-lg text-stone-500 leading-relaxed mb-8 animate-fade-up"
              style={{ animationDelay: '200ms' }}
            >
              LS Services Enterprise provides professional accounting, tax, and payroll services
              designed specifically for Malaysian SME owners — so you can run your business with confidence.
            </p>
            <div
              className="flex flex-wrap gap-4 animate-fade-up"
              style={{ animationDelay: '300ms' }}
            >
              <a
                href="#contact"
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105"
              >
                Get a Free Quote
              </a>
              <a
                href="#services"
                className="text-stone-700 border border-stone-300 hover:border-amber-400 hover:text-amber-600 font-medium px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
              >
                See Our Services
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div
            className="flex-shrink-0 w-full md:w-80 animate-fade-up"
            style={{ animationDelay: '400ms' }}
          >
            <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 flex flex-col gap-6">
              {[
                { stat: '100+', label: 'SME clients served' },
                { stat: '10+', label: 'Years of experience' },
                { stat: '99%', label: 'On-time filing rate' },
                { stat: '5★', label: 'Average client rating' },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-amber-600 w-16 flex-shrink-0">{s.stat}</div>
                  <div className="text-sm text-stone-500 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div ref={servicesRef} className="reveal text-center mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-2">Our Essential Services Include</h2>
            <p className="text-stone-400 text-sm max-w-md mx-auto">
              Everything your business needs to stay compliant and financially healthy.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="reveal flex flex-col items-center text-center bg-stone-50 hover:bg-amber-50 border border-stone-100 hover:border-amber-200 rounded-2xl p-8 transition-all duration-300 group hover:-translate-y-1 hover:shadow-md"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-amber-600 mb-4 transition-transform duration-300 group-hover:scale-110">{s.icon}</div>
                <h3 className="font-semibold text-stone-900 mb-2 group-hover:text-amber-700 transition-colors">{s.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section id="why-us" style={{ backgroundColor: '#FDF6EC' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-stone-900 mb-2">Why Choose Us</h2>
            <p className="text-stone-400 text-sm max-w-md mx-auto">
              We built our practice around SME owners — people who need reliable expertise without enterprise-level complexity.
            </p>
          </div>
          <div ref={whyUsRef} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Featured card */}
            <div className="bg-amber-600 rounded-3xl p-10 flex flex-col justify-between min-h-64 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="text-4xl mb-6">🏢</div>
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-amber-200 mb-2">About Us</p>
                <h3 className="text-2xl font-bold leading-snug">Your trusted one-stop accounting firm for Malaysian SMEs.</h3>
              </div>
            </div>
            {/* Points list */}
            <div className="flex flex-col gap-4">
              {WHY_US.map((w, i) => (
                <div
                  key={w.title}
                  className="flex gap-4 bg-white rounded-2xl p-5 shadow-sm border border-stone-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-sm">
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-0.5">{w.title}</h3>
                    <p className="text-sm text-stone-400 leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-stone-900 mb-3">What Our Clients Say</h2>
            <p className="text-stone-500">Real feedback from SME owners just like you.</p>
          </div>
          <div ref={reviewsRef} className="reveal grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div
                key={r.name}
                className="bg-stone-50 border border-stone-100 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex gap-1 text-amber-400 text-sm">
                  {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed flex-1">"{r.body}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-stone-200">
                  <div className="w-9 h-9 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {r.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-stone-800">{r.name}</div>
                    <div className="text-xs text-stone-400">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-stone-900 mb-3">Get in Touch</h2>
            <p className="text-stone-500 max-w-md mx-auto">
              Tell us about your business and we&apos;ll get back to you with a tailored quote within one business day.
            </p>
          </div>
          <div ref={contactRef} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-2xl animate-fade-up">✅</div>
                  <h3 className="text-xl font-semibold text-stone-900 animate-fade-up" style={{ animationDelay: '100ms' }}>Message Sent!</h3>
                  <p className="text-stone-500 text-sm max-w-xs animate-fade-up" style={{ animationDelay: '200ms' }}>
                    Thank you for reaching out. We&apos;ll contact you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">Your Name</label>
                    <input
                      type="text" name="name" required value={form.name} onChange={handleChange}
                      placeholder="e.g. Ahmad Razif"
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">Email Address</label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">Phone Number</label>
                    <input
                      type="tel" name="phone" value={form.phone} onChange={handleChange}
                      placeholder="+60 12-345 6789"
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">How can we help?</label>
                    <textarea
                      name="message" required rows={4} value={form.message} onChange={handleChange}
                      placeholder="Tell us about your business and the services you need..."
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all duration-200 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-6 justify-center">
              <div>
                <h3 className="text-xl font-semibold text-stone-900 mb-4">Contact Details</h3>
                <ul className="flex flex-col gap-4">
                  {[
                    { icon: '📍', label: 'Address', value: 'Kuala Lumpur, Malaysia' },
                    { icon: '📞', label: 'Phone', value: '+60 3-1234 5678' },
                    { icon: '✉️', label: 'Email', value: 'hello@lsservices.my' },
                    { icon: '🕐', label: 'Office Hours', value: 'Mon – Fri, 9 am – 6 pm' },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="text-xl mt-0.5">{item.icon}</span>
                      <div>
                        <div className="text-xs text-stone-400 font-medium uppercase tracking-wide">{item.label}</div>
                        <div className="text-stone-700 text-sm font-medium mt-0.5">{item.value}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <p className="text-sm text-amber-800 font-medium">💬 Prefer WhatsApp?</p>
                <p className="text-sm text-amber-700 mt-1">
                  Message us directly on WhatsApp for a faster response — we typically reply within a few hours.
                </p>
                <a
                  href="https://wa.me/60312345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-stone-900 text-stone-400 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-amber-100 flex items-center justify-center">
              <Image src="/logo.jpg" alt="LS Services Enterprise logo" fill className="object-cover" />
            </div>
            <div>
              <span className="font-semibold text-white text-sm block">LS Services Enterprise</span>
              <span className="text-xs text-stone-500 block">Accounting · Tax · Payroll</span>
            </div>
          </div>
          <nav className="flex flex-wrap gap-6">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm hover:text-amber-400 transition-colors duration-200">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="text-xs text-stone-500">
            <p>📞 011-2345 1577</p>
            <p className="mt-1">✉️ lishcenht@gmail.com</p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-stone-800 text-xs text-stone-600 text-center">
          © {new Date().getFullYear()} LS Services Enterprise. All rights reserved.
        </div>
      </footer>

    </div>
  )
}
