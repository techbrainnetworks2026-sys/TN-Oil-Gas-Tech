import React from 'react';

const Footer = ({ onNavigate }) => {
  const industries = [
    'Aerospace', 'Agriculture', 'Automotive', 'Chemical', 'Defence Technology',
    'Education', 'Energy & Utilities', 'Entertainment and Media', 'Finance',
    'Food Technology', 'Healthcare', 'Infrastructure', 'Logistics', 'Manufacturing',
    'Ocean Technology', 'Oil and Gas', 'Pharmaceutical', 'Retail', 'Sports',
    'Technology', 'Telecommunication', 'Textile', 'Transportation', 'Travel'
  ];

  const services = [
    'Software Development', 'Hardware Engineering', 'Product Design', 'Research & Development'
  ];

  const sitemap = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Industries', id: 'home' }, // This usually points to a section or a broad view
    { label: 'Careers', id: 'careers' },
    { label: 'Contact Us', id: 'contact' },
    { label: 'Privacy', id: 'home' },
    { label: 'Terms & Conditions', id: 'home' }
  ];

  return (
    <footer className="bg-black py-5 border-top border-white/5 mx-auto">
      <div className="container py-5">
        <div className="row g-5">
          {/* Brand Column */}
          <div className="col-lg-3">
            <div className="d-flex align-items-center mb-4">
              <div className="bg-teal p-2 rounded-1 me-3 shadow-lg" style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-black fw-black fs-4" style={{ fontFamily: 'var(--font-heading)' }}>TB</span>
              </div>
              <div className="d-flex flex-column">
                <span className="fw-black h4 mb-0 tracking-wider text-white">TECHBRAIN</span>
                <span className="text-teal fw-bold tracking-widest text-uppercase d-block" style={{ fontSize: '10px' }}>Networks</span>
              </div>
            </div>
            <p className="text-secondary opacity-75 small uppercase tracking-wider mb-5 pe-lg-3 leading-relaxed">
              Engineering the digital future of global infrastructure. We take pride in being an innovative organization where the digital revolution thrives.
            </p>
            <div className="d-flex gap-3">
               {['fa-linkedin-in', 'fa-x-twitter', 'fa-github', 'fa-youtube'].map((icon, idx) => (
                 <a key={idx} href="#" className="bg-slate-800 text-teal p-2 rounded-1 border border-white/5 hover-bg-teal hover-text-black transition-all" style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className={`fa-brands ${icon} small`}></i>
                 </a>
               ))}
            </div>
          </div>

          {/* Industries Column */}
          <div className="col-lg-4">
            <h4 className="h6 text-white fw-black tracking-widest text-uppercase mb-4">Industries</h4>
            <div className="row g-2">
              <div className="col-6">
                <ul className="list-unstyled vstack gap-2">
                  {industries.slice(0, 12).map((item) => (
                    <li key={item}>
                      <a href="#" className="text-secondary text-decoration-none small hover-text-teal transition-all" style={{ fontSize: '11px' }}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-6">
                <ul className="list-unstyled vstack gap-2">
                  {industries.slice(12).map((item) => (
                    <li key={item}>
                      <a href="#" className="text-secondary text-decoration-none small hover-text-teal transition-all" style={{ fontSize: '11px' }}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="col-lg-3">
            <h4 className="h6 text-white fw-black tracking-widest text-uppercase mb-4">Services</h4>
            <ul className="list-unstyled vstack gap-3">
              {services.map((svc) => (
                <li key={svc}>
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('services'); }} className="text-secondary text-decoration-none small hover-text-teal transition-all" style={{ fontSize: '12px' }}>{svc}</a>
                </li>
              ))}
            </ul>
            
            <h4 className="h6 text-white fw-black tracking-widest text-uppercase mb-4 mt-5">Contact Us</h4>
            <a href="mailto:contact@techbrainnetworks.com" className="text-teal text-decoration-none small fw-bold">contact@techbrainnetworks.com</a>
          </div>

          {/* Sitemap Column */}
          <div className="col-lg-2">
             <h4 className="h6 text-white fw-black tracking-widest text-uppercase mb-4">Sitemap</h4>
             <ul className="list-unstyled vstack gap-3">
                {sitemap.map((item) => (
                  <li key={item.label}>
                    <a 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); onNavigate(item.id); }} 
                      className="text-secondary text-decoration-none small fw-bold tracking-widest text-uppercase hover-text-teal transition-all"
                      style={{ fontSize: '11px' }}
                    >
                      » {item.label}
                    </a>
                  </li>
                ))}
             </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="mt-5 pt-5 border-top border-white/5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-4 text-center text-md-start">
           <p className="text-secondary small tracking-widest uppercase mb-0 fw-bold" style={{ fontSize: '10px' }}>
              © 2026 TECHBRAIN NETWORKS. ALL RIGHTS RESERVED. 
           </p>
           <div className="d-flex gap-4">
              <a href="#" className="text-secondary text-decoration-none border-bottom border-white/10 pb-1" style={{ fontSize: '10px' }}>Global Connectivity Operational</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
