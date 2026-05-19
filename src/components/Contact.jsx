import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clipboard,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageSquareText,
  Send,
  Sparkles,
} from 'lucide-react';
import Section from './Section';
import { socialLinks } from '../data/portfolio';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const minMessageLength = 20;

const contactCards = [
  {
    label: 'Email',
    value: socialLinks.email,
    href: `mailto:${socialLinks.email}`,
    icon: Mail,
    accent: 'from-cyan-300 to-blue-500',
  },
  {
    label: 'LinkedIn',
    value: 'shruti-kondabathula',
    href: socialLinks.linkedin,
    icon: Linkedin,
    accent: 'from-sky-300 to-cyan-500',
  },
  {
    label: 'GitHub',
    value: 'KShruti772',
    href: socialLinks.github,
    icon: Github,
    accent: 'from-violet-300 to-fuchsia-500',
  },
  {
    label: 'Instagram',
    value: '_shrutii.019',
    href: socialLinks.instagram,
    icon: Instagram,
    accent: 'from-pink-300 to-violet-500',
  },
];

function validateForm(values) {
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name || !email || !subject || !message) {
    return 'Please fill in every field before sending.';
  }

  if (!emailPattern.test(email)) {
    return 'Please enter a valid email address.';
  }

  if (message.length < minMessageLength) {
    return `Message must be at least ${minMessageLength} characters long.`;
  }

  return '';
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sendStatus, setSendStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (sendStatus !== 'idle') {
      setSendStatus('idle');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      toast.success('Email copied to clipboard.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy email. You can still use the email link.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm(formData);
    if (validationError) {
      setSendStatus('error');
      toast.error(validationError);
      return;
    }

    if (
      !import.meta.env.VITE_EMAILJS_SERVICE_ID ||
      !import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
      !import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    ) {
      setSendStatus('error');
      toast.error('EmailJS is not configured yet. Add your EmailJS keys to a .env file.');
      return;
    }

    setIsSending(true);
    setSendStatus('idle');

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      console.log(templateParams);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSendStatus('success');
      toast.success('Message sent successfully. Shruti will receive it in her inbox.');
      setFormData(initialForm);
    } catch (error) {
      setSendStatus('error');
      toast.error('Message could not be sent. Please try again or email Shruti directly.');
      console.error('EmailJS send failed:', error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Start the next collaboration signal.">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="glass-panel relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
            <div className="absolute -right-20 -top-20 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100">
                <Sparkles size={16} />
                Internship-ready contact
              </div>
              <h3 className="text-2xl font-black text-white sm:text-3xl">
                Have an opportunity, project, or AI idea?
              </h3>
              <p className="mt-4 text-base leading-8 text-white/60">
                Send a message directly to Shruti&apos;s inbox. She&apos;s open to internships,
                hackathon collaboration, AI/ML learning communities, and full stack project work.
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="secondary-button mt-6"
              >
                {copied ? <Check size={18} /> : <Clipboard size={18} />}
                {copied ? 'Copied Email' : 'Copy Email'}
              </button>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contactCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.label}
                  href={card.href}
                  target={card.label === 'Email' ? undefined : '_blank'}
                  rel={card.label === 'Email' ? undefined : 'noreferrer'}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  whileHover={{ y: -7, scale: 1.02 }}
                  className="contact-card group"
                >
                  <span className={`contact-icon bg-gradient-to-br ${card.accent}`}>
                    <Icon size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-black text-white">{card.label}</span>
                    <span className="mt-1 block truncate text-xs font-semibold text-white/50">
                      {card.value}
                    </span>
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="glass-panel relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300 via-violet-300 to-transparent" />
          <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="relative">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100 shadow-glow">
                <MessageSquareText size={23} />
              </span>
              <div>
                <h3 className="text-xl font-black text-white">Send Message</h3>
                <p className="text-sm text-white/50">Powered by EmailJS</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field-label">
                Name
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSending}
                  required
                  placeholder="Your name"
                  className="field-input"
                />
              </label>
              <label className="field-label">
                Email
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSending}
                  required
                  placeholder="you@example.com"
                  className="field-input"
                />
              </label>
            </div>

            <label className="field-label mt-4">
              Subject
              <input
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                disabled={isSending}
                required
                placeholder="Internship opportunity, collaboration, project idea..."
                className="field-input"
              />
            </label>

            <label className="field-label mt-4">
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                disabled={isSending}
                required
                rows="6"
                minLength={minMessageLength}
                placeholder="Write at least 20 characters so the message has enough detail..."
                className="field-input resize-none"
              />
            </label>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-white/50">
              <span>Messages go to {socialLinks.email}</span>
              <span>{formData.message.trim().length}/{minMessageLength}+ characters</span>
            </div>

            {sendStatus !== 'idle' && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`mt-5 flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-bold ${
                  sendStatus === 'success'
                    ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-100'
                    : 'border-pink-300/30 bg-pink-300/10 text-pink-100'
                }`}
              >
                {sendStatus === 'success' ? <CheckCircle2 size={19} /> : <AlertTriangle size={19} />}
                {sendStatus === 'success'
                  ? 'Message sent. The signal reached Shruti.'
                  : 'Something needs attention before the message can send.'}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="primary-button mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSending ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={18} />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
