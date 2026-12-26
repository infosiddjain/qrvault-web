import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';
import { SUPPORT_EMAIL } from '@/components/site';
import LegalContent from '@/components/LegalContent';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description:
    'QR Vault privacy policy: no account needed, no ads, no analytics. Codes stay on your phone, and private ones are encrypted with your password.',
  path: '/privacy-policy',
});

const SECTIONS = [
  {
    title: 'The short version',
    body: 'The QR Vault app has no account, no ads and no analytics. The codes, passwords and journal entries you create in it are not collected by us. This policy covers the Android app and this website.',
  },
  {
    title: 'What the app keeps on your phone',
    body: 'Your codes, their titles, your daily answers, reminder times and a few counters (install date, number of app starts, date of the last rating request) are stored in the app\'s private storage on your device. The app is excluded from Android backup, so this data is not copied to a cloud account.',
  },
  {
    title: 'Private codes and passwords',
    body: 'The contents of a private code are encrypted on your device with AES-256, using a key derived from your password. The password is not stored and cannot be recovered. Titles are not encrypted, because they are shown in your list. Public codes and journal entries are protected by Android\'s app storage but not by a password.',
  },
  {
    title: 'Sharing a locked QR',
    body: 'A locked QR contains a link to this website followed by the encrypted contents. That encrypted part comes after the # sign, which browsers do not send to servers. The password is checked and the contents are decrypted in the visitor\'s browser. Anyone who has both the QR and the password can read it, and copies you have shared cannot be withdrawn.',
  },
  {
    title: 'Permissions',
    body: 'Notifications: only if you turn on a reminder. Reminders are scheduled on your device, and a code reminder shows the title of that code. Run at startup: restores your reminders after a restart. Internet: declared for opening links and Google Play\'s rating card. The app does not ask for camera, location, contacts or storage access.',
  },
  {
    title: 'Google Play',
    body: 'The app may show Google Play\'s own rating card. Google handles that card and any rating under its privacy policy. We are not told whether you saw it or what you chose until a review is public.',
  },
  {
    title: 'This website',
    body: 'If you use the contact form, the name, email address and message you enter are sent through our form service so that we can reply. They are not used for anything else. Our hosting provider, Vercel, processes standard request data such as IP address and browser type to deliver the site. We set no advertising or analytics cookies.',
  },
  {
    title: 'Deleting your data',
    body: 'You can delete any code or journal entry in the app. Uninstalling the app or clearing its storage removes everything it saved. To have a contact message deleted, email us from the address you used.',
  },
  {
    title: 'Children',
    body: 'QR Vault is a general-purpose tool and is not directed at children under 13. We do not knowingly collect information from them.',
  },
  {
    title: 'Changes and contact',
    body: `If this policy changes, the new version and its date will appear on this page. Questions: ${SUPPORT_EMAIL}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHero eyebrow="Legal" title="Privacy policy" subtitle="Last updated 26 December 2026" />
      <LegalContent sections={SECTIONS} />
    </div>
  );
}
