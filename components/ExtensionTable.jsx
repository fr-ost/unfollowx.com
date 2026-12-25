import Link from 'next/link';
import { COMPETITORS_CHECKED, EXTENSIONS } from '@/lib/competitors';

const day = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** Browser extensions for unfollowing on X, from lib/competitors.js. */
export default function ExtensionTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption className="visually-hidden">Browser extensions for unfollowing on X, checked on their store listings in {COMPETITORS_CHECKED}</caption>
        <thead><tr><th scope="col">Extension</th><th scope="col">Free plan</th><th scope="col">Paid plan</th><th scope="col">Protect list</th><th scope="col">Pacing</th><th scope="col">Last update</th></tr></thead>
        <tbody>
          {EXTENSIONS.map((e) => (
            <tr key={e.name}>
              <th scope="row">{e.href.startsWith('/') ? <Link href={e.href}>{e.name}</Link> : <a href={e.href} target="_blank" rel="noopener">{e.name}</a>}</th>
              <td>{e.free}</td><td>{e.paid}</td><td>{e.protect}</td><td>{e.pacing}</td><td><time dateTime={e.updated}>{day(e.updated)}</time></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
