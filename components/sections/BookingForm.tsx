import * as React from 'react';
import { useState } from 'react';
import { AlertCircle, Camera, MessageCircle, ShieldCheck } from 'lucide-react';
import { Button, Card } from '../ui/Elements';
import { CONTACT_INFO } from '../../constants';

const EMPTY_FORM = {
    name: '',
    email: '',
    phone: '',
    petName: '',
    petType: 'Dog',
    serviceType: 'Boarding',
    petBreed: '',
    petAge: '',
    petGender: '',
    petWeight: '',
    vaccination: '',
    numberPets: '1',
    additionalPets: '',
    area: 'Kuala Lumpur',
    transport: 'Not needed',
    checkIn: '',
    checkOut: '',
    checkInTime: '',
    checkOutTime: '',
    groomingType: '',
    taxiRoute: '',
    taxiTripType: '',
    taxiAccompanied: '',
    message: ''
};

export const BookingForm: React.FC = () => {
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const isBoarding = formData.serviceType === 'Boarding';
    const isDaycare = formData.serviceType === 'Daycare';
    const isGrooming = formData.serviceType === 'Grooming';
    const isTaxi = formData.serviceType === 'Pet Taxi';
    const whatsappMessage = [
        'Hi MY Pawcation! I would like to check availability for this enquiry.',
        '',
        `Service: ${formData.serviceType}`,
        `Customer: ${formData.name || 'Not provided'}`,
        `WhatsApp: ${formData.phone || 'Not provided'}`,
        `Number of pets: ${formData.numberPets}`,
        `Pet: ${formData.petName || 'Not provided'} | ${formData.petType} | ${formData.petBreed || 'Breed not provided'}`,
        `Age: ${formData.petAge || 'Not provided'} | Gender: ${formData.petGender || 'Not provided'} | Weight: ${formData.petWeight || 'Not provided'}`,
        `Vaccination: ${formData.vaccination || 'Not provided'}`,
        ...(Number(formData.numberPets) > 1 ? [`Other pet details: ${formData.additionalPets || 'Please add each other pet’s name, breed/type, age/gender, weight, vaccination status, and care needs.'}`] : []),
        ...(isBoarding
            ? [`Check-in: ${formData.checkIn || 'Not provided'} ${formData.checkInTime || ''}`.trim(), `Check-out: ${formData.checkOut || 'Not provided'} ${formData.checkOutTime || ''}`.trim()]
            : isDaycare
                ? [`Daycare date: ${formData.checkIn || 'Not provided'}`, `Drop-off: ${formData.checkInTime || 'Not provided'} | Pick-up: ${formData.checkOutTime || 'Not provided'}`]
                : [`Preferred date and time: ${formData.checkIn || 'Not provided'} ${formData.checkInTime || ''}`.trim()]),
        ...(isGrooming ? [`Grooming service: ${formData.groomingType || 'Not selected'}`] : []),
        ...(isTaxi ? [`Pick-up / drop-off locations: ${formData.taxiRoute || 'Not provided'}`, `Trip: ${formData.taxiTripType || 'Not provided'} | Pet accompanied: ${formData.taxiAccompanied || 'Not provided'}`] : []),
        `Area: ${formData.area} | Transport: ${formData.transport}`,
        `Health, allergies, medication, behaviour or special care: ${formData.message || 'None shared'}`,
        '',
        'I will attach a recent pet photo here. Please confirm suitability, availability and the applicable quote.'
    ].join('\n');
    const whatsappHref = `${CONTACT_INFO.bookingWhatsapp.split('?')[0]}?text=${encodeURIComponent(whatsappMessage)}`;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(previous => ({ ...previous, [name]: value }));

        if (errors[name as keyof typeof errors]) {
            setErrors(previous => ({ ...previous, [name]: undefined }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors: { email?: string; phone?: string } = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneDigits = formData.phone.replace(/\D/g, '');
        const phoneCharRegex = /^[0-9\s\-()+]*$/;

        if (formData.email && !emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.';
        }

        if (!formData.phone) {
            newErrors.phone = 'WhatsApp number is required.';
        } else if (!phoneCharRegex.test(formData.phone) || phoneDigits.length < 9 || phoneDigits.length > 15) {
            newErrors.phone = 'Please enter a valid phone number (9-15 digits).';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setStatus('loading');
        try {
            const response = await fetch('https://formspree.io/f/xaqqvkwa', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            setStatus(response.ok ? 'success' : 'error');
        } catch {
            setStatus('error');
        }
    };

    const resetForm = () => {
        setFormData(EMPTY_FORM);
        setErrors({});
        setStatus('idle');
    };

    if (status === 'success') {
        return (
            <section id="booking" className="py-14 bg-white scroll-mt-24">
                <div className="max-w-4xl mx-auto px-4">
                    <Card className="p-8 md:p-12 text-center space-y-6 border-2 border-brand-green">
                        <div className="w-20 h-20 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto text-4xl">
                            ✓
                        </div>
                        <p className="text-sm font-bold uppercase tracking-widest text-brand-green">Enquiry received</p>
                        <h2 className="text-3xl font-display font-extrabold text-brand-brown">
                            We have the details for {formData.petName}
                        </h2>
                        <p className="text-stone-600 text-lg max-w-2xl mx-auto">
                            We will contact you to confirm suitability, availability and the next steps. Your slot is only secured after confirmation and payment.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-3">
                            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                                <Button variant="primary">Continue on WhatsApp</Button>
                            </a>
                            <Button variant="outline" onClick={resetForm}>Send Another Request</Button>
                        </div>
                    </Card>
                </div>
            </section>
        );
    }

    return (
        <section id="booking" className="py-14 bg-brand-cream relative scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-brand-brown rounded-[2.5rem] p-6 md:p-10 shadow-2xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 relative z-10 items-center">
                        <div className="text-white space-y-7">
                            <div>
                                <span className="inline-block py-1 px-4 rounded-full bg-brand-accent/20 text-brand-accent text-sm font-bold uppercase tracking-widest mb-4">
                                    Availability Enquiry
                                </span>
                                <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-5 leading-tight">
                                    Start with a request, <span className="text-brand-accent">not a commitment.</span>
                                </h2>
                                <p className="text-brand-cream/80 text-lg leading-relaxed">
                                    Tell us who is staying and when. We will check the details before confirming a suitable slot.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                                    <MessageCircle className="text-brand-accent shrink-0" size={23} />
                                    <p className="text-sm text-brand-cream/80"><strong className="text-white">No payment now.</strong> This form only checks availability.</p>
                                </div>
                                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                                    <ShieldCheck className="text-brand-accent shrink-0" size={23} />
                                    <p className="text-sm text-brand-cream/80"><strong className="text-white">Vaccination proof required</strong> before or during check-in.</p>
                                </div>
                                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                                    <Camera className="text-brand-accent shrink-0" size={23} />
                                    <p className="text-sm text-brand-cream/80"><strong className="text-white">Daily updates</strong> help you stay connected.</p>
                                </div>
                            </div>

                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors"
                            >
                                Prefer WhatsApp? Start a pre-filled enquiry <MessageCircle size={18} />
                            </a>
                        </div>

                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
                            <div className="mb-6">
                                <p className="text-xs font-bold uppercase tracking-widest text-brand-green">Tell us the essentials</p>
                                <h3 className="text-2xl font-display font-extrabold text-brand-dark mt-2">Check a suitable slot</h3>
                                <p className="text-sm text-stone-500 mt-1">Fields marked * are required.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field label="Your name *">
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            className="form-field"
                                            placeholder="Your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </Field>
                                    <Field label="WhatsApp number *" error={errors.phone}>
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            className={`form-field ${errors.phone ? 'border-red-500' : ''}`}
                                            placeholder="e.g. +60 12-345 6789"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </Field>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field label="Pet's name *">
                                        <input
                                            type="text"
                                            name="petName"
                                            required
                                            className="form-field"
                                            placeholder="Pet's name"
                                            value={formData.petName}
                                            onChange={handleChange}
                                        />
                                    </Field>
                                    <Field label="Pet type *">
                                        <select name="petType" className="form-field bg-white" value={formData.petType} onChange={handleChange}>
                                            <option>Dog</option>
                                            <option>Cat</option>
                                            <option>Rabbit</option>
                                            <option>Squirrel</option>
                                            <option>Turtle</option>
                                            <option>Sugar Glider</option>
                                            <option>Other</option>
                                        </select>
                                    </Field>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field label={`Breed or type${isTaxi ? '' : ' *'}`}>
                                        <input type="text" name="petBreed" required={!isTaxi} className="form-field" placeholder="e.g. Golden Retriever" value={formData.petBreed} onChange={handleChange} />
                                    </Field>
                                    <Field label={`Age${isTaxi ? '' : ' *'}`}>
                                        <input type="text" name="petAge" required={!isTaxi} className="form-field" placeholder="e.g. 2 years" value={formData.petAge} onChange={handleChange} />
                                    </Field>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Field label={`Gender${isBoarding ? ' *' : ''}`}>
                                        <select name="petGender" required={isBoarding} className="form-field bg-white" value={formData.petGender} onChange={handleChange}>
                                            <option value="">Select</option><option>Female</option><option>Male</option><option>Not sure</option>
                                        </select>
                                    </Field>
                                    <Field label={`Weight${isTaxi ? '' : ' *'}`}>
                                        <input type="text" name="petWeight" required={!isTaxi} className="form-field" placeholder="e.g. 5 kg" value={formData.petWeight} onChange={handleChange} />
                                    </Field>
                                    <Field label="Number of pets *">
                                        <input type="number" name="numberPets" min="1" max="20" required className="form-field" value={formData.numberPets} onChange={handleChange} />
                                    </Field>
                                </div>

                                <Field label="Vaccination status *">
                                    <select name="vaccination" required className="form-field bg-white" value={formData.vaccination} onChange={handleChange}>
                                        <option value="">Please select</option>
                                        <option>Fully vaccinated (record available)</option>
                                        <option>Not fully vaccinated</option>
                                        <option>Not sure</option>
                                    </select>
                                </Field>
                                {Number(formData.numberPets) > 1 && <Field label="Details for the other pets *">
                                    <textarea name="additionalPets" required rows={3} className="form-field" placeholder="For each other pet, list name, breed/type, age and gender, weight, vaccination status, and any care needs." value={formData.additionalPets} onChange={handleChange} />
                                </Field>}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field label="Service *">
                                        <select name="serviceType" className="form-field bg-white" value={formData.serviceType} onChange={handleChange}>
                                            <option>Boarding</option>
                                            <option>Daycare</option>
                                            <option>Grooming</option>
                                            <option>Pet Taxi</option>
                                        </select>
                                    </Field>
                                    <Field label="Your area *">
                                        <select name="area" className="form-field bg-white" value={formData.area} onChange={handleChange}>
                                            <option>Kuala Lumpur</option>
                                            <option>Sri Petaling</option>
                                            <option>Bukit Jalil</option>
                                            <option>Cheras</option>
                                            <option>Puchong</option>
                                            <option>Seri Kembangan</option>
                                            <option>Ampang</option>
                                            <option>Petaling Jaya</option>
                                            <option>Subang Jaya</option>
                                            <option>Shah Alam</option>
                                            <option>Klang</option>
                                            <option>Kajang</option>
                                            <option>Putrajaya / Cyberjaya</option>
                                            <option>Other Klang Valley / Selangor area</option>
                                        </select>
                                    </Field>
                                </div>

                                {isGrooming && <Field label="Grooming service *">
                                    <select name="groomingType" required className="form-field bg-white" value={formData.groomingType} onChange={handleChange}>
                                        <option value="">Please select</option><option>Basic Grooming</option><option>Full Grooming</option>
                                    </select>
                                </Field>}
                                {isGrooming && <p className="text-xs text-stone-500 -mt-2">After grooming is complete, there is a 2-hour grace period; collection after that is RM5 per additional hour.</p>}

                                {isTaxi && <>
                                    <Field label="Pick-up and drop-off locations *">
                                        <textarea name="taxiRoute" required rows={2} className="form-field" placeholder="Pick-up and destination addresses or areas" value={formData.taxiRoute} onChange={handleChange} />
                                    </Field>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Field label="Trip type *">
                                            <select name="taxiTripType" required className="form-field bg-white" value={formData.taxiTripType} onChange={handleChange}>
                                                <option value="">Please select</option><option>One-way</option><option>Return trip</option>
                                            </select>
                                        </Field>
                                        <Field label="Will anyone accompany your pet? *">
                                            <select name="taxiAccompanied" required className="form-field bg-white" value={formData.taxiAccompanied} onChange={handleChange}>
                                                <option value="">Please select</option><option>Yes</option><option>No</option>
                                            </select>
                                        </Field>
                                    </div>
                                </>}

                                <Field label="Pet transport">
                                    <select name="transport" className="form-field bg-white" value={formData.transport} onChange={handleChange}>
                                        <option>Not needed</option>
                                        <option>Pick-up only</option>
                                        <option>Drop-off only</option>
                                        <option>Both pick-up and drop-off</option>
                                    </select>
                                    <span className="block text-xs text-stone-500 mt-1">Longer trips are quoted based on distance and schedule.</span>
                                </Field>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field label={`${isBoarding ? 'Check-in date' : `Preferred ${formData.serviceType.toLowerCase()} date`} *`}>
                                        <input type="date" name="checkIn" required className="form-field" value={formData.checkIn} onChange={handleChange} />
                                    </Field>
                                    {isBoarding && <Field label="Check-out date *">
                                        <input type="date" name="checkOut" required className="form-field" value={formData.checkOut} onChange={handleChange} />
                                    </Field>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field label={isBoarding ? 'Estimated check-in time *' : isDaycare ? 'Drop-off time *' : isGrooming ? 'Preferred appointment time *' : 'Preferred pick-up time *'}>
                                        <input type="time" name="checkInTime" required className="form-field" value={formData.checkInTime} onChange={handleChange} />
                                    </Field>
                                    {(isBoarding || isDaycare) && <Field label={isBoarding ? 'Estimated check-out time *' : 'Pick-up time *'}>
                                        <input type="time" name="checkOutTime" required className="form-field" value={formData.checkOutTime} onChange={handleChange} />
                                    </Field>}
                                </div>
                                <p className="text-xs text-stone-500 -mt-2">Times help us check availability and prepare a quote. Daycare is an 8-hour session; timing is subject to availability. Early check-in, late check-out or collection may incur extra charges.</p>

                                <Field label="Email (optional)" error={errors.email}>
                                    <input
                                        type="email"
                                        name="email"
                                        className={`form-field ${errors.email ? 'border-red-500' : ''}`}
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </Field>

                                <Field label="Health, allergies, medication, behaviour or special care needs">
                                    <textarea
                                        name="message"
                                        rows={3}
                                        className="form-field"
                                        placeholder="Share any conditions, allergies, medication, contagious illness, parasites, separation anxiety, behaviour concerns or care instructions. Type 'none' if not applicable."
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </Field>
                                <p className="text-xs text-stone-500">Please send a recent pet photo in WhatsApp after submitting. For boarding, pets must be fully vaccinated and vaccination records are required.</p>

                                {status === 'error' && (
                                    <p className="flex items-center gap-2 text-sm font-bold text-red-600" role="alert">
                                        <AlertCircle size={17} /> The request could not be sent. Please use WhatsApp instead.
                                    </p>
                                )}

                                <Button type="submit" fullWidth size="lg" disabled={status === 'loading'}>
                                    {status === 'loading' ? 'Sending...' : 'Check Availability'}
                                </Button>
                                <p className="text-xs text-center text-stone-500">Submitting does not confirm a booking or charge you.</p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .form-field {
                    width: 100%;
                    border-radius: 0.75rem;
                    border-width: 1px;
                    border-color: rgb(229 231 235);
                    padding: 0.7rem 1rem;
                    outline: none;
                    transition: border-color 150ms, box-shadow 150ms;
                }
                .form-field:focus {
                    border-color: #7CB342;
                    box-shadow: 0 0 0 3px rgba(124, 179, 66, 0.16);
                }
            `}</style>
        </section>
    );
};

const Field: React.FC<{ label: string; error?: string; children: React.ReactNode }> = ({ label, error, children }) => (
    <label className="block">
        <span className="block text-sm font-bold text-gray-700 mb-1">{label}</span>
        {children}
        {error && <span className="block text-red-500 text-xs mt-1 font-medium">{error}</span>}
    </label>
);
