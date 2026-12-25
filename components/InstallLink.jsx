'use client';

import Icon from '@/components/Icon';
import SendToComputer from '@/components/SendToComputer';
import { PRIMARY_CTA, STORE_URL } from '@/lib/site';

// Every "Add to Chrome" button on the site. `location` feeds the GA4
// chrome_install_click event (button_location), handled by components/Analytics.
// On touch-only devices CSS shows SendToComputer in its place; `phone` picks
// that block's size ('full', 'compact' or 'header').
export default function InstallLink({ location, children = PRIMARY_CTA, size = 'md', variant = 'primary', className = '', icon = true, srLabel = '(opens the Chrome Web Store in a new tab)', phone = 'full' }) {
  const sizeClass = size === 'lg' ? ' btn-lg' : size === 'sm' ? ' btn-sm' : '';
  return (
    <>
      <a
        className={`btn btn-${variant}${sizeClass} install-link ${className}`.trim()}
        href={STORE_URL}
        target="_blank"
        rel="noopener"
        data-install=""
        data-location={location}
      >
        {icon ? <Icon name="install" /> : null}
        {children}
        <span className="visually-hidden"> {srLabel}</span>
      </a>
      <SendToComputer location={location} size={size} variant={phone} />
    </>
  );
}
