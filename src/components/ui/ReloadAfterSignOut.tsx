'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// The session cookie, in one piece or in numbered parts
const SESSION_COOKIE = /(^|; )sb-[^=;]+-auth-token(\.\d+)?=/;

function reloadWhenSignedOut() {
  if (SESSION_COOKIE.test(document.cookie)) return;
  document.body.hidden = true;
  window.location.reload();
}

/**
 * After Sign Out the browser may still hold pages of the app: in its memory
 * for the Back button, or in a second tab. When one of them is shown again and
 * nobody is signed in any more, it is hidden and loaded from the server, and
 * the middleware asks for the login.
 */
export default function ReloadAfterSignOut() {
  const pathname = usePathname();
  const isFirstPage = useRef(true);

  // Another page is opened in this tab. The first one has just come from the server
  useEffect(() => {
    if (!isFirstPage.current) reloadWhenSignedOut();
    isFirstPage.current = false;
  }, [pathname]);

  useEffect(() => {
    // "persisted" is true when the page comes from the memory of the browser
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) reloadWhenSignedOut();
    };
    const onVisibilityChange = () => {
      if (!document.hidden) reloadWhenSignedOut();
    };
    window.addEventListener('pageshow', onPageShow);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pageshow', onPageShow);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return null;
}
