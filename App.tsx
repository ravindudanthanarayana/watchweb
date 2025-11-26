
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, WatchAssemblyScene } from './components/QuantumScene';
import { WatchComplicationDiagram, CaliberFlowDiagram, AccuracyChart } from './components/Diagrams';
import { ArrowDown, Menu, X, Watch, ShoppingBag } from 'lucide-react';

interface ArtisanCardProps {
  name: string;
  role: string;
  delay: string;
}

const ArtisanCard: React.FC<ArtisanCardProps> = ({ name, role, delay }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-nobel-gold/50" style={{ animationDelay: delay }}>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-nobel-gold mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
    </div>
  );
};

interface WatchProductCardProps {
  name: string;
  collection: string;
  price: string;
  image: string;
  delay: string;
}

const WatchProductCard: React.FC<WatchProductCardProps> = ({ name, collection, price, image, delay }) => {
  return (
    <div className="group flex flex-col bg-white rounded-t-xl rounded-b-md overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-500 border border-stone-100 animate-fade-in-up" style={{ animationDelay: delay }}>
      <div className="relative h-80 overflow-hidden bg-[#F5F4F0]">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        <div className="absolute bottom-6 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <button className="bg-white text-stone-900 px-6 py-2 text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-stone-900 hover:text-white transition-colors border border-stone-200">
                View Timepiece
            </button>
        </div>
      </div>
      <div className="p-6 text-center bg-white relative z-10">
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.2em] mb-2">{collection}</div>
        <h3 className="font-serif text-2xl text-stone-900 mb-2">{name}</h3>
        <div className="w-8 h-px bg-nobel-gold mx-auto mb-3"></div>
        <div className="text-stone-600 font-medium">CHF {price}</div>
      </div>
    </div>
  );
};

const watches = [
    {
      id: 1,
      name: "Meridian Prime",
      collection: "Grand Complication",
      price: "45,500",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "Voyager GMT",
      collection: "Professional",
      price: "18,200",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "Eclipse Chrono",
      collection: "Sport",
      price: "22,900",
      image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      name: "Celestia Gold",
      collection: "Dress",
      price: "32,000",
      image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800"
    }
];

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Account for fixed header offset
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">
                <Watch size={16} />
            </div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              CHRONOS <span className="font-normal text-stone-500 text-xs tracking-widest uppercase ml-1">Genève</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#heritage" onClick={scrollToSection('heritage')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Heritage</a>
            <a href="#collection" onClick={scrollToSection('collection')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">The Collection</a>
            <a href="#atelier" onClick={scrollToSection('atelier')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">The Atelier</a>
            <a href="#artisans" onClick={scrollToSection('artisans')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Artisans</a>
            <button 
              className="flex items-center gap-2 px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-nobel-gold transition-colors shadow-sm cursor-pointer"
            >
              <ShoppingBag size={14} />
              <span>Boutique</span>
            </button>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#heritage" onClick={scrollToSection('heritage')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Heritage</a>
            <a href="#collection" onClick={scrollToSection('collection')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">The Collection</a>
            <a href="#atelier" onClick={scrollToSection('atelier')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">The Atelier</a>
            <a href="#artisans" onClick={scrollToSection('artisans')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Artisans</a>
            <button 
              onClick={() => setMenuOpen(false)} 
              className="px-6 py-3 bg-stone-900 text-white rounded-full shadow-lg cursor-pointer"
            >
              Visit Boutique
            </button>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.9)_0%,rgba(249,248,244,0.5)_50%,rgba(249,248,244,0.2)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-6 px-3 py-1 border border-nobel-gold text-nobel-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/50">
            Est. 1884 • Switzerland
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium leading-tight md:leading-[0.9] mb-8 text-stone-900 drop-shadow-sm">
            Timeless <br/><span className="italic font-normal text-stone-600 text-3xl md:text-5xl block mt-4">Precision in Every Second</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            Introducing the Meridian Collection. Where master craftsmanship meets contemporary elegance.
          </p>
          
          <div className="flex justify-center">
             <a href="#heritage" onClick={scrollToSection('heritage')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>DISCOVER THE LEGACY</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Introduction */}
        <section id="heritage" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Our Heritage</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">The Pursuit of Perfection</h2>
              <div className="w-16 h-1 bg-nobel-gold mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-nobel-gold">F</span>or over a century, <strong>CHRONOS</strong> has defined the pinnacle of Swiss horology. Every timepiece is a testament to the unyielding dedication of our master watchmakers, who spend months perfecting a single movement.
              </p>
              <p>
                In a world of fleeting moments, we build machines that last for generations. Our philosophy blends traditional <strong>Grand Feu enamel</strong> dials with cutting-edge silicon escapements, creating watches that are as accurate as they are beautiful.
              </p>
            </div>
          </div>
        </section>

        {/* The Product: Complications & Watches */}
        <section id="collection" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                
                {/* Watch Diagram */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200">
                            <Watch size={14}/> THE COMPLICATIONS
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">The Meridian Dial</h2>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           The Meridian face is a marvel of clarity and function. Featuring hand-applied indices and a moonphase complication accurate for 122 years, it balances astronomical precision with aesthetic purity.
                        </p>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                            Interact with the diagram to explore the active luminescent zones and complications embedded within the sapphire crystal assembly.
                        </p>
                        <button className="text-nobel-gold font-bold uppercase text-xs tracking-widest border-b border-nobel-gold pb-1 hover:text-stone-900 hover:border-stone-900 transition-all">
                            Configure your dial
                        </button>
                    </div>
                    <div>
                        <WatchComplicationDiagram />
                    </div>
                </div>

                {/* Featured Timepieces Grid */}
                <div className="text-center mb-16">
                     <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Current Collection</div>
                     <h2 className="font-serif text-4xl text-stone-900">Featured Timepieces</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {watches.map((watch, index) => (
                        <WatchProductCard
                            key={watch.id}
                            name={watch.name}
                            collection={watch.collection}
                            price={watch.price}
                            image={watch.image}
                            delay={`${index * 0.1}s`}
                        />
                    ))}
                </div>
                
                <div className="mt-16 text-center">
                    <button className="px-8 py-3 bg-stone-900 text-white rounded-full hover:bg-nobel-gold transition-colors shadow-lg cursor-pointer font-medium tracking-wide">
                        View All Collections
                    </button>
                </div>

            </div>
        </section>

        {/* The Science: Movement */}
        <section className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                {/* Decorative background pattern */}
                <div className="w-96 h-96 rounded-full bg-stone-600 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-nobel-gold blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="order-2 lg:order-1">
                        <CaliberFlowDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            THE MOVEMENT
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Caliber 9000</h2>
                        <p className="text-lg text-stone-400 mb-6 leading-relaxed">
                            At the heart beats the Caliber 9000. An automatic movement with a bidirectional winding rotor. It transforms kinetic energy into precise oscillations.
                        </p>
                        <p className="text-lg text-stone-400 leading-relaxed">
                            Energy flows from the mainspring barrel through the gear train, regulated by our patented silicon escapement, ensuring chronometric performance unaffected by magnetic fields.
                        </p>
                     </div>
                </div>
            </div>
        </section>

        {/* The Specs: Results */}
        <section className="py-24 bg-[#F9F8F4]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Unrivaled Accuracy</h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        Every CHRONOS timepiece undergoes 1,000 hours of rigorous testing. Our internal standards exceed the COSC certification, delivering precision that stands the test of time.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <AccuracyChart />
                </div>
            </div>
        </section>

        {/* Impact / Atelier */}
        <section id="atelier" className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 relative">
                    <div className="aspect-square bg-[#F5F4F0] rounded-xl overflow-hidden relative border border-stone-200 shadow-inner">
                        <WatchAssemblyScene />
                        <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-stone-400 font-serif italic">Exploded view of the Oyster-Steel Case</div>
                    </div>
                </div>
                <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">THE ATELIER</div>
                    <h2 className="font-serif text-4xl mb-6 text-stone-900">Crafted for Eternity</h2>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                        From the hand-polished bevels of the bridges to the satin-brushed finish of the case, every detail is considered. Our atelier in Geneva employs techniques passed down since the 19th century.
                    </p>
                    <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                        We use only 18k Nobel Gold and Grade 5 Titanium, materials chosen not just for their beauty, but for their resilience against the elements.
                    </p>
                    
                    <div className="p-6 bg-[#F9F8F4] border border-stone-200 rounded-lg border-l-4 border-l-nobel-gold">
                        <p className="font-serif italic text-xl text-stone-800 mb-4">
                            "A watch is more than an instrument of time; it is a companion for life. Our mission is to create objects that carry stories across generations."
                        </p>
                        <span className="text-sm font-bold text-stone-500 tracking-wider uppercase">— Jean-Claude Biver, CEO</span>
                    </div>
                </div>
             </div>
        </section>

        {/* Authors / Artisans */}
        <section id="artisans" className="py-24 bg-[#F5F4F0] border-t border-stone-300">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">OUR TEAM</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Master Artisans</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">The visionary minds and skilled hands behind CHRONOS.</p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                    <ArtisanCard 
                        name="Philippe Dufour" 
                        role="Master Horologist" 
                        delay="0s" 
                    />
                    <ArtisanCard 
                        name="Laura Voutilainen" 
                        role="Dial Enameller" 
                        delay="0.1s" 
                    />
                    <ArtisanCard 
                        name="Rexhep Rexhepi" 
                        role="Movement Architect" 
                        delay="0.2s" 
                    />
                    <ArtisanCard 
                        name="Elena Ricci" 
                        role="Head of Design" 
                        delay="0.3s" 
                    />
                </div>
                <div className="text-center mt-12">
                    <button className="px-8 py-3 border border-stone-400 rounded-full text-stone-600 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all uppercase text-xs font-bold tracking-widest">
                        Meet the full team
                    </button>
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2 flex items-center justify-center md:justify-start gap-2">
                    <Watch size={24} className="text-nobel-gold"/>
                    CHRONOS
                </div>
                <p className="text-sm">Geneva • Paris • New York • Tokyo</p>
            </div>
            <div className="flex gap-8 text-sm font-medium">
                <a href="#" className="hover:text-nobel-gold transition-colors">Collections</a>
                <a href="#" className="hover:text-nobel-gold transition-colors">Service</a>
                <a href="#" className="hover:text-nobel-gold transition-colors">Legal</a>
                <a href="#" className="hover:text-nobel-gold transition-colors">Contact</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600 border-t border-stone-800 pt-8">
            © 2024 CHRONOS Watches SA. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
