import { TrackerView } from '@/components/tool-pages/ToolPageViews';
import { getToolPage, toolPageMetadata } from '@/lib/tool-pages';

// Copy lives in content/tool-pages/en/x-follower-tracker.json (translations in
// content/tool-pages/<lang>/); the markup is shared with /[lang]/x-follower-tracker.
export const metadata = toolPageMetadata('x-follower-tracker', 'en');

export default function Page() {
  return <TrackerView {...getToolPage('x-follower-tracker', 'en')} />;
}
