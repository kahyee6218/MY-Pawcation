import * as React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../../constants';
import { Reveal } from '../ui/Elements';

const IG_POSTS = [
    { id: 1, image: '/assets/ig_post_1.jpg' },
    { id: 2, image: '/assets/ig_post_2.jpg' },
    { id: 3, image: '/assets/ig_post_3.jpg' },
    { id: 4, image: '/assets/ig_post_4.jpg' },
    { id: 5, image: '/assets/ig_post_5.jpg' },
    { id: 6, image: '/assets/ig_post_6.jpg' },
];

export const InstagramFeed: React.FC = () => {
    return (
        <section className="py-14 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 text-brand-green mb-4">
                            <Instagram size={28} />
                            <span className="font-bold tracking-widest uppercase text-sm">On Instagram</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-display font-black text-brand-dark leading-tight">
                            Follow Our <span className="text-brand-green">Pawsome</span> Journey
                        </h2>
                        <p className="text-stone-600 mt-4 text-lg">
                            Catch daily updates, cute guest highlights, and behind-the-scenes moments from My Pawcation.
                        </p>
                    </div>
                    <a
                        href={CONTACT_INFO.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-green transition-all shadow-xl shadow-brand-brown/10 active:scale-95 transition-all"
                    >
                        @mypawcation
                        <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {IG_POSTS.map((post) => (
                        <Reveal key={post.id} delay={post.id * 0.05}>
                            <div
                                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                                onClick={() => window.open(CONTACT_INFO.instagram, '_blank')}
                            >
                                <img
                                    src={post.image}
                                    alt={`My Pawcation pet boarding guest ${post.id}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-bold">
                                    View on Instagram <ExternalLink size={18} />
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

            </div>
        </section>
    );
};
