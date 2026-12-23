import { useState } from 'react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import './Dashboard/Dashboard.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <main className="page-offset container" style={{ paddingBottom: 70 }}>
      <div className="our-service-heading" style={{ marginTop: 10 }}>
        <h1>
          Contact <span>Us</span>
        </h1>
        <p className="services-subtitle">
          Have a styling question or planning an event? Our team responds within 24 hours.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 28,
        }}
      >
        <div className="panel-card" style={{ marginBottom: 0 }}>
          <h3 style={{ marginBottom: 16 }}>Send Us a Message</h3>
          {submitted && (
            <div className="alert alert-success">
              Thank you for reaching out! Our concierge will contact you shortly.
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <Input
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Input
              label="Message"
              name="message"
              as="textarea"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <Button type="submit" variant="primary" size="lg" fullWidth>
              Send Message
            </Button>
          </form>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {[
            { icon: 'fa-solid fa-location-dot', title: 'Studio', info: '14 Rose Avenue, Bandra West, Mumbai' },
            { icon: 'fa-solid fa-phone', title: 'Call Us', info: '+91 98765 43210' },
            { icon: 'fa-solid fa-envelope', title: 'Email', info: 'hello@luxeaura.in' },
            { icon: 'fa-regular fa-clock', title: 'Hours', info: 'Mon – Sun: 10 AM – 8 PM' },
          ].map((card) => (
            <div
              key={card.title}
              className="panel-card"
              style={{ textAlign: 'center', marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}
            >
              <i className={card.icon} style={{ fontSize: 30, color: '#ff3366' }} />
              <h4>{card.title}</h4>
              <p style={{ fontSize: 13, color: '#555' }}>{card.info}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Contact;
