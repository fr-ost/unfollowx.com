'use client';

import { useId, useState } from 'react';
import Icon from '@/components/Icon';
import { useUiLabels } from '@/components/UiLabels';
import { track } from '@/lib/analytics';
import { SITE_URL, STORE_URL } from '@/lib/site';

// The extension only runs in a computer browser, so a phone or tablet visitor
// can't install it. On touch-only devices this block takes the place of the
// install button (both are in the server HTML; app/styles/components.css shows
// one of them with a media query, so nothing shifts).
//
// "Send to my computer" opens the phone's share sheet. Where there is none, the
// same tap opens "Copy link" and "Email it to me" instead. Nothing the visitor
// types or picks is collected: the email opens in their own mail app with an
// empty recipient.
export const SHARE_URL = `${SITE_URL}/?utm_source=phone&utm_medium=share`;

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Some in-app browsers have no clipboard API: select and copy the old way.
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    field.remove();
    return copied;
  }
}

// variant: 'full' (button, note and store link), 'compact' (no note) or
// 'header' (button only, short label; the fallback opens as a small panel).
export default function SendToComputer({ location, size = 'md', variant = 'full' }) {
  const { send: t } = useUiLabels();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');
  const panelId = useId();
  if (!t) return null;
  const sizeClass = size === 'lg' ? ' btn-lg' : size === 'sm' ? ' btn-sm' : '';
  const sent = (method) => track('send_to_computer', { method, location });

  async function share() {
    if (typeof navigator.share !== 'function') { setOpen((value) => !value); return; }
    try {
      await navigator.share({ title: document.title, url: SHARE_URL });
      sent('share');
    } catch (error) {
      // Closing the share sheet is not an error; anything else gets the fallback.
      if (error?.name !== 'AbortError') setOpen(true);
    }
  }

  async function copy() {
    if (await copyText(SHARE_URL)) {
      setStatus(t.copied);
      sent('copy');
    } else {
      setStatus(SHARE_URL);
    }
  }

  return (
    <div className={`send send-${variant}`}>
      <button type="button" className={`btn btn-primary${sizeClass}`} onClick={share} aria-expanded={open} aria-controls={panelId}>
        <Icon name="monitor" />
        {variant === 'header' ? t.short : t.button}
      </button>
      <div id={panelId} className="send-options" hidden={!open}>
        {open ? (
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={copy}>{t.copy}</button>
            <a className="btn btn-secondary btn-sm" href={`mailto:?subject=${encodeURIComponent(document.title)}&body=${encodeURIComponent(SHARE_URL)}`} onClick={() => sent('email')}>{t.email}</a>
            <span className="send-status" role="status">{status}</span>
          </>
        ) : null}
      </div>
      {variant === 'full' ? <p className="send-note">{t.note}</p> : null}
      {variant === 'header' ? null : (
        <a className="send-store" href={STORE_URL} target="_blank" rel="noopener" data-install="" data-location={`${location}_phone`}>{t.store}</a>
      )}
    </div>
  );
}
