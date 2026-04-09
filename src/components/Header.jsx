import React, { useState, useEffect } from 'react';

const Header = ({ onNavigate, activeView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Products', id: 'products' },
    { label: 'Careers', id: 'careers' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (itemId) => {
    onNavigate(itemId);
    // Close mobile menu after clicking a link
    setMenuOpen(false);
    const collapseButton = document.querySelector('[data-bs-toggle="collapse"]');
    if (collapseButton.getAttribute('aria-expanded') === 'true') {
      collapseButton.click();
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top transition-all duration-300 ${
      scrolled ? 'glass-header py-2 shadow-lg' : 'bg-transparent py-4'
    }`} style={{ zIndex: 1030 }}>
      <div className="container">
        {/* Brand/Logo */}
        <a 
          className="navbar-brand d-flex align-items-center" 
          href="#" 
          onClick={(e) => { 
            e.preventDefault(); 
            handleNavClick('home');
          }}
        >
          <div className="bg-teal p-2 rounded-1 me-2" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="text-black fw-black fs-4" style={{ fontFamily: 'var(--font-heading)' }}>TB</span>
          </div>
          <div className="d-flex flex-column">
            <span className="fw-bold fs-5 lh-1 tracking-wider text-white">TECHBRAIN</span>
            <span className="text-teal fw-bold tracking-widest text-uppercase" style={{ fontSize: '9px' }}>Networks</span>
          </div>
        </a>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          style={{
            border: '2px solid #ff8c00',
            padding: '6px 10px',
            borderRadius: '6px'
          }}
        >
          <span className="navbar-toggler-icon" style={{
            backgroundImage: menuOpen 
              ? 'url("data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 30%27%3e%3cpath stroke=%27%23ff8c00%27 stroke-linecap=%27round%27 stroke-miterlimit=%2710%27 stroke-width=%272%27 d=%27M4 7h22M4 15h22M4 23h22%27/%3e%3c/svg%3e")'
              : 'url("data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 30%27%3e%3cpath stroke=%27%23ff8c00%27 stroke-linecap=%27round%27 stroke-miterlimit=%2710%27 stroke-width=%272%27 d=%27M4 7h22M4 15h22M4 23h22%27/%3e%3c/svg%3e")',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'contain',
            width: '24px',
            height: '24px',
            opacity: 1
          }}></span>
        </button>

        {/* Navigation Links */}
        <div 
          className="collapse navbar-collapse" 
          id="mainNavbar"
          onTransitionEnd={() => {}}
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item px-lg-3">
                <a 
                  className={`nav-link text-uppercase fw-bold tracking-widest`}
                  href={`#${item.id}`}
                  onClick={(e) => { 
                    e.preventDefault(); 
                    handleNavClick(item.id);
                  }}
                  style={{
                    fontSize: '12px',
                    fontWeight: activeView === item.id ? '800' : '600',
                    color: activeView === item.id ? '#FFD700' : '#E8E8E8',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    paddingBottom: '10px',
                    letterSpacing: '0.08em'
                  }}
                >
                  {item.label}
                  <div 
                    style={{
                      height: activeView === item.id ? '4px' : '2px',
                      width: '100%',
                      background: activeView === item.id ? 'linear-gradient(90deg, #FFD700, #FFA500)' : 'transparent',
                      borderRadius: '2px',
                      transition: 'all 0.3s ease',
                      position: 'absolute',
                      bottom: '-2px',
                      left: '0',
                      boxShadow: activeView === item.id ? '0 0 8px rgba(255, 215, 0, 0.5)' : 'none'
                    }}
                  ></div>
                </a>
              </li>
            ))}
          </ul>
          
          <div className="d-flex align-items-center gap-4 flex-wrap">
             <div className="d-none d-xl-block text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                    <span className="badge" style={{ fontSize: '10px', backgroundColor: '#FFD700', color: '#0d1117', fontWeight: 'bold', border: '1px solid #FFA500' }}>
                        <i className="fa-solid fa-signal me-1"></i> OPERATIONAL
                    </span>
                </div>
             </div>
             <button 
               className="btn btn-sm fw-bold px-4 rounded-1 text-uppercase"
               onClick={() => handleNavClick('contact')}
               style={{
                 fontSize: '11px',
                 backgroundColor: '#FFD700',
                 color: '#0d1117',
                 border: 'none',
                 letterSpacing: '0.05em',
                 fontWeight: '700',
                 transition: 'all 0.3s ease',
                 minWidth: '44px',
                 minHeight: '44px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center'
               }}
               onMouseOver={(e) => {
                 e.target.style.backgroundColor = '#FFA500';
                 e.target.style.boxShadow = '0 4px 12px rgba(255, 215, 0, 0.4)';
               }}
               onMouseOut={(e) => {
                 e.target.style.backgroundColor = '#FFD700';
                 e.target.style.boxShadow = 'none';
               }}
             >
               Establish Link
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
