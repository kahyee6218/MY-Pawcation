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
  { label: 'Boarding', href: '#dog-boarding' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Experience', href: '#guest-experience' },
  { label: 'Areas', href: '#service-area' },
  { label: 'Calendar', href: '#festive-calendar' },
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
  { title: "Meals & Feeding", activity: "We follow each pet's feeding instructions, with dinner and updates shared with owners." },
  { title: "Cleaning & Fresh Water", activity: "We keep pet areas, bowls, and water clean throughout the stay." },
  { title: "Play, Interaction & Rest", activity: "We balance play and companionship with downtime, based on each pet's needs." },
  { title: "Daily Photos & Videos", activity: "Owners receive updates to see how their pets are doing." }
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
      { size: "Small ≤7kg", normal: "RM30", peak: "RM40", cny: "RM50" },
      { size: "Medium 7–14kg", normal: "RM40", peak: "RM50", cny: "RM60" },
      { size: "Large 14–20kg", normal: "RM50", peak: "RM60", cny: "RM70" },
      { size: "Extra Large >20kg", normal: "RM60", peak: "RM70", cny: "RM80" }
    ],
    boarding: [
      { size: "Small ≤7kg", normal: "RM40", peak: "RM50", cny: "RM60" },
      { size: "Medium 7–14kg", normal: "RM60", peak: "RM70", cny: "RM80" },
      { size: "Large 14–20kg", normal: "RM80", peak: "RM90", cny: "RM100" },
      { size: "Extra Large >20kg", normal: "RM100", peak: "RM110", cny: "RM120" }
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
    specialCare: "Special care dogs: +RM30 per day on normal days, +RM40 per day on peak / festive days (on top of the daily boarding rate).",
    grooming: [
      { size: "Small ≤7kg", normal: "RM50", peak: "RM60", cny: "RM70" },
      { size: "Medium 7\u201314kg", normal: "RM70", peak: "RM80", cny: "RM90" },
      { size: "Large 14\u201320kg", normal: "RM80", peak: "RM90", cny: "RM100" },
      { size: "Extra Large >20kg", normal: "RM100", peak: "RM110", cny: "RM120" }
    ],
    groomingNotes: [
      "Includes: bath with shampoo and conditioner, blow-drying, brushing, and nail clipping and trimming."
    ],
    fullGrooming: [
      { size: "Small ≤7kg", normal: "RM100", peak: "RM110", cny: "RM120" },
      { size: "Medium 7\u201314kg", normal: "RM140", peak: "RM150", cny: "RM160" },
      { size: "Large 14\u201320kg", normal: "RM160", peak: "RM170", cny: "RM180" },
      { size: "Extra Large >20kg", normal: "RM180", peak: "RM190", cny: "RM200" }
    ],
    fullGroomingNotes: [
      "Includes everything in Basic Grooming, plus full-body clipping or shaving, basic head trim, paw shaving, and trimming of the face, legs, and tail. Breed-standard or specialised styles and ear cleaning are not included. Final styling depends on coat condition and temperament.",
      "Long fur dogs: +RM20 for detangling."
    ]
  },
  cats: {
    daycare: [
      { size: "Small ≤7kg", normal: "RM30", peak: "RM40", cny: "RM50" },
      { size: "Medium 7–14kg", normal: "RM40", peak: "RM50", cny: "RM60" },
      { size: "Large 14–20kg", normal: "RM50", peak: "RM60", cny: "RM70" }
    ],
    boarding: [
      { size: "Small ≤7kg", normal: "RM40", peak: "RM50", cny: "RM60" },
      { size: "Medium 7–14kg", normal: "RM60", peak: "RM70", cny: "RM80" },
      { size: "Large 14–20kg", normal: "RM80", peak: "RM90", cny: "RM100" }
    ],
    monthly: [
      { size: "Small ≤7kg", price: "RM960 / 30 days", note: "Food not included" },
      { size: "Medium 7–14kg", price: "RM1440 / 30 days", note: "Food not included" },
      { size: "Large 14–20kg", price: "RM1920 / 30 days", note: "Food not included" }
    ]
  },
  otherPets: {
    daycare: [
      { size: "Small ≤7kg", normal: "RM25", peak: "RM35", cny: "RM45" },
      { size: "Medium 7–14kg", normal: "RM35", peak: "RM45", cny: "RM55" },
      { size: "Large 14–20kg", normal: "RM45", peak: "RM55", cny: "RM65" }
    ],
    boarding: [
      { size: "Small ≤7kg", normal: "RM35", peak: "RM45", cny: "RM55" },
      { size: "Medium 7–14kg", normal: "RM55", peak: "RM65", cny: "RM75" },
      { size: "Large 14–20kg", normal: "RM75", peak: "RM85", cny: "RM95" }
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
    answer: "Contact us to check availability and share your pet's details and estimated arrival and collection times. A 50% deposit secures the booking; the balance is due before check-in."
  },
  {
    question: "What are your working hours?",
    answer: "We are open daily from 8:00 AM to 9:00 PM. MY Pawcation is home-based, so all arrangements are by appointment only."
  },
  {
    question: "What are your daycare hours and fees?",
    answer: "Daycare is an 8-hour session. Drop-off is available from 6:00 AM and collection until 11:00 PM, subject to availability. Drop-off before 8:00 AM has a RM10 extra charge; late collection has a RM10 flat fee. Please confirm your preferred times with us first."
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
    question: "What are your payment and rescheduling terms?",
    answer: "A 50% deposit is required to secure a booking, and the balance must be paid before check-in. Confirmed bookings are non-refundable. Rescheduling requires at least 5 days' notice and is subject to availability and approval."
  },
  {
    question: "What are the check-in and check-out times?",
    answer: "Standard check-in is after 2:00 PM and check-out is before 12:00 PM. Early check-in or late check-out incurs a half-day boarding charge. Boarding check-in before 8:00 AM or after 9:00 PM has an additional RM15 charge. Please share estimated times when enquiring."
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
    answer: "Please bring your pet's regular food, leash, any medication and instructions, and diapers for male dogs. A favourite toy is optional. Please also share vaccination records and any medical, allergy, behavioural, or special-care information."
  },
  {
    question: "Can I extend my pet's stay?",
    answer: "Extensions are subject to availability. Please let us know as early as possible and we'll do our best to accommodate."
  },
  {
    question: "Is the payment refundable?",
    answer: "Confirmed bookings are non-refundable. Rescheduling requires at least 5 days' notice and is subject to availability and approval."
  },
  {
    question: "What pets do you accept?",
    answer: "We welcome dogs, cats, rabbits, squirrels, turtles, and sugar gliders! All pets are cared for in a home-style, cage-free environment."
  },
  {
    question: "Do you accept special care dogs?",
    answer: "Yes \u2014 special care dogs are welcome. Additional fees apply based on needs. Please discuss your pet's requirements with us during booking."
  },
  {
    question: "Can I visit or tour the home before booking?",
    answer: "We don't arrange home visits or walkthroughs because pets stay in our home and we limit outside exposure. We're happy to share photos and videos of the space and our care."
  },
  {
    question: "What meals and updates are included during boarding?",
    answer: "Regular boarding includes one home-cooked meal each day, kibble for other meals, daily cleaning and feeding, and daily photo or video updates. Food is not included in monthly boarding packages. Please share your pet's feeding instructions and needs."
  },
  {
    question: "What happens if my pet needs veterinary care?",
    answer: "We'll make reasonable efforts to contact you. If we can't reach you and veterinary care is necessary, you authorise us to arrange appropriate treatment. Veterinary, medication, treatment, hospitalisation, and transport costs are the owner's responsibility."
  },
  {
    question: "What is included in grooming?",
    answer: "Basic Grooming includes a bath with shampoo and conditioner, blow-drying, brushing, and nail clipping and trimming. Full Grooming adds full-body clipping or shaving, a basic head trim, paw shaving, and face, leg, and tail trimming. Breed-standard or specialised styles and ear cleaning are not included; final styling depends on coat condition and temperament. Long-fur detangling is RM20 extra."
  },
  {
    question: "Is late collection after grooming charged?",
    answer: "There is a 2-hour grace period after grooming is completed. After that, RM5 is charged for each additional hour."
  }
];

const BOOKING_WHATSAPP_TEMPLATE = [
  "Hi MY Pawcation! I'd like to check availability and get a quote.",
  '',
  'Service (Boarding / Daycare / Grooming / Pet Taxi):',
  'Pet name & breed/type:',
  'Age & gender:',
  'Weight:',
  'Vaccination status:',
  'Number of pets:',
  'Date and estimated time (check-in / drop-off / appointment / pick-up):',
  'Check-out date and collection time (for boarding):',
  'Grooming type (Basic / Full, if applicable):',
  'Pet Taxi pick-up and drop-off locations, one-way or return, and whether anyone will accompany the pet (if applicable):',
  'Health conditions, allergies, medication, behaviour or special care needs:',
  '',
  "I'll attach a recent pet photo here. Please confirm suitability, availability and the applicable quote."
].join('\n');

export const CONTACT_INFO = {
  address: "Endah Regal Condominium, Jalan 1/149e, Sri Petaling, 57000 Kuala Lumpur",
  whatsapp: "+60 17-384 0723",
  email: "csmypawcation@gmail.com",
  facebook: "https://www.facebook.com/mypawcation",
  instagram: "https://www.instagram.com/mypawcation",
  xiaohongshu: "https://www.xiaohongshu.com/user/profile/67f11577000000000e01dc26",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=My+Pawcation+Sri+Petaling",
  googleReview: "https://g.page/r/CSgYPX3C0ksEEBM/review",
  bookingWhatsapp: `https://wa.me/60173840723?text=${encodeURIComponent(BOOKING_WHATSAPP_TEMPLATE)}`,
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
- Small ≤7kg: RM40 normal / RM50 peak-festive / RM60 CNY
- Medium 7–14kg: RM60 normal / RM70 peak-festive / RM80 CNY
- Large 14–20kg: RM80 normal / RM90 peak-festive / RM100 CNY
- Extra Large >20kg: RM100 normal / RM110 peak-festive / RM120 CNY

Dog Daycare (per 8-hour session; each started session is charged separately):
- Small ≤7kg: RM30–40 / CNY RM50 | Medium 7–14kg: RM40–50 / CNY RM60 | Large 14–20kg: RM50–60 / CNY RM70 | Extra Large >20kg: RM60–70 / CNY RM80

Cat Boarding (per night) — same rates as dogs:
- Small ≤7kg: RM40–50 / CNY RM60 | Medium 7–14kg: RM60–70 / CNY RM80 | Large 14–20kg: RM80–90 / CNY RM100

Other Pets Boarding (Rabbit, Squirrel, Turtle, Sugar Glider) — dog price minus RM5:
- Small ≤7kg: RM35–45 / CNY RM55 | Medium 7–14kg: RM55–65 / CNY RM75 | Large 14–20kg: RM75–85 / CNY RM95

Cat Daycare (per 8-hour session) — same rates as dogs:
- Small ≤7kg: RM30–40 / CNY RM50 | Medium 7–14kg: RM40–50 / CNY RM60 | Large 14–20kg: RM50–60 / CNY RM70

Other Pets Daycare (per 8-hour session) — dog price minus RM5:
- Small ≤7kg: RM25–35 / CNY RM45 | Medium 7–14kg: RM35–45 / CNY RM55 | Large 14–20kg: RM45–55 / CNY RM65

Monthly Boarding (30 days):
- Dog Small ≤7kg: RM960 | Medium 7\u201314kg: RM1,440 | Large 14\u201320kg: RM1,920 | Extra Large >20kg: RM2,400
- Cat: same rates as dogs (RM960 / RM1,440 / RM1,920)
- Other Pets: dog price minus RM5 (RM910 / RM1,390 / RM1,870)
Food not included.

Peak season (festive): +RM10 extra. Chinese New Year (CNY) is a separate higher tier that applies to boarding, daycare and grooming: +RM10 on top of the peak/festive rate. Festive/peak period is charged on a WEEKLY basis, starting from the first day of the holiday period. Rates are calculated per week (7 days) — even if a stay spans only part of a week. If the holiday continues over a weekend, the preceding weekend is included in the festive week.

Grooming: Basic includes bath with shampoo and conditioner, blow-drying, brushing, nail clipping and trimming: Small RM50–60 / CNY RM70 | Medium RM70–80 / CNY RM90 | Large RM80–90 / CNY RM100 | XL RM100–110 / CNY RM120
Full Grooming includes Basic plus full-body clipping/shaving, basic head trim, paw shaving, and trimming face, legs and tail. No breed-standard/special styles or ear cleaning: Small RM100–110 / CNY RM120 | Medium RM140–150 / CNY RM160 | Large RM160–170 / CNY RM180 | XL RM180–190 / CNY RM200
Long fur: +RM20 for detangling.
Grooming finish depends on coat condition and temperament. After grooming completion, a 2-hour grace period applies; later collection costs RM5 per extra hour.

Working hours: Daily 8:00 AM–9:00 PM. All arrangements are by appointment only.
Doggy daycare is an 8-hour session; drop-off from 6:00 AM and collection until 11:00 PM are subject to availability. Before 8:00 AM: RM10 extra. Late collection: RM10 flat fee.

Transport: Pick-up & Drop-off: Base RM20\u201340 + RM1.50/km

Special care dogs welcome — additional fees apply (+RM30 per day on normal days, +RM40 per day on peak/festive days, on top of the daily boarding rate).

Policies (keep brief):
- Fully vaccinated pets only (proof required)
- Boarding check-in after 2PM; check-out before 12PM
- 50% deposit to secure booking; remaining balance due before check-in
- Confirmed bookings are non-refundable; rescheduling needs at least 5 days' notice and is subject to availability and approval
- Early check-in or late check-out incurs a half-day boarding charge; check-in before 8AM or after 9PM has an additional RM15 charge
- Male dogs must wear diapers (owner provides)
- Boarding includes one home-cooked meal daily, kibble for other meals, daily cleaning and feeding, and daily photo/video updates
- Monthly boarding package food is not included
- No home visits or walkthroughs; photos/videos can be shared instead
- Public business hours are daily 8AM to 9PM; all arrangements are by appointment only
- Doggy daycare is an 8-hour session; timing is subject to availability. Drop-off before 8AM costs RM10 extra; late collection has a RM10 flat fee
- Doggy daycare drop-off can be from 6AM and collection until 11PM, subject to availability
- If veterinary care is necessary, we will make reasonable efforts to contact the owner. If the owner cannot be reached, the owner authorises us to arrange necessary treatment; associated veterinary, medication, treatment, hospitalisation and transport costs are the owner's responsibility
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
