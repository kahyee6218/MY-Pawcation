import * as React from 'react';
import { Clock, Check, ShieldCheck, MapPin, Car, Star, ExternalLink, MessageCircle, ClipboardCheck, Camera, HeartHandshake } from 'lucide-react';
import { Button, SectionTitle, Card, Reveal } from '../ui/Elements';
import { WHY_CHOOSE_US, DAILY_ROUTINE, HYGIENE_SOP, CONTACT_INFO, PRICING_DATA } from '../../constants';

export const MainHero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[680px] flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/Header-Banner.png"
          alt="My Pawcation Home Environment"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="space-y-6 flex flex-col items-center">
          {/* Logo */}
          <img
            src="/assets/logo.png"
            alt="My Pawcation Logo"
            className="h-28 md:h-40 w-auto drop-shadow-xl"
          />

          {/* Main Title */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-brand-dark tracking-tight leading-tight">
              Home-Style Dog & Pet Boarding in Kuala Lumpur
            </h1>
            <p className="text-lg md:text-2xl font-display font-bold text-brand-dark mt-3 opacity-90 flex items-center justify-center gap-2">
              <MapPin size={22} className="text-brand-green shrink-0" />
              Cage-free stays in Sri Petaling, with pet transport across Klang Valley
            </p>
          </div>

          {/* Subtext Features */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-base md:text-xl font-bold text-stone-800 bg-white/70 px-8 py-3 rounded-full backdrop-blur-md shadow-lg border border-white/50">
            <span className="flex items-center gap-2">Cage-Free</span>
            <span className="text-brand-green text-2xl">•</span>
            <span className="flex items-center gap-2">Klang Valley Pickup</span>
            <span className="text-brand-green text-2xl">•</span>
            <span className="flex items-center gap-2">Daily Updates</span>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href={CONTACT_INFO.bookingWhatsapp} target="_blank" rel="noopener noreferrer">
              <Button
                variant="primary"
                size="lg"
                className="bg-brand-brown hover:bg-brand-dark text-white px-10 py-4 rounded-full text-xl font-black shadow-2xl transform hover:scale-105 transition-all uppercase tracking-widest ring-4 ring-brand-brown/20"
              >
                Check Availability
              </Button>
            </a>
            <a href="#guest-experience">
              <Button variant="white" size="lg" className="border border-brand-brown/10">
                See the Stay Experience
              </Button>
            </a>
          </div>
          <p className="text-sm font-bold text-brand-dark/75 bg-white/70 px-4 py-2 rounded-full backdrop-blur-sm">
            No payment needed to enquire. Share your pet and dates first.
          </p>
        </div>
      </div>
    </section>
  );
};

export const AboutPreview: React.FC = () => {
  return (
    <section id="about" className="py-12 bg-white rounded-t-[3rem] -mt-8 relative z-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-3">
            <div className="translate-y-6">
              <img
                src="/assets/Picture center.jpeg"
                className="rounded-2xl shadow-md object-cover h-64 w-full"
                alt="Our cozy boarding facility"
              />
            </div>
            <div>
              <img
                src="/assets/IMG_7274.jpeg"
                className="rounded-2xl shadow-md object-cover h-64 w-full"
                alt="Happy dog guest"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <SectionTitle
              title="A Home Away From Home"
              subtitle="About Us"
              centered={false}
            />
            <div className="space-y-4 text-base text-stone-600 leading-relaxed">
              <p>
                At <span className="font-bold text-brand-dark">My Pawcation</span>, Axel and Kah Yee personally care for each guest in our calm, clean, home-based environment. We keep capacity limited and provide attentive, cage-free care.
              </p>
              <p>
                Boarding includes air-conditioned comfort, daily cleaning and feeding, one home-cooked meal each day, kibble for other meals, and daily photo or video updates. Food is not included in monthly boarding packages. Cats and dogs have separate areas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DogBoardingPreview: React.FC = () => {
  return (
    <section id="dog-boarding" className="py-14 bg-brand-cream scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div className="relative">
            <img
              src="/assets/IMG_7274.jpeg"
              alt="A dog enjoying a home-style stay at My Pawcation in Sri Petaling"
              className="w-full h-[360px] md:h-[430px] object-cover rounded-[2rem] shadow-xl"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 backdrop-blur-sm p-4 shadow-lg">
              <p className="font-display font-extrabold text-brand-dark">Sri Petaling, Kuala Lumpur</p>
              <p className="text-sm text-stone-600">Drop-off by appointment, or ask about scheduled pickup.</p>
            </div>
          </div>

          <div>
            <SectionTitle title="Dog Boarding in Sri Petaling" subtitle="A Home-Style Stay" centered={false} />
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                My Pawcation provides overnight dog boarding in a clean, cage-free home environment. We keep capacity limited, use separate areas for dogs and cats, and share daily photo or video updates with pet parents.
              </p>
              <p>
                A typical day includes feeding and cleaning, play and interaction, then rest and monitoring. We’ll ask about your dog’s routine and care needs before confirming that the dates are suitable.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {PRICING_DATA.dogs.boarding.map((rate, index) => (
                <Reveal key={rate.size} delay={index * 0.06}>
                  <div className="rounded-2xl bg-white p-4 border border-brand-sand">
                    <p className="text-xs font-bold text-stone-500">{rate.size}</p>
                    <p className="font-display font-extrabold text-brand-dark mt-1">{rate.normal}<span className="text-xs font-semibold"> / night</span></p>
                    <p className="text-xs text-stone-500 mt-1">Peak: {rate.peak}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-xs text-stone-500 mt-3">Rates depend on your dog’s weight and dates. Contact us to confirm availability and the applicable rate.</p>

            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-6 text-sm font-semibold text-brand-dark">
              <li>✓ Fully vaccinated pets; proof required</li>
              <li>✓ Check-in after 2:00 PM</li>
              <li>✓ Check-out before 12:00 PM</li>
              <li>✓ Pickup and drop-off by arrangement</li>
            </ul>

            <div className="flex flex-wrap gap-3 mt-7">
              <a href={CONTACT_INFO.bookingWhatsapp} target="_blank" rel="noopener noreferrer">
                <Button variant="primary">Check Dog Boarding Dates</Button>
              </a>
              <a href="#pricing" className="inline-flex items-center font-bold text-brand-green hover:text-brand-dark transition-colors">
                See all prices <ExternalLink size={16} className="ml-2" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-12 bg-brand-cream scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Why Choose My Pawcation?" subtitle="Our Promise" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <Reveal key={index} delay={index * 0.08} className="h-full">
              <Card className="p-6 h-full hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green mb-4">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const DailyRoutine: React.FC = () => {
  return (
    <section id="routine" className="py-12 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle title="A Typical Day" subtitle="Daily Routine" centered={false} />
            <p className="text-stone-600 mb-6 max-w-lg text-sm">
              We follow each pet's feeding routine and balance care, play, and rest around their needs and temperament.
            </p>
            <div className="relative border-l-4 border-brand-sand ml-4 space-y-8">
              {DAILY_ROUTINE.map((item, index) => (
                <Reveal key={index} delay={index * 0.1} className="relative pl-8">
                  <div className="absolute -left-[1.35rem] top-0 w-10 h-10 bg-white border-4 border-brand-green rounded-full flex items-center justify-center">
                    <Clock size={16} className="text-brand-green" />
                  </div>
                    <h4 className="text-lg font-bold text-brand-dark mb-1">{item.title}</h4>
                  <p className="text-stone-600 font-medium text-sm">{item.activity}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="bg-[#5D4037] p-8 lg:p-12 rounded-[2.5rem] relative overflow-hidden text-white shadow-2xl h-full flex flex-col justify-between">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -ml-12 -mb-12 pointer-events-none"></div>

            <div className="relative z-10">
              {/* Custom Tag */}
              <span className="inline-block py-2 px-5 rounded-full bg-[#7CB342]/20 text-[#DCEDC8] text-xs font-bold uppercase tracking-[0.2em] mb-8 border border-[#7CB342]/30 backdrop-blur-sm">
                Our Standards
              </span>

              {/* Yellow Line Divider */}
              <div className="w-20 h-1.5 bg-[#FFB300] rounded-full mb-8"></div>

              {/* List */}
              <ul className="space-y-5">
                {HYGIENE_SOP.map((item, index) => (
                  <li key={index} className="flex items-start gap-4 group">
                    <div className="mt-1 w-6 h-6 rounded-full border-[1.5px] border-[#FFB300] flex items-center justify-center shrink-0 group-hover:bg-[#FFB300] transition-colors duration-300">
                      <Check size={14} className="text-[#FFB300] group-hover:text-[#5D4037] transition-colors duration-300" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-[#EFEBE9] font-medium leading-relaxed group-hover:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer */}
            <div className="mt-10 pt-8 border-t border-white/10 relative z-10">
              <p className="font-display font-bold text-[#FFB300] text-lg tracking-wide flex items-center gap-3">
                <ShieldCheck size={22} className="shrink-0" />
                Your pet’s safety and health always come first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-12 bg-brand-cream scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Simple & Stress-Free" subtitle="How to Book" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[2.5rem] left-[16%] right-[16%] h-0.5 bg-brand-sand/30 -z-0"></div>

          {/* Step 1 */}
          <Reveal delay={0.05} className="text-center relative z-10">
            <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-brand-dark font-extrabold text-2xl shadow-md border-4 border-brand-cream mb-6">
              1
            </div>
            <h3 className="font-extrabold text-2xl text-brand-dark mb-3 uppercase tracking-tight">Contact Us</h3>
            <p className="text-stone-700 leading-relaxed px-4 text-lg font-medium">
              Send your dates, pet details and area through WhatsApp or the enquiry form.
            </p>
          </Reveal>

          {/* Step 2 */}
          <Reveal delay={0.15} className="text-center relative z-10">
            <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-brand-dark font-extrabold text-2xl shadow-md border-4 border-brand-cream mb-6">
              2
            </div>
            <h3 className="font-extrabold text-2xl text-brand-dark mb-3 uppercase tracking-tight">Confirm Dates</h3>
            <p className="text-stone-700 leading-relaxed px-4 text-lg font-medium">
              We'll confirm the slots for your requested dates.
            </p>
          </Reveal>

          {/* Step 3 */}
          <Reveal delay={0.25} className="text-center relative z-10">
            <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-brand-dark font-extrabold text-2xl shadow-md border-4 border-brand-cream mb-6">
              3
            </div>
            <h3 className="font-extrabold text-2xl text-brand-dark mb-3 uppercase tracking-tight">Secure Slot</h3>
            <p className="text-stone-700 leading-relaxed px-4 text-lg font-medium">
              Pay 50% deposit or full payment to lock in your booking.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 text-center">
          <a href={CONTACT_INFO.bookingWhatsapp} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg">Check Dates on WhatsApp</Button>
          </a>
          <p className="text-sm text-stone-500 mt-3">We confirm suitability and availability before requesting a deposit.</p>
        </div>
      </div>
    </section>
  );
};

const GUEST_STEPS = [
  {
    title: 'Tell Us About Your Pet',
    description: 'Share your dates, pet type, size, routine and any medical or behavioural needs.',
    icon: MessageCircle
  },
  {
    title: 'Prepare for the Stay',
    description: 'After we confirm suitability, prepare vaccination proof, food, medication and familiar comfort items.',
    icon: ClipboardCheck
  },
  {
    title: 'Stay Connected',
    description: 'Your pet follows a familiar feeding, rest and play routine while you receive daily photo or video updates.',
    icon: Camera
  },
  {
    title: 'A Clear Handover',
    description: 'At pickup, collect your pet and belongings and review anything noted during the stay.',
    icon: HeartHandshake
  }
];

export const GuestExperience: React.FC = () => {
  return (
    <section id="guest-experience" className="py-14 bg-brand-dark text-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block py-1 px-4 rounded-full bg-brand-accent/15 text-brand-accent text-sm font-bold uppercase tracking-widest mb-4">
            Your Experience
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold leading-tight">
            Know what happens before, during and after the stay
          </h2>
          <p className="text-brand-cream/75 text-lg mt-5 max-w-2xl">
            Clear expectations reduce stress for both pet parents and pets. We keep the process personal, practical and easy to follow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {GUEST_STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08} className="h-full">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 h-full hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-accent text-brand-brown flex items-center justify-center">
                    <step.icon size={24} />
                  </div>
                  <span className="font-display font-extrabold text-brand-accent/70">0{index + 1}</span>
                </div>
                <h3 className="font-display font-extrabold text-xl">{step.title}</h3>
                <p className="text-brand-cream/70 text-sm leading-relaxed mt-3">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const LocalServiceArea: React.FC = () => {
  return (
    <section id="service-area" className="py-14 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
          <div>
            <SectionTitle
              title="Pet Boarding & Transport Across Klang Valley"
              subtitle="Our Service Area"
              centered={false}
            />
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                Your pet stays at our home-style Sri Petaling location. Scheduled pickup and drop-off
                is available across Kuala Lumpur, Klang Valley and Selangor, including Bukit Jalil,
                Cheras, Puchong, Seri Kembangan and Ampang.
              </p>
              <p>
                Pets stay in a clean, cage-free home environment with limited capacity, familiar
                routines and daily photo or video updates. Trips within 10km use the published
                transport rate; longer trips are quoted based on distance and schedule.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-7">
              {['Kuala Lumpur', 'Sri Petaling', 'Bukit Jalil', 'Cheras', 'Puchong', 'Seri Kembangan', 'Ampang', 'Petaling Jaya', 'Subang Jaya', 'Shah Alam', 'Klang', 'Kajang'].map((area) => (
                <span key={area} className="px-4 py-2 rounded-full bg-brand-cream border border-brand-sand text-sm font-bold text-brand-dark">
                  {area}
                </span>
              ))}
            </div>
            <a
              href="/service-areas.html"
              className="inline-flex items-center gap-2 mt-7 font-bold text-brand-green hover:text-brand-dark transition-colors"
            >
              View transport coverage and how it works <ExternalLink size={16} />
            </a>
          </div>

          <div className="grid gap-4">
            <Reveal delay={0.05}>
              <Card className="p-6 flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-brand-dark">Sri Petaling Location</h3>
                  <p className="text-sm text-stone-600 mt-1">Visit by appointment at Endah Regal Condominium.</p>
                  <a href={CONTACT_INFO.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-3 text-sm font-bold text-brand-green hover:text-brand-dark">
                    View on Google Maps <ExternalLink size={14} />
                  </a>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.13}>
              <Card className="p-6 flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-brand-accent/15 text-brand-brown flex items-center justify-center shrink-0">
                  <Car size={24} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-brand-dark">Klang Valley & Selangor Pet Taxi</h3>
                  <p className="text-sm text-stone-600 mt-1">Scheduled pickup and drop-off is available, with longer trips quoted by distance.</p>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.21}>
              <Card className="p-6 flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center shrink-0">
                  <Star size={24} fill="currentColor" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-brand-dark">Trusted by Local Pet Parents</h3>
                  <p className="text-sm text-stone-600 mt-1">Read recent customer feedback on our verified Google profile.</p>
                  <a href={CONTACT_INFO.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-3 text-sm font-bold text-brand-green hover:text-brand-dark">
                    Read Google reviews <ExternalLink size={14} />
                  </a>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
