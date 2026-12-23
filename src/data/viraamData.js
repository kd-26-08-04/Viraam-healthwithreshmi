export const RAZORPAY_URL = 'https://pages.razorpay.com/Viraam';
export const PASS_PRICE = 2999;

export function buildRazorpayUrl({ fullName, email, phone }) {
  const url = new URL(RAZORPAY_URL);
  if (fullName) url.searchParams.set('full_name', fullName);
  if (email) url.searchParams.set('email', email);
  if (phone) url.searchParams.set('phone', phone);
  return url.toString();
}

export const CIRCLE_OPTIONS = [
  { id: 'women', label: 'Women Only', meta: 'Sun, 3rd Jan · 5:30–8 PM' },
  { id: 'sound', label: 'Sound & Breath', meta: 'Conscious Connected Breathwork' },
  { id: 'journal', label: 'Release & Reset', meta: 'Let Go 2026 · Welcome 2027' },
];

export const EDITION_OPTIONS = [
  { id: 'nagpur', label: 'Nagpur · Jan 3', meta: 'In Person · Inaugural Circle' },
  { id: 'slots', label: 'Limited Seats', meta: 'Filling Fast · ₹2,999' },
  { id: 'phonefree', label: 'Phone-Free', meta: '2.5-Hr Sanctuary' },
];

export const NAV_LINKS = [
  { label: 'The Invitation', href: '#story' },
  { label: 'Breathe 4–6', href: '#gather' },
  { label: 'Inside the Room', href: '#week' },
  { label: 'Your Facilitator', href: '#facilitator' },
  { label: '30-Sec Pause Quiz', href: '#quiz' },
  { label: 'Sanctuary Care', href: '#safety' },
  { label: 'Reserve Your Seat', href: '#reserve' },
  { label: 'Essential Details', href: '#faq' },
];

export const PAUSE_QUIZ = [
  {
    id: 'q1',
    question:
      'Do you wake up already feeling behind — putting everyone else’s needs before your own?',
    yesLabel: 'Yes, almost every day',
    noLabel: 'No, not really',
  },
  {
    id: 'q2',
    question:
      'Do your shoulders tighten or does your breath turn shallow during busy days without you noticing?',
    yesLabel: 'Yes, that happens often',
    noLabel: 'No, I stay relaxed',
  },
  {
    id: 'q3',
    question:
      'Are there quiet burdens, roles, or exhaustion from 2026 you are ready to lay down before 2027?',
    yesLabel: 'Yes, I am ready to release',
    noLabel: 'No, I feel complete',
  },
  {
    id: 'q4',
    question:
      'Would 2.5 phone-free hours — cozy blankets, sound headphones & guided breath — feel like pure relief?',
    yesLabel: 'Yes, I need that space',
    noLabel: 'No, I’m unsure',
  },
  {
    id: 'q5',
    question:
      'Do you want to step into 2027 feeling calmer, clearer, and held inside a safe women-only circle?',
    yesLabel: 'Yes, count me in',
    noLabel: 'No, maybe later',
  },
];

export function getQuizOutcome(yesCount) {
  if (yesCount >= 4) {
    return {
      match: '98% Match',
      badge: 'Deep Reset Recommended',
      headline: 'Your nervous system has earned this exhale.',
      summary:
        'You have carried 2026 on autopilot for long enough. VIRAAM on Sun, 3rd Jan was designed for this exact moment — 2.5 phone-free hours where nothing is asked of you and everything is held for you.',
      cta: 'Claim my mat & pay ₹2,999',
    };
  }
  if (yesCount >= 2) {
    return {
      match: '89% Match',
      badge: 'Ideal Year-End Reset',
      headline: 'A clean, grounded threshold into 2027.',
      summary:
        'Even when life feels manageable, conscious connected breathwork through sound clears hidden tension before the new year begins. Step in for one unhurried evening in Nagpur.',
      cta: 'Lock my inaugural seat · ₹2,999',
    };
  }
  return {
    match: 'Circle Ready',
    badge: 'Mindful Preventive Sanctuary',
    headline: 'Keep your calm before 2027 speeds up.',
    summary:
      'The best time to regulate your nervous system is before burnout arrives. Join Reshmi Verma and an intimate circle of women in Nagpur for sound, breath, and stillness.',
    cta: 'Reserve my seat · ₹2,999',
  };
}

export const PROMPT_OPTIONS = [
  {
    id: 'autopilot',
    label: 'Living on autopilot',
    response: 'We soften the rush first — so your shoulders finally drop before the breath begins.',
  },
  {
    id: 'everyone',
    label: 'Putting everyone else first',
    response: 'For 2.5 hours, nothing is asked of you. Every detail in the room holds you.',
  },
  {
    id: 'shallow',
    label: 'Shallow, hurried breathing',
    response: 'Guided conscious connected breathwork teaches your nervous system it is safe to exhale.',
  },
];

export const SLOT_ITEMS = [
  'living on autopilot.',
  'shallow, rushed breathing.',
  'quiet emotional overwhelm.',
  'everyone else’s urgency.',
  'what 2026 asked of you.',
];

export const MARQUEE_ITEMS = [
  'PAUSE · RESET · RECONNECT',
  'WOMEN ONLY · LIMITED SEATS',
  'NAGPUR · SUN, 3RD JAN · 5:30–8 PM',
  'IMMERSIVE BREATHWORK THROUGH SOUND · A FIRST IN CENTRAL INDIA',
  'LET GO OF 2026 · WELCOME 2027',
  'FACILITATED BY RESHMI VERMA · ₹2,999 INAUGURAL PASS',
];

export const RESHMI_CREDENTIALS = [
  '18+ Years in Healthcare',
  'Functional Nutritionist',
  "Women's Health Practitioner",
  'Certified Biohacker',
  'Breath Resilience Practitioner',
  'Oxygen Advantage Coach',
  'Trauma Informed Breathwork Facilitator',
  'Gut Health Coach',
  'Director, Rainbow Medinova',
];

export const SAFETY_PILLARS = [
  {
    title: 'Strictly women-only.',
    body: 'An intimate, phone-free sanctuary in Nagpur held exclusively for women. Zero performance, zero distractions.',
  },
  {
    title: 'No experience needed.',
    body: 'Every phase is paced gently and cued clearly in the room — whether it is your first breathwork session or your fiftieth.',
  },
  {
    title: 'Everything provided.',
    body: 'Mats, cozy blankets, black silk eye masks, and sound headphones are waiting for you. Just bring water and warm socks.',
  },
  {
    title: 'Trauma-informed care.',
    body: 'Guided personally by Reshmi Verma with gentler breath adaptations available if you have any medical condition.',
  },
];

export const COUNTRY_CODES = [
  { label: 'IN +91', code: '+91' },
  { label: 'AE +971', code: '+971' },
  { label: 'US +1', code: '+1' },
  { label: 'UK +44', code: '+44' },
  { label: 'SG +65', code: '+65' },
  { label: 'AU +61', code: '+61' },
  { label: 'CA +1', code: '+1' },
  { label: 'QA +974', code: '+974' },
  { label: 'SA +966', code: '+966' },
  { label: 'OM +968', code: '+968' },
  { label: 'KW +965', code: '+965' },
  { label: 'DE +49', code: '+49' },
  { label: 'MY +60', code: '+60' },
  { label: 'CH +41', code: '+41' },
  { label: 'FR +33', code: '+33' },
  { label: 'NL +31', code: '+31' },
  { label: 'NZ +64', code: '+64' },
  { label: 'JP +81', code: '+81' },
];

export const FAQS = [
  {
    id: 'qa1',
    q: 'Is this event exclusively for women, and is prior training required?',
    a: 'Yes, VIRAAM is a strictly women-only sanctuary with limited seats, and no breathwork experience is needed. Every phase is paced gently and explained clearly in the room. Whether this is your very first conscious connected breathwork session or a familiar practice, Reshmi cues you safely throughout.',
  },
  {
    id: 'qa2',
    q: 'What should I wear and bring?',
    a: 'Loose, comfortable clothes with no tight waistband. Mats, blankets, eye masks and headphones are provided. Just bring water and a shawl or warm socks.',
  },
  {
    id: 'qa3',
    q: 'Should I treat this as medical care or psychotherapy?',
    a: 'VIRAAM is an educational and restorative wellness experience designed for nervous system regulation and mindful reflection, not clinical therapy or medical diagnosis.',
  },
  {
    id: 'qa4',
    q: 'What if I have a medical condition?',
    a: 'Please let us know before the session. If any of the following apply to you, your practice will be approached differently with a gentler technique instead of conscious connected breathwork: pregnancy, osteoporosis, a history of seizures or epilepsy, stroke, heart attack, major heart or neurological conditions, uncontrolled high blood pressure, glaucoma, retinal detachment, bipolar disorder, schizophrenia, aneurysm risk, or being under medical care for a serious condition.',
  },
  {
    id: 'qa5',
    q: 'When will I receive the exact venue and timing?',
    a: 'The studio address in Nagpur and what to bring are sent directly on WhatsApp and email immediately after Razorpay payment confirmation. Unpaid form entries do not hold a seat.',
  },
  {
    id: 'qa6',
    q: 'How many seats are in the circle, and can I book for a friend?',
    a: 'The circle is intentionally kept intimate with limited seats so Reshmi can hold the room personally. Each guest books 1 seat individually so we can verify every attendee and send venue instructions directly on her WhatsApp and email.',
  },
];
