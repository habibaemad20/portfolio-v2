// ضيفي مشروع جديد = ضيفي كائن جديد هنا
// cats: react / js / html / full / design
export const projects = [
  {
    id: 'skyora', cats: ['react', 'full'], emoji: '🌦️', img: '/projects/skyora.png',
    tech: ['React', 'API'],
    live: 'https://skyoraa.vercel.app/', repo: '#',
    ar: { t: 'Skyora', d: 'تطبيق طقس يعتمد على API، وهو النسخة الأولى من المشروع.' },
    en: { t: 'Skyora', d: 'A weather app powered by an API, built as the first version of the project.' },
  },
  {
    id: 'gadgetize', cats: ['full'], emoji: '🛒', img: '/projects/gadgetize.png',
    tech: ['E-Commerce', 'NTI'],
    live: 'https://habibaemad20.github.io/NTI-project/', repo: 'https://github.com/habibaemad20/NTI-project',
    ar: { t: 'Gadgetize', d: 'موقع تجارة إلكترونية.' },
    en: { t: 'Gadgetize', d: 'An e-commerce website.' },
  },
  {
    id: 'restaurant', cats: ['full'], emoji: '🍽️', img: '/projects/resturant.png',
    tech: ['Full Website'],
    live: 'https://habibaemad20.github.io/Brastra/', repo: 'https://github.com/habibaemad20/Brastra',
    ar: { t: 'Restaurant', d: 'موقع مطعم متكامل.' },
    en: { t: 'Restaurant', d: 'A complete restaurant website.' },
  },
  {
    id: 'tasky', cats: ['js'], emoji: '✅', img: '/projects/tasky.png',
    tech: ['JavaScript'],
    live: 'https://habibaemad20.github.io/Tasky/', repo: 'https://github.com/habibaemad20/Tasky',
    ar: { t: 'Tasky List', d: 'تطبيق قائمة مهام بـ JavaScript.' },
    en: { t: 'Tasky List', d: 'A to-do list app built with JavaScript.' },
  },

  {
    id: 'agency', cats: ['html'], emoji: '🏢', img: '/projects/agency.png',
    tech: ['HTML', 'CSS'],
    live: 'https://habibaemad20.github.io/simplyy/', repo: 'https://github.com/habibaemad20/simplyy',
    ar: { t: 'Agency Website', d: 'موقع وكالة بـ HTML وCSS.' },
    en: { t: 'Agency Website', d: 'An agency website built with HTML and CSS.' },
  },
  {
    id: 'dounetory', cats: ['html'], emoji: '🍩', img: '/projects/dounetory.png',
    tech: ['HTML', 'CSS'],
    live: 'https://habibaemad20.github.io/DOUNETORY./', repo: 'https://github.com/habibaemad20/DOUNETORY.',
    ar: { t: 'Dounetory', d: 'موقع إبداعي بـ CSS وHTML.' },
    en: { t: 'Dounetory', d: 'A creative site built with CSS and HTML.' },
  },
  {
    id: 'portfolio-v1', cats: ['html', 'js'], emoji: '🗂️', img: '/projects/portfolio-v1.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://habibaemad20.github.io/My-portfolio/', repo: 'https://github.com/habibaemad20/My-portfolio',
    ar: { t: 'Portfolio (v1)', d: 'نسختي الأولى من البورتفوليو، وهي توثّق بداية رحلتي.' },
    en: { t: 'Portfolio (v1)', d: 'My first portfolio, documenting the start of my journey.' },
  },

  // ===== مثال مشروع UI/UX: شيلي // وعدّلي =====
  // {
  //   id: 'ux-1', type: 'design', cats: ['design'], emoji: '🎨', img: '/projects/ux-1.png',
  //   tech: ['Figma', 'UI/UX'],
  //   live: 'رابط البروتوتايب (Figma)', repo: 'رابط دراسة الحالة (Behance أو PDF)',
  //   ar: { t: 'اسم المشروع', d: 'جملة عن المشكلة التي حلّها التصميم.' },
  //   en: { t: 'Project name', d: 'One line about the problem the design solves.' },
  // },
]
// الشهادات: img = صورة الشهادة (حطيها في public/certs/). لو فاضي بيظهر إطار فاضي
export const certs = [
  { id: 'nti-web', t: { ar: 'تدريب تطوير الويب', en: 'Web Development Training' }, org: 'NTI', img: '../public/Screenshot 2026-12-16 174057.png' },
  { id: 'nti-ux', t: { ar: 'تدريب صيفي في UI/UX', en: 'UI/UX Summer Training' }, org: 'NTI', img: '../public/Screenshot 2026-12-16 175005.png' },
    { id: 'security', t: { ar: 'تدريبcyper security', en: 'cyper security Training' }, org: 'huawai', img: '../public/Screenshot 2026-12-16 at 17-41-25 Habiba Emad Al-Tokhy Mohamed.pdf.png' },

  // مثال لما تجهزي الصورة:
  // { id: 'x', t: { ar: 'اسم الشهادة', en: 'Certificate name' }, org: 'الجهة', img: '/certs/x.jpg' },
]

// لينكات التواصل: اللي فاضي مش بيظهر
export const links = {
  email: 'habibaemad238@gmail.com',          // مثلًا 'name@gmail.com'
  linkedin: 'linkedin.com/in/habiba-emad-0a6505357',       // لينك البروفايل
  github: 'https://github.com/habibaemad20',
  whatsapp: '01019602995',       // مثلًا 'https://wa.me/20xxxxxxxxxx'
}