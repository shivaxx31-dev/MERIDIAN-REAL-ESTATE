'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ContactSection, {
  type ContactIntent,
} from '@/components/sections/ContactSection';

function ContactPageInner() {
  const searchParams = useSearchParams();
  const initialIntent: ContactIntent =
    searchParams.get('intent') === 'sell' ? 'sell' : 'viewing';
  const property = searchParams.get('property') ?? '';
  const initialNote = property
    ? `Inquiring about: ${property}\n\nPreferred timing: `
    : '';

  return (
    <main>
      <ContactSection
        standalone
        initialIntent={initialIntent}
        initialNote={initialNote}
      />
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white text-black pt-36 px-8">
          <div className="max-w-[1280px] mx-auto text-[15px] text-black/55">
            Loading private desk&hellip;
          </div>
        </main>
      }
    >
      <ContactPageInner />
    </Suspense>
  );
}
