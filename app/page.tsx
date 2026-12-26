import Link from 'next/link';
import type { IconType } from 'react-icons';
import {
  IoFlashOutline,
  IoLockClosedOutline,
  IoPhonePortraitOutline,
  IoShareSocialOutline,
  IoSearchOutline,
  IoLayersOutline,
  IoCreateOutline,
  IoShieldCheckmarkOutline,
  IoQrCodeOutline,
  IoLockClosed,
  IoGlobeOutline,
  IoCheckmarkCircle,
  IoLogoGooglePlaystore,
} from 'react-icons/io5';
import QrPattern from '@/components/QrPattern';
import { PLAY_STORE_URL } from '@/components/site';

const FEATURES: { icon: IconType; title: string; desc: string }[] = [
  { icon: IoFlashOutline, title: 'Made for real use', desc: 'Wi-Fi codes connect, contact codes save, links open. Any phone camera can read them.' },
  { icon: IoLockClosedOutline, title: 'The QR itself is locked', desc: 'Private contents are encrypted with AES-256 before they become a QR code.' },
  { icon: IoPhonePortraitOutline, title: 'Stored on-device', desc: 'Codes and journal entries are kept on your phone, not in an account.' },
  { icon: IoShareSocialOutline, title: 'Share without the app', desc: 'Whoever scans a locked QR types the password in their browser. Nothing to install.' },
  { icon: IoSearchOutline, title: 'Codes you use daily', desc: 'Pin a gym pass or office Wi-Fi to Today, or get a reminder that opens it.' },
  { icon: IoLayersOutline, title: 'A daily question', desc: 'Answer one new question before midnight and keep a private journal and streak.' },
];

const STEPS = [
  { icon: IoCreateOutline, title: 'Add your details', desc: 'Pick field types and fill them in. Give your code a title.' },
  { icon: IoShieldCheckmarkOutline, title: 'Choose visibility', desc: 'Leave it public, or lock it with a password only you decide who gets.' },
  { icon: IoQrCodeOutline, title: 'Scan or share', desc: 'Open it from your vault any time, or share it as an image.' },
];

function PhoneMockup() {
  const rows = [
    { title: 'Business card', meta: '3 fields', locked: false },
    { title: 'Home Wi-Fi', meta: 'Locked', locked: true },
    { title: 'Portfolio', meta: '1 field', locked: false },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <div aria-hidden className="absolute -inset-10 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative rounded-[2.6rem] border border-lineStrong bg-surface p-3 shadow-card">
        <div className="rounded-[2rem] border border-line bg-ink px-5 pb-6 pt-8">
          <p className="eyebrow">Your vault</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-text">My Codes</p>

          <div className="mt-5 rounded-2xl border border-gold/30 p-2">
            <div className="rounded-xl bg-white p-2">
              <QrPattern className="h-auto w-full" />
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {rows.map(r => (
              <div key={r.title} className="flex items-center gap-3 rounded-xl border border-line bg-card p-2.5">
                <span className="icon-tile h-9 w-9">
                  {r.locked ? <IoLockClosed size={15} /> : <IoQrCodeOutline size={15} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-text">{r.title}</p>
                  <p className="text-[11px] text-muted">{r.meta}</p>
                </div>
                {r.locked ? (
                  <IoLockClosedOutline className="text-muted" size={14} />
                ) : (
                  <IoGlobeOutline className="text-muted" size={14} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,176,106,0.12),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-page items-center gap-16 px-6 pb-24 pt-16 md:grid-cols-[1.15fr_1fr] md:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold">
              <IoShieldCheckmarkOutline aria-hidden />
              Private by design
            </span>
            <h1 className="mt-7 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-text md:text-6xl">
              QR codes that need
              <br />
              a <span className="italic text-gold">password</span>.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-soft md:text-lg">
              Lock Wi-Fi details, contacts, links or notes inside a QR code. Whoever scans it
              sees nothing until they enter your password.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <IoLogoGooglePlaystore aria-hidden />
                Get the app
              </a>
              <Link href="/about-us" className="btn-outline">
                Learn more
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft">
              {['No account needed', 'Create codes offline', 'Free to use'].map(t => (
                <li key={t} className="inline-flex items-center gap-2">
                  <IoCheckmarkCircle className="text-gold" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <PhoneMockup />
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-surface py-24">
        <div className="mx-auto max-w-page px-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Features</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
              Everything you need, nothing you don&apos;t.
            </h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card p-7 transition-colors hover:bg-raised">
                <span className="icon-tile h-11 w-11">
                  <Icon size={20} aria-hidden />
                </span>
                <h3 className="mt-5 text-base font-semibold text-text">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-page px-6 py-24">
        <div className="text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
            Three steps. Under a minute.
          </h2>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <li key={title} className="panel relative p-7">
              <span className="absolute right-6 top-6 font-display text-3xl text-lineStrong">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="icon-tile h-11 w-11">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-semibold text-text">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-page overflow-hidden rounded-3xl border border-gold/30 bg-card px-8 py-16 text-center md:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,176,106,0.14),transparent_65%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
              Ready to open your vault?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-soft md:text-base">
              Download QR Vault and create your first code in under a minute.
            </p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8"
            >
              <IoLogoGooglePlaystore aria-hidden />
              Get it on Google Play
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
