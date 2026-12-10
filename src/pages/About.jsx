import { useState } from 'react'
import Nav from '../components/Nav.jsx'
// Skills, Education & Experience are shared with the resume PDF — edit them in src/data/resume.js
import { skills, education, experience } from '../data/resume.js'

// Embedded contact form. Submitting composes a pre-filled email to Kristin via
// the visitor's mail client (mailto) — a real send with no backend required.
function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry — ${name || 'hello'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` · ${email}` : ''}`)
    window.location.href = `mailto:kmkerney221@gmail.com?subject=${subject}&body=${body}`
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-field-row">
        <label className="contact-field">
          <span>Name<span className="req">*</span></span>
          <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="David Rose" />
        </label>
        <label className="contact-field">
          <span>Email<span className="req">*</span></span>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="david@roseapothecary.com" />
        </label>
      </div>
      <label className="contact-field">
        <span>Message<span className="req">*</span></span>
        <textarea required rows={5} value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell me a bit about what you're working on…" />
      </label>
      <button type="submit" className="btn btn--lg">Send message</button>
    </form>
  )
}

export default function About() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kmkerney221@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch { /* clipboard unavailable — no-op */ }
  }
  return (
    <div>
      <Nav />
      <main className="page">

        {/* ── HERO ── (shared page-hero format: eyebrow + light serif H1 + serif lede) */}
        <section className="page-section" style={{ paddingBottom: 0 }}>
          <div style={{ marginBottom: 24 }}>
            <span className="eyebrow">About</span>
          </div>
          <div className="about-header-layout">
            <div className="about-photo">
              <img src="/kristin-photo.png" alt="Kristin Garza" />
            </div>
            <div className="about-header-main">
              <h1 className="about-hero-title">Hi, I&apos;m Kristin.</h1>
              <p className="about-hero-lede">
                A Senior UX Designer who&apos;s spent the last 10 years untangling experiences that feel complex, daunting and burdensome and making them simple, approachable, and human — shaped by real needs and data, but guided by instinct and bold choices that challenge what&apos;s expected.
              </p>
              <div className="about-contact-pills">
                <span className="chip chip--neutral about-email-pill">
                  <a href="mailto:kmkerney221@gmail.com">kmkerney221@gmail.com</a>
                  <button
                    type="button"
                    className={`about-copy-btn${copied ? ' is-copied' : ''}`}
                    onClick={copyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    title={copied ? 'Copied!' : 'Copy email'}
                  >
                    {copied ? (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                    ) : (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                    )}
                  </button>
                </span>
                <a href="https://www.linkedin.com/in/kristin-garza" target="_blank" rel="noreferrer" className="chip chip--neutral">linkedin.com/in/kristin-garza</a>
                <span className="chip chip--neutral">Austin, TX</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── MAIN CONTENT ── */}
        <section className="page-section" style={{ paddingTop: 64 }}>
          <div className="about-body-grid">

            {/* ── LEFT: Skills + Education ── */}
            <div className="about-sidebar">

              {/* Skills */}
              <div style={{ marginBottom: 48 }}>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 20 }}>Skills</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {skills.map(skill => (
                    <div key={skill.title}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--clay-ink)', margin: '0 0 4px', fontFamily: 'var(--f-sans)' }}>{skill.title}</p>
                      <p style={{ fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.6, margin: 0 }}>{skill.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <span className="eyebrow" style={{ display: 'block', marginBottom: 20 }}>Education</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {education.map(e => (
                    <div key={e.degree}>
                      <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', margin: '0 0 2px' }}>{e.degree}</p>
                      <p style={{ fontSize: 13, color: 'var(--clay-ink)', margin: '0 0 1px', fontFamily: 'var(--f-mono)', letterSpacing: '0.02em' }}>{e.school} · {e.year}</p>
                      {e.note && <p style={{ fontSize: 12, color: 'var(--ink-3)', margin: 0 }}>{e.note}</p>}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── RIGHT: Experience ── */}
            <div className="about-experience-col">
              <span className="eyebrow" style={{ display: 'block', marginBottom: 32 }}>Experience</span>

              {/* Vertical timeline */}
              <div className="about-timeline" style={{ position: 'relative', paddingLeft: 28 }}>

                {/* Continuous vertical line */}
                <div className="about-timeline-line" style={{
                  position: 'absolute',
                  left: 5,
                  top: 8,
                  bottom: 8,
                  width: 1,
                  background: 'var(--hairline)',
                }} />

                {experience.map((job, i, arr) => (
                  <div key={job.dates} style={{ position: 'relative', paddingBottom: i < arr.length - 1 ? 52 : 0 }}>

                    {/* Timeline node  -  centered on the 1px line at x=5 from container edge */}
                    <div style={{
                      position: 'absolute',
                      left: -28,
                      top: 6,
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      background: 'var(--clay-ink)',
                      border: '2px solid var(--bg, #fff)',
                      boxShadow: '0 0 0 1px var(--clay-ink)',
                    }} />

                    {/* Date badge */}
                    <span style={{ fontSize: 12, fontFamily: 'var(--f-mono)', color: 'var(--ink-3)', letterSpacing: '0.06em', border: '1px solid var(--hairline)', borderRadius: 20, padding: '3px 10px', display: 'inline-block', marginBottom: 8 }}>{job.dates}</span>

                    <h3 style={{ fontFamily: 'var(--f-sans)', fontWeight: 600, fontSize: 17, color: 'var(--ink)', margin: '0 0 2px' }}>
                      {job.title} <span style={{ fontWeight: 400, color: 'var(--ink-3)' }}>| {job.company}</span>
                    </h3>
                    <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {job.bullets.map(item => (
                        <p key={item.label} style={{ fontSize: 14, color: 'var(--ink-3)', lineHeight: 1.65, margin: 0 }}>
                          <strong style={{ color: 'var(--ink-2)', fontWeight: 600 }}>{item.label}: </strong>{item.body}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

              </div>

              {/* Download CTA */}
              <div className="about-resume-cta" style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--hairline)' }}>
                <a href="/KristinGarzaResume.pdf" target="_blank" rel="noreferrer" className="btn btn--secondary">
                  Download resume →
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* ── OUTSIDE OF WORK ── */}
        <section className="page-section" style={{ paddingTop: 0 }}>
          <div className="section-spread" style={{ marginBottom: 24 }}>
            <span className="eyebrow">Outside of Work</span>
            <span className="rule" />
          </div>
          <div className="about-fun">
            <p>Outside of work, I&apos;m happiest when I&apos;m with my family — my adventurous husband, our 7-month-old wild-child son, and our rambunctious furry daughter (our 10-year-old chocolate lab). We love sneaking away to the mountains to bike and ski, and to the coast of Maine to see family, friends, and the ocean.</p>
            <p>Travel is my reset: finding new places, meeting people along the way, and tracking down really good food wherever I land. Most recently, I spent the most incredible 10 days exploring the mountains and beaches of Mallorca with my husband and baby. Highly recommend!</p>
          </div>
          <div className="about-reel" aria-label="Photos from life outside of work">
            <div className="about-reel-track">
              {Array.from({ length: 20 }, (_, i) => (
                <img
                  key={i}
                  src={`/about-me/reel-${(i % 10) + 1}.jpg`}
                  alt=""
                  loading="lazy"
                  draggable="false"
                  aria-hidden={i >= 10 ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ── CONTACT — embedded email form (full-bleed blue band) ── */}
      <section className="contact-band" id="contact">
        <div className="contact-inner">
          <div className="section-spread" style={{ marginBottom: 20 }}>
            <span className="eyebrow">Contact</span>
            <span className="rule" />
          </div>
          <h2 className="contact-title">Let&apos;s Chat</h2>
          <p className="contact-lede" style={{ marginBottom: 16 }}>I love connecting with other designers, builders, and entrepreneurs — especially if you&apos;re interested in:</p>
          <ul className="contact-list">
            <li>help with product design and custom illustrations</li>
            <li>career development</li>
            <li>collaboration on a side project</li>
            <li>discussing the current state of design, technology, and AI</li>
          </ul>
          <p className="contact-lede">Shoot me a message if you want to chat!</p>
          <ContactForm />
        </div>
      </section>

      <footer className="site-foot">
        <div className="inner">
          <span className="left">kristin<span style={{ opacity: 0.6 }}>.garza</span> · UX Designer</span>
          <span className="right">
            <a href="https://www.linkedin.com/in/kristin-garza" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:kmkerney221@gmail.com">Email</a>
            <a href="/KristinGarzaResume.pdf" target="_blank" rel="noreferrer">Resume</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
