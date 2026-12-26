'use client';

import { FormEvent, useEffect, useState } from 'react';
import {
  IoAlertCircleOutline,
  IoCheckmark,
  IoCopyOutline,
  IoEyeOffOutline,
  IoEyeOutline,
  IoLockClosed,
  IoLockOpen,
} from 'react-icons/io5';
import {
  hrefFor,
  parsePayload,
  unlock,
  type LockedContents,
} from '@/lib/lockedPayload';

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => {})}
      aria-label={copied ? 'Copied' : `Copy ${label}`}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-soft transition-colors hover:bg-raised hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
    >
      {copied ? <IoCheckmark size={18} aria-hidden /> : <IoCopyOutline size={18} aria-hidden />}
    </button>
  );
}

export default function UnlockCode() {
  // undefined until the browser has read the part after #, which the server never receives.
  const [payload, setPayload] = useState<Uint8Array | null | undefined>(undefined);
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [working, setWorking] = useState(false);
  const [contents, setContents] = useState<LockedContents | null>(null);

  useEffect(() => {
    const read = () => {
      setPayload(parsePayload(window.location.hash.slice(1)));
      setContents(null);
      setPassword('');
      setError('');
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!payload || working) return;
    if (!password) {
      setError('Enter the password.');
      return;
    }
    setWorking(true);
    try {
      const result = await unlock(payload, password);
      if (result) {
        setContents(result);
        setPassword('');
      } else {
        setError('That password does not match. Ask the person who shared the code.');
      }
    } catch {
      setError('This browser could not open the code. Try a current version of Chrome or Safari.');
    } finally {
      setWorking(false);
    }
  };

  if (payload === undefined) return <div className="min-h-[24rem]" />;

  if (payload === null) {
    return (
      <div className="panel p-7 text-center md:p-9">
        <h1 className="font-display text-3xl font-semibold text-text">No locked code here</h1>
        <p className="mt-4 text-base leading-relaxed text-soft">
          Scan a locked QR made with QR Vault and it opens on this page. If you just
          scanned one, try again with the whole code in view.
        </p>
      </div>
    );
  }

  if (contents) {
    return (
      <section className="panel p-6 md:p-8" aria-live="polite">
        <span className="icon-tile h-12 w-12">
          <IoLockOpen size={22} aria-hidden />
        </span>
        <h1 className="mt-5 break-words font-display text-3xl font-semibold text-text">
          {contents.title || 'Unlocked'}
        </h1>
        <dl className="mt-6 divide-y divide-line">
          {contents.fields.map((field, i) => {
            const href = hrefFor(field);
            return (
              <div key={i} className="py-4">
                <dt className="text-sm text-muted">{field.label}</dt>
                {[field.value, field.secret].filter(Boolean).map((text, j) => (
                  <dd key={j} className="flex items-center gap-3">
                    {j === 1 && <span className="text-sm text-muted">Password</span>}
                    <span className="min-w-0 flex-1 whitespace-pre-wrap break-words text-base font-medium text-text">
                      {href && j === 0 ? (
                        <a
                          href={href}
                          rel="noopener noreferrer nofollow"
                          className="text-gold underline underline-offset-4 hover:text-goldLight"
                        >
                          {text}
                        </a>
                      ) : (
                        text
                      )}
                    </span>
                    <CopyButton text={text!} label={j ? 'password' : field.label} />
                  </dd>
                ))}
              </div>
            );
          })}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Written by the person who shared this code, not by QR Vault. Open links only if
          you trust them.
        </p>
        <button type="button" onClick={() => setContents(null)} className="btn-outline mt-6 w-full">
          <IoLockClosed aria-hidden />
          Lock again
        </button>
      </section>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="panel p-6 md:p-8">
      <span className="icon-tile h-12 w-12">
        <IoLockClosed size={22} aria-hidden />
      </span>
      <h1 className="mt-5 font-display text-3xl font-semibold text-text">This QR code is locked</h1>
      <p className="mt-3 text-base leading-relaxed text-soft">
        Enter the password you were given. It is checked in this browser and never sent to us.
      </p>
      <label htmlFor="unlock-password" className="mb-2 mt-6 block text-sm font-medium text-soft">
        Password
      </label>
      <div className="relative">
        <input
          id="unlock-password"
          type={visible ? 'text' : 'password'}
          value={password}
          onChange={e => {
            setPassword(e.target.value);
            setError('');
          }}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={error ? 'unlock-error' : undefined}
          className={`field pr-14 !text-base ${error ? '!border-danger/70' : ''}`}
        />
        <button
          type="button"
          onClick={() => setVisible(v => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-1 top-1/2 flex h-10 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-soft hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          {visible ? <IoEyeOffOutline size={19} aria-hidden /> : <IoEyeOutline size={19} aria-hidden />}
        </button>
      </div>
      {error && (
        <p id="unlock-error" role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-danger">
          <IoAlertCircleOutline className="mt-0.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
      <button type="submit" disabled={working} className="btn-gold mt-5 w-full disabled:opacity-60">
        <IoLockOpen aria-hidden />
        {working ? 'Unlocking' : 'Unlock'}
      </button>
    </form>
  );
}
