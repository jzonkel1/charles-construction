// Prefix asset paths with Vite's base URL so they resolve correctly
// whether served from the domain root or a GitHub Pages subpath.
export const asset = (p) => import.meta.env.BASE_URL + String(p).replace(/^\/+/, '')

export const BUSINESS = {
  name: 'Charles Construction',
  owner: 'Juan Charles',
  city: 'Corpus Christi, Texas',
  region: 'the Coastal Bend',
  phone: '(361) 251-9990',
  phoneHref: 'tel:+13612519990',
  email: 'juancharles720@gmail.com',
  emailHref: 'mailto:juancharles720@gmail.com',
}

// Inline SVG icon keys are mapped in components/Icons.jsx
export const SERVICES = [
  {
    icon: 'home',
    title: 'New Home Construction',
    desc: 'Custom-built homes from the slab up, engineered for Coastal Bend living and finished with lasting quality.',
  },
  {
    icon: 'reno',
    title: 'Home Renovations',
    desc: 'Breathe new life into your space with renovations that modernize, expand, and elevate your home.',
  },
  {
    icon: 'building',
    title: 'Commercial Construction',
    desc: 'Ground-up commercial structures built to code, on schedule, and ready for business.',
  },
  {
    icon: 'buildout',
    title: 'Commercial Build-Outs',
    desc: 'Turn raw or existing space into a functional, professional environment tailored to your operation.',
  },
  {
    icon: 'remodel',
    title: 'Remodeling',
    desc: 'Kitchens, baths, and full interiors remodeled with precise craftsmanship and clean execution.',
  },
  {
    icon: 'addition',
    title: 'Additions',
    desc: 'Add square footage that blends seamlessly — extra rooms, porches, and expansions done right.',
  },
  {
    icon: 'contract',
    title: 'General Contracting',
    desc: 'One accountable partner managing your entire build, from permits and crews to the final walkthrough.',
  },
  {
    icon: 'improve',
    title: 'Interior & Exterior Improvements',
    desc: 'Windows, siding, concrete, framing, and finishes that improve the look, value, and durability of any property.',
  },
]

export const WHY = [
  {
    num: '01',
    title: 'Experienced Craftsmanship',
    desc: 'Every project is built with attention to detail and lasting quality you can stand behind for years.',
  },
  {
    num: '02',
    title: 'Reliable Communication',
    desc: 'Clear timelines and honest updates from beginning to completion — you are never left guessing.',
  },
  {
    num: '03',
    title: 'Residential & Commercial',
    desc: "Whether it's your dream home or your business, we deliver dependable results that hold up.",
  },
  {
    num: '04',
    title: 'Local Corpus Christi Contractor',
    desc: 'Proudly serving homeowners and businesses throughout Corpus Christi and the Coastal Bend.',
  },
]

export const PROJECTS = [
  { img: asset('assets/project-1.webp'), tag: 'Residential', title: 'New Custom Home', desc: 'Ground-up single-family build with a fresh roofline and modern finishes.' },
  { img: asset('assets/project-2.webp'), tag: 'Commercial', title: 'Commercial Structure', desc: 'Block-and-steel commercial shell built to spec and to code.' },
  { img: asset('assets/project-3.webp'), tag: 'Renovation', title: 'Full Exterior Renovation', desc: 'Re-roof, cedar accents, and new openings on a complete home refresh.' },
  { img: asset('assets/project-4.webp'), tag: 'Additions', title: 'Covered Porch Addition', desc: 'Framed and finished porch expansion that transformed the front elevation.' },
  { img: asset('assets/project-5.webp'), tag: 'Commercial', title: 'Commercial Build-Out', desc: 'Interior structure and walls staged for a turnkey commercial space.' },
  { img: asset('assets/project-6.webp'), tag: 'Flatwork', title: 'Concrete & Sitework', desc: 'Poured walkways and flatwork with clean lines and a durable finish.' },
]

export const PROCESS = [
  { num: '1', title: 'Request a Free Estimate', desc: 'Reach out by phone or the form. Tell us about your project — no cost, no pressure.' },
  { num: '2', title: 'On-Site Consultation', desc: 'We visit your property, assess the scope, and answer every question in person.' },
  { num: '3', title: 'Detailed Project Plan', desc: 'You receive a clear plan, timeline, and transparent pricing before work begins.' },
  { num: '4', title: 'Construction Completed', desc: 'Our crew builds with care and keeps you updated through the final walkthrough.' },
]

export const TESTIMONIALS = [
  {
    quote: 'Juan and his crew built our new home exactly the way we pictured it. The communication was honest the whole way through and the quality speaks for itself.',
    name: 'Maria G.',
    role: 'Homeowner, Corpus Christi',
  },
  {
    quote: 'We hired Charles Construction for our commercial build-out and they delivered on time and on budget. Professional from the first estimate to the final walkthrough.',
    name: 'David R.',
    role: 'Business Owner, Coastal Bend',
  },
  {
    quote: 'They handled our full exterior renovation and the difference is night and day. Dependable, clean, and genuinely cared about getting the details right.',
    name: 'Sandra L.',
    role: 'Homeowner, Portland TX',
  },
]

export const TRUST = [
  'Locally Owned',
  'Residential & Commercial',
  'Quality Craftsmanship',
  'Reliable Service',
]

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
