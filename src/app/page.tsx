import StartPage from '@/components/StartPage';
import { isOn } from '@/lib/config/features';
import { getOperator } from '@/lib/config/operator';
import { startPageMetadata } from '@/lib/content/start-page';

export const metadata = startPageMetadata('el');

export default function GreekStartPage() {
  return <StartPage lang="el" operator={getOperator()} callbackForm={isOn('callbackForm')} />;
}
