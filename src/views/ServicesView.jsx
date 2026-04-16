import React, { useState } from 'react';

const ServicesView = ({ onNavigate }) => {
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
    'Aerospace', 'Agriculture', 'Automotive', 'Chemical', 'Defence Technology',
    'Education', 'Energy & Utilities', 'Entertainment and Media', 'Finance',
    'Food Technology', 'Healthcare', 'Infrastructure', 'Logistics', 'Manufacturing',
    'Ocean Technology', 'Oil and Gas', 'Pharmaceutical', 'Retail', 'Sports',
    'Technology', 'Telecommunication', 'Textile', 'Transportation', 'Travel'
  ];

  const services = [
    'Software Development', 'Hardware Engineering', 'Product Design', 'Research & Development'
  ];

  const coreServices = [
    {
      title: 'Software Development',
      image: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=2070',
      description: 'Techbrain Networks offers a full range of software development services, specializing in creating innovative and customized solutions for businesses across multiple industries. We develop robust, scalable, and secure applications for web, mobile, and desktop platforms, ensuring they are tailored to meet the unique requirements of each client. With a focus on quality and efficiency, our team leverages the latest technologies to deliver high-performing software that drives growth and optimizes operations.'
    },
    {
      title: 'Hardware Engineering',
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=2070',
      description: 'Techbrain Networks offers expert hardware engineering services designed to bring innovative and reliable products to market. Our team specializes in end-to-end hardware development, from concept design and prototyping to testing and production. We work across industries, including aerospace, automotive, healthcare, and more, ensuring that our solutions meet stringent quality and safety standards.'
    },
    {
      title: 'Product Design',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=2070',
      description: 'Techbrain Networks delivers innovative product design services, transforming ideas into market-ready solutions. Our team excels in creating user-centric designs that balance functionality, aesthetics, and usability. We handle everything from concept development and prototyping to final production, ensuring each product meets industry standards and client expectations. With a focus on cutting-edge design technologies and techniques.'
    },
    {
      title: 'Research & Development',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070',
      description: 'Techbrain Networks offers comprehensive Research & Development (R&D) services, driving innovation and technological advancements for businesses. Our team specializes in exploring new technologies, developing prototypes, and conducting in-depth testing to turn ideas into viable products. We focus on solving complex challenges across industries such as aerospace, healthcare, and technology, ensuring our R&D efforts lead to breakthroughs that enhance efficiency and performance.'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '', companyName: '', email: '', mobileNo: '',
        industry: '', service: '', specialNote: '', address: ''
      });
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-corporate-navy pt-5 overflow-hidden">
      {/* Hero Section */}
      <section className="vh-100 position-relative d-flex align-items-center justify-content-center text-center px-4" style={{ paddingTop: '100px' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 z-0 opacity-15" style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)'
        }}></div>
        
        <div className="container position-relative z-3">
          <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '13px' }}>
            <i className="fa-solid fa-gears me-2"></i> OUR SERVICES
          </span>
          <h1 className="display-1 text-white fw-black mb-4 tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 10vw, 5rem)', lineHeight: '1.1' }}>
            DRIVING <span className="text-teal">INNOVATION</span>
          </h1>
          <p className="lead text-secondary opacity-75 mb-5 mx-auto" style={{ maxWidth: '800px', fontSize: '1.3rem' }}>
            We take pride in being an innovative organization where the digital revolution thrives and new advances are always on the horizon.
          </p>
          <button 
            className="btn btn-teal px-5 py-3 fs-6 text-uppercase fw-bold"
            onClick={() => document.getElementById('core-services').scrollIntoView({ behavior: 'smooth' })}
          >
            <i className="fa-solid fa-arrow-down me-2"></i> View Capabilities
          </button>
        </div>
      </section>

      {/* Services Content Section */}
      <section id="core-services" className="py-5">
        <div className="container">
          <div className="vstack gap-5 mt-5">
            {coreServices.map((svc, idx) => (
              <div key={idx} className={`row align-items-center g-5 py-5 ${idx % 2 !== 0 ? 'flex-row-reverse' : ''}`}>
                <div className="col-lg-6">
                  <div className="ps-lg-4">
                    <span className="text-teal fw-bold tracking-widest text-uppercase d-block mb-3" style={{ fontSize: '12px' }}>
                      SERVICE_NODE_{idx + 1}
                    </span>
                    <h2 className="display-5 text-white fw-black mb-4">{svc.title}</h2>
                    <div className="h-1 mb-4" style={{ width: '60px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
                    <p className="text-secondary mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                      {svc.description}
                    </p>
                    <button 
                      className="btn btn-outline-teal px-4 py-2 mt-2 text-uppercase fw-bold" 
                      style={{ fontSize: '12px' }}
                      onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                    >
                      Inquire About {svc.title}
                    </button>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="rounded-2 overflow-hidden shadow-2xl border border-white/10 hover-lift transition-all duration-500">
                    <img 
                      src={svc.image} 
                      alt={svc.title} 
                      className="w-100 h-100 object-fit-cover grayscale hover-grayscale-0 transition-grayscale duration-700" 
                      style={{ minHeight: '400px' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-5 bg-black/20">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-4 text-white fw-black mb-3">Industries We Serve</h2>
            <div className="h-1 mx-auto" style={{ width: '80px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', borderRadius: '2px' }}></div>
          </div>
          <div className="row g-3">
            {industries.map((industry, i) => (
              <div key={i} className="col-6 col-md-4 col-lg-3">
                <div className="bg-slate-800/50 p-3 rounded-1 border border-white/5 text-center hover-lift">
                  <span className="text-secondary small text-uppercase fw-bold tracking-wider">{industry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <h2 className="display-4 text-white fw-black mb-4">Get in touch with us!</h2>
              <p className="lead text-secondary mb-5">
                Whether you are in education, finance, transportation, retail or health care, we have a solution for you. We develop both large and small projects and our solutions are always tailored to your needs - both in terms of budget and scope.
              </p>
              
              <div className="row g-4 mb-5">
                <div className="col-md-6">
                  <div className="p-4 bg-slate-800/30 rounded-1 border-top border-teal border-3">
                    <h5 className="text-white mb-3 text-uppercase fw-black">India</h5>
                    <p className="text-secondary small mb-1">Thanjavur</p>
                    <p className="text-secondary small mb-0">6/12 Papa vaikal Street Ayyampettai<br/>Papanasam Thanjavur<br/>Tamilnadu India.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-4 bg-slate-800/30 rounded-1 border-top border-teal border-3">
                    <h5 className="text-white mb-3 text-uppercase fw-black">United Kingdom</h5>
                    <p className="text-secondary small mb-1">London</p>
                    <p className="text-secondary small mb-0">71-75 Shelton Street, Covent Garden,<br/>London, WC2H 9JQ, United Kingdom.</p>
                  </div>
                </div>
              </div>

              <div className="vstack gap-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="btn btn-teal rounded-circle p-0 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-secondary small mb-0 text-uppercase fw-bold">Contact Us</p>
                    <p className="text-white fw-bold mb-0">contact@techbrainnetworks.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card border-0 shadow-lg bg-slate-800/40 p-4 p-md-5 rounded-1 border-top border-teal border-3">
                {formSubmitted ? (
                  <div className="text-center py-5">
                    <i className="fa-solid fa-circle-check text-teal display-1 mb-4"></i>
                    <h3 className="text-white fw-black">Message Sent!</h3>
                    <p className="text-secondary">We will get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Name *</label>
                      <input type="text" name="name" className="form-control bg-black/30 border-white/10 text-white" required value={formData.name} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Company Name *</label>
                      <input type="text" name="companyName" className="form-control bg-black/30 border-white/10 text-white" required value={formData.companyName} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Email Address *</label>
                      <input type="email" name="email" className="form-control bg-black/30 border-white/10 text-white" required value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Mobile No *</label>
                      <input type="tel" name="mobileNo" className="form-control bg-black/30 border-white/10 text-white" required value={formData.mobileNo} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Industries</label>
                      <select name="industry" className="form-select bg-black/30 border-white/10 text-white" value={formData.industry} onChange={handleChange}>
                        <option value="">Select Industry</option>
                        {industries.map((ind, i) => <option key={i} value={ind}>{ind}</option>)}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Choose the service</label>
                      <select name="service" className="form-select bg-black/30 border-white/10 text-white" value={formData.service} onChange={handleChange}>
                        <option value="">Select Service</option>
                        {services.map((svc, i) => <option key={i} value={svc}>{svc}</option>)}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Special Note</label>
                      <textarea name="specialNote" className="form-control bg-black/30 border-white/10 text-white" rows="3" value={formData.specialNote} onChange={handleChange}></textarea>
                    </div>
                    <div className="col-12">
                      <label className="form-label text-white small fw-bold text-uppercase opacity-75">Address</label>
                      <input type="text" name="address" className="form-control bg-black/30 border-white/10 text-white" value={formData.address} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-teal w-100 py-3 fw-bold text-uppercase">Establish Connection</button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesView;
