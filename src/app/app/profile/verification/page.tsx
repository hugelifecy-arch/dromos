import { getOperator } from '@/lib/config/operator';
import VerificationClient from './VerificationClient';

// The contact data are settings of the server, so they are read here and handed on
export default function DriverVerificationPage() {
  return <VerificationClient operator={getOperator()} />;
}
