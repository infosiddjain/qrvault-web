import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';
import LegalContent from '@/components/LegalContent';

export const metadata: Metadata = pageMetadata({
  title: 'Terms & conditions',
  description:
    'Terms and conditions for using the QR Vault app to create, view and manage QR codes.',
  path: '/terms-conditions',
});

const SECTIONS = [
  {
    title: 'Acceptance of terms',
    body: 'By using this app, you agree to be bound by these terms and conditions. If you do not agree, please discontinue use of the app.',
  },
  {
    title: 'Use of the app',
    body: 'You may use the app and this website to create, view, share and open QR codes for personal or business purposes, provided such use is lawful.',
  },
  {
    title: 'User responsibility',
    body: 'You are responsible for the content of your codes, for the passwords you set and for whom you share them with. A lost password cannot be recovered. Data is kept only on your device, so uninstalling the app, clearing its storage or losing the phone deletes it. Reminders can arrive late or be blocked by the phone, so do not rely on them for anything critical.',
  },
  {
    title: 'Prohibited use',
    body: 'You agree not to use this app to store or distribute illegal, harmful or infringing content, or to mislead people into scanning a code.',
  },
  {
    title: 'Limitation of liability',
    body: 'This app is provided "as is" without warranties of any kind. We are not liable for any damages arising from the use or inability to use the app.',
  },
  {
    title: 'Changes to the service',
    body: 'We reserve the right to modify or discontinue the app, in whole or in part, at any time without prior notice.',
  },
  {
    title: 'Governing law',
    body: 'These terms are governed by applicable local laws in your jurisdiction of residence.',
  },
];

export default function TermsConditionsPage() {
  return (
    <div>
      <PageHero eyebrow="Legal" title="Terms & conditions" subtitle="Please read these terms carefully before using QR Vault." />
      <LegalContent sections={SECTIONS} />
    </div>
  );
}
