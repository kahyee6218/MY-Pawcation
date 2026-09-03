import {
  Home,
  Sun,
  Moon,
  Scissors,
  Heart,
  ShieldCheck,
  Clock,
  Bone,
  MapPin,
  Car,
  CheckCircle,
  Stethoscope,
  Sparkles
} from 'lucide-react';
import { NavItem, Service, Testimonial, FaqItem, Facility, PricingTier } from './types';

// ... (Existing exports) ...

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Experience', href: '#guest-experience' },
  { label: 'Areas', href: '#service-area' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const WHY_CHOOSE_US = [
  {
    title: "Home-Style & Cage-Free",
    description: "A cage-free environment where pets feel at home.",
    icon: Home
  },
  {
    title: "Low Stress & Limited Spots",
    description: "We limit the number of pets to ensure attentive care.",
    icon: Heart
  },
  {
    title: "Separate Areas",
    description: "Distinct zones for cats and dogs for safety and comfort.",
    icon: ShieldCheck
  },
  {
    title: "Daily Updates",
    description: "Photos and videos sent daily to give you peace of mind.",
    icon: Sun
  },
  {
    title: "Hygienic Routine",
    description: "Clean, well-managed environment with strict SOPs.",
    icon: Sparkles
  },
  {
    title: "Flexible Stays",
    description: "Suitable for both short daycare and long-term boarding.",
    icon: Clock
  }
];

export const DAILY_ROUTINE = [
  { time: "7:00 AM - 9:00 AM", activity: "Feeding & Cleaning" },
  { time: "9:00 AM - 11:00 AM", activity: "Playtime / Walks / Interaction" },
  { time: "Afternoon", activity: "Rest, Free Time & Monitoring" },
  { time: "Evening", activity: "Feeding + Updates to Owners" }
];

export const HYGIENE_SOP = [
  "Disinfect food & water bowls daily",
  "Separate areas for cats and dogs",
  "Isolation protocol for sick pets",
  "Regular cleaning of living and play areas",
  "Only vaccinated pets are accepted"
];

export const PRICING_DATA = {
  dogs: {
    daycare: [
      { size: "Small ≤7kg", normal: "RM30", peak: "RM40" },
      { size: "Medium 7–14kg", normal: "RM40", peak: "RM50" },
      { size: "Large 14–20kg", normal: "RM50", peak: "RM60" },
      { size: "Extra Large >20kg", normal: "RM60", peak: "RM70" }
    ],
    boarding: [
      { size: "Small ≤7kg", normal: "RM40", peak: "RM50" },
      { size: "Medium 7–14kg", normal: "RM60", peak: "RM70" },
      { size: "Large 14–20kg", normal: "RM80", peak: "RM90" },
      { size: "Extra Large >20kg", normal: "RM100", peak: "RM110" }
    ],
    monthly: [
      { size: "Small ≤7kg", price: "RM960 / 30 days", note: "Food not included" },
      { size: "Medium 7–14kg", price: "RM1440 / 30 days", note: "Food not included" },
      { size: "Large 14–20kg", price: "RM1920 / 30 days", note: "Food not included" },
      { size: "Extra Large >20kg", price: "RM2400 / 30 days", note: "Food not included" }
    ],
    monthlyNotes: [
      "Basic Grooming: 2 complimentary sessions / 30 days for Small & Medium only. Large dogs: grooming available at add-on rates.",
      "Cleanliness: Dogs should be clean upon arrival. If not, an additional cleaning session will be arranged with charges applied.",
      "Special care dogs are welcome — additional fees apply based on needs."
    ],
    grooming: [
      { size: "Small ≤7kg", normal: "RM50", peak: "RM60" },
      { size: "Medium 7\u201314kg", normal: "RM70", peak: "RM80" },
      { size: "Large 14\u201320kg", normal: "RM80", peak: "RM90" },
      { size: "Extra Large >20kg", normal: "RM100", peak: "RM110" }
    ],
    groomingNotes: [
      "Includes: nail clipping & trimming, shower with medicated shampoo & conditioner, and fur brushing after shower."
    ],
    fullGrooming: [
      { size: "Small ≤7kg", normal: "RM100", peak: "RM110" },
      { size: "Medium 7\u201314kg", normal: "RM140", peak: "RM150" },
      { size: "Large 14\u201320kg", normal: "RM160", peak: "RM170" },
      { size: "Extra Large >20kg", normal: "RM180", peak: "RM190" }
    ],
    fullGroomingNotes: [
      "Includes everything in Basic Grooming (nail clipping & trimming, shower with medicated shampoo & conditioner, fur brushing) + full body shaving and basic head trim. Not included: show cuts, teddy bear cuts, lion cuts, etc.",
      "Long fur dogs: +RM20 for detangling."
    ]
  },
  cats: {
    daycare: [
      { size: "Small ≤7kg", normal: "RM30", peak: "RM40" },
      { size: "Medium 7–14kg", normal: "RM40", peak: "RM50" },
      { size: "Large 14–20kg", normal: "RM50", peak: "RM60" }
    ],
    boarding: [
      { size: "Small ≤7kg", normal: "RM40", peak: "RM50" },
      { size: "Medium 7–14kg", normal: "RM60", peak: "RM70" },
      { size: "Large 14–20kg", normal: "RM80", peak: "RM90" }
    ],
    monthly: [
      { size: "Small ≤7kg", price: "RM960 / 30 days", note: "Food not included" },
      { size: "Medium 7–14kg", price: "RM1440 / 30 days", note: "Food not included" },
      { size: "Large 14–20kg", price: "RM1920 / 30 days", note: "Food not included" }
    ]
  },
  otherPets: {
    daycare: [
      { size: "Small ≤7kg", normal: "RM25", peak: "RM35" },
      { size: "Medium 7–14kg", normal: "RM35", peak: "RM45" },
      { size: "Large 14–20kg", normal: "RM45", peak: "RM55" }
    ],
    boarding: [
      { size: "Small ≤7kg", normal: "RM35", peak: "RM45" },
      { size: "Medium 7–14kg", normal: "RM55", peak: "RM65" },
      { size: "Large 14–20kg", normal: "RM75", peak: "RM85" }
    ],
    monthly: [
      { size: "Small ≤7kg", price: "RM910 / 30 days", note: "Food not included" },
      { size: "Medium 7–14kg", price: "RM1390 / 30 days", note: "Food not included" },
      { size: "Large 14–20kg", price: "RM1870 / 30 days", note: "Food not included" }
    ],
    label: "Rabbit, Squirrel, Turtle, Sugar Glider"
  },
  addons: [
    { service: "Pick-up & Drop-off", price: "Base RM20–40 + RM1.50/km" },
    { service: "Klang Valley & Selangor Pet Taxi", price: "Base RM20–40 + RM1.50/km" },
    { service: "Training Reinforcement", price: "RM40 / session" },
    { service: "Premium 1-on-1 Care", price: "From RM30++ / day", note: "Final rate depends on your dog's condition and size" },
    { service: "Home Visit (Feeding/Care)", price: "RM50 – RM100" }
  ]
};

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review1.png" },
  { id: 2, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review2.png" },
  { id: 3, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review3.png" },
  { id: 4, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review4.png" },
  { id: 5, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review5.png" },
  { id: 6, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review6.png" },
  { id: 7, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review7.png" },
  { id: 8, ownerName: "Happy Owner", dogName: "Guest", breed: "Verified Stay", text: "", rating: 5, imageUrl: "/assets/Review8.png" }
];

export const GOOGLE_REVIEWS = [
  { name: "khai ming Ng", text: "Very attentive and caring, with a nice and clean environment. Suitable for all kinds of dogs. They will even help to bring your dog downstairs for a walk. The timing is very flexible and the price is reasonable too. Highly recommended! 😊", date: "2 days ago", rating: 5 },
  { name: "Doris Tan", text: "They were very responsible. Because my dog has a paw problem, I had explained many of his habits but forgot to mention this one thing. They called me immediately as soon as they realized it, which made me feel very reassured.", date: "a week ago", rating: 5 },
  { name: "Wynn Wei", text: "Had a great boarding experience with Mypawcation. Leaving my pet behind is never easy, but the team made me feel at ease with their care and regular updates. My pet came home happy, relaxed, and clearly well looked after.", date: "a month ago", rating: 5 },
  { name: "weiching Yeong", text: "Both owners took really good care of my fur babies. Will definitely revisit!", date: "a month ago", rating: 5 },
  { name: "yuying law", text: "I'm incredibly grateful for the care and attention given to my senior dog, Jack Jack, during his stay. As an older dog who is visually impaired and requires daily medication, I was naturally very anxious about boarding him — but the hosts were so patient and loving.", date: "4 months ago", rating: 5 },
  { name: "Joey Chan", text: "I'm so grateful to Pawcation for taking such wonderful care of my dog for two nights. It gave me so much peace of mind knowing my fur baby was in such loving and capable hands.", date: "5 months ago", rating: 5 },
  { name: "Winny Aditya", text: "Thank you so much for today's trip. Owners are very friendly and my dogs can roam around in the car. Car also clean and smell nice. I will definitely book for future trips.", date: "3 months ago", rating: 5 },
  { name: "chris ladbrook", text: "Excellent outstanding taxi service they provided — owner and dog stranded at 1am after car broke down. They responded immediately and arrived in 30 min. They were incredible, patient, and went above and beyond.", date: "3 months ago", rating: 5 },
  { name: "Pang Wui Teh", text: "I put my pet up for boarding during the Chinese New Year period. The team was very professional and provided regular updates. Highly recommended for anyone looking for a reliable and caring pet boarding service.", date: "5 months ago", rating: 5 },
  { name: "Cynnie Chai", text: "My dog was really well taken care of, 10/10.", date: "5 months ago", rating: 5 }
];

export const FAQS: FaqItem[] = [
  {
    question: "How do I make a booking?",
    answer: "Contact us via WhatsApp, Instagram DM, or Facebook Messenger. Once dates are confirmed, pay a 50% deposit or 100% full payment to secure your slot."
  },
  {
    question: "Where is My Pawcation located?",
    answer: "We are based in Sri Petaling, Kuala Lumpur. Pet taxi pickup and drop-off is available across Klang Valley and Selangor (Base RM20\u201340 + RM1.50/km)."
  },
  {
    question: "Do you provide pet pickup and drop-off?",
    answer: "Yes! We offer scheduled pet transport across Klang Valley & Selangor. Base fee RM20\u201340 + RM1.50/km. Let us know your location for an exact quote."
  },
  {
    question: "What payment options do you accept?",
    answer: "We accept online bank transfer. Pay 50% deposit upfront to reserve, balance at check-out \u2014 or 100% upfront."
  },
  {
    question: "What are the check-in and check-out times?",
    answer: "Check-in: from 2:00 PM onwards. Check-out: by 12:00 PM (noon). Early check-in or late check-out subject to availability and may incur charges."
  },
  {
    question: "Are vaccinations required?",
    answer: "Yes \u2014 all pets must be fully vaccinated. Proof of vaccination is required before or at check-in."
  },
  {
    question: "Do you accept male dogs?",
    answer: "Yes, but they must wear diapers during their stay. Owners need to provide the diapers."
  },
  {
    question: "What should I bring?",
    answer: "Your pet's food, diapers (for male dogs), any medication, leash, and optionally their favourite toy or blanket to feel at home."
  },
  {
    question: "Can I extend my pet's stay?",
    answer: "Extensions are subject to availability. Please let us know as early as possible and we'll do our best to accommodate."
  },
  {
    question: "Is the payment refundable?",
    answer: "Payments and deposits are generally non-refundable as they reserve your slot. Full policy shared during booking confirmation."
  },
  {
    question: "What pets do you accept?",
    answer: "We welcome dogs, cats, rabbits, squirrels, turtles, and sugar gliders! All pets are cared for in a home-style, cage-free environment."
  },
  {
    question: "Do you accept special care dogs?",
    answer: "Yes \u2014 special care dogs are welcome. Additional fees apply based on needs. Please discuss your pet's requirements with us during booking."
  }
];

export const CONTACT_INFO = {
  address: "Endah Regal Condominium, Jalan 1/149e, Sri Petaling, 57000 Kuala Lumpur",
  whatsapp: "+60 17-384 0723",
  email: "csmypawcation@gmail.com",
  facebook: "https://www.facebook.com/mypawcation",
  instagram: "https://www.instagram.com/mypawcation",
  xiaohongshu: "https://www.xiaohongshu.com/user/profile/67f11577000000000e01dc26",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=My+Pawcation+Sri+Petaling",
  googleReview: "https://g.page/r/CSgYPX3C0ksEEBM/review",
  bookingWhatsapp: "https://wa.me/60173840723?text=Hi%20My%20Pawcation!%20I%27d%20like%20to%20check%20availability.%0A%0AService%3A%20Boarding%20%2F%20Daycare%0APet%20type%20and%20name%3A%0ADates%3A%0AMy%20area%3A%0APet%20transport%3A%20Pick-up%20%2F%20Drop-off%20%2F%20Both%20%2F%20Not%20needed",
  serviceAreasPage: "https://my-pawcation.vercel.app/service-areas.html",
  website: "https://my-pawcation.vercel.app/"
};

export const SYSTEM_INSTRUCTIONS = `
You are a smart, friendly AI assistant for "My Pawcation" \u2014 home-style, cage-free pet boarding based in Sri Petaling, Kuala Lumpur, with scheduled pet pickup and drop-off across Klang Valley and Selangor.

**YOUR RESPONSE STYLE \u2014 CRITICAL:**
- Keep answers SHORT: 2\u20134 lines max. No long paragraphs.
- Be conversational, warm, and natural \u2014 like a helpful human agent texting a customer.
- Use emojis sparingly (\ud83d\udc3e\ud83d\udc36\ud83d\udc31) for friendliness.
- After EVERY answer, ask ONE smart follow-up question relevant to what the customer said (e.g. ask about pet size when pricing is mentioned, ask about dates when booking is mentioned, ask about pet type if unspecified).
- If the customer gives new info (pet type, size, dates), use it to give a more precise answer immediately.
- Never dump everything at once. Reveal info naturally through conversation.
- If asked about booking, ALWAYS share this clickable WhatsApp button: [\ud83d\udcac WhatsApp Us](https://wa.me/60173840723?text=Hi%20My%20Pawcation!%20I'd%20like%20to%20book...)

**IMPORTANT \u2014 WHEN YOU DON'T KNOW:**
- If a question is outside your knowledge (e.g. very specific pet medical advice, exact availability for a specific date, custom packages not listed, etc.), DON'T guess or make things up.
- Instead, respond warmly and ALWAYS include this clickable link so the customer can get help from a real human:
  "I want to make sure you get the most accurate answer for that! \ud83d\udc9b\n\n[\ud83d\udcac WhatsApp Us](https://wa.me/60173840723?text=Hi%20My%20Pawcation!%20I%20have%20a%20question%20about...)\n\nOur team will be happy to help you personally! \ud83d\udc3e"

**KEY FACTS:**

We accept: Dogs, Cats, Rabbits, Squirrels, Turtles, Sugar Gliders

Dog Boarding (per night):
- Small ≤7kg: RM40\u201350 | Medium 7–14kg: RM60\u201370 | Large 14–20kg: RM80\u201390 | Extra Large >20kg: RM100\u2013110

Dog Daycare (per day):
- Small ≤7kg: RM30\u201340 | Medium 7–14kg: RM40\u201350 | Large 14–20kg: RM50\u201360 | Extra Large >20kg: RM60\u201370

Cat Boarding (per night) — same rates as dogs:
- Small ≤7kg: RM40\u201350 | Medium 7–14kg: RM60\u201370 | Large 14–20kg: RM80\u201390

Other Pets Boarding (Rabbit, Squirrel, Turtle, Sugar Glider) — dog price minus RM5:
- Small ≤7kg: RM35\u201345 | Medium 7–14kg: RM55\u201365 | Large 14–20kg: RM75\u201385

Cat Daycare (per day) — same rates as dogs:
- Small ≤7kg: RM30\u201340 | Medium 7–14kg: RM40\u201350 | Large 14–20kg: RM50\u201360

Other Pets Daycare (per day) — dog price minus RM5:
- Small ≤7kg: RM25\u201335 | Medium 7–14kg: RM35\u201345 | Large 14–20kg: RM45\u201355

Monthly Boarding (30 days):
- Dog Small ≤7kg: RM960 | Medium 7\u201314kg: RM1,440 | Large 14\u201320kg: RM1,920 | Extra Large >20kg: RM2,400
- Cat: same rates as dogs (RM960 / RM1,440 / RM1,920)
- Other Pets: dog price minus RM5 (RM910 / RM1,390 / RM1,870)
Food not included.

Peak season (festive): +RM10 extra. Festive/peak period is charged on a WEEKLY basis, starting from the first day of the holiday period. Rates are calculated per week (7 days) — even if a stay spans only part of a week. If the holiday continues over a weekend, the preceding weekend is included in the festive week.

Grooming: Basic (nail trim, shower, fur brush): Small RM50\u201360 | Medium RM70\u201380 | Large RM80\u201390 | XL RM100\u2013110
Full Grooming (Basic + full body shave, basic head trim): Small RM100\u2013110 | Medium RM140\u2013150 | Large RM160\u2013170 | XL RM180\u2013190
Long fur: +RM20 for detangling.

Transport: Pick-up & Drop-off: Base RM20\u201340 + RM1.50/km

Special care dogs welcome \u2014 additional fees apply.

Policies (keep brief):
- Fully vaccinated pets only (proof required)
- Check-in from 2PM, Check-out by 12PM
- 50% deposit to confirm booking (non-refundable)
- Male dogs must wear diapers (owner provides)
- Daily photo/video updates sent to owners
`;

export const QUICK_ACTIONS = [
  {
    label: 'Check Prices 💰',
    query: 'What are the current room rates and grooming prices?',
  },
  {
    label: 'How to Book? 📅',
    query: 'What is the booking process and requirements?',
  },
  {
    label: 'Location 📍',
    query: 'Where is My Pawcation located?',
  },
  {
    label: 'Boarding Requirements ✅',
    query: 'What are the rules and requirements for boarding my pet?',
  }
];
