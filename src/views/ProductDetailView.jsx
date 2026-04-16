import React, { useEffect } from 'react';
import ContactForm from '../components/ContactForm';

const ProductDetailView = ({ product, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) return null;

  return (
    <div className="bg-corporate-navy pt-10 min-h-screen animate-up">
      <div className="container py-5 mt-5 position-relative">
        {/* Navigation Breadcrumb & Back Button */}
        <div className="d-flex align-items-center justify-content-between mb-5 pb-4 border-bottom border-white/5">
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item"><a href="#" className="text-white text-decoration-none fw-bold small tracking-widest uppercase" onClick={(e) => { e.preventDefault(); onBack(); }} style={{ color: '#FFD700 !important' }}>← BACK TO PRODUCTS</a></li>
                    <li className="breadcrumb-item active text-secondary small tracking-widest uppercase" aria-current="page">PRODUCT DETAILS</li>
                </ol>
            </nav>
            <button 
              className="btn btn-sm px-4 py-2 text-uppercase fw-black tracking-widest" 
              onClick={onBack}
              style={{
                backgroundColor: '#FFD700',
                color: '#0d1117',
                border: '2px solid #FFA500',
                borderRadius: '4px',
                fontSize: '11px',
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease'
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
                <i className="fa-solid fa-arrow-left me-2"></i> HOME
            </button>
        </div>

        <div className="row g-5">
          {/* Profile Header */}
          <div className="col-lg-12 mb-5">
            <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-5 p-5 bg-slate-800 rounded-1 shadow-2xl border-start border-teal border-5 position-relative overflow-hidden">
                <div 
                  className="position-absolute top-50 start-50 translate-middle opacity-5 font-monospace display-1 select-none pointer-events-none text-nowrap w-100 text-center"
                  style={{ 
                    fontSize: 'min(15vw, 180px)', 
                    letterSpacing: '0.15em', 
                    zIndex: 0,
                    transform: 'translate(-50%, -50%) rotate(-2deg)'
                  }}
                >
                    {product.id.split('-').join(' - ').toUpperCase()}
                </div>
                <div className="flex-grow-1 position-relative z-1">
                    <span className="text-teal fw-black tracking-[5px] d-block mb-3" style={{ fontSize: '13px' }}>
                        <i className="fa-solid fa-microchip me-2"></i> SYSTEM_ID: {product.id.toUpperCase()}
                    </span>
                    <h1 className="display-4 text-white fw-black mb-4 tracking-tighter text-uppercase">{product.name}</h1>
                    <p className="text-secondary opacity-85 fs-5 mb-0 max-w-2xl leading-relaxed tracking-wide font-light">
                        {product.introduction}
                    </p>
                </div>
                <div className="display-1 d-none d-xl-block position-relative z-1 rounded-1 overflow-hidden shadow-2xl" style={{ width: '280px', height: '180px' }}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-100 h-100 object-fit-cover transition-all duration-700 hover:scale-110"
                      style={{ filter: 'brightness(0.9) contrast(1.1)' }}
                    />
                </div>
            </div>
          </div>

          <div className="col-lg-8">
            <section className="mb-5 pb-5">
              <div className="d-flex align-items-center gap-4 mb-4">
                <h2 className="h4 text-white fw-black tracking-widest text-uppercase mb-0">About</h2>
                <div className="flex-grow-1 h-[1px] bg-white/5"></div>
              </div>
              <div className="bg-slate-800 p-4 p-lg-5 rounded-1 border border-white/5 shadow-xl">
                <p className="text-secondary mb-0 fs-6" style={{ lineHeight: '1.8' }}>
                  {product.about || product.introduction}
                </p>
              </div>
            </section>

            {(product.goals || product.scope) && (
              <section className="mb-5 pb-5">
                <div className="row g-4">
                  {product.goals && (
                    <div className="col-md-6">
                      <div className="bg-slate-800 p-4 rounded-1 border-start border-teal border-4 h-100 shadow-xl">
                        <h3 className="h5 text-white fw-black mb-4 text-uppercase">Goals</h3>
                        <div className="vstack gap-3">
                          {product.goals.map((goal, i) => (
                            <div key={i} className="d-flex align-items-start gap-3">
                              <span className="text-teal fw-black">0{i + 1}</span>
                              <p className="text-secondary mb-0 small">{goal}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {product.scope && (
                    <div className="col-md-6">
                      <div className="bg-slate-900 p-4 rounded-1 border border-white/5 h-100 shadow-xl">
                        <h3 className="h5 text-white fw-black mb-4 text-uppercase">Scope</h3>
                        <div className="vstack gap-3">
                          {product.scope.map((item, i) => (
                            <div key={i} className="d-flex align-items-start gap-3">
                              <span className="text-teal fw-black">•</span>
                              <p className="text-secondary mb-0 small">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Features Detail */}
            {product.features && (
                <section className="mb-5 pb-5">
                    <div className="d-flex align-items-center gap-4 mb-5">
                        <h2 className="h4 text-white fw-black tracking-widest text-uppercase mb-0">Key Features</h2>
                        <div className="flex-grow-1 h-[1px] bg-white/5"></div>
                    </div>
                    <div className="vstack gap-4">
                        {product.features.map((f, i) => (
                            <div key={i} className="bg-slate-800 p-5 rounded-1 border-start border-teal border-4 shadow-xl hover-border-teal transition-all">
                                <h3 className="h5 text-white fw-black mb-3 text-uppercase tracking-tighter">{f.title}</h3>
                                <p className="text-secondary mb-0 fs-6 tracking-wide opacity-75">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Architecture Layers */}
            {product.layers && (
              <section className="mb-5 pb-5">
                 <div className="d-flex align-items-center gap-4 mb-5">
                    <h2 className="h4 text-white fw-black tracking-widest text-uppercase mb-0">Scope Architecture</h2>
                    <div className="flex-grow-1 h-[1px] bg-white/5"></div>
                 </div>
                 <div className="row g-4">
                    {product.layers.map((layer, i) => (
                        <div key={i} className="col-md-4">
                            <div className="bg-slate-900 p-4 rounded-1 border border-white/5 h-100 text-center hover:border-teal transition-all shadow-lg">
                                <div className="display-6 text-teal mb-3 fw-black">0{i+1}</div>
                                <h4 className="h6 text-white fw-black mb-3 text-uppercase">{layer.name}</h4>
                                <p className="small text-secondary mb-0 tracking-tight opacity-75">{layer.desc}</p>
                            </div>
                        </div>
                    ))}
                 </div>
              </section>
            )}

            {/* Roadmap */}
            {product.roadmap && (
              <section className="mb-5 pb-5">
                 <div className="d-flex align-items-center gap-4 mb-5 text-center">
                    <div className="flex-grow-1 h-[1px] bg-white/5"></div>
                    <h2 className="h4 text-white fw-black tracking-widest text-uppercase mb-0 px-4">Implementation Roadmap</h2>
                    <div className="flex-grow-1 h-[1px] bg-white/5"></div>
                 </div>
                 <div className="position-relative py-5">
                    <div className="position-absolute start-50 top-0 bottom-0 bg-teal opacity-10 d-none d-md-block" style={{ width: '2px', marginLeft: '-1px' }}></div>
                    <div className="vstack gap-5">
                        {product.roadmap.map((stage, i) => (
                            <div key={i} className={`row align-items-center g-4 ${i % 2 !== 0 ? 'flex-row-reverse' : ''}`}>
                                <div className="col-md-6">
                                    <div className={`p-4 bg-slate-800 rounded-1 shadow-2xl border border-white/5 ${i % 2 === 0 ? 'text-md-end' : 'text-md-start'}`}>
                                        <span className="text-teal fw-black tracking-widest d-block mb-3" style={{ fontSize: '11px' }}>{stage.phase}</span>
                                        <div className="vstack gap-3">
                                            {stage.items.map((item, ii) => (
                                                <div key={ii}>
                                                    <span className="text-white small fw-bold uppercase tracking-wider d-block">{item.title}</span>
                                                    <span className="text-secondary small opacity-60 font-monospace">{item.desc}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 d-none d-md-block"></div>
                            </div>
                        ))}
                    </div>
                 </div>
              </section>
            )}

            {product.futurePrediction && (
              <section className="mb-5 pb-2">
                <div className="d-flex align-items-center gap-4 mb-4">
                  <h2 className="h4 text-white fw-black tracking-widest text-uppercase mb-0">Next 50 Years Prediction</h2>
                  <div className="flex-grow-1 h-[1px] bg-white/5"></div>
                </div>
                <div className="row g-4">
                  {product.futurePrediction.map((item, i) => (
                    <div key={i} className="col-md-4">
                      <div className="bg-slate-900 p-4 rounded-1 border border-white/5 h-100 shadow-lg">
                        <span className="text-teal fw-black tracking-widest d-block mb-3" style={{ fontSize: '11px' }}>
                          {item.period}
                        </span>
                        <p className="text-secondary small mb-0" style={{ lineHeight: '1.7' }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
             <div className="sticky-top vstack gap-4" style={{ top: '120px' }}>
                {/* Benefits */}
                {product.benefits && (
                    <div className="card-corporate p-4 bg-slate-900 border-teal-subtle">
                        <h3 className="h6 text-teal fw-black tracking-widest mb-4 text-uppercase">Benefits</h3>
                        <div className="vstack gap-4">
                            {product.benefits.map((ben, i) => (
                                <div key={i} className="d-flex align-items-start gap-3">
                                    <div className="bg-teal/10 px-2 py-1 text-teal fw-black small border border-teal/20 rounded-1">+{i+1}</div>
                                    <div>
                                        <h4 className="small text-white fw-black mb-1 text-uppercase">{ben.title}</h4>
                                        <p className="mb-0 small text-secondary tracking-tight opacity-75">{ben.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Industries */}
                {product.industries && (
                    <div className="card-corporate p-4 bg-slate-800">
                        <h3 className="h6 text-white fw-black tracking-widest mb-4 text-uppercase">Sector Deployment</h3>
                        <div className="d-flex flex-wrap gap-2">
                            {product.industries.map((ind, i) => (
                                <span key={i} className="badge bg-black/40 text-teal border border-teal/20 px-3 py-2 small uppercase font-monospace">
                                    {ind}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {product.integrations && (
                    <div className="card-corporate p-4 bg-slate-900 border border-white/5">
                        <h3 className="h6 text-white fw-black tracking-widest mb-4 text-uppercase">Integrations</h3>
                        <div className="d-flex flex-wrap gap-2">
                            {product.integrations.map((integration, i) => (
                                <span key={i} className="badge bg-teal/10 text-teal border border-teal/20 px-3 py-2 small">
                                    {integration}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Secure Request */}
                <div className="card-corporate p-4 bg-slate-900 shadow-2xl border-teal border-top border-4">
                   <div className="text-center mb-5 pt-2">
                       <span className="text-teal fw-black tracking-widest d-block mb-2 uppercase" style={{ fontSize: '10px' }}>SECURE_UPLINK</span>
                       <h3 className="h5 text-white fw-black text-uppercase mb-4">Request Portfolio Handshake</h3>
                       <ContactForm isCompact={true} />
                   </div>
                </div>

                {/* Back to Home CTA */}
                <button 
                  className="btn w-100 py-3 text-uppercase fw-black tracking-widest rounded-1 transition-all"
                  onClick={onBack}
                  style={{
                    backgroundColor: '#FFD700',
                    color: '#0d1117',
                    border: '2px solid #FFA500',
                    fontSize: '12px',
                    letterSpacing: '0.05em'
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
                    <i className="fa-solid fa-arrow-left me-2"></i> BACK TO HOME
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailView;
