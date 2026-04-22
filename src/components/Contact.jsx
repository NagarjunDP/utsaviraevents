import { useState, useRef, useEffect } from 'react';
import { MapPin, Phone, Mail, Instagram, Globe } from 'lucide-react';
import './Contact.css';

const eventTypes = ['Wedding','Corporate Event','Birthday Party','DJ Event','College Event','Private Party','VIP Experience','Custom Event'];
const guestCounts = ['Below 50','50–150','150–300','300–500','500+'];

export default function Contact() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const [form, setForm] = useState({ name:'', phone:'', email:'', type:'', date:'', guests:'', message:'' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = e => {
    e.preventDefault();
    setSending(true);
    const msg = encodeURIComponent(
      `Hi Utsavira Events! Booking enquiry:\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nEvent: ${form.type}\nDate: ${form.date}\nGuests: ${form.guests}\nMessage: ${form.message}`
    );
    setTimeout(() => {
      setSending(false); setSent(true);
      window.open(`https://wa.me/919535484148?text=${msg}`, '_blank');
    }, 900);
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__header">
          <p className="section-label section-label--center">Get In Touch</p>
          <h2 className="section-title section-title--center" id="contact-heading">
            Let's Create Something<br />Extraordinary Together
          </h2>
        </div>

        <div ref={ref} className={`contact__grid reveal ${vis ? 'revealed' : ''}`}>

          {/* LEFT — Contact Info */}
          <div className="contact__info">
            <div className="contact__info-inner">

              {[
                { Icon: MapPin,    label: 'Address',   val: '99, 4th Main, Ravindra Nagar,\nDasarahalli, Bangalore – 560057', href: null },
                { Icon: Phone,     label: 'Phone',     val: '+91 9535484148', href: 'tel:+919535484148' },
                { Icon: Mail,      label: 'Email',     val: 'utsaviraevents@gmail.com', href: 'mailto:utsaviraevents@gmail.com' },
                { Icon: Instagram, label: 'Instagram', val: '@utsaviraevents', href: 'https://www.instagram.com/utsaviraevents' },
                { Icon: Globe,     label: 'Coverage',  val: 'All over Karnataka', href: null },
              ].map(({ Icon, label, val, href }) => (
                <div key={label} className="cinfo-row">
                  <div className="cinfo-icon-wrap">
                    <Icon size={20} color="var(--gold-400)" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="cinfo-label">{label}</div>
                    {href
                      ? <a href={href} className="cinfo-val cinfo-val--link" target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{val}</a>
                      : <div className="cinfo-val">{val}</div>
                    }
                  </div>
                </div>
              ))}

              {/* Vertical separator */}
              <div className="contact__divider" aria-hidden="true" />
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="contact__form-area">
            {sent ? (
              <div className="contact__success">
                <div className="contact__success-icon">✨</div>
                <h3>Enquiry Sent!</h3>
                <p>Your details have been sent via WhatsApp. We'll get back to you within 2 hours!</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Send Another Enquiry</button>
              </div>
            ) : (
              <>
                <h3 className="form-heading">Book Your Free Consultation</h3>
                <form className="booking-form" onSubmit={onSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Full Name *</label>
                      <input id="name" name="name" type="text" className="form-input" placeholder="Your full name" required value={form.name} onChange={onChange} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">Phone *</label>
                      <input id="phone" name="phone" type="tel" className="form-input" placeholder="+91 XXXXXXXXXX" required value={form.phone} onChange={onChange} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input id="email" name="email" type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={onChange} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="type" className="form-label">Event Type *</label>
                      <select id="type" name="type" className="form-input" required value={form.type} onChange={onChange}>
                        <option value="">Select type</option>
                        {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="date" className="form-label">Approx. Event Date</label>
                      <input id="date" name="date" type="date" className="form-input" value={form.date} onChange={onChange} min={new Date().toISOString().split('T')[0]} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="guests" className="form-label">Guest Count</label>
                    <select id="guests" name="guests" className="form-input" value={form.guests} onChange={onChange}>
                      <option value="">Select range</option>
                      {guestCounts.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Tell us about your event</label>
                    <textarea id="message" name="message" rows="4" className="form-input" placeholder="Describe your dream event — theme, décor style, special requests..." value={form.message} onChange={onChange} />
                  </div>
                  <button type="submit" className="btn-primary form-submit" disabled={sending}>
                    {sending ? 'Sending…' : 'Book Free Consultation ✨'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
