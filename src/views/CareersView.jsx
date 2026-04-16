import React, { useState } from 'react';

const CareersView = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const positions = [
    {
      id: 1,
      title: 'Android Developer',
      category: 'software',
      icon: 'fa-brands fa-android',
      skills: ['Java', 'Kotlin'],
      type: 'Full-time',
      level: 'Mid-Level'
    },
    {
      id: 2,
      title: 'iOS Developer',
      category: 'software',
      icon: 'fa-brands fa-apple',
      skills: ['Swift'],
      type: 'Full-time',
      level: 'Mid-Level'
    },
    {
      id: 3,
      title: 'MERN-stack Developer',
      category: 'software',
      icon: 'fa-brands fa-react',
      skills: ['ReactJs', 'NodeJs', 'MongoDB', 'ExpressJs'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 4,
      title: 'MEAN-stack Developer',
      category: 'software',
      icon: 'fa-brands fa-angular',
      skills: ['AngularJs', 'NodeJs', 'MongoDB', 'ExpressJs'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 5,
      title: 'FARM-stack Developer',
      category: 'software',
      icon: 'fa-solid fa-seedling',
      skills: ['FastAPI', 'ReactJs', 'MongoDB'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 6,
      title: 'Machine Learning Engineer',
      category: 'software',
      icon: 'fa-solid fa-brain',
      skills: ['Python', 'Keras', 'Opencv', 'Scikit', 'Tensorflow'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 7,
      title: 'Software Tester',
      category: 'software',
      icon: 'fa-solid fa-vial',
      skills: ['Automation Testing', 'Manual Testing'],
      type: 'Full-time',
      level: 'Entry-Level'
    },
    {
      id: 8,
      title: 'CAD/CAM Designer',
      category: 'hardware',
      icon: 'fa-solid fa-desktop',
      skills: ['Solidworks'],
      type: 'Full-time',
      level: 'Mid-Level'
    },
    {
      id: 9,
      title: 'FPGA Engineer',
      category: 'hardware',
      icon: 'fa-solid fa-bolt',
      skills: ['VHDL', 'Modelsim', 'Xilinx Vivado'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 10,
      title: 'VLSI Design Engineer',
      category: 'hardware',
      icon: 'fa-solid fa-plug',
      skills: ['RTL Design', 'Verilog', 'Synthesis'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 11,
      title: 'Verification Engineer',
      category: 'hardware',
      icon: 'fa-solid fa-check-double',
      skills: ['SystemVerilog', 'UVM', 'Functional Coverage'],
      type: 'Full-time',
      level: 'Mid-Level'
    },
    {
      id: 12,
      title: 'DFT (Design for Test) Engineer',
      category: 'hardware',
      icon: 'fa-solid fa-microchip',
      skills: ['DFT Methodologies', 'ATPG', 'JTAG'],
      type: 'Full-time',
      level: 'Mid-Level'
    },
    {
      id: 13,
      title: 'Physical Design Engineer',
      category: 'hardware',
      icon: 'fa-solid fa-draw-polygon',
      skills: ['RTL-to-GDSII', 'Place and Route', 'Timing Closure'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 14,
      title: 'Hardware Design & Testing',
      category: 'hardware',
      icon: 'fa-solid fa-tools',
      skills: ['C', 'Embedded C', 'RTOS', 'Kicad'],
      type: 'Full-time',
      level: 'Mid-Level'
    },
    {
      id: 15,
      title: 'Robotics Engineer',
      category: 'hardware',
      icon: 'fa-solid fa-robot',
      skills: ['C++', 'Python', 'ROS'],
      type: 'Full-time',
      level: 'Senior'
    },
    {
      id: 16,
      title: 'UX/UI Designer',
      category: 'design',
      icon: 'fa-solid fa-palette',
      skills: ['Framer', 'Figma', 'Adobe XD', 'Sketch'],
      type: 'Full-time',
      level: 'Mid-Level'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Positions', count: positions.length },
    { id: 'software', label: 'Software Development', count: positions.filter(p => p.category === 'software').length },
    { id: 'hardware', label: 'Hardware & Embedded', count: positions.filter(p => p.category === 'hardware').length },
    { id: 'design', label: 'Design', count: positions.filter(p => p.category === 'design').length }
  ];

  const benefits = [
    {
      icon: 'fa-solid fa-money-bill-wave',
      title: 'Competitive Salary',
      description: 'Industry-leading compensation packages'
    },
    {
      icon: 'fa-solid fa-hand-holding-medical',
      title: 'Health Benefits',
      description: 'Comprehensive health & wellness coverage'
    },
    {
      icon: 'fa-solid fa-graduation-cap',
      title: 'Learning & Development',
      description: 'Continuous training and skill development'
    },
    {
      icon: 'fa-solid fa-globe',
      title: 'Global Opportunities',
      description: 'Work with teams across 30+ countries'
    },
    {
      icon: 'fa-solid fa-clock',
      title: 'Flexible Work',
      description: 'Remote and flexible working arrangements'
    },
    {
      icon: 'fa-solid fa-bullseye',
      title: 'Career Growth',
      description: 'Clear paths for advancement and promotion'
    }
  ];

  const filteredPositions = selectedCategory === 'all' 
    ? positions 
    : positions.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-corporate-navy pt-5 overflow-hidden">
      {/* Hero Section */}
      <section className="vh-100 position-relative d-flex align-items-center justify-content-center text-center px-4" style={{ paddingTop: '100px' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 z-0 opacity-15" style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)'
        }}></div>
        
        <div className="container position-relative z-3">
          <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '13px' }}>
            <i className="fa-solid fa-briefcase me-2"></i> JOIN OUR TEAM
          </span>
          <h1 className="display-1 text-white fw-black mb-4 tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 10vw, 5rem)', lineHeight: '1.1' }}>
            Build the <span className="text-teal">FUTURE</span> <br /> with Us
          </h1>
          <p className="lead text-secondary opacity-75 mb-5 mx-auto" style={{ maxWidth: '800px', fontSize: '1.3rem' }}>
            We're looking for talented professionals to join our innovative team across Software, Hardware, and Design disciplines
          </p>
          <button 
            className="btn btn-teal px-5 py-3 fs-6 text-uppercase fw-bold"
            onClick={() => document.querySelector('.careers-section').scrollIntoView({ behavior: 'smooth' })}
          >
            <i className="fa-solid fa-arrow-down me-2"></i> Explore Positions
          </button>
        </div>
      </section>

      {/* Career Stats */}
      <section className="py-5 border-top border-bottom border-white/5">
        <div className="container">
          <div className="row g-4">
            {[
              { number: '50+', label: 'Open Positions' },
              { number: '500+', label: 'Team Members' },
              { number: '30+', label: 'Countries' },
              { number: '24', label: 'Industries Served' }
            ].map((stat, i) => (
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

      {/* Benefits Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #0d1117 0%, #1a1f24 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Why Join Techbrain Networks?</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row g-4 mt-3">
            {benefits.map((benefit, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <div 
                  className="card h-100 border-0 shadow-lg hover-lift"
                  style={{
                    background: 'linear-gradient(135deg, #1a1f24 0%, #252d35 100%)',
                    borderLeft: '4px solid var(--accent)',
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
                  <div className="card-body p-4">
                    <div className="mb-3 text-teal" style={{ fontSize: '2.5rem' }}>
                      <i className={benefit.icon}></i>
                    </div>
                    <h4 className="card-title text-white fw-bold mb-2" style={{ fontSize: '1.1rem' }}>
                      {benefit.title}
                    </h4>
                    <p className="card-text text-secondary" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="careers-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Open Positions</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          {/* Category Filter */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className="btn fw-bold text-uppercase tracking-wider"
                style={{
                  fontSize: '12px',
                  padding: '10px 20px',
                  borderRadius: '6px',
                  border: selectedCategory === cat.id ? 'none' : '1px solid rgba(255, 140, 0, 0.3)',
                  backgroundColor: selectedCategory === cat.id ? '#ff8c00' : 'transparent',
                  color: selectedCategory === cat.id ? '#0d1117' : '#e6edf3',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  minWidth: '120px',
                  whiteSpace: 'nowrap'
                }}
                onClick={() => setSelectedCategory(cat.id)}
                onMouseEnter={(e) => {
                  if (selectedCategory !== cat.id) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 140, 0, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(255, 140, 0, 0.5)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== cat.id) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(255, 140, 0, 0.3)';
                  }
                }}
              >
                {cat.label} <span style={{ marginLeft: '8px', opacity: '0.7' }}>({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Job Listings */}
          <div className="row g-4">
            {filteredPositions.map((position) => (
              <div key={position.id} className="col-lg-6">
                <div
                  className="card h-100 border-0 shadow-lg job-card"
                  style={{
                    background: 'linear-gradient(135deg, #1a1f24 0%, #252d35 100%)',
                    borderTop: '3px solid var(--accent)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 140, 0, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
                  }}
                >
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start justify-content-between mb-3">
                      <div>
                        <div className="text-teal" style={{ fontSize: '1.75rem' }}>
                          <i className={position.icon}></i>
                        </div>
                      </div>
                      <div>
                        <span className="badge" style={{
                          backgroundColor: 'rgba(255, 140, 0, 0.2)',
                          color: '#ffb347',
                          border: '1px solid rgba(255, 140, 0, 0.5)',
                          fontSize: '10px',
                          marginRight: '8px'
                        }}>
                          {position.level}
                        </span>
                        <span className="badge" style={{
                          backgroundColor: 'rgba(6, 182, 212, 0.2)',
                          color: '#06b6d4',
                          border: '1px solid rgba(6, 182, 212, 0.5)',
                          fontSize: '10px'
                        }}>
                          {position.type}
                        </span>
                      </div>
                    </div>

                    <h5 className="card-title text-white fw-bold mb-3" style={{ fontSize: '1.25rem' }}>
                      {position.title}
                    </h5>

                    <div className="mb-4">
                      <p className="text-secondary text-uppercase fw-bold tracking-widest" style={{ fontSize: '10px', marginBottom: '10px' }}>
                        Required Skills
                      </p>
                      <div className="d-flex flex-wrap gap-2">
                        {position.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="badge"
                            style={{
                              backgroundColor: 'rgba(6, 182, 212, 0.15)',
                              color: '#06b6d4',
                              border: '1px solid rgba(6, 182, 212, 0.3)',
                              fontSize: '11px',
                              padding: '6px 12px',
                              fontWeight: '600'
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      className="btn btn-sm fw-bold text-uppercase w-100"
                      style={{
                        fontSize: '12px',
                        backgroundColor: 'transparent',
                        color: '#06b6d4',
                        border: '1px solid #06b6d4',
                        transition: 'all 0.3s ease',
                        letterSpacing: '0.05em'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#06b6d4';
                        e.currentTarget.style.color = '#0d1117';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#06b6d4';
                      }}
                      onClick={() => onNavigate('contact')}
                    >
                      <i className="fa-solid fa-arrow-right me-2"></i> Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredPositions.length === 0 && (
            <div className="text-center py-5">
              <p className="text-secondary" style={{ fontSize: '1.1rem' }}>
                No positions found in this category. Please check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Application Process */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #1a1f24 0%, #0d1117 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Application Process</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row g-4 mt-3">
            {[
              {
                step: '01',
                title: 'Apply',
                description: 'Submit your application with your resume and portfolio'
              },
              {
                step: '02',
                title: 'Interview',
                description: 'Initial screening call with our HR team'
              },
              {
                step: '03',
                title: 'Technical Assessment',
                description: 'Showcase your technical skills and expertise'
              },
              {
                step: '04',
                title: 'Final Round',
                description: 'Meet with team leads and discuss opportunities'
              }
            ].map((item, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="text-center">
                  <div
                    className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: '70px',
                      height: '70px',
                      background: 'linear-gradient(135deg, var(--accent), var(--accent-border))',
                      fontSize: '1.75rem',
                      fontWeight: 'bold',
                      color: 'white'
                    }}
                  >
                    {item.step}
                  </div>
                  <h5 className="text-white fw-bold mb-2 text-uppercase" style={{ fontSize: '1rem' }}>
                    {item.title}
                  </h5>
                  <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {item.description}
                  </p>
                </div>
                {i < 3 && (
                  <div className="text-center mt-3" style={{ color: 'rgba(255, 140, 0, 0.3)' }}>
                    <i className="fa-solid fa-arrow-down fa-2x"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, var(--accent) 0%, #ff8c00cc 100%)' }}>
        <div className="container text-center">
          <h2 className="display-4 text-white fw-black mb-3">Ready to Start Your Journey?</h2>
          <p className="lead text-white mb-5" style={{ opacity: '0.95', maxWidth: '700px', margin: '0 auto 2rem' }}>
            Don't see a position that fits? Send us your resume and let's explore opportunities together
          </p>
          <button 
            className="btn btn-light btn-lg px-5 fw-bold text-uppercase"
            onClick={() => onNavigate('contact')}
          >
            <i className="fa-solid fa-envelope me-2"></i> Get In Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default CareersView;
