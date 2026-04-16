import React, { useState } from 'react';

const ContactView = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    email: '',
    mobileNo: '',
    industry: '',
    service: '',
    specialNote: '',
    address: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const industries = [
    'Aerospace',
    'Agriculture',
    'Automotive',
    'Chemical',
    'Defence Technology',
    'Education',
    'Energy & Utilities',
    'Entertainment and Media',
    'Finance',
    'Food Technology',
    'Healthcare',
    'Infrastructure',
    'Logistics',
    'Manufacturing',
    'Ocean Technology',
    'Oil and Gas',
    'Pharmaceutical',
    'Retail',
    'Sports',
    'Technology',
    'Telecommunication',
    'Textile',
    'Transportation',
    'Travel'
  ];

  const services = [
    'Software Development',
    'Hardware Engineering',
    'Product Design',
    'Research & Development'
  ];

  const offices = [
    {
      country: 'India',
      city: 'Thanjavur',
      address: '6/12 Papa Vaikal Street, Ayyampettai Post',
      details: 'Papanasam Taluk, Thanjavur 614201, Tamil Nadu, India',
      icon: 'fa-solid fa-location-dot',
      color: '#FF8C00'
    },
    {
      country: 'United Kingdom',
      city: 'London',
      address: '71-75 Shelton Street, Covent Garden',
      details: 'London, WC2H 9JQ, United Kingdom',
      icon: 'fa-solid fa-location-dot',
      color: '#06B6D4'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        companyName: '',
        email: '',
        mobileNo: '',
        industry: '',
        service: '',
        specialNote: '',
        address: ''
      });
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-corporate-navy pt-5 overflow-hidden">
      {/* Hero Section */}
      <section className="vh-100 position-relative d-flex align-items-center justify-content-center text-center px-4" style={{ paddingTop: '100px' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 z-0 opacity-15" style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1423666639041-f56000c27a7a?auto=format&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)'
        }}></div>
        
        <div className="container position-relative z-3">
          <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '13px' }}>
            <i className="fa-solid fa-envelope me-2"></i> GET IN TOUCH
          </span>
          <h1 className="display-1 text-white fw-black mb-4 tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 10vw, 5rem)', lineHeight: '1.1' }}>
            Let's Work <span className="text-teal">TOGETHER</span>
          </h1>
          <p className="lead text-secondary opacity-75 mb-5 mx-auto" style={{ maxWidth: '800px', fontSize: '1.3rem' }}>
            Your all-in-one stop for digital products. We offer both digital and physical solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Our Offices</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row g-4 mt-3">
            {offices.map((office, i) => (
              <div key={i} className="col-lg-6">
                <div
                  className="card h-100 border-0 shadow-lg office-card"
                  style={{
                    background: 'linear-gradient(135deg, #1a1f24 0%, #252d35 100%)',
                    borderLeft: `4px solid ${office.color}`,
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.boxShadow = `0 20px 40px rgba(${office.color === '#FF8C00' ? '255, 140, 0' : '6, 182, 212'}, 0.2)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
                  }}
                >
                  <div className="card-body p-5">
                    <div className="mb-4 text-teal" style={{ fontSize: '2.5rem' }}>
                      <i className={office.icon} style={{ color: office.color }}></i>
                    </div>
                    <h4 className="card-title text-white fw-black mb-2" style={{ fontSize: '1.5rem' }}>
                      {office.country}
                    </h4>
                    <p className="text-teal fw-bold text-uppercase tracking-widest mb-3" style={{ fontSize: '12px' }}>
                      {office.city}
                    </p>
                    <div className="mb-4">
                      <p className="text-secondary mb-2" style={{ lineHeight: '1.8' }}>
                        <i className="fa-solid fa-map-pin me-2" style={{ color: office.color }}></i>
                        {office.address}
                      </p>
                      <p className="text-secondary" style={{ lineHeight: '1.8' }}>
                        {office.details}
                      </p>
                    </div>
                    <hr style={{ borderColor: 'rgba(255, 140, 0, 0.1)' }} />
                    <div className="mt-4">
                      <p className="text-secondary mb-2">
                        <i className="fa-solid fa-phone me-2" style={{ color: office.color }}></i>
                        <a href="tel:+918754906714" style={{ color: '#e6edf3', textDecoration: 'none' }}>
                          +91 8754906714
                        </a>
                      </p>
                      <p className="text-secondary">
                        <i className="fa-solid fa-envelope me-2" style={{ color: office.color }}></i>
                        <a href="mailto:contact@techbrainnetworks.com" style={{ color: '#e6edf3', textDecoration: 'none' }}>
                          contact@techbrainnetworks.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #0d1117 0%, #1a1f24 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Send Us a Message</h2>
            <p className="lead text-secondary" style={{ maxWidth: '700px', margin: '0 auto' }}>
              Whether you are in education, finance, transportation, retail or healthcare, we have a solution for you. We develop both large and small projects tailored to your needs.
            </p>
            <div className="h-1 mx-auto mt-4" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row mt-5">
            <div className="col-lg-8 mx-auto">
              <div
                className="card border-0 shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #1a1f24 0%, #252d35 100%)',
                  borderTop: '3px solid var(--accent)'
                }}
              >
                <div className="card-body p-5">
                  {formSubmitted ? (
                    <div className="text-center py-5">
                      <div className="mb-4" style={{ fontSize: '4rem', color: '#06b6d4' }}>
                        <i className="fa-solid fa-check-circle"></i>
                      </div>
                      <h4 className="text-white fw-bold mb-3">Thank You!</h4>
                      <p className="text-secondary mb-0">
                        We've received your inquiry. Our team will get back to you shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="row g-4">
                        {/* Name */}
                        <div className="col-md-6">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Full Name *
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: '#e6edf3',
                              padding: '12px 16px',
                              borderRadius: '6px'
                            }}
                            placeholder="Your Name"
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          />
                        </div>

                        {/* Company Name */}
                        <div className="col-md-6">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Company Name *
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: '#e6edf3',
                              padding: '12px 16px',
                              borderRadius: '6px'
                            }}
                            placeholder="Your Company"
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          />
                        </div>

                        {/* Email */}
                        <div className="col-md-6">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Email Address *
                          </label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: '#e6edf3',
                              padding: '12px 16px',
                              borderRadius: '6px'
                            }}
                            placeholder="your@email.com"
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          />
                        </div>

                        {/* Mobile No */}
                        <div className="col-md-6">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Mobile No *
                          </label>
                          <input
                            type="tel"
                            className="form-control"
                            name="mobileNo"
                            value={formData.mobileNo}
                            onChange={handleChange}
                            required
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: '#e6edf3',
                              padding: '12px 16px',
                              borderRadius: '6px'
                            }}
                            placeholder="+91 00000 00000"
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          />
                        </div>

                        {/* Industry */}
                        <div className="col-md-6">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Industry *
                          </label>
                          <select
                            className="form-select"
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            required
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: formData.industry ? '#e6edf3' : '#999',
                              padding: '12px 16px',
                              borderRadius: '6px',
                              cursor: 'pointer'
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          >
                            <option value="">Select an Industry</option>
                            {industries.map((industry, i) => (
                              <option key={i} value={industry}>{industry}</option>
                            ))}
                          </select>
                        </div>

                        {/* Service */}
                        <div className="col-md-6">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Service *
                          </label>
                          <select
                            className="form-select"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: formData.service ? '#e6edf3' : '#999',
                              padding: '12px 16px',
                              borderRadius: '6px',
                              cursor: 'pointer'
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          >
                            <option value="">Choose a Service</option>
                            {services.map((service, i) => (
                              <option key={i} value={service}>{service}</option>
                            ))}
                          </select>
                        </div>

                        {/* Address */}
                        <div className="col-12">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Address
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: '#e6edf3',
                              padding: '12px 16px',
                              borderRadius: '6px'
                            }}
                            placeholder="Your Address"
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          />
                        </div>

                        {/* Special Note */}
                        <div className="col-12">
                          <label className="form-label text-white fw-bold text-uppercase tracking-widest mb-2" style={{ fontSize: '12px' }}>
                            Special Note / Message
                          </label>
                          <textarea
                            className="form-control"
                            name="specialNote"
                            value={formData.specialNote}
                            onChange={handleChange}
                            rows="5"
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 140, 0, 0.2)',
                              color: '#e6edf3',
                              padding: '12px 16px',
                              borderRadius: '6px',
                              resize: 'vertical',
                              fontFamily: 'inherit'
                            }}
                            placeholder="Tell us more about your project or inquiry..."
                            onFocus={(e) => {
                              e.target.style.borderColor = '#ff8c00';
                              e.target.style.background = 'rgba(255, 140, 0, 0.05)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255, 140, 0, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            }}
                          ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="col-12">
                          <button
                            type="submit"
                            className="btn btn-teal w-100 fw-bold text-uppercase py-3"
                            style={{ fontSize: '12px', letterSpacing: '0.05em' }}
                          >
                            <i className="fa-solid fa-paper-plane me-2"></i> Send Message
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Why Partner With Us?</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>

          <div className="row g-4 mt-3">
            {[
              {
                title: 'Customized Solutions',
                description: 'Solutions tailored to your specific needs, budget and scope'
              },
              {
                title: 'Industry Expertise',
                description: 'Deep knowledge across 24+ industries including Oil & Gas, Healthcare, Finance'
              },
              {
                title: 'Global Presence',
                description: 'Operating from India and UK with reach to 30+ countries'
              },
              {
                title: 'End-to-End Services',
                description: 'From concept to deployment - software, hardware, design and R&D'
              },
              {
                title: 'Quick Turnaround',
                description: 'Efficient project delivery without compromising on quality'
              },
              {
                title: 'Dedicated Support',
                description: '24/7 support team ready to assist you throughout your journey'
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
                      background: 'linear-gradient(135deg, var(--accent), var(--accent-border))'
                    }}
                  >
                    <i className="fa-solid fa-check text-white" style={{ fontSize: '1.5rem' }}></i>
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
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #1a1f24 0%, #0d1117 100%)' }}>
        <div className="container text-center">
          <h2 className="display-5 text-white fw-black mb-3">Ready to Transform Your Business?</h2>
          <p className="lead text-secondary mb-4">
            Let's discuss your project and find the perfect solution
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <a href="tel:+918754906714" className="btn btn-teal px-5 py-3 fw-bold text-uppercase">
              <i className="fa-solid fa-phone me-2"></i> Call Us
            </a>
            <a href="mailto:contact@techbrainnetworks.com" className="btn btn-outline btn-light px-5 py-3 fw-bold text-uppercase">
              <i className="fa-solid fa-envelope me-2"></i> Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactView;
