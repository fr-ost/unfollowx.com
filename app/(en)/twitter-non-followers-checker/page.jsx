import { CheckerView } from '@/components/tool-pages/ToolPageViews';
import { getToolPage, toolPageMetadata } from '@/lib/tool-pages';

// Copy lives in content/tool-pages/en/twitter-non-followers-checker.json (translations in
// content/tool-pages/<lang>/); the markup is shared with /[lang]/twitter-non-followers-checker.
export const metadata = toolPageMetadata('twitter-non-followers-checker', 'en');

export default function Page() {
  return <CheckerView {...getToolPage('twitter-non-followers-checker', 'en')} />;
}
