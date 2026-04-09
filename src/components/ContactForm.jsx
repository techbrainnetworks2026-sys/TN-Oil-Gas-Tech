import React, { useState } from 'react';
import { PRODUCTS } from '../data/siteData';

const ContactForm = ({ isCompact = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    mobile: '',
    product: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleChange = (e) => {
     const { name, value } = e.target;
     setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', company: '', email: '', mobile: '', product: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="vstack gap-4 animate-up">
      <div className="row g-4">
        <div className="col-md-6">
            <label className="text-secondary small fw-black tracking-widest d-block mb-3 uppercase opacity-75">Operator_ID</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="FULL_NAME"
              className="form-control bg-black/20 border-white/10 text-white rounded-1 py-3 px-4 shadow-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-all font-monospace"
              style={{ background: 'rgba(0,0,0,0.3)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
            />
        </div>
        <div className="col-md-6">
            <label className="text-secondary small fw-black tracking-widest d-block mb-3 uppercase opacity-75">Corp_Entity</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
              placeholder="COMPANY_NAME"
              className="form-control bg-black/20 border-white/10 text-white rounded-1 py-3 px-4 shadow-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-all font-monospace"
              style={{ background: 'rgba(0,0,0,0.3)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
            />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
            <label className="text-secondary small fw-black tracking-widest d-block mb-3 uppercase opacity-75">Signal_Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="NODAL_ADDRESS@CORP.COM"
              className="form-control bg-black/20 border-white/10 text-white rounded-1 py-3 px-4 shadow-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-all font-monospace"
              style={{ background: 'rgba(0,0,0,0.3)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
            />
        </div>
        <div className="col-md-6">
            <label className="text-secondary small fw-black tracking-widest d-block mb-3 uppercase opacity-75">Phone_Freq</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
              placeholder="+XX-XXXX-XXXX"
              className="form-control bg-black/20 border-white/10 text-white rounded-1 py-3 px-4 shadow-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-all font-monospace"
              style={{ background: 'rgba(0,0,0,0.3)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
            />
        </div>
      </div>

      <div>
        <label className="text-secondary small fw-black tracking-widest d-block mb-3 uppercase opacity-75">Nodal_Selection</label>
        <select
          name="product"
          value={formData.product}
          onChange={handleChange}
          required
          className="form-select bg-black text-white border-white/10 rounded-1 py-3 px-4 shadow-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-all font-monospace"
          style={{ background: '#000', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <option value="" disabled>SELECT_SYSTEM_NODE</option>
          {PRODUCTS.map(p => (
            <option key={p.id} value={p.name}>{p.name.toUpperCase()}</option>
          ))}
        </select>
      </div>

      {!isCompact && (
        <div>
            <label className="text-secondary small fw-black tracking-widest d-block mb-3 uppercase opacity-75">Diagnostic_Notes</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="DESCRIBE_PROJECT_OR_SUPPORT_PAYLOAD"
              className="form-control bg-black/20 border-white/10 text-white rounded-1 py-3 px-4 shadow-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-all font-monospace"
              style={{ background: 'rgba(0,0,0,0.3)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', resize: 'none' }}
            ></textarea>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className={`btn btn-teal w-100 py-3 rounded-1 fw-black tracking-[4px] text-uppercase shadow-2xl transition-all ${
          status === 'sending' ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {status === 'sending' ? (
          <span className="d-flex align-items-center justify-content-center gap-3">
             <i className="fa-solid fa-circle-notch fa-spin"></i> TRANSMITTING...
          </span>
        ) : status === 'success' ? (
          <span className="d-flex align-items-center justify-content-center gap-3">
             <i className="fa-solid fa-check"></i> SIGNAL_ACQUIRED
          </span>
        ) : (
          'ESTABLISH NETWORK LINK'
        )}
      </button>

      {status === 'success' && (
        <div className="bg-teal/5 p-4 rounded-1 border border-teal/20 animate-up text-center">
          <p className="text-teal small fw-black tracking-widest uppercase mb-0 font-monospace">
             Technical payload received. Operational teams alerted.
          </p>
        </div>
      )}
    </form>
  );
};

export default ContactForm;
