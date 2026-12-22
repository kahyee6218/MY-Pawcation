import * as React from 'react';
import { Navbar, Footer, MobileBookingBar } from './components/ui/Layout';
import { MainHero, AboutPreview, DogBoardingPreview, WhyChooseUs, DailyRoutine, HowItWorks, GuestExperience, LocalServiceArea } from './components/sections/HomeSections';
import { Testimonials, Pricing, FAQ } from './components/sections/DetailSections';
import { FestiveCalendar } from './components/sections/FestiveCalendar';
import { InstagramFeed } from './components/sections/InstagramFeed';
import { BookingForm } from './components/sections/BookingForm';
import { CONTACT_INFO } from './constants';

import { ChatBot } from './components/ui/ChatBot';

function App() {
  return (
    <div className="font-sans antialiased text-brand-brown bg-brand-cream selection:bg-brand-green selection:text-white flex flex-col min-h-screen pb-20 md:pb-0">
      <Navbar />

      <main className="flex-grow">
        <MainHero />
        <AboutPreview />
        <DogBoardingPreview />
        <WhyChooseUs />
        <GuestExperience />
        <DailyRoutine />
        <HowItWorks />
        <LocalServiceArea />
        <Testimonials />
        <InstagramFeed />
        <FestiveCalendar />
        <Pricing />
        <FAQ />
        <BookingForm />
      </main>

      <Footer />

      {/* Intelligent AI ChatBot */}
      <ChatBot />
      <MobileBookingBar />
    </div>
  );
}

export default App;
