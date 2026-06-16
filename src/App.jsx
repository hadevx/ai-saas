import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import Stats        from './components/Stats';
import Features     from './components/Features';
import HowItWorks   from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import CTABanner    from './components/CTABanner';
import Footer       from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="site" dir="rtl" lang="ar">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
