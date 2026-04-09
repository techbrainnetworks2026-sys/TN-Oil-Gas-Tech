import React from 'react';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-black py-5 border-top border-white/5 mx-auto">
      <div className="container py-5">
        <div className="row g-5">
          {/* Brand Column */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center mb-4">
              <div className="bg-teal p-2 rounded-1 me-3 shadow-lg" style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-black fw-black fs-4" style={{ fontFamily: 'var(--font-heading)' }}>TB</span>
              </div>
              <div className="d-flex flex-col">
                <span className="fw-black h4 mb-0 tracking-wider text-white">TECHBRAIN</span>
                <span className="text-teal fw-bold tracking-widest text-uppercase d-block" style={{ fontSize: '10px' }}>Networks</span>
              </div>
            </div>
            <p className="text-secondary opacity-75 small uppercase tracking-wider mb-5 pe-lg-5 leading-relaxed">
              Engineering the digital future of the global extractive energy value chain. From exploration to production, we secure the operational frontier.
            </p>
            <div className="d-flex gap-4">
               {['fa-linkedin-in', 'fa-x-twitter', 'fa-github', 'fa-youtube'].map((icon, idx) => (
                 <a key={idx} href="#" className="bg-slate-800 text-teal p-2 rounded-1 border border-white/5 hover-bg-teal hover-text-black transition-all" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className={`fa-brands ${icon}`}></i>
                 </a>
               ))}
            </div>
          </div>

          {/* Site Map Column */}
          <div className="col-lg-3 offset-lg-1">
             <h4 className="h6 text-white fw-black tracking-widest text-uppercase mb-4">Sitemap.xml</h4>
             <ul className="list-unstyled vstack gap-3">
                {['Home', 'About', 'Services', 'Products', 'Careers', 'Contact'].map((label) => (
                  <li key={label}>
                    <a 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); onNavigate(label.toLowerCase()); }} 
                      className="text-secondary text-decoration-none small fw-bold tracking-widest text-uppercase hover-text-teal transition-all"
                    >
                      » {label}
                    </a>
                  </li>
                ))}
             </ul>
          </div>

          {/* Contact Column */}
          <div className="col-lg-4">
             <h4 className="h6 text-white fw-black tracking-widest text-uppercase mb-4">Nodal_Inbound</h4>
             <div className="vstack gap-4">
                <div className="d-flex gap-4">
                   <i className="fa-solid fa-envelope text-teal mt-1"></i>
                   <div>
                      <span className="text-secondary small fw-black tracking-widest d-block mb-1 uppercase">Transmission:</span>
                      <a href="mailto:contact@techbrain.net" className="text-white text-decoration-none fw-bold small">contact@techbrain.net</a>
                   </div>
                </div>
                <div className="d-flex gap-4">
                   <i className="fa-solid fa-headset text-teal mt-1"></i>
                   <div>
                      <span className="text-secondary small fw-black tracking-widest d-block mb-1 uppercase">Support_Link:</span>
                      <span className="text-white fw-bold small">+1 (800) TECHBRAIN</span>
                   </div>
                </div>
             </div>
             <div className="mt-5 p-4 bg-slate-900 border border-white/5 rounded-1">
                <p className="text-secondary small font-monospace tracking-tighter uppercase mb-0 opacity-50">
                   handshake status: secure <br />
                   global packet delivery: 100% <br />
                   node count: 20 active
                </p>
             </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="mt-5 pt-5 border-top border-white/5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-4">
           <p className="text-secondary small tracking-widest uppercase mb-0 fw-bold">
              © 2026 TECHBRAIN NETWORKS. ALL RIGHTS RESERVED. 
           </p>
           <div className="d-flex gap-5">
              <a href="#" className="text-secondary text-decoration-none small tracking-widest uppercase hover-text-teal opacity-50">Legal_Protocol</a>
              <a href="#" className="text-secondary text-decoration-none small tracking-widest uppercase hover-text-teal opacity-50">Privacy_Node</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
