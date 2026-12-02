import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

// Visible breadcrumb trail plus matching BreadcrumbList structured data.
// items: [{ name, path }] — the last item is the current page.
// home: the first crumb (localized pages pass their own language's home).
export default function Breadcrumbs({ items, className = '', home = { name: 'Home', path: '/' }, label = 'Breadcrumb' }) {
  const trail = [home, ...items];
  return (
    <nav className={`breadcrumbs ${className}`.trim()} aria-label={label}>
      <JsonLd data={breadcrumbSchema(trail)} />
      <ol>
        {trail.map((item, index) => (
          <li key={item.path}>
            {index === trail.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
