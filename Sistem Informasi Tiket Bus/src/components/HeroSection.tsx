import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  const scrollToRoute = () => {
    const routeSection = document.getElementById('route-section');
    if (routeSection) {
      routeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl mb-6 text-gray-800">
          Mau ke mana nih?
        </h1>
        <p className="text-2xl md:text-3xl text-indigo-600 mb-12">
          Naik bus aja yuk, bersama PO.Budigirls!
        </p>
        
        <button
          onClick={scrollToRoute}
          className="group bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl"
        >
          <span>Lihat Jadwal</span>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
