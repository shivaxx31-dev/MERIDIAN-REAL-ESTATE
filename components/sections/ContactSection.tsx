'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  BlurFadeReveal,
  EDITORIAL_EASE,
  HairlineRule,
  VIEWPORT_CONFIG,
} from '@/components/MotionPrimitives';
import { CONTACT_EMAIL, OFFICE_DESKS } from '@/lib/real-estate-data';

export type ContactIntent = 'viewing' | 'sell';

interface ContactSectionProps {
  standalone?: boolean;
  initialIntent?: ContactIntent;
  initialNote?: string;
}

export default function ContactSection({
  standalone = false,
  initialIntent = 'viewing',
  initialNote = '',
}: ContactSectionProps) {
  const [intent, setIntent] = useState<ContactIntent>(initialIntent);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyNote, setPropertyNote] = useState(initialNote);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleIntentChange = (next: ContactIntent) => {
    setIntent(next);
    setError('');
    setSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedNote = propertyNote.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!trimmedNote) {
      setError(
        intent === 'sell'
          ? 'Please share brief details about your property.'
          : 'Please share the residence or dates you are considering.'
      );
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="contact"
      className={`bg-white text-black scroll-mt-20 ${
        standalone
          ? 'min-h-screen pt-28 sm:pt-36 pb-24'
          : 'py-20 sm:py-28 border-t border-black/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Header */}
        <div className="pb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <BlurFadeReveal>
              <p className="text-[14px] text-black/55 mb-3">
                Private Desk &middot; Direct Partner Response
              </p>
            </BlurFadeReveal>
            <AnimatePresence mode="wait">
              <motion.div
                key={intent}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              >
                <HeadingTag
                  className={
                    standalone
                      ? 'text-[clamp(34px,5vw,58px)] leading-[1.08] tracking-tight text-black'
                      : 'text-[clamp(30px,4.5vw,52px)] leading-[1.08] tracking-tight text-black'
                  }
                  style={{
                    fontFamily: 'var(--font-heading)',
                    textWrap: 'balance',
                  }}
                >
                  {intent === 'sell'
                    ? 'List an architectural property.'
                    : 'Arrange a private viewing.'}
                </HeadingTag>
              </motion.div>
            </AnimatePresence>
          </div>

          <BlurFadeReveal delay={0.1}>
            <div
              role="group"
              aria-label="Select inquiry type"
              className="flex items-center gap-2"
            >
              {(
                [
                  { id: 'viewing', label: 'Book a viewing' },
                  { id: 'sell', label: 'List your property' },
                ] as const
              ).map((tab) => {
                const active = intent === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleIntentChange(tab.id)}
                    className={`relative inline-flex items-center justify-center rounded-full text-[14px] px-5 py-2 whitespace-nowrap border transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'text-white border-black'
                        : 'bg-white text-black border-black/15 hover:border-black'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contact-intent-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-black"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </BlurFadeReveal>
        </div>

        <HairlineRule />

        {/* Form + Offices */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <BlurFadeReveal className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="border border-black/10 bg-[#F7F6F3] p-8 sm:p-10 space-y-5"
                >
                  <p className="text-[13px] text-black/50">
                    Confirmation &middot; Private Desk
                  </p>
                  <h3
                    className="text-[28px] tracking-tight text-black"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Received, {name.trim()}.
                  </h3>
                  <p className="text-[16px] leading-relaxed text-black/75 max-w-xl">
                    A.R.I.A. has routed your{' '}
                    {intent === 'sell'
                      ? 'confidential valuation mandate'
                      : 'private viewing brief'}{' '}
                    to our senior advisory partners. Expect a personal reply at{' '}
                    <span className="underline underline-offset-2 text-black">
                      {email.trim()}
                    </span>{' '}
                    within four business hours.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setPhone('');
                        setPropertyNote('');
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center justify-center bg-white text-black border border-black/20 rounded-full text-[14px] px-5 py-2 hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      Submit another inquiry
                    </motion.button>
                    <Link
                      href={standalone ? '/listings' : '#listings'}
                      className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors duration-200"
                    >
                      Explore listings
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] text-black/65 mb-2"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Elena Vance"
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] text-black placeholder:text-black/35 focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] text-black/65 mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] text-black placeholder:text-black/35 focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] text-black/65 mb-2"
                    >
                      Telephone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="+1 (212) 555-0182"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] text-black placeholder:text-black/35 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-note"
                      className="block text-[13px] text-black/65 mb-2"
                    >
                      {intent === 'sell'
                        ? 'Property address, scale & architectural details'
                        : 'Residences of interest & preferred viewing dates'}
                    </label>
                    <textarea
                      id="contact-note"
                      rows={5}
                      value={propertyNote}
                      onChange={(event) => setPropertyNote(event.target.value)}
                      placeholder={
                        intent === 'sell'
                          ? 'Neighborhood, approximate square footage, architect (if known), and desired timing...'
                          : 'Share specific listings, neighborhoods, or preferred viewing windows...'
                      }
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] text-black placeholder:text-black/35 focus:outline-none focus:border-black transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <motion.p
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[14px] text-red-700"
                    >
                      {error}
                    </motion.p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center justify-center bg-black text-white rounded-full text-[15px] px-7 py-2.5 hover:bg-black/80 transition-colors duration-200 cursor-pointer"
                    >
                      {intent === 'sell'
                        ? 'Request confidential valuation'
                        : 'Confirm viewing request'}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleCopyEmail}
                      aria-label={`Copy ${CONTACT_EMAIL} to clipboard`}
                      className="inline-flex items-center gap-2.5 rounded-full border border-black/20 px-4 py-2 text-[14px] text-black hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      <span>
                        {copied ? 'Copied:' : 'Direct email:'}{' '}
                        <span className="underline underline-offset-2">
                          {CONTACT_EMAIL}
                        </span>
                      </span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <rect
                          x="4"
                          y="4"
                          width="6.5"
                          height="6.5"
                          rx="1"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M8 4V2.5C8 1.94772 7.55228 1.5 7 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V7C1.5 7.55228 1.94772 8 2.5 8H4"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </BlurFadeReveal>

          <aside className="lg:col-span-5 lg:pl-8 space-y-8">
            <div>
              <HairlineRule />
              <div className="pt-6">
                <BlurFadeReveal>
                  <h3
                    className="text-[20px] tracking-tight text-black mb-5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Global Advisory Desks
                  </h3>
                </BlurFadeReveal>
                <div className="divide-y divide-black/10">
                  {OFFICE_DESKS.map((office, idx) => (
                    <motion.div
                      key={office.city}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.08,
                        ease: EDITORIAL_EASE,
                      }}
                      className="py-4 first:pt-0"
                    >
                      <h4
                        className="text-[17px] text-black"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {office.city}
                      </h4>
                      <p className="mt-1 text-[14px] text-black/65">
                        {office.address}
                      </p>
                      <p className="mt-1 text-[14px] text-black/80 tabular-nums">
                        {office.phone}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
