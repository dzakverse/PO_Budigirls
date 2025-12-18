import { HeroSection } from './components/HeroSection';
import { RouteSelector } from './components/RouteSelector';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <HeroSection />
      <RouteSelector />
      <Footer />
    </div>
  );
}