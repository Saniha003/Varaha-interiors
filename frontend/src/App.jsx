import { Navigation, Hero, Services, Portfolio, Contact, Footer } from './components/InteriorComponents';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}