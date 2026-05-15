import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import FrameToVideo from '@/components/FrameToVideo';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MouseFollowLight from '@/components/MouseFollowLight';

export default function Home() {
  return (
    <main>
      <MouseFollowLight />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <FrameToVideo />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
