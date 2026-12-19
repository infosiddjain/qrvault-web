import Link from 'next/link';
import type { IconType } from 'react-icons';
import {
  FaXTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaGooglePlay,
} from 'react-icons/fa6';
import { IoShieldCheckmarkOutline } from 'react-icons/io5';
import Logo from './Logo';
import {
  NAV_LINKS,
  LEGAL_LINKS,
  FOLLOW_LINKS,
  DEVELOPER_NAME,
  type FollowLinkId,
} from './site';

const FOLLOW_ICONS: Record<FollowLinkId, IconType> = {
  x: FaXTwitter,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  email: FaEnvelope,
  play: FaGooglePlay,
};

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-page px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-soft">
              Create, organise and password-protect your QR codes in one quiet,
              private app.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted">
              <IoShieldCheckmarkOutline className="text-gold" aria-hidden />
              No accounts. No tracking. On-device only.
            </p>
          </div>

          <div>
            <p className="eyebrow !text-muted">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-soft transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow !text-muted">Legal</p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-soft transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow !text-muted">Follow</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {FOLLOW_LINKS.map(({ id, label, href, external }) => {
                const Icon = FOLLOW_ICONS[id];
                return (
                  <li key={id}>
                    <a
                      href={href}
                      aria-label={label}
                      title={label}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-soft transition-colors hover:border-gold/50 hover:bg-raised hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <Icon size={15} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-xs text-muted">
              Developed by <span className="text-soft">{DEVELOPER_NAME}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <span>&copy; {new Date().getFullYear()} QR Vault. All rights reserved.</span>
          <span>Crafted for privacy.</span>
        </div>
      </div>
    </footer>
  );
}
