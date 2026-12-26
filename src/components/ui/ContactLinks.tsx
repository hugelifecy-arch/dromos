import type { Operator } from '@/lib/config/operator';

// 48 px high, so that a thumb hits them
const LINK = 'inline-block max-w-full py-3 text-base text-brand-400 hover:text-brand-300 underline break-words';

/** Phone number and e-mail address of the operator, for the pages inside the app. */
export default function ContactLinks({ operator }: { operator: Operator }) {
  return (
    <>
      <p><a href={`tel:+${operator.phone.replace(/\D/g, '')}`} className={LINK}>{operator.phone}</a></p>
      <p><a href={`mailto:${operator.email}`} className={LINK}>{operator.email}</a></p>
    </>
  );
}
