// ─────────────────────────────────────────────────────────────
// RESUME — single source of truth
//
// Everything in this file shows up in BOTH places:
//   • the About page (src/pages/About.jsx)
//   • the downloadable PDF (resume/generate-resume.mjs → public/KristinGarzaResume.pdf)
//
// Edit here, push, and both update. The PDF is rebuilt on every deploy.
//
// Website-only pieces (intro, Outside of Work, Contact) live in About.jsx.
// PDF-only pieces (name header, contact pills, About summary) live in
// resume/generate-resume.mjs.
// ─────────────────────────────────────────────────────────────

export const skills = [
  { title: 'Product Design & Strategy', body: 'Problem framing, defining product vision, simplifying data-dense workflows, information architecture, and scalable UX patterns.' },
  { title: 'Execution & Craft', body: 'High-fidelity prototyping, interaction design, micro-interactions, and experiences that feel approachable, accessible, and enjoyable.' },
  { title: 'Research & Insights', body: 'User interviews, usability testing (UserTesting, Qualtrics), synthesizing complex insights, and using them to guide clear, confident product decisions.' },
  { title: 'AI-Augmented & Technical Workflows', body: 'Harnessing AI as a design partner to explore concepts faster within real constraints — prompting with design systems and technical requirements in mind, stress-testing clickable code prototypes, and using judgment, craft, and front-end fundamentals to choose which directions to pursue and what ultimately ships.' },
  { title: 'Systems Thinking', body: 'Architecting solutions across fragmented enterprise ecosystems; service blueprinting end-to-end journeys against technical, regulatory, and organizational constraints.' },
  { title: 'Regulatory & Compliance UX', body: 'Designing within strict financial regulations and sensitive client-data constraints, translating complex compliance and security requirements into experiences that feel clear, trustworthy, and human.' },
  { title: 'Collaboration & Product Delivery', body: 'Agile delivery (JIRA, Confluence), partnering with cross-functional teams, and aligning stakeholders through clear narratives and user-informed decisions.' },
]

export const education = [
  { degree: 'Human Centered Design Certificate', school: 'Cornell University (Online)', year: '2025' },
  { degree: 'BS Psychology  -  Cognitive Neuroscience', school: 'University of Denver', year: '2014', note: 'Magna Cum Laude' },
]

// Newest first. `kind: 'education'` swaps the timeline dot for a grad-cap icon on the PDF.
export const experience = [
  {
    dates: 'July 2026 – Present',
    title: 'Senior Product Designer, Retail Trading',
    company: 'Charles Schwab',
    bullets: [
      { label: 'Prediction Markets & Order Entry', body: "Sole designer across web, iOS, and Android for the trade ticket and core order-entry experiences, including options and Schwab's new prediction markets offering, designing toward a Q1 2027 launch in a heavily regulated environment." },
      { label: 'Simplifying a Complex Instrument', body: 'Translating predictions built on binary options into plain-language events that make discovery easy and help clients take a stance, while preserving the data and risk clarity needed for an informed decision. Partner with legal to meet broker-dealer obligations and stress-test the highest-risk assumptions.' },
      { label: 'Discovery-Led Product Definition', body: "Led discovery with product owners to define success at each stage of the journey and shape the end-to-end flow before requirements were written, reversing the team's requirements-first process. Now validating the experience through usability testing on mobile and web with the research team." },
      { label: 'AI-Augmented Prototyping', body: 'Use Figma Make and VS Code to move from journey maps to coded prototypes, surfacing integration gaps and technical constraints with engineering early rather than at handoff.' },
    ],
  },
  {
    dates: '2022 – 2025',
    title: 'Lead UX Designer, Trading',
    company: 'Fidelity Investments',
    bullets: [
      { label: 'Platform Ecosystem Strategy', body: 'Unified 15+ trading applications under a standardized design system, replacing legacy fragmentation with reusable atomic components. Delivered a cohesive, human-centered platform experience while reducing development overhead and accelerating speed-to-market.' },
      { label: 'Strategic Leadership & Product Vision', body: 'Partnered with PM and Engineering leadership to align disparate trading squads under a unified roadmap. Led prioritization of high-impact design work within technical and regulatory constraints, focusing on the flows that most improved client confidence and day-to-day usability.' },
      { label: 'Performance Optimization', body: 'Redesigned data-dense trading interfaces to reduce costly trade errors and service inquiries that burdened product, sales, and service teams. Turned legacy bottlenecks into approachable, clear, high-velocity workflows that increased satisfaction and efficiency.' },
      { label: 'AI-Driven Delivery', body: 'Leveraged AI-augmented workflows to explore concepts, prototype, and test more quickly, enabling earlier alignment on complex, technical features without sacrificing craft or clarity.' },
    ],
  },
  {
    dates: '2021 – 2022',
    title: 'UX Designer, Core Platform Utilities',
    company: 'Fidelity Investments',
    bullets: [
      { label: 'User Research', body: 'Conducted targeted user research and usability testing to understand complex institutional workflows, translating findings into clearer, more intuitive designs for platform-wide utilities (search, workflow management, security & authentication, help systems).' },
      { label: 'Cross-functional Leadership', body: 'Facilitated design workshops with developers, product owners, and user groups to build shared understanding and keep complex decisions anchored in real user needs.' },
      { label: 'Strategic Insights', body: 'Provided design leadership and visual strategy for internal and client-facing solutions, guiding teams through the transition from legacy workflows to more cohesive, human-centered digital experiences.' },
    ],
  },
  {
    dates: '2021',
    title: 'UX Design Immersive',
    company: 'General Assembly',
    kind: 'education',
    bullets: [
      { label: 'Intensive Career Transition', body: 'Completed a 1000+ hour immersive program with a dedicated outcomes focus, mastering the end-to-end product lifecycle from discovery to delivery, with a focus on complex, multi-stakeholder problems.' },
      { label: 'Sharper Sense (Client Consultancy)', body: 'Led a high-impact design sprint to define product strategy and core feature sets for a biotech company, delivering a full handoff of a high-fidelity prototyped site and strategic content that facilitated successful seed funding and initial launch.' },
      { label: 'Epic Funds (Client Consultancy)', body: 'Led a comprehensive product discovery and redesign process for a private equity fund. Provided strategic consultation to determine optimal product-market fit between a promotional site and a functional technology platform, resulting in increased brand clarity and consumer engagement.' },
      { label: 'Stakeholder Management', body: 'Developed and presented high-fidelity prototypes and research synthesis to local business partners, ensuring design solutions aligned with technical constraints and business goals.' },
    ],
  },
  {
    dates: '2014 – 2021',
    title: 'Trading, Leadership, Operations & Project Management',
    company: 'Fidelity Investments',
    bullets: [
      { label: 'Strategic Career Progression', body: 'Progressed through foundational roles from retail trading and brokerage operations to Agile project management, team leadership, and new employee onboarding.' },
      { label: 'Service Design & Onboarding', body: 'Directed site-wide onboarding for 150+ new hires, redesigning the training user journey to drastically reduce speed-to-proficiency and improve employee engagement.' },
      { label: 'Operational Strategy & Cost Savings', body: 'Delivered $1.2M in annual cost savings by re-engineering a 500-person operations workflow  -  utilizing systems thinking to define new performance metrics and career progressions.' },
      { label: 'Early UX Leadership', body: "Awarded 1st place in Fidelity's company-wide Process Improvement Competition for a user-centered redesign of the account re-registration process; advised mobile and web trading squads on design decisions via the Young Savvy Advisory Board; attended and provided internal SME guidance at hackathon conference to help modernize an internal operations application." },
    ],
  },
]
