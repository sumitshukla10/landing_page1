import { Helmet } from 'react-helmet';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ADMIN_INFO } from './utils/constants';

function App() {
  return (
    <div className="App">
      <Helmet>
        <title>{ADMIN_INFO.name} - {ADMIN_INFO.title}</title>
        <meta name="description" content={`${ADMIN_INFO.name} - ${ADMIN_INFO.tagline}. Professional soft skills training and coaching services.`} />
        <meta name="keywords" content="soft skills training, leadership coaching, communication training, professional development" />
        <meta name="author" content={ADMIN_INFO.name} />
        <meta property="og:title" content={`${ADMIN_INFO.name} - ${ADMIN_INFO.title}`} />
        <meta property="og:description" content={ADMIN_INFO.tagline} />
        <meta property="og:image" content={ADMIN_INFO.image} />
        <meta property="og:type" content="website" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;