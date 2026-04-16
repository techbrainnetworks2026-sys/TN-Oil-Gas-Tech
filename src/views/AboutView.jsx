import React from 'react';

const AboutView = ({ onNavigate }) => {
  const values = [
    {
      icon: 'fa-solid fa-eye',
      title: 'Vision',
      description: 'We aspire to be a global leader in technology innovation, setting new benchmarks for excellence. Our goal is to create a future where technology elevates the quality of life, fosters sustainability, and drives growth and collaboration on a global scale, shaping a smarter, more connected world.'
    },
    {
      icon: 'fa-solid fa-rocket',
      title: 'Mission',
      description: 'We are dedicated to empowering businesses and individuals globally with cutting-edge technology solutions that drive innovation, efficiency, and sustainability. Our commitment is to deliver reliable, scalable, and secure products across diverse industries, enabling our clients to excel in a rapidly evolving digital landscape.'
    },
    {
      icon: 'fa-solid fa-lightbulb',
      title: 'Passion',
      description: 'Our passion for research and development fuels our relentless pursuit of elegant solutions to complex challenges. Every product and service reflects our commitment to innovation and excellence. We push the boundaries of what\'s possible to inspire the future of technology and build a world where possibilities are limitless.'
    }
  ];

  const stats = [
    { number: '480+', label: 'Innovative Products' },
    { number: '24', label: 'Industries Served' },
    { number: '30', label: 'Countries Reached by 2027' },
    { number: '2027', label: 'Year of Global Expansion' }
  ];

  const team = [
    {
      name: 'Ramkumar Arunachalam',
      title: 'Founder of Techbrain Networks',
      bio: 'Visionary leader driving technological innovation across global markets'
    }
  ];

  return (
    <div className="bg-corporate-navy pt-5 overflow-hidden">
      {/* Hero Section */}
      <section className="vh-100 position-relative d-flex align-items-center justify-content-center text-center px-4" style={{ paddingTop: '100px' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 z-0 opacity-15" style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)'
        }}></div>
        
        <div className="container position-relative z-3">
          <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '13px' }}>
            <i className="fa-solid fa-info-circle me-2"></i> ABOUT US
          </span>
          <h1 className="display-1 text-white fw-black mb-4 tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 10vw, 5rem)', lineHeight: '1.1' }}>
            TECHBRAIN <span className="text-teal">NETWORKS</span>
          </h1>
          <p className="lead text-secondary opacity-75 mb-5 mx-auto" style={{ maxWidth: '800px', fontSize: '1.3rem' }}>
            A leading Software Product Development company specializing in AI, IoT, Big Data, Blockchain, Cloud Computing, Quantum Computing and Digital Marketing
          </p>
          <button 
            className="btn btn-teal px-5 py-3 fs-6 text-uppercase fw-bold"
            onClick={() => onNavigate('contact')}
          >
            <i className="fa-solid fa-envelope me-2"></i> Get In Touch
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 border-top border-bottom border-white/5">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, i) => (
              <div key={i} className="col-6 col-md-3 text-center">
                <div className="p-4">
                  <h3 className="display-4 text-teal fw-black mb-2" style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)' }}>
                    {stat.number}
                  </h3>
                  <p className="text-white fw-bold text-uppercase tracking-wide" style={{ fontSize: '12px' }}>
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #0d1117 0%, #1a1f24 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Our Core Values</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row g-4 mt-3">
            {values.map((value, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div 
                  className="card h-100 border-0 shadow-lg hover-lift"
                  style={{
                    background: 'linear-gradient(135deg, #1a1f24 0%, #252d35 100%)',
                    borderLeft: '4px solid var(--accent)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 140, 0, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
                  }}
                >
                  <div className="card-body p-5">
                    <div className="mb-4 text-teal" style={{ fontSize: '2.5rem' }}>
                      <i className={value.icon}></i>
                    </div>
                    <h4 className="card-title text-teal fw-black mb-3 text-uppercase tracking-widest" style={{ fontSize: '1.25rem' }}>
                      {value.title}
                    </h4>
                    <p className="card-text text-secondary" style={{ lineHeight: '1.8', fontSize: '0.95rem' }}>
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Description Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <div 
                className="rounded-2 overflow-hidden shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #1a1f24 0%, #252d35 100%)',
                  borderTop: '3px solid var(--accent)',
                  minHeight: '400px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1470" 
                  alt="Team Collaboration" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <h2 className="display-5 text-white fw-black mb-4">
                Revolutionizing Technology <span className="text-teal">Globally</span>
              </h2>
              <p className="text-secondary mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                We are revolutionizing the future of technology with 480 innovative products spanning 24 industries. Starting in 2027, our solutions will reach 30 countries, transforming industries and improving lives.
              </p>
              <p className="text-secondary mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                Our mission is to make advanced technology accessible to all, creating a global impact and shaping a brighter future. With a commitment to excellence and innovation, we're building solutions that matter.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <div className="badge-custom">
                  <i className="fa-solid fa-check-circle me-2"></i> AI & Machine Learning
                </div>
                <div className="badge-custom">
                  <i className="fa-solid fa-check-circle me-2"></i> Blockchain Solutions
                </div>
                <div className="badge-custom">
                  <i className="fa-solid fa-check-circle me-2"></i> Cloud Computing
                </div>
                <div className="badge-custom">
                  <i className="fa-solid fa-check-circle me-2"></i> IoT Integration
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #1a1f24 0%, #0d1117 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Leadership</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row mt-4">
            {team.map((member, i) => (
              <div key={i} className="col-lg-6 col-md-8 mx-auto">
                <div 
                  className="card border-0 shadow-lg hover-lift"
                  style={{
                    background: 'linear-gradient(135deg, #252d35 0%, #1a1f24 100%)',
                    borderTop: '3px solid var(--accent)'
                  }}
                >
                  <div className="card-body p-5 text-center">
                    <div 
                      className="mx-auto mb-4 rounded-circle"
                      style={{
                        width: '120px',
                        height: '120px',
                        background: 'linear-gradient(135deg, var(--accent), var(--accent-border))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem'
                      }}
                    >
                      <i className="fa-solid fa-user-tie text-white"></i>
                    </div>
                    <h4 className="card-title text-white fw-black mb-2 text-uppercase" style={{ fontSize: '1.3rem' }}>
                      {member.name}
                    </h4>
                    <p className="text-teal fw-bold mb-3 text-uppercase tracking-widest" style={{ fontSize: '12px' }}>
                      {member.title}
                    </p>
                    <p className="text-secondary" style={{ lineHeight: '1.8' }}>
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Why Choose Us</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row g-4 mt-3">
            {[
              {
                title: 'Industry Expertise',
                description: 'Specialized solutions across 24 industries with deep domain knowledge'
              },
              {
                title: 'Scalable Solutions',
                description: 'From small projects to enterprise-level implementations, we scale with you'
              },
              {
                title: 'Customized Approach',
                description: 'Every solution is tailored to your specific needs, budget, and scope'
              },
              {
                title: 'Global Reach',
                description: 'Expanding to 30 countries with local expertise and global standards'
              },
              {
                title: 'Innovation First',
                description: 'Cutting-edge technologies in AI, Blockchain, Cloud, and IoT'
              },
              {
                title: '24/7 Support',
                description: 'Dedicated support team ensuring your continuous success'
              }
            ].map((item, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <div 
                  className="text-center p-4"
                  style={{
                    background: 'rgba(255, 140, 0, 0.05)',
                    border: '1px solid rgba(255, 140, 0, 0.2)',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 140, 0, 0.1)';
                    e.currentTarget.style.borderColor = 'rgba(255, 140, 0, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 140, 0, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                  }}
                >
                  <div 
                    className="mb-3 mx-auto rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, var(--accent), var(--accent-border))',
                      fontSize: '1.5rem'
                    }}
                  >
                    <i className="fa-solid fa-star text-white"></i>
                  </div>
                  <h5 className="text-white fw-bold mb-2 text-uppercase" style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                    {item.title}
                  </h5>
                  <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, var(--accent) 0%, #ff8c00cc 100%)' }}>
        <div className="container text-center">
          <h2 className="display-4 text-white fw-black mb-3">Ready to Transform Your Business?</h2>
          <p className="lead text-white mb-5" style={{ opacity: '0.95', maxWidth: '700px', margin: '0 auto 2rem' }}>
            Let's discuss how our innovative solutions can help you achieve excellence and drive growth
          </p>
          <button 
            className="btn btn-light btn-lg px-5 fw-bold text-uppercase"
            onClick={() => onNavigate('contact')}
          >
            <i className="fa-solid fa-arrow-right me-2"></i> Get In Touch Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutView;
