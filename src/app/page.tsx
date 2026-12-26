import StartPage from '@/components/StartPage';
import { getOperator } from '@/lib/config/operator';
import { startPageMetadata } from '@/lib/content/start-page';

export const metadata = startPageMetadata('el');

export default function GreekStartPage() {
  return <StartPage lang="el" operator={getOperator()} />;
}
