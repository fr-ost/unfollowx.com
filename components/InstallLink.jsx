'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import SendToComputer from '@/components/SendToComputer';
import { useUiLabels } from '@/components/UiLabels';
import { EDGE_STORE_URL, PRIMARY_CTA, STORE_URL } from '@/lib/site';

// Every "Add to Chrome" button on the site. `location` feeds the GA4
// chrome_install_click event (button_location), handled by components/Analytics.
//
// - Desktop Microsoft Edge: the server HTML always has the Chrome button; after
//   load, the link and label switch to the Edge Add-ons listing. The button
//   keeps the width it had, so nothing around it moves.
// - Touch-only devices: CSS shows SendToComputer in its place; `phone` picks
//   that block's size ('full', 'compact' or 'header').
export default function InstallLink({ location, children = PRIMARY_CTA, size = 'md', variant = 'primary', className = '', icon = true, srLabel = '(opens the Chrome Web Store in a new tab)', phone = 'full' }) {
  const { edge: edgeLabels } = useUiLabels();
  const ref = useRef(null);
  const [edgeWidth, setEdgeWidth] = useState(null); // null = Chrome button

  useEffect(() => {
    // Desktop Edge says "Edg/"; Edge for Android and iOS say EdgA/ and EdgiOS/.
    if (!/\bEdg\//.test(navigator.userAgent)) return;
    // The browser is only known after hydration.
    setEdgeWidth(ref.current?.offsetWidth || 0);
  }, []);

  const inEdge = edgeWidth !== null && Boolean(edgeLabels);
  const sizeClass = size === 'lg' ? ' btn-lg' : size === 'sm' ? ' btn-sm' : '';
  const edgeLabel = phone === 'header'
    ? <><span className="header-cta-full">{edgeLabels?.cta}</span><span className="header-cta-short">{edgeLabels?.short}</span></>
    : edgeLabels?.cta;

  return (
    <>
      <a
        ref={ref}
        className={`btn btn-${variant}${sizeClass} install-link ${className}`.trim()}
        href={inEdge ? EDGE_STORE_URL : STORE_URL}
        target="_blank"
        rel="noopener"
        data-install=""
        data-location={location}
        style={inEdge && edgeWidth ? { minWidth: `min(100%, ${edgeWidth}px)` } : undefined}
      >
        {icon ? <Icon name="install" /> : null}
        {inEdge ? edgeLabel : children}
        <span className="visually-hidden"> {inEdge ? edgeLabels.opens : srLabel}</span>
      </a>
      <SendToComputer location={location} size={size} variant={phone} />
    </>
  );
}

/** The "Also on Microsoft Edge Add-ons" text link under a page's main buttons. */
export function AlsoOnEdge({ location, className = '' }) {
  const { edge } = useUiLabels();
  if (!edge) return null;
  return (
    <p className={`also-edge ${className}`.trim()}>
      <a href={EDGE_STORE_URL} target="_blank" rel="noopener" data-install="" data-location={`${location}_edge_link`}>{edge.also}<span className="visually-hidden"> {edge.opens}</span></a>
    </p>
  );
}
