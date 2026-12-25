import Link from 'next/link';
import { closedToolPath, closedTools } from '@/lib/closed-tools';

/** Unfollow tools that no longer work, from lib/closed-tools.js. */
export default function ClosedToolsTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption className="visually-hidden">X (Twitter) unfollow tools that no longer work</caption>
        <thead><tr><th scope="col">Tool</th><th scope="col">Closed</th><th scope="col">Why</th><th scope="col">What to use now</th></tr></thead>
        <tbody>
          {closedTools.map((t) => (
            <tr key={t.slug}><th scope="row">{t.name}</th><td>{t.closed}</td><td>{t.reason}</td><td><Link href={closedToolPath(t.slug)}>{t.name} alternative</Link></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
