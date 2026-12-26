'use client';

import { lazy } from 'react';
import type { CallbackFormProps } from './CallbackForm';

// The code of the form is a file of its own, so that a page without the form does not load it. When that file
// does not arrive, the page stays as the server made it: the form also works without JavaScript.
const CallbackForm = lazy(() => import('./CallbackForm').catch(() => new Promise<never>(() => {})));

export default function LazyCallbackForm(props: CallbackFormProps) {
  return <CallbackForm {...props} />;
}
