import React, { useEffect, useRef } from 'react';
import { Check, Calendar, Video, MessageSquare, Users, ArrowRight, Sparkles, Zap, Target, Code, Menu, X, Linkedin, Instagram } from 'lucide-react';

function App() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = React.useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  useEffect(() => {
    // Intersection Observer for animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '-96px 0px -100px 0px' }
    );

    const elements = document.querySelectorAll('.fade-in, .slide-up, .scale-in, .text-reveal');
    elements.forEach((el) => observerRef.current?.observe(el));

    // Add staggered animation delays
    const staggerElements = document.querySelectorAll('.stagger-item');
    staggerElements.forEach((el, index) => {
      (el as HTMLElement).style.transitionDelay = `${index * 0.1}s`;
    });

    // Parallax effect for hero
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        heroRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      elements.forEach((el) => observerRef.current?.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToApply = () => {
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const targetId = href.replace('#', '');
    setActiveSection(targetId);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header 
        role="navigation"
        className="fixed top-0 left-0 right-0 z-[1000] h-16 md:h-16 border-b backdrop-blur-sm"
        style={{ 
          backgroundColor: 'rgba(209, 202, 190, 0.86)', 
          borderColor: 'var(--border)' 
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div></div>
          
          <nav className="hidden md:flex items-center gap-2">
            <a 
              href="#top" 
              onClick={(e) => { e.preventDefault(); handleNavClick('#top'); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeSection === 'top' 
                  ? 'bg-gray-500 text-white' 
                  : 'text-gray-900 hover:bg-gray-600 hover:text-white'
              }`}
              aria-current={activeSection === 'top' ? 'true' : 'false'}
              aria-label="Go to Home section"
            >
              Home
            </a>
            <a 
              href="#curriculum" 
              onClick={(e) => { e.preventDefault(); handleNavClick('#curriculum'); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeSection === 'curriculum' 
                  ? 'bg-gray-500 text-white' 
                  : 'text-gray-900 hover:bg-gray-600 hover:text-white'
              }`}
              aria-current={activeSection === 'curriculum' ? 'true' : 'false'}
              aria-label="Go to What You'll Learn section"
            >
              Plan
            </a>
            <a 
              href="#pricing" 
              onClick={(e) => { e.preventDefault(); handleNavClick('#pricing'); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeSection === 'pricing' 
                  ? 'bg-gray-500 text-white' 
                  : 'text-gray-900 hover:bg-gray-600 hover:text-white'
              }`}
              aria-current={activeSection === 'pricing' ? 'true' : 'false'}
              aria-label="Go to Pricing section"
            >
              Pricing
            </a>
            <a 
              href="#about" 
              onClick={(e) => { e.preventDefault(); handleNavClick('#about'); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeSection === 'about' 
                  ? 'bg-gray-500 text-white' 
                  : 'text-gray-900 hover:bg-gray-600 hover:text-white'
              }`}
              aria-current={activeSection === 'about' ? 'true' : 'false'}
              aria-label="Go to About section"
            >
              About
            </a>
            <a 
              href="#apply" 
              onClick={(e) => { e.preventDefault(); handleNavClick('#apply'); }}
              className="px-4 py-2 rounded-full text-sm font-medium text-white bg-gray-500 hover:bg-gray-600"
              aria-label="Go to Apply section"
            >
              Apply Now
            </a>
          </nav>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-600 hover:text-white text-gray-900" 
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden border-t absolute top-full left-0 right-0 z-[999]" 
            style={{ backgroundColor: 'rgba(209, 202, 190, 0.95)', borderColor: 'var(--border)' }}
          >
            <div className="px-6 py-4 space-y-2">
              <a 
                href="#top" 
                onClick={(e) => { e.preventDefault(); handleNavClick('#top'); }}
                className={`block px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeSection === 'top' 
                    ? 'bg-gray-500 text-white' 
                    : 'text-gray-900 hover:bg-gray-600 hover:text-white'
                }`}
                aria-current={activeSection === 'top' ? 'true' : 'false'}
                aria-label="Go to Home section"
              >
                Home
              </a>
              <a 
                href="#curriculum" 
                onClick={(e) => { e.preventDefault(); handleNavClick('#curriculum'); }}
                className={`block px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeSection === 'curriculum' 
                    ? 'bg-gray-500 text-white' 
                    : 'text-gray-900 hover:bg-gray-600 hover:text-white'
                }`}
                aria-current={activeSection === 'curriculum' ? 'true' : 'false'}
                aria-label="Go to What You'll Learn section"
              >
                Plan
              </a>
              <a 
                href="#pricing" 
                onClick={(e) => { e.preventDefault(); handleNavClick('#pricing'); }}
                className={`block px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeSection === 'pricing' 
                    ? 'bg-gray-500 text-white' 
                    : 'text-gray-900 hover:bg-gray-600 hover:text-white'
                }`}
                aria-current={activeSection === 'pricing' ? 'true' : 'false'}
                aria-label="Go to Pricing section"
              >
                Pricing
              </a>
              <a 
                href="#about" 
                onClick={(e) => { e.preventDefault(); handleNavClick('#about'); }}
                className={`block px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeSection === 'about' 
                    ? 'bg-gray-500 text-white' 
                    : 'text-gray-900 hover:bg-gray-600 hover:text-white'
                }`}
                aria-current={activeSection === 'about' ? 'true' : 'false'}
                aria-label="Go to About section"
              >
                About
              </a>
              <a 
                href="#apply" 
                onClick={(e) => { e.preventDefault(); handleNavClick('#apply'); }}
                className="block px-4 py-2 rounded-full text-sm font-medium text-white bg-gray-500 hover:bg-gray-600"
                aria-label="Go to Apply section"
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section id="top" className="min-h-screen flex items-center justify-center text-center py-20 fade-in hero-gradient">
          <div className="max-w-3xl mx-auto px-6">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 text-reveal stagger-1" style={{ color: 'var(--text)', lineHeight: '1.1' }}>
              Become a Java Backend Engineer —<br />
              1-on-1 Mentorship for Indonesian Fresh Grads
            </h1>
            
            <div className="mb-6 max-w-2xl mx-auto text-center">
              <div className="max-w-3xl mx-auto" style={{ maxWidth: '720px' }}>
                <p className="text-base md:text-lg mb-3" style={{ 
                  color: 'var(--text)', 
                  lineHeight: '1.5',
                  fontSize: 'clamp(16px, 2.5vw, 20px)'
                }}>
                  Struggling to land your first backend job after graduation?
                </p>
                <p className="text-base md:text-lg mb-3" style={{ 
                  color: 'var(--text)', 
                  lineHeight: '1.5',
                  fontSize: 'clamp(16px, 2.5vw, 20px)'
                }}>
                  I've been there&nbsp;– now I work as a Java backend engineer in Germany&nbsp;🇩🇪.
                </p>
                <p className="text-base md:text-lg" style={{ 
                  color: 'var(--text)', 
                  lineHeight: '1.5',
                  fontSize: 'clamp(16px, 2.5vw, 20px)',
                  marginTop: '24px'
                }}>
                  I'll guide you step‑by‑step with the skills, structure, and support I wish I had.
                </p>
              </div>
            </div>
            
            <div className="mb-8 text-reveal stagger-3">
              <div className="inline-block px-4 py-2 rounded-full text-sm font-medium" style={{ backgroundColor: 'rgba(107, 114, 128, 0.1)', color: 'var(--text)' }}>
                100% online • Indonesian students only 🇮🇩
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-reveal stagger-4">
              <button
                onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-lg font-semibold rounded-xl button-modern"
                style={{ 
                  backgroundColor: 'var(--accent)', 
                  color: 'white',
                }}
              >
                Plan
              </button>
              <button
                onClick={scrollToAbout}
                className="px-8 py-4 text-lg font-semibold rounded-xl border-2 button-modern"
                style={{ 
                  borderColor: 'var(--accent)', 
                  color: 'var(--accent)',
                  backgroundColor: 'transparent'
                }}
              >
                About Me
              </button>
            </div>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6">
        {/* What You'll Learn */}
        <section id="curriculum" className="py-16 slide-up">
          <div className="rounded-2xl p-8 border shadow-lg card-hover shimmer" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--border)' }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3" style={{ color: 'var(--text)' }}>
              📚 What You'll Learn
            </h2>
            <div className="progress-bar mb-6">
              <div className="progress-fill animate"></div>
            </div>
            <div className="grid gap-4">
              {[
                'Java, Spring Boot , Database fundamentals & AWS fundamentals.',
                'How to build and deploy a real backend portfolio project',
                'How to structure your GitHub, write a strong CV, and prepare for interviews',
                'Insider insights from my experience in the German tech industry'
              ].map((item, index) => (
                <div key={index} className={`flex items-start gap-3 text-reveal stagger-item`}>
                  <Check size={24} className="mt-0.5 flex-shrink-0 icon-bounce" style={{ color: 'var(--accent)' }} />
                  <span className="text-lg" style={{ color: 'var(--text)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="plan" className="py-16 slide-up">
          <div className="rounded-2xl p-8 border shadow-lg card-hover shimmer" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--border)' }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3" style={{ color: 'var(--text)' }}>
              <Zap className="icon-bounce" style={{ color: 'var(--accent)' }} />
              How It Works
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: Calendar, title: '6-week program', desc: 'structured, focused, and results-driven' },
                { icon: Video, title: 'Zoom calls (1 hour per week)', desc: 'weekends only' },
                { icon: MessageSquare, title: 'Discord access', desc: 'get support, materials, and ask questions anytime' },
                { icon: Users, title: 'Only 3 students accepted per batch', desc: 'you\'ll get personal attention' }
              ].map((item, index) => (
                <div key={index} className={`flex gap-4 text-reveal stagger-item card-hover p-4 rounded-xl`} style={{ backgroundColor: 'rgba(49, 130, 206, 0.05)' }}>
                  <div className="p-3 rounded-xl floating" style={{ backgroundColor: 'var(--bg)' }}>
                    <item.icon size={24} className="icon-bounce" style={{ color: 'var(--accent)' }} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: 'var(--text)' }}>{item.title}</h3>
                    <p style={{ color: 'var(--muted)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section id="students" className="py-16 slide-up">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: 'var(--text)' }}>
            👨‍💻 Who This Is For
          </h2>
          <div className="space-y-4 mb-8">
            {[
              'Fresh graduates in Computer Science or related fields',
              'Motivated learners who want to start their backend career',
              'Anyone looking for real-world Java skills, not just theory',
              'Those who want clear guidance and job-ready confidence'
            ].map((item, index) => (
              <div key={index} className={`flex items-start gap-3 text-reveal stagger-item`}>
                <div className="w-2 h-2 rounded-full mt-3 pulse-glow" style={{ backgroundColor: 'var(--accent)' }}></div>
                <span className="text-lg" style={{ color: 'var(--text)' }}>{item}</span>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl border card-hover shimmer" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--border)' }}>
            <p className="font-medium" style={{ color: 'var(--accent)' }}>
              📍 Currently open to students from Indonesia only 🇮🇩
            </p>
          </div>
        </section>

        {/* About Me */}
        <section id="about" className="py-16 scale-in">
          <div className="rounded-2xl overflow-hidden border shadow-lg card-hover shimmer" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--border)' }}>
            <div className="grid md:grid-cols-2 gap-0">
              {/* Photo Section */}
              <div className="relative overflow-hidden">
                <div className="aspect-square md:aspect-auto md:h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <img 
                    src="/public/Process_Penambahan File Family_4R_DSCF3742.jpeg"
                    alt="Dimas - Java Backend Engineer"
                    className="w-full h-full object-cover scale-in"
                  />
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <div className="text-sm font-medium mb-2 text-reveal stagger-1" style={{ color: 'var(--accent)' }}>
                    — I'M DIMAS.
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 text-reveal stagger-2" style={{ color: 'var(--text)' }}>
                    SENIOR SOFTWARE ENGINEER
                  </h2>
                </div>
                
                <div className="space-y-4 text-base leading-relaxed mb-8">
                  <p className="text-reveal stagger-3" style={{ color: 'var(--muted)' }}>
                    I'm a Senior Software Engineer currently working in Berlin, Germany.
                  </p>
                  <p className="text-reveal stagger-4" style={{ color: 'var(--muted)' }}>
                    I started just like you: fresh out of university, confused about where to begin, and overwhelmed by endless tutorials.
                  </p>
                  <p className="text-reveal stagger-5" style={{ color: 'var(--muted)' }}>
                    Now, I help other fresh graduates skip the trial-and-error phase and gain the skills, clarity, and confidence needed to become job-ready backend engineers.
                  </p>
                </div>
                
                <div className="text-reveal stagger-6">
                  <div className="flex gap-4">
                    <a 
                      href="https://www.linkedin.com/in/dimas-setyawan-684399110/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 font-medium rounded-xl border-2 transition-all duration-300 hover:shadow-lg button-modern"
                      style={{ 
                        borderColor: 'var(--accent)', 
                        color: 'var(--accent)',
                        backgroundColor: 'transparent'
                      }}
                    >
                      <Linkedin size={18} className="icon-bounce" />
                      LinkedIn
                    </a>
                    <a 
                      href="https://www.instagram.com/adriyanto_ds?igsh=c2Y0dmJ0dmhobno1&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 font-medium rounded-xl border-2 transition-all duration-300 hover:shadow-lg button-modern"
                      style={{ 
                        borderColor: 'var(--accent)', 
                        color: 'var(--accent)',
                        backgroundColor: 'transparent'
                      }}
                    >
                      <Instagram size={18} className="icon-bounce" />
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 slide-up">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center" style={{ color: 'var(--text)' }}>
            💸 Pricing
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Main Pricing */}
            <div className="rounded-2xl p-8 border shadow-lg card-hover shimmer scale-in stagger-1" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--border)' }}>
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>
                  🎓 Java Backend Mentorship – 1-on-1 with Dimas
                </h3>
                <p className="text-2xl font-bold gradient-text">
                  Rp 4.500.000
                </p>
                <p style={{ color: 'var(--muted)' }}>for the full 6-week program</p>
              </div>
              <div className="space-y-3">
                <p className="font-semibold mb-4" style={{ color: 'var(--text)' }}>What's included:</p>
                {[
                  'Weekly 1-on-1 Zoom calls (1 hour each)',
                  'Lifetime access to private Discord where you can ask questions any time!',
                  'Backend learning roadmap & course materials',
                  'Code reviews and project feedback',
                  'GitHub portfolio, CV, and interview preparation',
                  'Insights from real Java interviews in Europe'
                ].map((item, index) => (
                  <div key={index} className={`flex items-start gap-3 text-reveal stagger-item`}>
                    <Check size={18} className="mt-0.5 flex-shrink-0 icon-bounce" style={{ color: 'var(--accent)' }} />
                    <span style={{ color: 'var(--muted)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Early Bird */}
            <div className="rounded-2xl p-8 border-2 shadow-xl relative overflow-hidden card-hover pulse-glow scale-in stagger-2" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--accent)' }}>
              <div className="mb-6">
                <div className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 floating" style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}>
                  🔥 Limited Time
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>
                  Early Bird Offer – First 3 Students Only
                </h3>
                <p className="text-3xl font-bold gradient-text">
                  Rp 2.500.000
                </p>
                <p style={{ color: 'var(--muted)' }}>Includes everything</p>
              </div>
              <div className="text-center">
                <button
                  onClick={scrollToApply}
                  className="w-full py-3 px-6 font-semibold rounded-xl button-modern shimmer"
                  style={{ 
                    backgroundColor: 'var(--accent)', 
                    color: 'white',
                  }}
                >
                  Claim Early Bird
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Apply Now */}
        <section id="apply" className="py-16 scale-in">
          <div className="text-center rounded-2xl p-12 border shadow-lg card-hover pulse-glow" style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--border)' }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center justify-center gap-3" style={{ color: 'var(--text)' }}>
              📩 Apply Now
            </h2>
            <p className="text-lg mb-8 text-reveal stagger-1" style={{ color: 'var(--muted)' }}>
              Only accepting 3 students for this batch.<br />
              If you're serious about leveling up and ready to commit:
            </p>
            <div className="space-y-4 mb-8">
              <p className="text-lg text-reveal stagger-2" style={{ color: 'var(--text)' }}>
                👉 DM me "Mentorship" on Instagram or LinkedIn
              </p>
              <p className="text-lg text-reveal stagger-3" style={{ color: 'var(--text)' }}>
                📧 Or email me at: 
                <a 
                  href="mailto:dimasmentorship@gmail.com" 
                  className="font-medium ml-2 transition-colors duration-200 hover:underline button-modern"
                  style={{ color: 'var(--accent)' }}
                >
                  dimasmentorship@gmail.com
                </a>
              </p>
            </div>
          </div>
        </section>
        </div>
      </main>

      {/* Footer */}
      <footer role="contentinfo" className="py-5 text-center border-t" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          © 2025 Dimas Mentorship. Helping Indonesian fresh graduates become job-ready backend engineers.
        </p>
      </footer>
    </div>
  );
}

export default App;