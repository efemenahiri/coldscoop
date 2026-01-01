
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import AIConcierge from './components/AIConcierge';
import { MENU_ITEMS, TESTIMONIALS, CONTACT_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen selection:bg-[#d4af37] selection:text-[#0a0a0a]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576506295286-5cda18df43e7?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Gelato" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/20 to-[#0a0a0a]"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h2 className="text-[#d4af37] uppercase tracking-[0.5em] text-sm md:text-base font-bold mb-4 animate-fadeIn">Abraka's Premier Destination</h2>
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 leading-tight animate-slideUp">
            Where Premium Gelato Meets <br />
            <span className="gold-gradient italic">The Perfect Lounge Vibe.</span>
          </h1>
          <p className="text-lg md:text-xl text-beige/80 mb-10 max-w-2xl mx-auto tracking-wide animate-fadeIn delay-300">
            Relax. Indulge. Chill. Experience artisanal desserts and a sophisticated lounge atmosphere tailored for the refined.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fadeIn delay-500">
            <a href="#menu" className="w-full sm:w-auto bg-[#d4af37] text-[#0a0a0a] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#fcc200] transition-all transform hover:scale-105 shadow-xl">
              Order Now
            </a>
            <a href="#lounge" className="w-full sm:w-auto border border-[#d4af37] text-[#d4af37] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#d4af37]/10 transition-all shadow-xl backdrop-blur-sm">
              Visit The Lounge
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-[#d4af37]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1000&auto=format&fit=crop" 
                alt="Gelato Scoop" 
                className="rounded-2xl shadow-2xl luxury-shadow z-10 relative"
              />
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[#d4af37]/30 rounded-2xl -z-10"></div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-block border-l-4 border-[#d4af37] pl-4">
              <h2 className="text-4xl font-display font-bold">Our Story</h2>
            </div>
            <p className="text-xl text-beige/70 leading-relaxed">
              In the heart of Abraka, we've created a sanctuary for those who appreciate the finer things. Cold Scoop Gelato isn't just about dessert; it's about the artistry of flavor. 
              Our gelato is churned daily using premium ingredients, ensuring every scoop is a masterpiece.
            </p>
            <p className="text-xl text-beige/70 leading-relaxed">
              As the sun sets, GMaestro Lounge comes alive. It's a space designed for connection, where the music is smooth, the lighting is seductive, and the atmosphere is effortlessly cool. 
              Whether you're here for a romantic date, a family treat, or a night out with friends, we set the stage for memories that linger.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="text-[#d4af37] text-3xl font-display font-bold">Premium</h4>
                <p className="text-gray-400">Ingredients sourced globally, crafted locally.</p>
              </div>
              <div>
                <h4 className="text-[#d4af37] text-3xl font-display font-bold">Vibe</h4>
                <p className="text-gray-400">A sophisticated atmosphere for all night owls.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 bg-[#111]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold mb-4">Curated Indulgence</h2>
            <p className="text-[#d4af37] tracking-[0.2em] uppercase font-bold">Menu Highlights</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MENU_ITEMS.map((item) => (
              <div key={item.id} className="group relative bg-[#0a0a0a] rounded-3xl overflow-hidden border border-white/5 hover:border-[#d4af37]/30 transition-all luxury-shadow h-full flex flex-col">
                <div className="h-64 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-display font-bold">{item.name}</h3>
                    <span className="text-[#d4af37] font-bold text-xl">{item.price}</span>
                  </div>
                  <p className="text-beige/60 mb-6 flex-1 italic">{item.description}</p>
                  <button className="w-full py-3 border border-[#d4af37]/50 rounded-full text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all font-bold">
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="bg-transparent border-b-2 border-[#d4af37] text-[#d4af37] font-bold py-2 tracking-widest uppercase hover:text-white hover:border-white transition-all">
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Lounge Experience */}
      <section id="lounge" className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=2000&auto=format&fit=crop" 
            alt="Lounge Vibe" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/80"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-5xl font-display font-bold leading-tight">GMaestro Lounge <br /><span className="gold-gradient italic">The Night Awaits.</span></h2>
              <p className="text-xl text-beige/70 leading-relaxed">
                Experience the epitome of relaxation. Our lounge features plush seating, ambient lighting that dances with the mood, and a soundscape curated for conversation.
              </p>
              <ul className="space-y-4 text-beige/80">
                <li className="flex items-center space-x-3">
                  <span className="text-[#d4af37]">✦</span>
                  <span>Signature Cocktails & Mocktails</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-[#d4af37]">✦</span>
                  <span>Live DJ Sets & Chill-out Sessions</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-[#d4af37]">✦</span>
                  <span>Premium Hookah Service</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-[#d4af37]">✦</span>
                  <span>Exquisite Lounge Platters</span>
                </li>
              </ul>
              <div className="pt-6">
                 <button className="bg-[#d4af37] text-[#0a0a0a] px-12 py-5 rounded-full font-bold text-xl hover:bg-[#fcc200] transition-all shadow-2xl">
                    Reserve a Table
                 </button>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://copilot.microsoft.com/th/id/BCO.5d5c688f-35ac-4e89-ac15-623143737376.png" className="rounded-2xl luxury-shadow transform -rotate-3 object-cover aspect-[4/5]" alt="Lounge Interior" />
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" className="rounded-2xl luxury-shadow transform rotate-3 translate-y-8 object-cover aspect-[4/5]" alt="Elegant Seating" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-10 bg-[#111] rounded-3xl border border-white/5 hover:border-[#d4af37]/20 transition-all">
              <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">Dine-in Experience</h3>
              <p className="text-gray-400">Join us for the full GMaestro atmosphere with table service.</p>
            </div>
            <div className="p-10 bg-[#111] rounded-3xl border border-white/5 hover:border-[#d4af37]/20 transition-all">
              <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">Kerbside Pickup</h3>
              <p className="text-gray-400">Order ahead and we'll bring your treats right to your car.</p>
            </div>
            <div className="p-10 bg-[#111] rounded-3xl border border-white/5 hover:border-[#d4af37]/20 transition-all">
              <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">No-Contact Delivery</h3>
              <p className="text-gray-400">Get your favorite gelato delivered safely to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 bg-[#111]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">What Our Guests Say</h2>
            <div className="flex items-center justify-center space-x-1 text-[#d4af37]">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-beige ml-2 font-bold">4.2 / 5 (58 Reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-[#0a0a0a] p-8 rounded-3xl border border-white/5 luxury-shadow">
                <div className="flex items-center space-x-4 mb-6">
                  <img src={t.avatar} className="w-12 h-12 rounded-full border border-[#d4af37]" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <div className="flex text-[#d4af37] scale-75 origin-left">
                      {[...Array(t.rating)].map((_, i) => (
                        <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-beige/70 italic leading-relaxed">"{t.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & CTA */}
      <section id="location" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 w-full h-[450px] bg-[#111] rounded-3xl overflow-hidden luxury-shadow border border-white/5 relative">
            <div className="absolute inset-0 bg-[#0a0a0a]/50 flex items-center justify-center">
              <div className="text-center p-8 bg-[#0a0a0a]/80 backdrop-blur-md rounded-2xl border border-[#d4af37]/30 max-w-sm">
                 <h4 className="text-[#d4af37] font-display font-bold text-2xl mb-2">Find Us</h4>
                 <p className="mb-4">{CONTACT_INFO.address}</p>
                 <p className="text-sm font-bold text-gray-500 mb-6">Code: {CONTACT_INFO.locationCode}</p>
                 <a 
                   href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-block bg-[#d4af37] text-[#0a0a0a] px-8 py-3 rounded-full font-bold hover:bg-white transition-all"
                  >
                   Get Directions
                 </a>
              </div>
            </div>
            {/* Simple Map Placeholder Background */}
            <div className="w-full h-full bg-[#111] opacity-30">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d4af37" strokeWidth="0.5" /></pattern></defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-10">
            <div>
              <h2 className="text-5xl font-display font-bold mb-4">Come Chill With <br /><span className="gold-gradient italic">Us Today</span></h2>
              <p className="text-xl text-beige/70">The perfect scoop and the ultimate lounge vibe are just a visit away. Experience the luxury Abraka has been waiting for.</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="bg-[#d4af37]/10 p-4 rounded-2xl">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold">Operating Hours</h4>
                  <p className="text-gray-400">{CONTACT_INFO.hours}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="bg-[#d4af37]/10 p-4 rounded-2xl">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold">Contact Us</h4>
                  <p className="text-gray-400">{CONTACT_INFO.phone}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4" id="order">
              <a href={CONTACT_INFO.whatsapp} target="_blank" className="flex-1 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-2 hover:opacity-90 transition-all shadow-xl">
                <span>Chat via WhatsApp</span>
              </a>
              <button className="flex-1 bg-white text-[#0a0a0a] px-8 py-4 rounded-full font-bold hover:bg-[#d4af37] transition-all shadow-xl">
                View Full Menu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="text-3xl font-display font-bold gold-gradient mb-8 md:mb-0">
               COLD SCOOP & GMaestro
            </div>
            <div className="flex space-x-8">
              {['Instagram', 'Twitter', 'Facebook', 'TikTok'].map(social => (
                <a key={social} href="#" className="text-beige/50 hover:text-[#d4af37] transition-colors font-bold uppercase tracking-widest text-xs">{social}</a>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-beige/40">
            <div className="space-y-4">
              <h5 className="text-beige font-bold uppercase tracking-widest">About</h5>
              <p>Redefining luxury desserts and nightlife in Delta State since our inception. Your premium escape in Abraka.</p>
            </div>
            <div className="space-y-4">
              <h5 className="text-beige font-bold uppercase tracking-widest">Menu</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#d4af37]">Signature Gelatos</a></li>
                <li><a href="#" className="hover:text-[#d4af37]">Craft Cocktails</a></li>
                <li><a href="#" className="hover:text-[#d4af37]">Lounge Platters</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="text-beige font-bold uppercase tracking-widest">Support</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#d4af37]">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#d4af37]">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#d4af37]">Delivery Policy</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="text-beige font-bold uppercase tracking-widest">Newsletter</h5>
              <p>Subscribe for exclusive event invites.</p>
              <div className="flex">
                <input type="email" placeholder="Email Address" className="bg-[#111] border border-white/10 px-4 py-2 rounded-l-full focus:outline-none focus:border-[#d4af37] w-full" />
                <button className="bg-[#d4af37] text-[#0a0a0a] px-4 rounded-r-full font-bold">OK</button>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs tracking-widest uppercase text-beige/20">
            &copy; {new Date().getFullYear()} Cold Scoop Gelato / GMaestro Lounge. Crafted with indulgence.
          </div>
        </div>
      </footer>

      <AIConcierge />
    </div>
  );
};

export default App;
