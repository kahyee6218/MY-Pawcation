/**
 * BookingFlow — step-by-step guided booking form inside the chatbot.
 * Collects pet info step by step, then generates a WhatsApp deep-link
 * with a formatted summary to send to My Pawcation.
 */

// ----------------------------------------------------------------
// TYPES
// ----------------------------------------------------------------

export interface PetInfo {
  type: 'dog' | 'cat' | 'rabbit' | 'squirrel' | 'turtle' | 'sugar glider' | 'other' | '';
  breed: string;
  size: 'small' | 'medium' | 'large' | 'extra large' | '';
  weight: string; // e.g. "5kg"
  name: string;
  ageGender: string;
  vaccination: string;
  notes: string;  // e.g. "male, needs diapers", "long-hair", etc.
}

export interface BookingSummary {
  pets: PetInfo[];
  serviceType: 'boarding' | 'daycare' | 'grooming' | 'pet taxi' | '';
  checkIn: string;   // date string
  checkOut: string;  // date string
  checkInTime: string;
  checkOutTime: string;
  groomingType: string;
  taxiRoute: string;
  taxiTripType: string;
  taxiAccompanied: string;
  addGrooming: boolean;
  addTransport: boolean;
  customerName: string;
  customerPhone: string;
}

export const EMPTY_PET: PetInfo = {
  type: '', breed: '', size: '', weight: '', name: '', ageGender: '', vaccination: '', notes: ''
};

export const EMPTY_BOOKING: BookingSummary = {
  pets: [],
  serviceType: '',
  checkIn: '',
  checkOut: '',
  checkInTime: '',
  checkOutTime: '',
  groomingType: '',
  taxiRoute: '',
  taxiTripType: '',
  taxiAccompanied: '',
  addGrooming: false,
  addTransport: false,
  customerName: '',
  customerPhone: '',
};

// ----------------------------------------------------------------
// STEP DEFINITIONS
// ----------------------------------------------------------------

export type FlowStep =
  | 'service_type'
  | 'pet_count'
  | 'pet_type'
  | 'pet_name'
  | 'pet_breed'
  | 'pet_age_gender'
  | 'pet_size'
  | 'pet_weight'
  | 'pet_vaccination'
  | 'pet_notes'
  | 'add_more_pets'
  | 'dates'
  | 'checkin_time'
  | 'checkout_time'
  | 'grooming_type'
  | 'taxi_route'
  | 'taxi_trip_type'
  | 'taxi_accompanied'
  | 'addons'
  | 'customer_name'
  | 'customer_phone'
  | 'summary'
  | 'done';

export interface FlowState {
  step: FlowStep;
  booking: BookingSummary;
  currentPetIndex: number;
  started: boolean;
}

export const INITIAL_FLOW: FlowState = {
  step: 'service_type',
  booking: { ...EMPTY_BOOKING },
  currentPetIndex: 0,
  started: false,
};

// ----------------------------------------------------------------
// STEP → QUESTION + HANDLER
// ----------------------------------------------------------------

interface StepHandler {
  question: string;
  options?: string[];          // quick-reply chips
  process: (value: string, state: FlowState) => { nextState: FlowState; reply: string };
}

const WHATSAPP_NUMBER = '60173840723';

function getServiceLabel(serviceType: BookingSummary['serviceType']): string {
  if (serviceType === 'boarding') return 'Boarding';
  if (serviceType === 'daycare') return 'Daycare';
  if (serviceType === 'grooming') return 'Grooming';
  if (serviceType === 'pet taxi') return 'Pet Taxi';
  return 'Not selected';
}

function normalizeWeight(input: string): string {
  const match = input.match(/\d+(?:\.\d+)?/);
  if (!match) return '';
  // keep only the first number to avoid "12kg 20kg 30kg" -> "12kg"
  const first = match[0];
  return `${first}kg`;
}

function formatPetLabel(pet: PetInfo): string {
  const parts: string[] = [];
  if (pet.name) parts.push(pet.name);
  if (pet.type) parts.push(pet.type);
  if (pet.breed) parts.push(pet.breed);
  if (pet.ageGender) parts.push(`Age / gender: ${pet.ageGender}`);
  if (pet.size) parts.push(pet.size);
  if (pet.weight) parts.push(pet.weight);
  if (pet.vaccination) parts.push(`Vaccination: ${pet.vaccination}`);
  if (pet.notes) parts.push(`Notes: ${pet.notes}`);
  return parts.join(' | ');
}

function buildWhatsAppLink(summary: BookingSummary): string {
  const lines: string[] = [];

  lines.push(`New Booking Enquiry - My Pawcation`);
  lines.push(``);
  lines.push(`Customer: ${summary.customerName || '(not provided)'}`);
  lines.push(`Phone: ${summary.customerPhone || '(not provided)'}`);
  lines.push(``);
  lines.push(`Service: ${getServiceLabel(summary.serviceType)}`);
  if (summary.serviceType === 'boarding') {
    lines.push(`Check-in date and estimated time: ${summary.checkIn || 'TBC'} ${summary.checkInTime || 'TBC'}`);
    lines.push(`Check-out date and estimated time: ${summary.checkOut || 'TBC'} ${summary.checkOutTime || 'TBC'}`);
  } else if (summary.serviceType === 'daycare') {
    lines.push(`Preferred daycare date: ${summary.checkIn || 'TBC'}`);
    lines.push(`Drop-off time: ${summary.checkInTime || 'TBC'}`);
    lines.push(`Pick-up time: ${summary.checkOutTime || 'TBC'}`);
  } else {
    lines.push(`Preferred date: ${summary.checkIn || 'TBC'}`);
    lines.push(`Preferred time: ${summary.checkInTime || 'TBC'}`);
  }
  if (summary.serviceType === 'grooming') lines.push(`Grooming type: ${summary.groomingType || 'TBC'}`);
  if (summary.serviceType === 'pet taxi') {
    lines.push(`Pick-up and drop-off locations: ${summary.taxiRoute || 'TBC'}`);
    lines.push(`Trip type: ${summary.taxiTripType || 'TBC'}`);
    lines.push(`Pet accompanied: ${summary.taxiAccompanied || 'TBC'}`);
  }
  lines.push(``);

  const validPets = summary.pets.filter(pet => pet.name || pet.type || pet.breed || pet.size || pet.weight || pet.notes);
  if (validPets.length > 0) {
    lines.push(`Pets (${validPets.length}):`);
    validPets.forEach((pet, i) => {
      const label = formatPetLabel(pet);
      if (label.trim().length > 0) {
        lines.push(`${i + 1}. ${label}`);
      }
    });
    lines.push(``);
  }

  lines.push(`Recent pet photo: Customer will attach it in WhatsApp`);
  lines.push(`Please confirm availability, suitability, and the applicable quote.`);
  lines.push(``);

  const addons: string[] = [];
  if (summary.addGrooming) addons.push('Grooming');
  if (summary.addTransport) addons.push('Transport');
  if (addons.length > 0) {
    lines.push(`Add-ons: ${addons.join(', ')}`);
    lines.push(``);
  }

  const message = lines.join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ----------------------------------------------------------------
// STEP HANDLERS
// ----------------------------------------------------------------

export function getStepQuestion(state: FlowState): string {
  const { step, booking, currentPetIndex } = state;
  const pet = booking.pets[currentPetIndex] || { ...EMPTY_PET };

  switch (step) {
    case 'service_type':
      return `Let's prepare your enquiry! 🐾\n\nWhich service do you need?\n\n• Boarding\n• Daycare\n• Grooming\n• Pet Taxi`;

    case 'pet_count':
      return `How many pets is this enquiry for? 🐾\n\nJust type a number (e.g. "2")`;

    case 'pet_type':
      return `🐾 **Pet #${currentPetIndex + 1}** — What type of pet is this?\n\n• Dog 🐶\n• Cat 🐱\n• Rabbit 🐰\n• Squirrel, turtle, sugar glider, or another pet`;

    case 'pet_name':
      return `What's your ${pet.type || 'pet'}'s name? 🐾`;

    case 'pet_breed':
      return `What breed is ${pet.name || 'your pet'}? (e.g. "Golden Retriever", "Persian", etc.)`;

    case 'pet_age_gender':
      return `What is ${pet.name || 'your pet'}'s age and gender? (e.g. "2 years old, female")`;

    case 'pet_size':
      return `What size is ${pet.name || 'your pet'}? 🐾\n\n• **Small** (≤7kg)\n• **Medium** (7–14kg)\n• **Large** (14–20kg)\n• **Extra Large** (>20kg)`;

    case 'pet_weight':
      return `What's ${pet.name || 'your pet'}'s approximate weight? (e.g. "5kg" or "12kg") 🐾`;

    case 'pet_vaccination':
      return `Is ${pet.name || 'your pet'} fully vaccinated, and do you have the vaccination record?`;

    case 'pet_notes':
      return `Any medical conditions, allergies, medication, contagious illness, parasites, separation anxiety, behaviour concerns, or special care needs for ${pet.name || 'this pet'}?\n\nType "none" if nothing to note.`;

    case 'add_more_pets':
      return `Got it! ✅\n\nDo you have another pet to add, or are we done with pets?\n\n• **Add another pet** 🐾\n• **Done — continue** ➡️`;

    case 'dates':
      if (booking.serviceType === 'boarding' && booking.checkIn) {
        return `📅 What date would you like to **check out**? (e.g. "18 June")`;
      }
      return booking.serviceType === 'boarding'
        ? `📅 What date would you like to **check in**?\n*(e.g. "15 June" or "15/6")*`
        : `📅 What date would you like for ${booking.serviceType === 'daycare' ? 'daycare' : getServiceLabel(booking.serviceType).toLowerCase()}?\n*(e.g. "15 June" or "15/6")*`;

    case 'checkin_time':
      return booking.serviceType === 'boarding'
        ? `What is your estimated **check-in / arrival time**? Standard check-in is after 2:00 PM. Early check-in has a half-day boarding charge; check-in before 8:00 AM or after 9:00 PM has an additional RM15 charge. Please share your time for quotation. 🕒`
        : booking.serviceType === 'daycare'
          ? `What time would you like to **drop off** your pet? Daycare is an 8-hour session; drop-off from 6:00 AM and collection until 11:00 PM are subject to availability. Drop-off before 8:00 AM costs RM10 extra. 🕒`
          : `What time would you prefer for ${booking.serviceType === 'grooming' ? 'grooming' : 'pet pick-up'}? Please share an estimated time. 🕒`;

    case 'checkout_time':
      return booking.serviceType === 'boarding'
        ? `What is your estimated **check-out / collection time**? Standard check-out is before 12:00 PM; late check-out has a half-day boarding charge. 🕒`
        : `What time would you like to **pick up** your pet? Daycare is an 8-hour session with collection until 11:00 PM, subject to availability. Late collection has a RM10 flat fee. 🕒`;

    case 'grooming_type':
      return `Which grooming service would you like?\n\n• Basic Grooming\n• Full Grooming`;

    case 'taxi_route':
      return `What are the pick-up and drop-off locations? You can share area names or full addresses.`;

    case 'taxi_trip_type':
      return `Is this a one-way or return trip?`;

    case 'taxi_accompanied':
      return `Will anyone accompany your pet during the taxi trip?`;

    case 'addons':
      return `Would you like to add any extra services?\n\n• **Grooming** ✂️ (bath + nail)\n• **Transport** 🚗 (pick-up/drop-off)\n• **Both**\n• **Neither**`;

    case 'customer_name':
      return `Almost done! 🎉\n\nWhat's your name?`;

    case 'customer_phone':
      return `And your phone number? 📱\n\nSo our team can reach you easily.`;

    case 'summary':
      return `Perfect! Here's a summary of your enquiry: ⬆️\n\nTap below to open WhatsApp with these details. Please attach a recent pet photo before sending. Our team will confirm suitability, availability, and the quote. This is an enquiry; your booking is secured after confirmation and deposit. 🐾`;

    case 'done':
      return `Thanks! Our team will get back to you soon on WhatsApp. 🐾\n\nFeel free to ask me anything else in the meantime!`;

    default:
      return `How can I help? 🐾`;
  }
}

export function getStepOptions(state: FlowState): string[] {
  const { step } = state;

  switch (step) {
    case 'service_type':
      return ['🏠 Boarding', '☀️ Daycare', '🛁 Grooming', '🚗 Pet Taxi'];
    case 'pet_type':
      return ['🐶 Dog', '🐱 Cat', '🐰 Rabbit', '🐿️ Squirrel', '🐢 Turtle', 'Sugar Glider', 'Other'];
    case 'pet_size':
      return ['Small (≤7kg)', 'Medium (7-14kg)', 'Large (14-20kg)', 'Extra Large (>20kg)'];
    case 'add_more_pets':
      return ['➕ Add another pet', '➡️ Done — continue'];
    case 'pet_vaccination':
      return ['Fully vaccinated — record available', 'Not fully vaccinated', 'Not sure'];
    case 'grooming_type':
      return ['Basic Grooming', 'Full Grooming'];
    case 'taxi_trip_type':
      return ['One-way', 'Return trip'];
    case 'taxi_accompanied':
      return ['Yes', 'No'];
    case 'addons':
      return ['✂️ Grooming', '🚗 Transport', 'Both', 'Neither'];
    default:
      return [];
  }
}

export function processStep(userInput: string, state: FlowState): {
  nextState: FlowState;
  reply: string;
  complete: boolean;
} {
  const text = userInput.trim();
  const lower = text.toLowerCase();
  const { step, booking, currentPetIndex } = state;
  const next = { ...state };
  const pet = { ...(booking.pets[currentPetIndex] || { ...EMPTY_PET }) };

  switch (step) {
    // ── SERVICE TYPE ──
    case 'service_type': {
      if (lower.includes('board') || lower.includes('overnight')) {
        next.booking = { ...booking, serviceType: 'boarding' };
      } else if (lower.includes('day') || lower.includes('daycare')) {
        next.booking = { ...booking, serviceType: 'daycare' };
      } else if (lower.includes('groom')) {
        next.booking = { ...booking, serviceType: 'grooming' };
      } else if (lower.includes('taxi') || lower.includes('transport') || lower.includes('pick-up') || lower.includes('pickup')) {
        next.booking = { ...booking, serviceType: 'pet taxi' };
      } else {
        next.booking = { ...booking, serviceType: 'boarding' }; // default
      }
      next.step = 'pet_count';
      return {
        nextState: next,
        reply: `${getServiceLabel(next.booking.serviceType)} — great choice!`,
        complete: false
      };
    }

    // ── PET COUNT ──
    case 'pet_count': {
      const countMatch = text.match(/\d+/);
      const count = countMatch ? parseInt(countMatch[0], 10) : 1;
      const clamped = Math.max(1, Math.min(count, 5));
      next.booking = { ...booking, pets: Array(clamped).fill(null).map(() => ({ ...EMPTY_PET })) };
      next.currentPetIndex = 0;
      next.step = 'pet_type';
      return {
        nextState: next,
        reply: `Got it, ${clamped} pet${clamped > 1 ? 's' : ''}! We'll add each one separately so nothing gets mixed up. 🐾`,
        complete: false
      };
    }

    // ── PET TYPE ──
    case 'pet_type': {
      if (lower.includes('dog') || lower.includes('anjing')) pet.type = 'dog';
      else if (lower.includes('cat') || lower.includes('kucing')) pet.type = 'cat';
      else if (lower.includes('rabbit') || lower.includes('arnab')) pet.type = 'rabbit';
      else if (lower.includes('squirrel')) pet.type = 'squirrel';
      else if (lower.includes('turtle')) pet.type = 'turtle';
      else if (lower.includes('sugar glider')) pet.type = 'sugar glider';
      else pet.type = 'other';

      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_name';
      return {
        nextState: next,
        reply: `${pet.type === 'dog' ? '🐶' : pet.type === 'cat' ? '🐱' : pet.type === 'rabbit' ? '🐰' : '🐾'} ${pet.type.charAt(0).toUpperCase() + pet.type.slice(1)} added. What is this pet's name?`,
        complete: false
      };
    }

    // ── PET NAME ──
    case 'pet_name': {
      pet.name = text;
      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_breed';
      return {
        nextState: next,
        reply: `${pet.name} — what a cute name! 🐾`,
        complete: false
      };
    }

    // ── PET BREED ──
    case 'pet_breed': {
      pet.breed = text;
      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_age_gender';
      return {
        nextState: next,
        reply: `Got it, a ${pet.breed}! 🐾`,
        complete: false
      };
    }

    case 'pet_age_gender': {
      pet.ageGender = text;
      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_size';
      return {
        nextState: next,
        reply: `Thanks, I've noted ${pet.name || 'your pet'}'s age and gender.`,
        complete: false
      };
    }

    // ── PET SIZE ──
    case 'pet_size': {
      if (lower.includes('extra large') || lower.includes('xl') || lower.includes('>20')) pet.size = 'extra large';
      else if (lower.includes('small') || lower.includes('kecil') || lower.includes('≤7')) pet.size = 'small';
      else if (lower.includes('medium') || lower.includes('sederhana')) pet.size = 'medium';
      else if (lower.includes('large') || lower.includes('besar') || lower.includes('>15')) pet.size = 'large';
      else pet.size = 'medium';

      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_weight';
      return {
        nextState: next,
        reply: `Got it — ${pet.size.toUpperCase()} size. What is ${pet.name || 'this pet'}'s approximate weight?`,
        complete: false
      };
    }

    // ── PET WEIGHT ──
    case 'pet_weight': {
      pet.weight = normalizeWeight(text);
      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_vaccination';
      return {
        nextState: next,
        reply: pet.weight ? `Weight noted: ~${pet.weight}. Is ${pet.name || 'your pet'} fully vaccinated, and is the record available?` : `Weight noted. Is ${pet.name || 'your pet'} fully vaccinated, and is the record available?`,
        complete: false
      };
    }

    case 'pet_vaccination': {
      pet.vaccination = text;
      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };
      next.step = 'pet_notes';
      return {
        nextState: next,
        reply: `Vaccination status noted. Any medical conditions, allergies, medication, parasites, separation anxiety, behaviour concerns, or special care needs? Type "none" if not.`,
        complete: false
      };
    }

    // ── PET NOTES ──
    case 'pet_notes': {
      if (lower === 'none' || lower === 'no' || lower === 'nope' || lower === 'nothing') {
        pet.notes = '';
      } else {
        pet.notes = text;
      }
      const pets = [...next.booking.pets];
      pets[currentPetIndex] = pet;
      next.booking = { ...booking, pets };

      if (currentPetIndex + 1 < next.booking.pets.length) {
        next.step = 'add_more_pets';
        return {
          nextState: next,
          reply: `Saved ${pet.name || `pet ${currentPetIndex + 1}`} ✅`,
          complete: false
        };
      } else {
        next.step = 'dates';
        return {
          nextState: next,
          reply: `All pets added! ✅ Now let's get your dates.`,
          complete: false
        };
      }
    }

    // ── ADD MORE PETS? ──
    case 'add_more_pets': {
      if (lower.includes('add') || lower.includes('+') || lower.includes('yes') || lower.includes('ya') || lower.includes('another')) {
        next.currentPetIndex = currentPetIndex + 1;
        next.step = 'pet_type';
        return {
          nextState: next,
        reply: `Great — let's add pet #${next.currentPetIndex + 1}. What type of pet is it?`,
          complete: false
        };
      } else {
        next.step = 'dates';
        return {
          nextState: next,
          reply: `Perfect — let's continue with your dates.`,
          complete: false
        };
      }
    }

    // ── DATES ──
    case 'dates': {
      if (!next.booking.checkIn) {
        next.booking = { ...booking, checkIn: text };
        next.step = 'checkin_time';
        return {
          nextState: next,
          reply: `Date noted: ${text}. 📅`,
          complete: false
        };
      }

      if (!next.booking.checkOut) {
        next.booking = { ...booking, checkOut: text };
        next.step = 'checkout_time';
        return {
          nextState: next,
          reply: `Check-out date noted: ${text}. 📅`,
          complete: false
        };
      }
      break;
    }

    case 'checkin_time': {
      next.booking = { ...booking, checkInTime: text };
      if (booking.serviceType === 'daycare') {
        next.step = 'checkout_time';
        return { nextState: next, reply: `Drop-off time noted: ${text}.`, complete: false };
      }
      if (booking.serviceType === 'grooming' || booking.serviceType === 'pet taxi') {
        next.step = booking.serviceType === 'grooming' ? 'grooming_type' : 'taxi_route';
        return { nextState: next, reply: `Preferred time noted: ${text}.`, complete: false };
      }
      next.step = 'dates';
      return { nextState: next, reply: `Check-in time noted: ${text}. When would you like to check out? Please share the date.`, complete: false };
    }

    case 'checkout_time': {
      next.booking = { ...booking, checkOutTime: text };
      next.step = 'addons';
      return {
        nextState: next,
        reply: `Collection time noted: ${text}. Would you like any extra service?`,
        complete: false
      };
    }

    case 'grooming_type': {
      next.booking = { ...booking, groomingType: text };
      next.step = 'customer_name';
      return { nextState: next, reply: `Noted: ${text}. Let's add your contact details.`, complete: false };
    }

    case 'taxi_route': {
      next.booking = { ...booking, taxiRoute: text };
      next.step = 'taxi_trip_type';
      return { nextState: next, reply: `Route noted.`, complete: false };
    }

    case 'taxi_trip_type': {
      next.booking = { ...booking, taxiTripType: text };
      next.step = 'taxi_accompanied';
      return { nextState: next, reply: `Noted.`, complete: false };
    }

    case 'taxi_accompanied': {
      next.booking = { ...booking, taxiAccompanied: text };
      next.step = 'customer_name';
      return { nextState: next, reply: `Thanks. Let's add your contact details.`, complete: false };
    }

    // ── ADD-ONS ──
    case 'addons': {
      if (lower.includes('groom') || lower.includes('✂')) {
        next.booking = { ...booking, addGrooming: true, addTransport: false };
      } else if (lower.includes('transport') || lower.includes('pick') || lower.includes('drop') || lower.includes('🚗')) {
        next.booking = { ...booking, addGrooming: false, addTransport: true };
      } else if (lower.includes('both') || lower.includes('all')) {
        next.booking = { ...booking, addGrooming: true, addTransport: true };
      } else {
        next.booking = { ...booking, addGrooming: false, addTransport: false };
      }
      next.step = 'customer_name';
      return {
        nextState: next,
        reply: 'Noted! ✅',
        complete: false
      };
    }

    // ── CUSTOMER NAME ──
    case 'customer_name': {
      next.booking = { ...booking, customerName: text };
      next.step = 'customer_phone';
      return {
        nextState: next,
        reply: `Hi ${text}! 👋`,
        complete: false
      };
    }

    // ── CUSTOMER PHONE ──
    case 'customer_phone': {
      next.booking = { ...booking, customerPhone: text };
      next.step = 'summary';
      const waLink = buildWhatsAppLink(next.booking);
      return {
        nextState: next,
        reply: `✅ Booking details are ready!\n\n${formatSummary(next.booking)}\n\n[💬 Send to WhatsApp →](${waLink})`,
        complete: true,
      };
    }

    // ── SUMMARY / DONE ──
    case 'summary':
    case 'done': {
      const waLink = buildWhatsAppLink(next.booking);
      return {
        nextState: next,
        reply: `Ready to send!\n\n[💬 Send to WhatsApp →](${waLink})`,
        complete: true
      };
    }

    default:
      return { nextState: state, reply: '', complete: false };
  }

  return { nextState: state, reply: '', complete: false };
}

// ----------------------------------------------------------------
// SUMMARY FORMATTER
// ----------------------------------------------------------------

function formatSummary(booking: BookingSummary): string {
  const lines: string[] = [];

  lines.push(`Booking Summary`);
  lines.push(``);
  lines.push(`Service: ${getServiceLabel(booking.serviceType)}`);
  if (booking.serviceType === 'boarding') {
    lines.push(`Check-in: ${booking.checkIn || 'TBC'} at ${booking.checkInTime || 'TBC'}`);
    lines.push(`Check-out: ${booking.checkOut || 'TBC'} at ${booking.checkOutTime || 'TBC'}`);
  } else if (booking.serviceType === 'daycare') {
    lines.push(`Daycare date: ${booking.checkIn || 'TBC'}`);
    lines.push(`Drop-off: ${booking.checkInTime || 'TBC'} | Pick-up: ${booking.checkOutTime || 'TBC'}`);
  } else {
    lines.push(`Preferred date: ${booking.checkIn || 'TBC'} at ${booking.checkInTime || 'TBC'}`);
  }
  if (booking.serviceType === 'grooming') lines.push(`Grooming type: ${booking.groomingType || 'TBC'}`);
  if (booking.serviceType === 'pet taxi') {
    lines.push(`Route: ${booking.taxiRoute || 'TBC'} | ${booking.taxiTripType || 'TBC'}`);
    lines.push(`Pet accompanied: ${booking.taxiAccompanied || 'TBC'}`);
  }
  lines.push(``);

  const validPets = booking.pets.filter(pet => pet.name || pet.type || pet.breed || pet.size || pet.weight || pet.notes);
  if (validPets.length > 0) {
    validPets.forEach((pet, i) => {
      const details = formatPetLabel(pet);
      lines.push(`Pet ${i + 1}: ${details}`);
    });
    lines.push(``);
  }

  const addons: string[] = [];
  if (booking.addGrooming) addons.push('Grooming');
  if (booking.addTransport) addons.push('Transport');
  if (addons.length > 0) {
    lines.push(`Add-ons: ${addons.join(', ')}`);
    lines.push(``);
  }

  lines.push(`Customer: ${booking.customerName || 'TBC'}`);
  lines.push(`Phone: ${booking.customerPhone || 'TBC'}`);
  lines.push(`Attach a recent pet photo when you send this enquiry on WhatsApp.`);

  return lines.join('\n');
}

export { buildWhatsAppLink, formatSummary };
