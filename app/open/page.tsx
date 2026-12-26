import type { Metadata } from 'next';
import UnlockCode from '@/components/UnlockCode';

export const metadata: Metadata = {
  title: 'Open a locked QR code',
  description: 'Enter the password to open a QR code locked with QR Vault.',
  alternates: { canonical: '/open' },
  robots: { index: false, follow: false },
};

export default function OpenPage() {
  return (
    <div className="mx-auto max-w-lg px-6 py-14 md:py-20">
      <UnlockCode />
    </div>
  );
}
