'use client';

import { lazy } from 'react';
import type { CallbackFormProps } from './CallbackForm';

// The code of the form is a file of its own, so that a page without the form does not load it. A browser that does not
// get the file asks for it again every second. Until then the start page from the server works as it is, because the
// form also works without JavaScript. A link inside the app shows the start page as soon as the file is there.
const load = (): Promise<typeof import('./CallbackForm')> =>
  import('./CallbackForm').catch((error) => {
    // On the server no file gets lost, there the code has a fault.
    if (typeof window === 'undefined') throw error;
    return new Promise((resolve) => setTimeout(resolve, 1000)).then(load);
  });
const CallbackForm = lazy(load);

export default function LazyCallbackForm(props: CallbackFormProps) {
  return <CallbackForm {...props} />;
}
