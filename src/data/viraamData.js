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
  { id: 'women', label: 'Women Only', meta: 'Sun, 3 Jan · 5:30–8 PM' },
  { id: 'sound', label: 'Immersive Sound', meta: 'Guided Breathwork' },
  { id: 'seats', label: '12 Seats Only', meta: 'Nagpur · In Person' },
];

export const EDITION_OPTIONS = [
  { id: 'nagpur', label: 'Nagpur · Jan 3', meta: '5:30–8 PM · In Person' },
  { id: 'slots', label: '12 Seats Only', meta: 'Intimate Circle · ₹2,999' },
];

export const NAV_LINKS = [
  { label: 'Why You Need This', href: '#pain' },
  { label: 'Take the Quiz', href: '#quiz' },
  { label: 'The Circle', href: '#gather' },
  { label: 'The Experience', href: '#week' },
  { label: 'Reshmi Verma', href: '#facilitator' },
  { label: 'Reserve Seat', href: '#reserve' },
  { label: 'Questions', href: '#faq' },
];

export const PAIN_POINTS = [
  {
    num: '01',
    text: "You're tired, but your mind won't switch off at night.",
  },
  {
    num: '02',
    text: 'You snap at the people you love, then feel guilty.',
  },
  {
    num: '03',
    text: 'You finally sit down, and reach for your phone.',
  },
  {
    num: '04',
    text: "You remember everyone's needs. Nobody asks about yours.",
  },
];

export const PAUSE_QUIZ = [
  {
    id: 'q1',
    question:
      'Do you often lie awake at night tired, yet unable to switch your mind off?',
    yesLabel: 'Yes, most nights',
    noLabel: 'No, I rest easily',
  },
  {
    id: 'q2',
    question:
      'Do you carry everyone else’s needs all week while quietly putting yours last?',
    yesLabel: 'Yes, that is me',
    noLabel: 'No, I protect my time',
  },
  {
    id: 'q3',
    question:
      'Would 2.5 guided hours with nothing expected of you feel like real relief before 2027?',
    yesLabel: 'Yes, that is what I need',
    noLabel: 'No, not right now',
  },
];

export function getQuizOutcome(yesCount) {
  if (yesCount >= 2) {
    return {
      match: 'Strong Match',
      badge: 'This evening was built for you',
      headline: 'You do not need another holiday to plan. You need a pause.',
      summary:
        'Your body is already asking to exhale. Spend 2.5 quiet hours in Nagpur with 11 other women, guided breathwork, and zero demands.',
      cta: 'Yes, this evening is mine · ₹2,999',
    };
  }
  if (yesCount === 1) {
    return {
      match: 'Worth Checking In',
      badge: 'A quiet reset before 2027',
      headline: 'Even one quiet warning sign deserves attention.',
      summary:
        'Most women wait until burnout to slow down. Taking one guided evening before 2027 begins keeps your nervous system grounded.',
      cta: 'Reserve my seat · ₹2,999',
    };
  }
  return {
    match: 'Honest Result',
    badge: 'You seem well-rested right now',
    headline: 'Honestly? You are already protecting your peace.',
    summary:
      'You do not need a rescue, and we will never push you into something you do not need. If you would still love a deep 2.5-hour breathwork reset before 2027, 12 seats are open.',
    cta: 'Book if it calls to you · ₹2,999',
  };
}

export const RESHMI_CREDENTIALS = [
  'Functional Nutritionist',
  "Women's Health Practitioner",
  'Certified Biohacker',
  'Breath Resilience Practitioner',
  'Trauma Informed Breathwork Facilitator',
  'Breathwork Facilitator',
  'Director, Rainbow Medinova',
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
    q: "I've never done this. Will I feel awkward?",
    a: 'Most first-timers wonder this. Your eyes are covered, and nobody is watching.',
  },
  {
    id: 'qa2',
    q: 'Can I come alone?',
    a: 'Yes. Every seat is booked individually.',
  },
  {
    id: 'qa3',
    q: "What if I'm late?",
    a: 'Doors close at 5:30 PM. Latecomers move to the next batch.',
  },
  {
    id: 'qa4',
    q: "What if I've paid, but can't make it?",
    a: "There are only 12 seats, and once you book, yours is closed to every other woman who wanted it. So bookings can't be cancelled, refunded or moved to another date. If something comes up, you can gift your seat to a woman you love. Just send us her name by 2 January.",
  },
  {
    id: 'qa5',
    q: 'What if I have a medical condition?',
    a: 'Please let us know before the session. If any of the conditions below apply to you, your practice will be approached differently, with a gentler technique instead of conscious connected breathwork. Pregnancy, osteoporosis, a history of seizures or epilepsy, stroke, heart attack, major heart or neurological conditions, uncontrolled high blood pressure, glaucoma, retinal detachment, bipolar disorder, schizophrenia, aneurysm risk, or being under medical care for a serious condition.',
  },
  {
    id: 'qa6',
    q: 'When will I receive the exact venue and timing?',
    a: 'The Nagpur studio address and arrival instructions are sent on WhatsApp and email after payment confirmation.',
  },
];
