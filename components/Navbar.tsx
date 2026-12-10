'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Listings', href: '/listings', hash: '#listings' },
  { label: 'Neighborhoods', href: '/neighborhoods', hash: '#neighborhoods' },
  { label: 'Advisory', href: '/advisory', hash: '#advisory' },
  { label: 'Journal', href: '/journal', hash: '#journal' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const isHome = pathname === '/';
  const useLightBar = !isHome || scrolledPastHero;

  const textTone = useLightBar ? 'text-black' : 'text-white';
  const barTone = useLightBar || menuOpen ? 'bg-black' : 'bg-white';
  const headerSurface = useLightBar
    ? 'bg-white/90 backdrop-blur-md border-b border-black/10'
    : 'bg-transparent';

  useEffect(() => {
    if (!isHome) return;

    const checkScroll = () => {
      const threshold = Math.max(window.innerHeight - 96, 120);
      const next = window.scrollY > threshold;
      setScrolledPastHero((prev) => (prev === next ? prev : next));
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, [isHome]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const handleSectionScroll = (
    event: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    if (!isHome) {
      setMenuOpen(false);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      event.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className={`fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center transition-colors duration-300 ${headerSurface}`}
      >
        {/* Logo (left) */}
        <Link
          href={isHome ? '#top' : '/'}
          onClick={(event) => {
            if (isHome) {
              event.preventDefault();
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              setMenuOpen(false);
            }
          }}
          className="group flex flex-row items-center gap-3 shrink-0"
          aria-label="Meridian Real Estate Home"
        >
          <span
            className={`text-[21px] sm:text-[26px] tracking-tight whitespace-nowrap leading-none transition-colors duration-200 ${
              menuOpen ? 'text-black' : textTone
            }`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Meridian&reg;
          </span>
          <span
            aria-hidden="true"
            className={`inline-block text-[25px] sm:text-[30px] select-none leading-none tracking-[-0.02em] transition-all duration-500 ease-out group-hover:rotate-180 ${
              menuOpen ? 'text-black' : textTone
            }`}
          >
            &#x2733;&#xFE0E;
          </span>
        </Link>

        {/* Desktop nav links (center, hidden below md) */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex flex-row items-center text-[23px] ${textTone}`}
        >
          {NAV_LINKS.map((link, index) => {
            const isActive = pathname === link.href;
            return (
              <span key={link.href} className="inline-flex items-center">
                <Link
                  href={isHome ? link.hash : link.href}
                  onClick={(event) => handleSectionScroll(event, link.hash)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-0.5 hover:opacity-60 transition-opacity duration-200 whitespace-nowrap ${
                    isActive ? 'underline underline-offset-4' : ''
                  }`}
                >
                  {link.label}
                </Link>
                {index < NAV_LINKS.length - 1 && (
                  <span aria-hidden="true">,&nbsp;</span>
                )}
              </span>
            );
          })}
        </nav>

        {/* Desktop CTA (right, hidden below md) */}
        <Link
          href={isHome ? '#contact' : '/contact?intent=viewing'}
          onClick={(event) => handleSectionScroll(event, '#contact')}
          aria-current={pathname === '/contact' ? 'page' : undefined}
          className={`hidden md:inline-block text-[23px] underline underline-offset-2 hover:opacity-60 transition-opacity duration-200 whitespace-nowrap shrink-0 ${textTone}`}
        >
          Book a viewing
        </Link>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="flex md:hidden flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${barTone} ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${barTone} ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${barTone} ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </motion.header>

      {/* Mobile overlay (z-index: 9) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[9] h-[100dvh] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-8 md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col items-start gap-8"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.055,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <Link
                    href={isHome ? link.hash : link.href}
                    onClick={(event) => handleSectionScroll(event, link.hash)}
                    className={`text-[32px] font-medium text-black hover:opacity-60 transition-opacity leading-none ${
                      pathname === link.href ? 'underline underline-offset-4' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.42,
                  delay: NAV_LINKS.length * 0.055,
                  ease: EDITORIAL_EASE,
                }}
              >
                <Link
                  href={isHome ? '#contact' : '/contact?intent=viewing'}
                  onClick={(event) => handleSectionScroll(event, '#contact')}
                  className="text-[32px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity leading-none"
                >
                  Book a viewing
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
