import heroPhoto from './assets/photos/hero.jpg'
import aboutPhoto from './assets/photos/about.jpg'
import svcInstall from './assets/photos/svc-1-install.jpg'
import svcSanding from './assets/photos/svc-2-sanding.jpg'
import svcRefinish from './assets/photos/svc-3-refinish.png'
import svcRepairs from './assets/photos/svc-4-repairs.jpg'
import svcResidential from './assets/photos/svc-5-residential.jpg'
import svcCommercial from './assets/photos/svc-6-commercial.jpg'
import ba1Before from './assets/photos/ba1-before.jpg'
import ba1After from './assets/photos/ba1-after.jpg'
import ba2Before from './assets/photos/ba2-before.jpg'
import ba2After from './assets/photos/ba2-after.jpg'
import ba3Before from './assets/photos/ba3-before.jpg'
import ba3After from './assets/photos/ba3-after.jpg'
import gallery1 from './assets/photos/gallery-1.jpg'
import gallery2 from './assets/photos/gallery-2.jpg'
import gallery3 from './assets/photos/gallery-3.jpg'
import gallery4 from './assets/photos/gallery-4.jpg'
import gallery5 from './assets/photos/gallery-5.jpg'
import gallery6 from './assets/photos/gallery-6.jpg'
import gallery7 from './assets/photos/gallery-7.jpg'
import gallery8 from './assets/photos/gallery-8.jpg'

export const HERO_PHOTO = heroPhoto
export const ABOUT_PHOTO = aboutPhoto

export const DESKTOP_NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#area', label: 'Service Area' },
  { href: '#faq', label: 'FAQ' },
]

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#before', label: 'Before & After' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#area', label: 'Service Area' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export const TRUST = [
  { big: '10+ Years', small: 'Serving the East Bay' },
  { big: 'Licensed & Insured', small: 'Certificates on request' },
  { big: '4.9 ★', small: '59 reviews on Yelp' },
  { big: 'Free Estimates', small: 'Photos welcome' },
]

export const ABOUT_STATS = [
  { n: '10+', l: 'Years in business' },
  { n: '4.9★', l: 'Yelp rating' },
  { n: '59', l: 'Yelp reviews' },
]

export const CREDENTIALS = [
  'License # — to be added',
  'Insurance cert — to be added',
  'Certifications — to be added',
]

export const SERVICES = [
  { num: '01', title: 'Hardwood Installation', body: 'New solid and engineered hardwood, plank or pattern, over wood or concrete subfloors — including moisture testing and acclimation.', tag: 'Solid · Engineered · Pattern', ph: 'install — plank being nailed down', img: svcInstall },
  { num: '02', title: 'Sanding', body: 'Multi-pass machine sanding with dust containment, hand-worked edges and corners, and a flat, ripple-free surface ready for finish.', tag: 'Dust-contained', ph: 'sanding — drum sander mid-pass', img: svcSanding },
  { num: '03', title: 'Refinishing', body: 'Water-based or oil finishes, custom stain matching, matte through gloss sheens. Bring tired floors back without replacing a board.', tag: 'Custom stain matching', ph: 'refinishing — finish being rolled on', img: svcRefinish },
  { num: '04', title: 'Repairs', body: 'Board replacement, water and pet damage, squeaks, gaps, transitions and stair treads — woven in so the patch disappears.', tag: 'Board weaving', ph: 'repair — boards being woven in', img: svcRepairs },
  { num: '05', title: 'Residential', body: 'Houses, condos and apartments, from a single hallway to a whole-home refinish. We work room by room so you can stay put.', tag: 'Homes & condos', ph: 'residential — finished living room', img: svcResidential },
  { num: '06', title: 'Commercial', body: 'Offices, studios, retail and multi-unit buildings, scheduled nights and weekends so your business keeps running.', tag: 'Nights & weekends', ph: 'commercial — office or studio floor', img: svcCommercial },
]

export const SERVICE_OPTIONS = [
  'Hardwood Installation',
  'Sanding',
  'Refinishing',
  'Repairs',
  'Residential Project',
  'Commercial Project',
]

export const BEFORE_AFTER = [
  { id: 0, caption: 'Before and after, Refinished Douglas fir.', beforePh: 'BEFORE — worn boards', afterPh: 'AFTER — refinished floor', beforeImg: ba1Before, afterImg: ba1After },
  { id: 1, caption: 'Old Douglas Fir Floor Before and After.', beforePh: 'BEFORE — bare, damaged boards', afterPh: 'AFTER — refinished floor', beforeImg: ba2Before, afterImg: ba2After },
  { id: 2, caption: 'Whole room brought back — sanded, stained and sealed in four days.', beforePh: 'BEFORE — worn, stained floor', afterPh: 'AFTER — refinished floor', beforeImg: ba3Before, afterImg: ba3After },
]

export const GALLERY = [
  { slot: 'g1', cap: 'Living room and stair hall, gloss finish', ph: 'living room, wide', ratio: '4/3', img: gallery1 },
  { slot: 'g2', cap: 'Open-plan floor refinished around the kitchen', ph: 'open plan', ratio: '4/3', img: gallery2 },
  { slot: 'g3', cap: 'Hallway plank install, wire-brushed oak', ph: 'hallway', ratio: '4/3', img: gallery3 },
  { slot: 'g4', cap: 'New stair treads and risers, mid-install', ph: 'stairs in progress', ratio: '4/3', img: gallery4 },
  { slot: 'g5', cap: 'Light natural oak in a furnished sitting room', ph: 'sitting room', ratio: '4/3', img: gallery5 },
  { slot: 'g6', cap: 'Stairs rebuilt in solid oak, ready for finish', ph: 'stairs', ratio: '4/3', img: gallery6 },
  { slot: 'g7', cap: 'Whole-floor refinish through the main level', ph: 'main level', ratio: '4/3', img: gallery7 },
  { slot: 'g8', cap: 'Landing and entry detail, red oak', ph: 'landing detail', ratio: '4/3', img: gallery8 },
]

export const WHY = [
  { num: '01', title: 'Mugi does the work himself', body: 'The person who quotes your floor is the one sanding it. On bigger jobs he brings a trusted helper — never a subcontracted crew passing your job along.' },
  { num: '02', title: 'Dust-contained sanding', body: 'Vented collection and sealed-off rooms, so your cabinets and closets aren’t full of fine wood dust.' },
  { num: '03', title: 'Honest assessments', body: 'If a floor can be saved, we’ll say so. If replacing is genuinely cheaper long-term, we’ll say that too.' },
  { num: '04', title: 'Written, itemized quotes', body: 'Prep, materials, coats and stairs all listed. The final invoice matches the quote unless you change scope.' },
  { num: '05', title: 'Clean site every evening', body: 'Tools stowed, floors swept, walkways clear. You get your house back at the end of each day.' },
  { num: '06', title: 'Local for 10+ years', body: 'We know East Bay housing stock — old-growth fir, red oak, Victorian subfloors, hillside moisture.' },
]

export const REVIEWS = [
  { quote: 'We were so pleased with our experience with Mugi. His quote was clear and reasonable, and he helped me understand upfront what challenges might arise. We hired him to install new red oak in half our home and to refinish some existing red oak in the remainder of the house. He seamlessly blended the old with the new and it looks incredible. They started right away and moved quickly; finishing the whole project in under 2 weeks. I would highly recommend using Mugi!', name: 'Cia G.', meta: 'Albany, CA · Yelp' },
  { quote: 'Mugi did a wonderful job refinishing our white oak floors! Reasonably priced, easy to communicate with, and worked around our schedule. We are so happy with our beautiful refinished floors. Thank you Mugi!!!', name: 'Kyle C.', meta: 'Outer Sunset, San Francisco · Yelp' },
  { quote: 'Mugi was the best of all worlds. He was cheaper than other quotes but then did an amazing job on quality. He was able to text and communicate about ordering the materials and helped pick them up. He is old school get the job done and get it done right.', name: 'Ben N.', meta: 'Pinole, CA · Yelp' },
  { quote: 'One of the things that struck me most about Mugi was how he came across as an artist more than a contractor. We ended up hiring him for repair work after a backed up drain flooded the house. I had gotten multiple quotes, including one from a guy that originally redid our floors when we bought the place in 2019 and had really impressed me. However, not only did Mugi outbid him, the floors came out beautiful, and he did most of the work himself. I also want to comment that Mugi was excellent at communicating throughout the process, which really helped as we were making some adjustments along the way with all the other contract work that was being done parallel.', name: 'Ken L.', meta: 'Oakland, CA · Yelp' },
  { quote: 'We discovered that water had been seeping under the carpet at a door & there were rotted, moldy floorboards underneath. We wanted to replace the flooring asap and Mugi did a great job for a very reasonable price. He tore out & took away the old carpet, made repairs & installed new vinyl plank flooring all in one day. Very happy with the results and the total price.', name: 'Kristen W.', meta: 'Berkeley, CA · Yelp' },
  { quote: 'The quality and craftsmanship of Mugi’s installation of a 3,000 sq. ft. white oak floor in our church’s 75 year old sanctuary was far beyond our greatest expectations. Mugi was professional in every way — cooperative, communicative, considerate, and thoughtful. He always did what he said he would do, how and when he said he would do it. His attention to detail was remarkable. His quote was far below the other three local quotes we received. His solutions to the numerous inherent challenges of rejuvenating our historic building demonstrated exceptional experience, creativity and an authentic commitment to listening. We asked for a floor that would last more than 50 years. We believe he gave us just that. He will be the only flooring professional we ever call again.', name: 'David R.', meta: 'San Jose, CA · Yelp' },
  { quote: 'I have used MGL floors three times to refinish different rooms in my home.', name: 'Linda T.', meta: 'Berkeley, CA · Yelp' },
]

export const CITIES = ['Alameda', 'Emeryville', 'Albany', 'El Cerrito', 'Piedmont', 'Richmond', 'San Leandro', 'Kensington']

export const HOURS = [
  { d: 'Monday – Friday', t: '8:00am – 6:00pm' },
  { d: 'Saturday', t: '9:00am – 4:00pm' },
  { d: 'Sunday', t: 'Closed · messages answered' },
]

export const ESTIMATE_STEPS = [
  { n: '01', t: 'Tell us the rooms, rough square footage and what’s wrong.' },
  { n: '02', t: 'Upload photos — wide shots plus close-ups of damage and transitions.' },
  { n: '03', t: 'We reply within one business day with a range, then confirm on site.' },
]

export const FAQS = [
  { q: 'How long does refinishing take?', a: 'Most homes take three to five days: one day of sanding, then coats of finish with drying time between. Water-based finishes let you walk on the floor the next day; oil-based needs a little longer. We give you a day-by-day plan before we start.' },
  { q: 'Do you contain the dust?', a: 'Yes. We sand with dust-containment equipment vented to a collector, tape off doorways and cover vents. It is not surgically clean, but the difference from old-style sanding is dramatic — most clients stay in the house.' },
  { q: 'Can my floors be refinished, or do they need replacing?', a: 'If there is at least 1/16" of wood above the tongue, they can usually be sanded. Deep cupping, pet-urine staining through the board, or previous over-sanding are the main reasons to replace. Send photos and we’ll tell you honestly.' },
  { q: 'What does it cost?', a: 'Refinishing typically runs a few dollars per square foot; new installation depends on the wood and subfloor. Every floor is different — stairs, closets, repairs, and moisture issues all change the number, which is why we quote from photos or an in-person visit rather than a flat rate.' },
  { q: 'Can we stay in the house during the work?', a: 'Usually yes, if you can keep off the finished area while it cures. We work room by room when possible and coordinate the schedule around pets and kids.' },
  { q: 'Do you take commercial jobs?', a: 'Regularly — offices, studios, retail, and multi-unit buildings. We can work nights and weekends so your space stays open during business hours.' },
  { q: 'Are you licensed and insured?', a: 'Yes, and we’re happy to send current certificates before work begins. License and insurance details are listed at the bottom of this page.' },
]
