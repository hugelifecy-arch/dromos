import StartPage from '@/components/StartPage';
import { isOn } from '@/lib/config/features';
import { getOperator } from '@/lib/config/operator';
import { startPageMetadata } from '@/lib/content/start-page';

export const metadata = startPageMetadata('en');

export default function EnglishStartPage() {
  return <StartPage lang="en" operator={getOperator()} callbackForm={isOn('callbackForm')} />;
}
