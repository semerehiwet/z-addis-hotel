import Chatbot from './components/Chatbot';
import Reviews from './pages/Reviews';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import './App.css';

// ገፆችን ማምጣት (Importing pages)
import Home from './pages/Home';
import About from './pages/About';
import Rooms from './pages/Rooms';
import Booking from './pages/Booking';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Restaurant from './pages/Restaurant'; 
import Facilities from './pages/Facilities'; 
import Admin from './pages/Admin';

function App() {
  const [lang, setLang] = useState('en');
  
  // 3ቱ Themes: 'light', 'dark', 'system' (Custom Luxury Blue)
  const [theme, setTheme] = useState('light');
  
  // የሞባይል ሜኑ እና የስክሪን መለያ
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  // ስክሪኑ ሲሰፋና ሲጠብ መለየት
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
      if (window.innerWidth >= 992) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Theme መቀየሪያ (Toggle)
  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  // የ3ቱ ቀለማት ማዋቀሪያ
  const themeStyles = {
    light: { bg: '#fafafa', text: '#333' },
    dark: { bg: '#121212', text: '#f5f5f5' },
    system: { bg: '#0b192c', text: '#e2e8f0' } // አዲሱ ማራኪ የ System ቀለም (Navy Blue)
  };

  const currentTheme = themeStyles[theme];

  // 🎨 የኮምፒውተር ሜኑ ጽሁፍ ዲዛይን ከ Theme ጋር የሚቀያየር Background ያለው
  const getDesktopLinkStyle = (currentTheme) => ({
    color: currentTheme === 'light' ? '#222' : '#fff',
    // Theme ሲቀየር የ Background ቀለሙ አብሮ ይቀየራል
    backgroundColor: currentTheme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 
                     currentTheme === 'dark' ? 'rgba(35, 35, 35, 0.85)' : 
                     'rgba(15, 35, 65, 0.85)',
    padding: '6px 14px', // አነስተኛ መጠን (Small size)
    borderRadius: '20px',
    textDecoration: 'none',
    fontSize: '0.85rem', // ስክሪን እንዳያጨናንቅ
    fontWeight: '700',
    backdropFilter: 'blur(5px)', // ከጀርባ ያለውን ብዥ እንዲያደርገው
    border: currentTheme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
  });

  return (
    <Router>
      <div style={{ 
        backgroundColor: currentTheme.bg, 
        color: currentTheme.text, 
        minHeight: '100vh',
        width: '100vw', 
        maxWidth: '100%', 
        overflowX: 'hidden',
        display: 'flex', 
        flexDirection: 'column',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        position: 'relative',
        transition: 'background-color 0.4s ease, color 0.4s ease'
      }}>
        <Helmet>
          <title>ZAddis Luxury Hotel - Addis Ababa</title>
        </Helmet>

        {/* ================= UNIVERSAL NAVBAR ================= */}
        {/* ================= UNIVERSAL NAVBAR ================= */}
        <header style={{
          position: 'sticky', /* 👈 'absolute' የነበረውን ወደ 'sticky' ቀየርነው */
          top: 0,
          left: 0,
          right: 0,
          zIndex: 2000,
          /* 👈 ጽሁፎች ከስሩ ሲያልፉ እንዳይደራረቡ የጀርባ ቀለም እና ብዥታ (Blur) ጨመርንለት */
          backgroundColor: theme === 'light' ? 'rgba(250, 250, 250, 0.9)' : 
                           theme === 'dark' ? 'rgba(18, 18, 18, 0.9)' : 
                           'rgba(11, 25, 44, 0.9)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(128, 128, 128, 0.1)',
          padding: isMobile ? '15px 20px' : '15px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '100%',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1 style={{ margin: 0, fontSize: '2.2rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', textShadow: '0 2px 5px rgba(0,0,0,0.5)' }}>
              <span style={{ color: '#ffc400' }}>Z</span>
              <span style={{ color: '#ffffff', marginLeft: '2px' }}>Addis</span>
            </h1>
          </Link>

          {/* 💻 Desktop Navigation (በኮምፒውተር ብቻ የሚታዩ አነስተኛ ሊንኮች) */}
          {!isMobile && (
            <nav style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Link to="/" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'መነሻ' : 'Home'}</Link>
              <Link to="/about" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'ስለ እኛ' : 'About Us'}</Link>
              <Link to="/rooms" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'ክፍሎች' : 'Rooms'}</Link>
              <Link to="/restaurant" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'ምግብ' : 'Dining'}</Link>
              <Link to="/facilities" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'አገልግሎት' : 'Facilities'}</Link>
              <Link to="/gallery" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'ጋለሪ' : 'Gallery'}</Link>
              <Link to="/reviews" style={getDesktopLinkStyle(theme)}>{lang === 'am' ? 'አስተያየት' : 'Reviews'}</Link>
            </nav>
          )}

          {/* Toggles & Hamburger Button */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* Theme Toggle Button */}
            <button onClick={toggleTheme} style={{ cursor: 'pointer', padding: '6px 12px', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.3)', backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', backdropFilter: 'blur(5px)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '🖥️'}
            </button>
            
            {/* Language Toggle */}
            <button onClick={() => setLang(lang === 'am' ? 'en' : 'am')} style={{ cursor: 'pointer', padding: '6px 15px', borderRadius: '25px', backgroundColor: '#e67e22', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}>
              {lang === 'am' ? 'EN' : 'አማ'}
            </button>

            {/* Desktop Book Now Button (በኮምፒውተር ብቻ) */}
            {!isMobile && (
              <Link to="/booking" style={{ backgroundColor: '#ffc400', color: '#121212', padding: '6px 20px', borderRadius: '20px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem', marginLeft: '5px' }}>
                {lang === 'am' ? 'ይዘዙ' : 'Book Now'}
              </Link>
            )}

            {/* 📱 የሶስት ነጠብጣብ / መስመር አዝራር (በሞባይል ብቻ የሚታይ) */}
            {isMobile && (
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                style={{ background: 'none', border: 'none', fontSize: '2.3rem', color: '#ffffff', cursor: 'pointer', textShadow: '0 2px 5px rgba(0,0,0,0.5)', zIndex: 2001 }}
              >
                {isMenuOpen ? '✕' : '☰'}
              </button>
            )}
          </div>
        </header>

        {/* 📱 Full Screen Overlay Menu (በሞባይል ሲከፈት ብቻ የሚታየው) */}
        {isMobile && isMenuOpen && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(10, 18, 35, 0.98)', zIndex: 1999,
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '25px'
          }}>
            <Link onClick={() => setIsMenuOpen(false)} to="/" style={mobileLinkStyle}>{lang === 'am' ? 'መነሻ' : 'Home'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/about" style={mobileLinkStyle}>{lang === 'am' ? 'ስለ እኛ' : 'About Us'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/rooms" style={mobileLinkStyle}>{lang === 'am' ? 'ክፍሎች' : 'Rooms & Suites'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/restaurant" style={mobileLinkStyle}>{lang === 'am' ? 'ምግብ ቤት' : 'Restaurant'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/facilities" style={mobileLinkStyle}>{lang === 'am' ? 'አገልግሎቶች' : 'Facilities'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/gallery" style={mobileLinkStyle}>{lang === 'am' ? 'ጋለሪ' : 'Gallery'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/reviews" style={mobileLinkStyle}>{lang === 'am' ? 'አስተያየቶች' : 'Reviews'}</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/contact" style={mobileLinkStyle}>{lang === 'am' ? 'አድራሻ' : 'Contact Us'}</Link>
            <Link 
              onClick={() => setIsMenuOpen(false)} 
              to="/booking" 
              style={{ backgroundColor: '#e67e22', color: '#fff', padding: '15px 40px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.3rem', marginTop: '20px', boxShadow: '0 5px 15px rgba(230,126,34,0.4)' }}
            >
              {lang === 'am' ? 'አሁን ይዘዙ (Book Now)' : 'Book Now'}
            </Link>
          </div>
        )}

        {/* ዋናው የገፆች ማሳያ */}
        <main style={{ flex: '1', width: '100%' }}>
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/rooms" element={<Rooms lang={lang} />} />
            <Route path="/booking" element={<Booking lang={lang} />} />
            <Route path="/restaurant" element={<Restaurant lang={lang} />} />
            <Route path="/facilities" element={<Facilities lang={lang} />} />
            <Route path="/gallery" element={<Gallery lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/reviews" element={<Reviews lang={lang} />} />
          </Routes>
        </main>

        {/* ያማረ ፉተር (Footer) - ከ ሎጎዎች ጋር */}
        <footer style={{ backgroundColor: '#1a252f', color: '#ecf0f1', padding: '40px 20px 20px', textAlign: 'center', marginTop: 'auto', borderTop: '4px solid #e67e22' }}>
          <h2 style={{ color: '#e67e22', margin: '0 0 10px' }}>ZAddis Hotel</h2>
          <p style={{ margin: '0 0 25px', color: '#bdc3c7' }}>Luxury Meets Comfort in Addis Ababa.</p>
          
          {/* Social Media Logos */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', marginBottom: '25px' }}>
            
            {/* TikTok */}
            <a href="https://www.tiktok.com/@zaddishotel" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <svg width="24" height="24" viewBox="0 0 448 512" fill="currentColor"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg>
            </a>

            {/* Telegram */}
            <a href="https://t.me/+251906909091" target="_blank" rel="noopener noreferrer" style={{ color: '#0088cc', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <svg width="24" height="24" viewBox="0 0 496 512" fill="currentColor"><path d="M248 8C111 8 0 119 0 256S111 504 248 504 496 393 496 256 385 8 248 8zM363 176.7c-3.7 39.2-19.9 134.4-28.1 178.3-3.5 18.6-10.3 24.8-16.9 25.4-14.4 1.3-25.3-9.5-39.3-18.7-21.8-14.3-34.2-23.2-55.3-37.2-24.5-16.1-8.6-25 5.3-39.5 3.7-3.8 67.1-61.5 68.3-66.7 .2-.7 .3-3.1-1.2-4.4s-3.6-.8-5.1-.5q-3.3 .7-104.6 69.1-14.8 10.2-26.9 9.9c-8.9-.2-25.9-5-38.6-9.1-15.5-5-27.9-7.7-26.8-16.3q.8-6.7 18.5-13.7 108.4-47.2 144.6-62.3c68.9-28.6 83.2-33.6 92.5-33.8 2.1 0 6.6 .5 9.6 2.9a10.5 10.5 0 0 1 3.5 6.7A43.8 43.8 0 0 1 363 176.7z"/></svg>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/251906909091" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <svg width="24" height="24" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.3c-33.1 0-65.5-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.1l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
            </a>

            {/* Email */}
            <a href="mailto:zaddishotel@gmail.com" style={{ color: '#ea4335', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <svg width="24" height="24" viewBox="0 0 512 512" fill="currentColor"><path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"/></svg>
            </a>
          </div>

          <p style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>© {new Date().getFullYear()} ZAddis Luxury Hotel. All Rights Reserved.</p>
        </footer>

        {/* Floating WhatsApp Button */}
        <a href="https://wa.me/251906909091" target="_blank" rel="noopener noreferrer" style={{ position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#25D366', color: 'white', width: '60px', height: '60px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%', textDecoration: 'none', fontSize: '30px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)', zIndex: 1000, transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          💬
        </a>
        <Chatbot lang={lang} />
      </div>
    </Router>
  );
}

/* 📱 የሞባይል ሜኑ ጽሁፍ ዲዛይን */
const mobileLinkStyle = {
  color: '#fff',
  textDecoration: 'none',
  fontSize: '1.4rem',
  fontWeight: '500'
};

export default App;