import * as React from 'react';
import { useState } from 'react';
import { Star, Plus, Minus, Check, Dog, Cat, Scissors, Home, Info, Search, ChevronLeft, ChevronRight, ExternalLink, Heart } from 'lucide-react';
import { SectionTitle, Card, Reveal } from '../ui/Elements';
import { TESTIMONIALS, FAQS, PRICING_DATA, CONTACT_INFO, GOOGLE_REVIEWS } from '../../constants';

export const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Duplicate items to ensure we never see "Nothing here" when scrolling
    const extendedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];
    const total = TESTIMONIALS.length;

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % total);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + total) % total);
    };

    return (
        <section id="reviews" className="py-12 bg-white scroll-mt-24 overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle title="Happy Tails" subtitle="Google & WhatsApp Reviews" />
                
                {/* Google Reviews — real reviews from Google Maps */}
                <div className="max-w-2xl mx-auto -mt-2 mb-6">
                    {/* Rating summary bar */}
                    <div className="bg-gradient-to-r from-brand-cream to-white rounded-2xl p-4 border border-brand-sand/30 shadow-sm text-center mb-5">
                        <div className="flex items-center justify-center gap-2.5">
                            <img src="/assets/Google_icon.svg" alt="Google" className="w-6 h-6" />
                            <p className="font-extrabold text-base text-brand-dark">My Pawcation</p>
                            <span className="text-amber-400 text-sm">★★★★★</span>
                            <span className="text-stone-500 text-xs font-semibold">5.0 · 11 reviews</span>
                        </div>
                    </div>

                    {/* Review cards grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                        {GOOGLE_REVIEWS.slice(0, 4).map((review, idx) => (
                            <Reveal key={idx} delay={idx * 0.06}>
                                <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm hover:shadow-md transition-shadow h-full">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-7 h-7 rounded-full bg-brand-green flex items-center justify-center text-white text-xs font-bold">
                                            {review.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-xs font-extrabold text-stone-700">{review.name}</p>
                                            <p className="text-[10px] text-stone-400">{review.date}</p>
                                        </div>
                                        <div className="ml-auto text-amber-400 text-xs">★★★★★</div>
                                    </div>
                                    <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">{review.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    {/* CTA buttons */}
                    <div className="flex items-center justify-center gap-3">
                        <a
                            href={CONTACT_INFO.googleMaps}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-green text-white rounded-full font-bold text-sm hover:bg-brand-dark transition-all shadow-sm"
                        >
                            ⭐ Read All Reviews <ExternalLink size={12} />
                        </a>
                        <a
                            href={CONTACT_INFO.googleReview}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-brown text-white rounded-full font-bold text-sm hover:bg-brand-dark transition-all shadow-sm"
                        >
                            ✍️ Write a Review <ExternalLink size={12} />
                        </a>
                    </div>
                </div>

                {/* WhatsApp Review Carousel */}
                <p className="text-center text-sm font-bold text-stone-500 uppercase tracking-wider mb-5">🐾 WhatsApp Reviews from Pet Parents</p>

                <div className="relative group max-w-3xl mx-auto">
                    {/* Carousel Viewport */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-in-out gap-3 md:gap-4"
                            style={{
                                transform: `translateX(calc(-${currentIndex} * (100% / var(--items-per-row, 3) + var(--gap-fix, 0.75rem))))`
                            } as any}
                        >
                            <style>{`
                                #review-track { --items-per-row: 3; --gap-fix: 0.75rem; }
                                @media (min-width: 640px) { #review-track { --items-per-row: 4; --gap-fix: 0.75rem; } }
                                @media (min-width: 1024px) { #review-track { --items-per-row: 5; --gap-fix: 1rem; } }
                            `}</style>

                            <div id="review-track" className="flex gap-3 md:gap-4 shrink-0 transition-transform duration-500 ease-in-out">
                                {extendedTestimonials.map((review, idx) => (
                                    <div
                                        key={`${review.id}-${idx}`}
                                        className="w-[calc((100vw-4rem)/3.5)] sm:w-[calc(512px/4.5)] lg:w-[calc(640px/5.5)] shrink-0"
                                    >
                                        <button
                                            onClick={() => setSelectedImage(review.imageUrl)}
                                            className="w-full text-left focus:outline-none"
                                        >
                                            <Card className="p-0 overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.03] transition-all border border-stone-200 aspect-[9/16] bg-gray-50 rounded-xl cursor-zoom-in">
                                                <img
                                                    src={review.imageUrl}
                                                    alt={`WhatsApp Review ${review.id}`}
                                                    className="w-full h-full object-cover"
                                                    loading="lazy"
                                                />
                                            </Card>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 bg-white p-1.5 rounded-full shadow-md text-brand-dark hover:bg-brand-green hover:text-white transition-all z-10 border border-stone-200"
                        aria-label="Previous Review"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 bg-white p-1.5 rounded-full shadow-md text-brand-dark hover:bg-brand-green hover:text-white transition-all z-10 border border-stone-200"
                        aria-label="Next Review"
                    >
                        <ChevronRight size={16} />
                    </button>

                    {/* Pagination Dots */}
                    <div className="flex justify-center gap-2 mt-6">
                        {TESTIMONIALS.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`rounded-full transition-all ${currentIndex === idx ? 'bg-brand-green w-6 h-2' : 'bg-stone-300 w-2 h-2 hover:bg-stone-400'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-200"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 text-white hover:text-brand-green transition-colors"
                        onClick={() => setSelectedImage(null)}
                    >
                        <Minus size={32} className="rotate-45" /> {/* Close icon using Minus rotated */}
                    </button>
                    <img
                        src={selectedImage}
                        alt="Enlarged Review"
                        className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </section>
    );
};

export const Pricing: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'dogs' | 'cats'>('dogs');

    return (
        <section id="pricing" className="py-12 bg-brand-cream scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle title="Transparent Pricing" subtitle="Affordable Care" />

                {/* Tabs */}
                <div className="flex justify-center mb-8">
                    <div className="bg-white p-1 rounded-full shadow-sm inline-flex">
                        <button
                            onClick={() => setActiveTab('dogs')}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'dogs' ? 'bg-brand-green text-white shadow-md' : 'text-stone-500 hover:bg-stone-100'}`}
                        >
                            <Dog size={16} />
                            Dogs
                        </button>
                        <button
                            onClick={() => setActiveTab('cats')}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'cats' ? 'bg-brand-brown text-white shadow-md' : 'text-stone-500 hover:bg-stone-100'}`}
                        >
                            <Heart size={16} />
                            Other Pets
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-8 animate-fade-in">
                    {activeTab === 'dogs' ? (
                        <>
                            {/* Dogs Daycare & Boarding Tables */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <PricingTable
                                    title="Day Care"
                                    subtitle="Per 8-hour session · Fun & Socialization"
                                    data={PRICING_DATA.dogs.daycare}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                    sessionRateNote="Each started 8-hour session is charged separately. Example for a small dog: 1–8 hours = RM30 normal / RM40 peak; 9–16 hours = RM60 normal / RM80 peak. Each additional session uses the rate for your dog's size and normal or peak dates."
                                />
                                <PricingTable
                                    title="Boarding (Per Night)"
                                    subtitle="Overnight Sleepover"
                                    data={PRICING_DATA.dogs.boarding}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                    highlight
                                    footerText={PRICING_DATA.dogs.specialCare}
                                />
                            </div>
                            <div className="rounded-2xl border border-brand-sand bg-white p-4 text-sm text-stone-600">
                                <p><strong className="text-brand-dark">Daycare timing:</strong> 8-hour sessions, with drop-off from 6:00 AM and collection until 11:00 PM, subject to availability.</p>
                                <p className="mt-1">Drop-off before 8:00 AM: RM10 extra. Late collection: RM10 flat fee. Please confirm your preferred times with us first.</p>
                            </div>

                            {/* Monthly & Grooming */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ListCard title="Monthly Boarding Packages" icon={Home} items={PRICING_DATA.dogs.monthly} notes={PRICING_DATA.dogs.monthlyNotes} />
                                <PricingTable
                                    title="Basic Grooming"
                                    subtitle="Spa Day"
                                    data={PRICING_DATA.dogs.grooming}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                    footerText={PRICING_DATA.dogs.groomingNotes?.[0]}
                                />
                            </div>

                            {/* Full Grooming */}
                            <div className="max-w-2xl mx-auto">
                                <PricingTable
                                    title="Full Grooming"
                                    subtitle="Premium Spa Experience"
                                    data={PRICING_DATA.dogs.fullGrooming}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                    highlight
                                    footerText={PRICING_DATA.dogs.fullGroomingNotes?.[0]}
                                    extraNote={PRICING_DATA.dogs.fullGroomingNotes?.[1]}
                                />
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Accepted pets note */}
                            <div className="bg-brand-cream rounded-2xl p-4 mb-6 text-center">
                                <p className="text-sm font-semibold text-stone-700">
                                    We welcome: Cats · Rabbits · Squirrels · Turtles · Sugar Gliders
                                </p>
                            </div>

                            {/* Cats — same pricing as dogs */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <PricingTable
                                    title="Cat Day Care"
                                    subtitle="Same rates as dogs"
                                    data={PRICING_DATA.cats.daycare}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                />
                                <PricingTable
                                    title="Cat Boarding (Per Night)"
                                    subtitle="Same rates as dogs"
                                    data={PRICING_DATA.cats.boarding}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                    highlight
                                />
                            </div>
                            <div className="max-w-2xl mx-auto">
                                <ListCard title="Cat Monthly Boarding Packages" icon={Home} items={PRICING_DATA.cats.monthly} />
                            </div>

                            {/* Other pets — dog price minus RM5 */}
                            <div className="bg-brand-cream rounded-2xl p-4 text-center">
                                <p className="text-sm font-semibold text-stone-700">
                                    Other Pets: {PRICING_DATA.otherPets.label} — Dog price minus RM5
                                </p>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <PricingTable
                                    title="Other Pets Day Care"
                                    subtitle="Dog price minus RM5"
                                    data={PRICING_DATA.otherPets.daycare}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                />
                                <PricingTable
                                    title="Other Pets Boarding (Per Night)"
                                    subtitle="Dog price minus RM5"
                                    data={PRICING_DATA.otherPets.boarding}
                                    columns={['Size', 'Normal', 'Peak', 'CNY']}
                                    highlight
                                />
                            </div>
                            <div className="max-w-2xl mx-auto">
                                <ListCard title="Other Pets Monthly Boarding" icon={Home} items={PRICING_DATA.otherPets.monthly} />
                            </div>
                        </>
                    )}
                </div>

                {/* Add-ons */}
                <div className="mt-12">
                    <div className="bg-white rounded-3xl p-6 border border-brand-sand/30 shadow-sm">
                        <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
                            <Plus size={18} className="text-brand-green" /> Add-On Services
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {PRICING_DATA.addons.map((addon, idx) => (
                                <Reveal key={idx} delay={idx * 0.06}>
                                    <div className="flex flex-col gap-1 p-3 bg-brand-cream rounded-xl h-full">
                                        <div className="flex justify-between items-center gap-2">
                                            <span className="text-stone-700 font-medium text-xs">{addon.service}</span>
                                            <span className="font-bold text-brand-green text-xs shrink-0">{addon.price}</span>
                                        </div>
                                        {addon.note && (
                                            <span className="text-stone-500 text-[11px] leading-snug">{addon.note}</span>
                                        )}
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Peak / Festive Season Note */}
                <div className="mt-6 flex items-start gap-3 bg-brand-blue/10 p-4 rounded-xl text-xs text-stone-600 border border-brand-blue/20">
                    <Info size={16} className="text-brand-blue shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                        <p><strong>Festive / Peak Season rates</strong> apply during Public Holidays and Festive Seasons (e.g. CNY, Hari Raya, Deepavali, Christmas &amp; New Year).</p>
                        <p><strong>Weekly basis:</strong> Festive period is charged on a <strong>weekly basis</strong>, starting from the first day of the holiday period. Rates are calculated per week (7 days) — even if your stay spans part of a week. If the holiday period continues over a weekend, the preceding weekend is included as part of the festive week.</p>
                        <p className="text-stone-400">Prices are subject to change without prior notice.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Helper Components for Pricing
const PricingTable = ({ title, subtitle, data, columns, highlight = false, footerText, extraNote, sessionRateNote }: any) => (
    <div className={`bg-white rounded-2xl overflow-hidden border ${highlight ? 'border-brand-green shadow-lg relative' : 'border-gray-200 shadow-sm'}`}>
        {highlight && <div className="bg-brand-green text-white text-center text-xs font-bold py-1 uppercase tracking-wider">Recommended</div>}
        <div className="p-5 md:p-6">
            <h3 className="text-lg font-extrabold text-brand-dark mb-0.5">{title}</h3>
            <p className="text-stone-500 text-xs font-semibold mb-4">{subtitle}</p>

            {sessionRateNote && (
                <div className="mb-4 rounded-xl border border-brand-green/30 bg-brand-green/10 px-3 py-2.5 text-xs leading-relaxed text-brand-dark">
                    <strong>Day Care session pricing:</strong> {sessionRateNote}
                </div>
            )}

            <table className="w-full">
                <thead>
                    <tr className="border-b border-gray-200">
                        {columns.map((col: string, i: number) => (
                            <th key={i} className={`pb-2.5 text-xs font-bold text-stone-400 uppercase tracking-wide ${i === 0 ? 'text-left' : 'text-right'}`}>{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((row: any, i: number) => (
                        <tr key={i}>
                            <td className="py-3 text-sm font-bold text-stone-700">
                                {row.size || row.type}
                            </td>
                            {row.normal && (
                                <td className="py-3 text-right text-sm font-semibold text-stone-600">{row.normal}</td>
                            )}
                            {row.peak && (
                                <td className="py-3 text-right text-sm font-extrabold text-brand-brown">{row.peak}</td>
                            )}
                            {row.cny && (
                                <td className="py-3 text-right text-sm font-extrabold text-[#B8860B]">{row.cny}</td>
                            )}
                            {row.price && !row.normal && (
                                <td className="py-3 text-right text-base font-extrabold text-brand-dark">{row.price}</td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
            {footerText && (
                <div className="mt-4 pt-3 border-t border-brand-cream">
                    <p className="text-xs font-semibold text-stone-600 leading-relaxed">{footerText}</p>
                </div>
            )}
            {extraNote && (
                <div className="mt-3 p-3 bg-red-50 border-2 border-red-300 rounded-xl">
                    <p className="text-xs font-bold text-red-700">⚠️ {extraNote}</p>
                </div>
            )}
        </div>
    </div>
);

const ListCard = ({ title, items, icon: Icon, notes }: any) => (
    <div className="bg-white p-5 md:p-6 rounded-2xl border border-gray-200 shadow-sm h-full">
        <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 bg-brand-cream rounded-lg text-brand-brown"><Icon size={20} /></div>
            <h3 className="text-lg font-extrabold text-brand-dark">{title}</h3>
        </div>
        <ul className="space-y-3">
            {items.map((item: any, i: number) => (
                <li key={i} className="flex justify-between items-center">
                    <div>
                        <span className="text-sm font-bold text-stone-700">{item.size || item.type}</span>
                    </div>
                    <div className="text-right">
                        <span className="text-base font-extrabold text-brand-dark">{item.price}</span>
                        {item.note && <p className="text-xs font-semibold text-stone-400 mt-0.5">{item.note}</p>}
                    </div>
                </li>
            ))}
        </ul>
        {notes && notes.length > 0 && (
            <div className="mt-4 pt-3 border-t border-brand-cream">
                {notes.map((note: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-xs font-semibold text-stone-600 leading-relaxed mb-1.5 last:mb-0">
                        <span className="text-brand-green mt-0.5 shrink-0">✦</span>
                        <span>{note}</span>
                    </div>
                ))}
            </div>
        )}
    </div>
);


export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-12 bg-brand-cream/30 scroll-mt-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle title="Common Questions" subtitle="FAQ" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0">
                    {FAQS.map((item, index) => (
                        <div key={index} className="border-b border-stone-200 last:border-0 md:last:border-b h-fit">
                            <button
                                className="w-full py-3.5 text-left flex justify-between items-start focus:outline-none gap-3"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className={`font-bold text-sm leading-snug transition-colors ${openIndex === index ? 'text-brand-green' : 'text-brand-dark hover:text-brand-green'}`}>
                                    {item.question}
                                </span>
                                <div className={`shrink-0 transition-all duration-300 mt-0.5 ${openIndex === index ? 'rotate-45 text-brand-green' : 'text-stone-400'}`}>
                                    <Plus size={14} />
                                </div>
                            </button>
                            <div
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-[32rem] pb-3.5 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="text-stone-600 leading-relaxed text-xs font-medium">{item.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Extra padding to prevent floating button overlap */}
                <div className="h-12 md:hidden" />
            </div>
        </section>
    );
};
