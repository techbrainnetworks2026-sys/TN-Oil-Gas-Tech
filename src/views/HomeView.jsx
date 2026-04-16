import React from 'react';
import { SERVICES, CAREERS, PRODUCTS, OFFICES } from '../data/siteData';

const HomeView = ({ onProductSelect, onNavigate }) => {
   return (
      <div className="bg-corporate-navy pt-5 overflow-hidden">
         {/* Hero Section */}
         <section id="home" className="vh-100 position-relative d-flex align-items-center justify-content-center text-center px-4">
            {/* Background Overlay */}
            <div className="position-absolute top-0 start-0 w-100 h-100 z-0 opacity-25" style={{
               backgroundImage: 'url("https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=2070")',
               backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.5)'
            }}></div>
            <div className="container position-relative z-1 z-3 animate-up">
               <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '13px' }}>
                  <i className="fa-solid fa-microchip me-2"></i> FUTURE ENERGY INTELLIGENCE
               </span>
               <h1 className="display-1 text-white fw-black mb-4 tracking-tighter" style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: '0.9' }}>
                  SECURE <span className="text-teal">OPERATIONS</span> <br />
                  FOR THE FRONTIER
               </h1>
               <p className="lead text-secondary opacity-75 mb-5 mx-auto text-uppercase tracking-wide" style={{ maxWidth: '700px', fontSize: '1.2rem' }}>
                  Engineering mission-critical enterprise software for the global extractive energy lifecycle.
                  <span className="text-white fw-bold d-block mt-2">Architecture built for operational excellence.</span>
               </p>
               <div className="d-flex flex-wrap justify-content-center gap-4">
                  <button className="btn btn-teal px-5 py-3 fs-6" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                     LAUNCH SYSTEM CATALOG
                  </button>
                  <button className="btn btn-outline-secondary px-5 py-3 fs-6 text-white text-uppercase fw-bold" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                     MISSION ANALYSIS
                  </button>
               </div>
            </div>
         </section>

         {/* Stats Counter Section */}
         <section className="bg-slate-800 py-5 border-top border-bottom border-white/5 mx-auto">
            <div className="container">
               <div className="row g-4 text-center">
                  {[
                     { val: '20+', lbl: 'ACTIVE NODES', icon: 'fa-cubes' },
                     { val: '99.9%', lbl: 'SYSTEM UPTIME', icon: 'fa-bolt' },
                     { val: '142ms', lbl: 'LATENCY OPT', icon: 'fa-gauge-high' },
                     { val: 'ISO+API', lbl: 'REG COMPLIANT', icon: 'fa-shield-halved' }
                  ].map((stat, i) => (
                     <div key={i} className="col-6 col-md-3">
                        <div className="p-3">
                           <i className={`fa-solid ${stat.icon} text-teal mb-3 fs-4`}></i>
                           <h3 className="h2 text-white mb-1 fw-black">{stat.val}</h3>
                           <p className="text-secondary tracking-widest mb-0" style={{ fontSize: '10px' }}>{stat.lbl}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* About Section */}
         <section id="about" className="section-padding py-5">
            <div className="container py-5">
               <div className="row align-items-center g-5">
                  <div className="col-lg-6">
                     <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '12px' }}>SYSTEM_OVERVIEW</span>
                     <h2 className="display-4 text-white mb-4 fw-black">REDEFINING <span className="text-teal opacity-75">ENERGY ARCHITECTURE</span></h2>
                     <p className="fs-5 text-secondary pe-lg-5 mb-5 uppercase">
                        TechBrain Networks is at the intersection of extractive operations and advanced digital logic. We deliver
                        <span className="text-white fw-bold mx-2">modular software ecosystems</span> designed for the world’s most taxing environments.
                     </p>
                     <div className="bg-slate-800 p-4 border-start border-teal border-3 rounded-1 shadow-lg">
                        <p className="text-white small mb-0 text-uppercase tracking-wide opacity-80 leading-relaxed">
                           "Operational safety is non-negotiable. Our diagnostic layer ensures that every barrel produced is backed by a secure data stream."
                        </p>
                     </div>
                  </div>
                  <div className="col-lg-6">
                     <div className="card-corporate p-2 bg-slate-900 border border-teal-subtle">
                        <div className="p-4 bg-black border rounded-1 border-white/5 opacity-75">
                           <div className="d-flex align-items-center justify-content-between mb-4">
                              <span className="text-teal h5 mb-0 fw-black">DIAGNOSTIC_STREAM</span>
                              <span className="text-secondary small fw-bold">ACTIVE_ENCRYPTION_V4</span>
                           </div>
                           <div className="vstack gap-3 mb-4 opacity-50">
                              {[75, 45, 90, 60, 30].map((w, i) => (
                                 <div key={i} className="progress bg-transparent border border-white/10" style={{ height: '6px' }}>
                                    <div className="progress-bar bg-teal" style={{ width: `${w}%` }}></div>
                                 </div>
                              ))}
                           </div>
                           <div className="text-secondary small font-monospace tracking-tighter uppercase opacity-50">
                              » initializing architectural handshake... <br />
                              » uplink stable - latency optimized <br />
                              » security protocols: level_high
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Services Section - Alternating Layout */}
         <section id="services" className="section-padding py-5 bg-black/20">
            <div className="container py-5">
               <div className="text-center mb-5 pb-5">
                  <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-4" style={{ fontSize: '12px' }}>CORE_CAPABILITIES</span>
                  <h2 className="display-4 text-white fw-black">ENTERPRISE SOLUTIONS</h2>
               </div>
               <div className="vstack gap-5">
                  {SERVICES.map((svc, idx) => (
                     <div key={svc.id} className={`row align-items-center g-5 py-4 ${idx % 2 !== 0 ? 'flex-row-reverse' : ''}`}>
                        <div className="col-lg-5">
                           <div className="bg-slate-800 p-5 rounded-1 shadow-lg border border-white/5 h-100">
                              <div className="text-teal fs-1 mb-4">
                                 <i className={`fa-solid ${svc.id === 'ep' ? 'fa-industry' : svc.id === 'pm' ? 'fa-draw-polygon' : svc.id === 'apm' ? 'fa-microchip' : svc.id === 'dt' ? 'fa-terminal' : svc.id === 'pms' ? 'fa-screwdriver-wrench' : svc.id === 'ecm' ? 'fa-seedling' : 'fa-chart-pie'} mb-4`}></i>
                              </div>
                              <h3 className="h3 text-white mb-4 fw-black tracking-tighter">{svc.title}</h3>
                              <p className="text-secondary opacity-75 uppercase tracking-wide leading-relaxed" style={{ fontSize: '15px' }}>
                                 Advanced deployment protocols focused on maximizing upstream yield and downstream integrity. Engineered for zero-down-time environments.
                              </p>
                              <button className="btn btn-outline-teal btn-sm mt-4 text-teal fw-black px-4" onClick={() => onNavigate('contact')}>
                                 SYSTEM_ACCESS →
                              </button>
                           </div>
                        </div>
                        <div className="col-lg-7">
                           <div className="product-image-container shadow-2xl border border-white/10 group">
                              <div className="position-absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 fs-1 group-hover:text-teal/10 transition-all duration-500" style={{ transform: 'scale(10)' }}>
                                 <i className="fa-solid fa-industry"></i>
                              </div>
                              <img
                                 src={idx % 2 === 0 ? "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1470" : "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1470"}
                                 alt={svc.title}
                                 className="img-fluid grayscale hover-grayscale-0 transition-grayscale duration-700"
                              />
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Featured Products Section */}
         <section id="products" className="section-padding py-5">
            <div className="container py-5">
               <div className="text-center mb-5 pb-5">
                  <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '12px' }}>SYSTEM_NODE_CATALOG</span>
                  <h2 className="display-4 text-white fw-black">THE PRODUCT REPOSITORY</h2>
                  <p className="text-secondary tracking-widest uppercase small mt-4">Click Learn More to view full details, benefits, goals, scope, and 50-year predictions</p>
               </div>
               <div className="row g-4 overflow-auto py-5" style={{ maxHeight: '1000px' }}>
                  {PRODUCTS.map((prod) => (
                     <div key={prod.id} className="col-md-6 col-lg-4">
                        <div className="card-corporate h-100 cursor-pointer group position-relative overflow-hidden" onClick={() => onProductSelect(prod)}>
                           <div className="position-relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                              <img 
                                 src={prod.image} 
                                 alt={prod.name} 
                                 className="w-100 h-100 object-fit-cover transition-all duration-700 group-hover:scale-110"
                                 style={{ filter: 'brightness(0.7) contrast(1.1)' }}
                              />
                              <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                              <div className="position-absolute top-3 end-3">
                                 <span className="badge border border-teal text-teal tracking-tighter bg-black/50 backdrop-blur-sm" style={{ fontSize: '9px' }}>SYS.REF_{prod.id.slice(0, 3).toUpperCase()}</span>
                              </div>
                           </div>
                           <div className="p-4 d-flex flex-column h-100">
                              <h4 className="h6 text-white mb-4 fw-black tracking-tighter leading-snug text-uppercase">{prod.name}</h4>
                              <div className="mt-auto d-flex align-items-center gap-3 text-teal fw-black tracking-widest" style={{ fontSize: '10px' }}>
                                 <span>INITIATE ANALYSIS</span>
                                 <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Contact Section */}
         <section id="contact" className="section-padding py-5 bg-black/10">
            <div className="container py-5">
               <div className="row g-5">
                  {OFFICES.map((office, idx) => (
                     <div key={idx} className="col-lg-6">
                        <div className="bg-teal p-5 rounded-1 h-100 text-black">
                           <span className="fw-black tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '12px' }}>📍 SYSTEM_LOCUS_{idx + 1}</span>
                           <h3 className="h1 mb-4 fw-black text-uppercase">{office.region} Division</h3>
                           <div className="vstack gap-4 mb-5">
                              <div className="d-flex align-items-start gap-4">
                                 <span className="fw-black tracking-widest opacity-50 font-monospace pt-1" style={{ fontSize: '10px' }}>ADDR:</span>
                                 <p className="mb-0 fw-bold fs-5 text-uppercase lh-sm">{office.address}</p>
                              </div>
                              <div className="d-flex align-items-center gap-4">
                                 <span className="fw-black tracking-widest opacity-50 font-monospace" style={{ fontSize: '10px' }}>UPLINK:</span>
                                 <p className="mb-0 fw-black fs-4 text-black">{office.email}</p>
                              </div>
                           </div>
                           <button className="btn btn-black text-white fw-black px-5 py-3 rounded-1 w-100" style={{ background: '#000', border: 'none' }}>
                              INITIATE SECURE HANDSHAKE
                           </button>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>
      </div>
   );
};

export default HomeView;
