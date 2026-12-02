import { MassUnfollowView } from '@/components/tool-pages/ToolPageViews';
import { getToolPage, toolPageMetadata } from '@/lib/tool-pages';

// Copy lives in content/tool-pages/en/mass-unfollow-twitter.json (translations in
// content/tool-pages/<lang>/); the markup is shared with /[lang]/mass-unfollow-twitter.
export const metadata = toolPageMetadata('mass-unfollow-twitter', 'en');

export default function Page() {
  return <MassUnfollowView {...getToolPage('mass-unfollow-twitter', 'en')} />;
}
