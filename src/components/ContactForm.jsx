import { useState } from 'react';

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycby42oUmEmGyJYJ69JOQYH57X0tqMMugwvXho5eFTtBiFbkZ_AJOp6pi1H05-GwauiIT/exec';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusNote, setStatusNote] = useState('');

  function validate() {
    const next = {};
    if (!name.trim()) next.name = 'Please tell me your name.';
    if (!email.trim()) {
      next.email = 'Please add your email address.';
    } else if (!EMAIL_RE.test(email.trim())) {
      next.email = 'That email address doesn\u2019t look quite right.';
    }
    if (!subject.trim()) next.subject = 'Please add a subject.';
    if (!message.trim()) next.message = 'Please add a few words about what you\u2019d like to discuss.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // Spam trap: silently ignore bot submissions.
    if (honeypot) return;
    setStatusNote('');
    if (!validate()) {
      setStatus('idle');
      return;
    }
    setStatus('sending');
    const consolidatedMessage = `[NAME]: ${name.trim()}\n[SUBJECT]: ${subject.trim()}\n\n[MESSAGE]:\n${message.trim()}`;
    try {
      const res = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: consolidatedMessage,
        }),
      });
      let ok = false;
      try {
        const result = await res.json();
        ok = res.ok && result && result.status === 'success';
      } catch {
        ok = false;
      }
      if (ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setErrors({});
      } else {
        setStatus('error');
        setStatusNote('Something went wrong while sending your message.');
      }
    } catch {
      setStatus('error');
      setStatusNote('The message couldn\u2019t be sent. Please check your connection and try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-confirm" role="status">
        <p className="form-confirm-title">Thank you — your message is on its way.</p>
        <p className="form-confirm-note">
          I&rsquo;ll get back to you as soon as I can. If you&rsquo;d rather write directly, you can
          always reach me at{' '}
          <a href="mailto:hello@onsinsights.com">hello@onsinsights.com</a>.
        </p>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div
        className="hp-field"
        aria-hidden="true"
      >
        <label>
          Company website
          <input
            type="text"
            name="company_website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'cf-name-error' : undefined}
          required
        />
        {errors.name && (
          <p id="cf-name-error" className="field-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'cf-email-error' : undefined}
          required
        />
        {errors.email && (
          <p id="cf-email-error" className="field-error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-subject">Subject</label>
        <input
          id="cf-subject"
          name="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={errors.subject ? 'true' : undefined}
          aria-describedby={errors.subject ? 'cf-subject-error' : undefined}
          required
        />
        {errors.subject && (
          <p id="cf-subject-error" className="field-error" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows="5"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          required
        />
        {errors.message && (
          <p id="cf-message-error" className="field-error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p className="form-error" role="alert">
          {statusNote} Or write to me directly at{' '}
          <a href="mailto:hello@onsinsights.com">hello@onsinsights.com</a>.
        </p>
      )}

      <button type="submit" className="form-submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
