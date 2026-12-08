// All copy for the "sticker pop" page lives here. Edit this file to change what the site says.

export const PROFILE = {
  name: 'Ajal Odora Jonathan',
  wordmark: 'odora',
  role: 'Software engineer',
  city: 'Kampala',
  email: 'odorajonathan@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ODORA0' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ajal-odora-jonathan-988805231/' },
  ],
  ring: 'software engineer ✦ team lead ✦ full stack ✦ builder ✦',
  stack: 'full stack, end to end',
  photoAlt: 'Ajal Odora Jonathan in a black double-breasted suit, smiling',
}

export const ABOUT = {
  headline: 'I build software people rely on.',
  body:
    "I'm Ajal Odora Jonathan, a full-stack software engineer in Kampala. I lead engineering teams and build software end to end: the architecture, the backend, the integrations and the interfaces people actually use. I've shipped national-scale platforms for governments and open-source software for health systems across Africa, and I pick up whatever stack the problem needs.",
}

// Photos used around the page. Each has a cut-out version (background removed, used
// in About, Contact and the Work hover) and a small round head crop (used in the bands).
// Files live in public/images/gallery/; w and h are the full cut-out's size. `sm` is a
// 640px-wide copy for phones (make new ones with scripts/webp.sh).
export interface Photo {
  cut: string
  sm?: string
  head: string
  w: number
  h: number
  alt: string
}
export const PHOTOS = {
  laugh: { cut: 'laugh-cut.webp', sm: 'laugh-cut-sm.webp', head: 'laugh-head.webp', w: 1043, h: 1100, alt: 'Ajal laughing, seated, in a white polo' },
  arms: { cut: 'arms-cut.webp', sm: 'arms-cut-sm.webp', head: 'arms-head.webp', w: 1092, h: 1300, alt: 'Ajal with arms crossed, in a navy zip sweater' },
  mono: { cut: 'mono-cut.webp', sm: 'mono-cut-sm.webp', head: 'mono-head.webp', w: 995, h: 900, alt: 'Black-and-white photo of Ajal smiling in chrome sunglasses' },
  sky: { cut: 'sky-cut.webp', head: 'sky-head.webp', w: 579, h: 900, alt: 'Ajal smiling in green mirrored sunglasses' },
} satisfies Record<string, Photo>
export type PhotoKey = keyof typeof PHOTOS

// The code card in the About section, one line per entry. Each line is a list of
// [token type, text] pairs so it can be coloured like an editor.
export type Tok = 'kw' | 'name' | 'key' | 'str' | 'bool' | 'p' | 'cm'
export const CODE: { file: string; lines: [Tok, string][][] } = {
  file: 'odora.ts',
  lines: [
    [['kw', 'const '], ['name', 'odora'], ['p', ' = {']],
    [['key', '  role'], ['p', ': '], ['str', "'software engineer'"], ['p', ',']],
    [['key', '  base'], ['p', ': '], ['str', "'Kampala, UG'"], ['p', ',']],
    [['key', '  builds'], ['p', ': ['], ['str', "'backends'"], ['p', ', '], ['str', "'frontends'"], ['p', ', '], ['str', "'integrations'"], ['p', '],']],
    [['key', '  leads'], ['p', ': '], ['bool', 'true'], ['p', ',']],
    [['key', '  stack'], ['p', ': '], ['str', "'whatever the problem needs'"], ['p', ',']],
    [['p', '}']],
    [],
    [['name', 'odora'], ['p', '.'], ['key', 'ship'], ['p', '()'], ['cm', '  // ✓ deployed']],
  ],
}

// The two scrolling bands. Row one: projects and tools. Row two: a bit of code.
// A `{ photo }` entry drops a round photo sticker into the band.
export type MarqueeItem = string | { photo: PhotoKey }
export const MARQUEE: { projects: MarqueeItem[]; code: string[] } = {
  projects: [
    'Revenue systems', { photo: 'sky' }, 'Port operations', 'Visitor access', { photo: 'mono' }, 'Student platforms', 'Health records', { photo: 'laugh' },
    'Java', 'React', 'TypeScript', { photo: 'arms' }, 'Quarkus', 'Spring Boot', 'PostgreSQL', 'Docker',
  ],
  code: [
    'git push origin main', '</>', 'npm run build', '{ build: anything }', '200 OK', '=> shipped', 'SELECT * FROM ideas;', '✓ tests passed',
  ],
}

// Big list at the top of the Work section: the kinds of systems built, never product names.
// Hovering a line shows a photo.
export interface Project {
  name: string
  photo: PhotoKey
  href?: string
}
export const PROJECTS: Project[] = [
  { name: 'Government revenue and tax', photo: 'sky' },
  { name: 'Port and logistics operations', photo: 'mono' },
  { name: 'Park and visitor access', photo: 'arms' },
  { name: 'Student and education platforms', photo: 'laugh' },
  { name: 'Health records and data', photo: 'sky' },
]

// Websites built for clients, listed under the systems above. Hovering a line shows a
// screenshot of the site (images in public/images/sites/); on phones it shows inline.
export interface Site {
  name: string
  what: string
  href: string
  shot: string
}
export const SITES: Site[] = [
  {
    name: 'Deebah Accountancy',
    what: 'Website for an accounting and tax firm in Kampala',
    href: 'https://www.deebahaccountancy.com/',
    shot: 'deebah.webp',
  },
  {
    name: 'The Lowkey Creative',
    what: 'Portfolio for a graphic designer, with a draggable wall of work',
    href: 'https://thelowkeycreative.pages.dev/',
    shot: 'lowkey.webp',
  },
]

export interface WorkArea {
  title: string
  items: { name: string; href?: string }[]
}

export const WORK: WorkArea[] = [
  {
    title: 'What I do',
    items: [
      { name: 'Backend services and APIs' },
      { name: 'Web apps and UI' },
      { name: 'Integrations' },
      { name: 'Offline-first apps' },
      { name: 'Data and dashboards' },
      { name: 'System architecture' },
      { name: 'Leading teams' },
    ],
  },
  {
    title: 'Open source',
    items: [
      { name: 'openmrs-module-billing', href: 'https://github.com/openmrs/openmrs-module-billing' },
      { name: 'O3 billing app', href: 'https://github.com/openmrs/openmrs-esm-billing-app' },
      { name: 'O3 form engine', href: 'https://github.com/openmrs/openmrs-esm-form-engine-lib' },
      { name: 'O3 patient chart', href: 'https://github.com/openmrs/openmrs-esm-patient-chart' },
    ],
  },
  {
    title: 'Community',
    items: [{ name: 'OpenMRS Implementers Conference, Mozambique 2019' }, { name: 'UgandaEMR Hackathon 2019' }],
  },
]

export interface PathStop {
  when: string
  title: string
  detail?: string
}

// Newest first.
export const PATH: PathStop[] = [
  {
    when: 'Now',
    title: 'Lead Software Engineer, Kairos Innovations',
    detail: 'Leading the engineering team: setting technical direction, designing system architecture and reviewing the work that ships.',
  },
  {
    when: 'Nov 2025 – now',
    title: 'Software Engineer, Kairos Innovations & BSMAT Technologies',
    detail: 'Built national-scale government platforms end to end, from backend services and integrations to the web interfaces people use.',
  },
  {
    when: 'Oct 2021 – Sep 2025',
    title: 'Software Engineer, Makerere University School of Public Health (HISTAC)',
    detail: 'Built open-source health record software and supported national rollouts in Uganda, Ethiopia, Namibia and Rwanda.',
  },
  {
    when: 'Feb 2020 – Sep 2021',
    title: 'Health Informatics Developer, UCSF',
    detail: 'Connected clinic records to national reporting and built dashboards that helped health programmes track care.',
  },
  { when: '2021', title: 'BSc Information Systems & Design, Bugema University' },
]

export const CONTACT = {
  prompt: 'Have something you want built? Tell me about it.',
}
