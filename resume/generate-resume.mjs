// ─────────────────────────────────────────────────────────────
// Builds public/KristinGarzaResume.pdf from src/data/resume.js
//
// Runs automatically before every build (npm run build → Vercel deploy).
// Run by hand with:  npm run resume
//
// Shared content (skills, education, experience) comes from src/data/resume.js.
// PDF-only content (name header, contact pills, About summary) lives below.
// ─────────────────────────────────────────────────────────────
import PDFDocument from 'pdfkit'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { skills, education, experience } from '../src/data/resume.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const OUT = path.join(ROOT, 'public', 'KristinGarzaResume.pdf')
const FONTS = path.join(__dirname, 'fonts')

// ── PDF-ONLY CONTENT ─────────────────────────────────────────
const NAME = 'Kristin Garza'

const CONTACTS = [
  { text: 'Austin, TX' },
  { text: 'kristingarza.com', link: 'https://www.kristingarza.com' },
  { text: 'linkedin.com/in/kristin-garza', link: 'https://www.linkedin.com/in/kristin-garza' },
  { text: 'kmkerney221@gmail.com', link: 'mailto:kmkerney221@gmail.com' },
  { text: '207.232.2517', link: 'tel:+12072322517' },
]

const ABOUT =
  'Senior UX Designer with 10+ years of experience across enterprise financial services, product strategy, and leadership. ' +
  'I specialize in bringing clarity to complex institutional workflows and making data-dense tools feel simple, thoughtful, and human. ' +
  'My work is shaped by real needs and data but guided by instinct, bold choices, and design that challenges what’s expected. ' +
  'My goal is to lower barriers, create momentum, and help people feel more capable, confident, and connected to what matters.'

// ── DESIGN TOKENS ────────────────────────────────────────────
const C = {
  page: '#FBFAF4',
  clay: '#8E4A2E',
  eyebrow: '#9E644B',
  ink: '#1F1A0F',
  muted: '#7D7260',
  pillText: '#645842',
  pillLine: '#E3D9C3',
  hairline: '#E6DCC6',
  cap: '#6B5A45',
}

const PW = 612, PH = 792            // US Letter
const ML = 37, MR = 36
const TOP = 43, BOTTOM = PH - 24   // measured to the line box; visible margin ≈ 30pt

const LEFT_X = ML, LEFT_W = 180
const RIGHT_X = 244                  // "Experience" eyebrow
const DOT_X = 257.5                  // timeline line
const ENTRY_X = 271                  // entry text
const ENTRY_W = PW - MR - ENTRY_X

const BODY = 7.8
const BODY_LH = 14.6                  // bullet + about line height
const SKILL_LH = 12.6

// ── HELPERS ──────────────────────────────────────────────────
const clean = (s) => s.replace(/\s+/g, ' ').trim()   // HTML collapses spaces; match it

const doc = new PDFDocument({
  size: 'LETTER',
  margin: 0,
  bufferPages: true,
  info: { Title: 'Kristin Garza — Resume', Author: 'Kristin Garza' },
})

doc.registerFont('serif', path.join(FONTS, 'Joan-Regular.ttf'))
doc.registerFont('sans', path.join(FONTS, 'inter-latin-400-normal.woff'))
doc.registerFont('sans-md', path.join(FONTS, 'inter-latin-500-normal.woff'))
doc.registerFont('sans-sb', path.join(FONTS, 'inter-latin-600-normal.woff'))
doc.registerFont('mono', path.join(FONTS, 'IBMPlexMono-Regular.ttf'))
doc.registerFont('mono-md', path.join(FONTS, 'IBMPlexMono-Medium.ttf'))

// precomputed so measuring never switches the active font mid-line
const GAP_BODY = BODY_LH - doc.font('sans').fontSize(BODY).currentLineHeight(true)
const GAP_SKILL = SKILL_LH - doc.font('sans').fontSize(BODY).currentLineHeight(true)
const TRACK = -0.12                  // Inter reads slightly tight, like the Figma original

function paintBackground() {
  doc.rect(0, 0, PW, PH).fill(C.page)
}

let pageCount = 1
paintBackground()

function ensurePage(n) {
  while (pageCount < n + 1) {
    doc.addPage()
    paintBackground()
    pageCount++
  }
  doc.switchToPage(n)
}

function eyebrow(label, x, y, lineTo) {
  doc.font('mono-md').fontSize(8.5).fillColor(C.eyebrow)
  doc.text(label.toUpperCase(), x, y, { lineBreak: false, characterSpacing: 2.2 })
  if (lineTo) {
    const w = doc.widthOfString(label.toUpperCase(), { characterSpacing: 2.2 })
    doc.moveTo(x + w + 12, y + 4).lineTo(lineTo, y + 4).lineWidth(0.6).strokeColor(C.hairline).stroke()
  }
}

function pill(text, x, y, { font = 'mono', size = 7.5, padX = 8, h = 14.4, spacing = 0.6, link } = {}) {
  doc.font(font).fontSize(size)
  const tw = doc.widthOfString(text, { characterSpacing: spacing })
  const w = tw + padX * 2
  doc.roundedRect(x, y, w, h, h / 2).lineWidth(0.8).strokeColor(C.pillLine).stroke()
  doc.fillColor(C.pillText).text(text, x + padX, y + (h - size) / 2 + 0.3, { lineBreak: false, characterSpacing: spacing })
  if (link) doc.link(x, y, w, h, link)
  return w
}

function gradCap(cx, cy) {
  doc.save()
  doc.fillColor(C.cap)
  // board
  doc.polygon([cx - 6.5, cy - 1], [cx, cy - 4], [cx + 6.5, cy - 1], [cx, cy + 2]).fill()
  // cap body
  doc.polygon([cx - 3.8, cy + 0.6], [cx, cy + 2.4], [cx + 3.8, cy + 0.6], [cx + 3.8, cy + 3.4], [cx, cy + 5], [cx - 3.8, cy + 3.4]).fill()
  // tassel
  doc.moveTo(cx + 5.2, cy - 0.4).lineTo(cx + 5.2, cy + 3.6).lineWidth(0.7).strokeColor(C.cap).stroke()
  doc.restore()
}

// ══ HEADER (page 1) ═════════════════════════════════════════
doc.font('serif').fontSize(34).fillColor(C.clay)
doc.text(NAME, ML - 1, TOP - 4, { lineBreak: false, characterSpacing: 8.2 })

let x = ML
const pillY = 79
for (const c of CONTACTS) {
  x += pill(c.text, x, pillY, { font: 'sans', size: 7.6, padX: 8, h: 15, spacing: 0.35, link: c.link }) + 7
}

let y = 116
eyebrow('About', ML, y, PW - MR)
y += 19
doc.font('sans').fontSize(BODY).fillColor(C.ink)
doc.text(ABOUT, ML, y, { width: 414, lineGap: GAP_BODY, characterSpacing: TRACK })
y = doc.y + 30

// ══ TWO COLUMNS ═════════════════════════════════════════════
const colTop = y
const left = { page: 0, y: colTop }
const right = { page: 0, y: colTop }

function newColumnPage(col, label, x, lineTo) {
  col.page += 1
  ensurePage(col.page)
  col.y = TOP
  eyebrow(label, x, col.y, lineTo)
  col.y += 32
}

// ── LEFT: SKILLS ──
ensurePage(0)
eyebrow('Skills', LEFT_X, left.y)
left.y += 30
for (const s of skills) {
  doc.font('sans').fontSize(BODY)
  const bodyH = doc.heightOfString(clean(s.body), { width: LEFT_W, lineGap: GAP_SKILL, characterSpacing: TRACK })
  if (left.y + 12.6 + bodyH > BOTTOM) newColumnPage(left, 'Skills', LEFT_X)
  ensurePage(left.page)
  doc.font('sans-sb').fontSize(BODY).fillColor(C.clay).text(s.title, LEFT_X, left.y, { width: LEFT_W, lineBreak: false })
  left.y += 12.6
  doc.font('sans').fontSize(BODY).fillColor(C.ink).text(clean(s.body), LEFT_X, left.y, { width: LEFT_W, lineGap: GAP_SKILL, characterSpacing: TRACK })
  left.y = doc.y + 3
}

// ── LEFT: EDUCATION ──
{
  const eduH = 32 + education.reduce((h, e) => h + 40 + (e.note ? 12 : 0), 0)
  if (left.y + 30 + eduH > BOTTOM) {
    left.page += 1
    left.y = TOP
  } else {
    left.y += 30
  }
  ensurePage(left.page)
  eyebrow('Education', LEFT_X, left.y)
  left.y += 30
  for (const e of education) {
    doc.font('sans-sb').fontSize(8.5).fillColor(C.clay)
      .text(`${clean(e.school)} · ${e.year}`, LEFT_X, left.y, { width: LEFT_W, lineBreak: false })
    left.y += 13
    doc.font('sans').fontSize(8.5).fillColor(C.ink)
      .text(clean(e.degree), LEFT_X, left.y, { width: LEFT_W, lineGap: 2.5 })
    left.y = doc.y
    if (e.note) {
      doc.font('sans').fontSize(9).fillColor(C.muted).text(e.note, LEFT_X, left.y + 1, { width: LEFT_W, lineBreak: false })
      left.y += 13
    }
    left.y += 14
  }
}

// ── RIGHT: EXPERIENCE (timeline) ──
ensurePage(0)
eyebrow('Experience', RIGHT_X, right.y)
right.y += 27

function bulletHeight(b) {
  doc.font('sans').fontSize(BODY)
  return doc.heightOfString(`${b.label}: ${clean(b.body)}`, { width: ENTRY_W, lineGap: GAP_BODY, characterSpacing: TRACK })
}

function entryHeight(job) {
  doc.font('sans-md').fontSize(9.6)
  const titleH = doc.widthOfString(`${job.title} | ${job.company}`) <= ENTRY_W ? 23 : 42
  return 24 + titleH + job.bullets.reduce((h, b) => h + bulletHeight(b) + 2.5, 0)
}

experience.forEach((job, i) => {
  const h = entryHeight(job)
  if (right.y + h > BOTTOM) newColumnPage(right, 'Experience', RIGHT_X)
  ensurePage(right.page)

  const top = right.y

  // date pill
  pill(job.dates, ENTRY_X - 1, top, { font: 'mono', size: 7.5, padX: 8.5, h: 14.4, spacing: 0.7 })
  let ey = top + 24

  // title | company
  doc.font('sans-md').fontSize(9.6).fillColor(C.ink)
  const titleFits = doc.widthOfString(`${job.title} | ${job.company}`) <= ENTRY_W
  if (titleFits) {
    doc.text(`${job.title} `, ENTRY_X, ey, { continued: true, lineBreak: false })
    doc.font('sans').text(`| ${job.company}`, { lineBreak: false })
    ey += 23
  } else {
    doc.text(job.title, ENTRY_X, ey, { width: ENTRY_W, lineBreak: false })
    ey += 18
    doc.font('sans').fontSize(9.6).text(job.company, ENTRY_X, ey, { width: ENTRY_W, lineBreak: false })
    ey += 24
  }

  // bullets
  for (const b of job.bullets) {
    doc.font('sans-sb').fontSize(BODY).fillColor(C.ink)
      .text(`${b.label}: `, ENTRY_X, ey, { width: ENTRY_W, continued: true, lineGap: GAP_BODY, characterSpacing: TRACK })
    doc.font('sans').text(clean(b.body), { lineGap: GAP_BODY, characterSpacing: TRACK })
    ey = doc.y + 2.5
  }

  const isLast = i === experience.length - 1
  const gap = isLast ? 0 : 22

  // timeline line (runs on to the next entry), then the marker on top of it
  doc.moveTo(DOT_X, top + 7.2).lineTo(DOT_X, Math.min(ey + (isLast ? 14 : gap), BOTTOM + 14))
    .lineWidth(0.8).strokeColor(C.hairline).stroke()
  if (job.kind === 'education') {
    doc.rect(DOT_X - 7.5, top - 1, 15, 14).fill(C.page)
    gradCap(DOT_X, top + 6)
  } else {
    doc.circle(DOT_X, top + 7.2, 4).fill(C.clay)
  }

  right.y = ey + gap
})

// ── WRITE ──
const stream = fs.createWriteStream(OUT)
doc.pipe(stream)
doc.end()
stream.on('finish', () => console.log(`Resume PDF → ${path.relative(ROOT, OUT)} (${pageCount} page${pageCount > 1 ? 's' : ''})`))
stream.on('error', (e) => { console.error(e); process.exit(1) })
