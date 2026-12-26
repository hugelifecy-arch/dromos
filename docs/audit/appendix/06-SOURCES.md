# 06 Sources of the frontend document

*Belongs to [06-FRONTEND-AUDIT.md](../06-FRONTEND-AUDIT.md). Seen on 24 December 2026.*

**Two kinds.** "Read directly" means: the page or file itself was opened. All other pages were seen only through a search service (**Reported**). Look at these again before you spend money because of them. The website of Next.js could not be opened from the computer of this audit.

## Framework and packages (chapters 2 and 9)

| Subject | Read directly | Through a search service |
|---|---|---|
| Next.js | [End of updates for version 15, answer of a collaborator](https://github.com/vercel/next.js/discussions/100786), [release notes 15.5.31](https://github.com/vercel/next.js/releases/tag/v15.5.31), [release notes 16.2.0](https://github.com/vercel/next.js/releases/tag/v16.2.0) | [Upgrade guide for version 16](https://nextjs.org/docs/app/guides/upgrading/version-16), [announcement of version 16](https://nextjs.org/blog/next-16), [version 15.5, checked links](https://nextjs.org/blog/next-15-5), [static export](https://nextjs.org/docs/app/guides/static-exports) |
| React | [Change list](https://github.com/facebook/react/blob/main/CHANGELOG.md), [correction for the page drawn twice](https://github.com/facebook/react/pull/35494) | [React 19.3](https://react.dev/blog/2026/09/09/react-19-3) |
| Supabase | [Change list of supabase-js](https://github.com/supabase/supabase-js/blob/master/CHANGELOG.md), [change list of the SSR package](https://github.com/supabase/ssr/blob/main/CHANGELOG.md) | [SSR package](https://github.com/supabase/ssr), [login keys](https://supabase.com/blog/jwt-signing-keys) |
| Stripe | [Change list for Node](https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md): version 23 completely, 15 to 22 not | [Notes on the main versions](https://github.com/stripe/stripe-node/wiki/), [change of the billing period](https://docs.stripe.com/changelog/basil/2025-03-31/deprecate-subscription-current-period-start-and-end) |
| Languages | [Supported versions of next-intl](https://github.com/amannn/next-intl/blob/main/packages/next-intl/package.json) | [next-intl without a language in the address](https://next-intl.dev/docs/getting-started/app-router/without-i18n-routing) |
| Tailwind, TypeScript | | [Tailwind 4 upgrade guide](https://tailwindcss.com/docs/upgrade-guide), [TypeScript 6](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/), [TypeScript 7](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) |
| Map, icons, dates | | [MapLibre 5 to 6](https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/), [Lucide 1](https://lucide.dev/guide/version-1), [date-fns 4](https://github.com/date-fns/date-fns/releases/tag/v4.0.0) |

## Phone, installation, push (chapters 11.2 to 11.5)

| Subject | Pages, all through a search service |
|---|---|
| Installable web apps | [Guide of Next.js](https://nextjs.org/docs/app/guides/progressive-web-apps), [installation rules of Chrome](https://web.dev/articles/install-criteria), [change of these rules](https://developer.chrome.com/blog/update-install-criteria), [what installed web apps can do on iPhones](https://firt.dev/notes/pwa-ios/) |
| Push | [Push on iPhone, WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), [push rules of Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers), [Safari 18.4](https://webkit.org/blog/16574/webkit-features-in-safari-18-4/), [fault report on push, unconfirmed](https://bugs.webkit.org/show_bug.cgi?id=319865), [alerts and battery saving on Samsung, page of a push provider](https://documentation.onesignal.com/docs/notifications-show-successful-but-are-not-being-shown) |
| Position | [Position standard of the W3C](https://www.w3.org/TR/geolocation/), [background position, discontinued draft](https://www.w3.org/TR/geolocation-sensor/) |
| Safari | [New height units](https://webkit.org/blog/12445/new-webkit-features-in-safari-15-4/), [safe areas](https://webkit.org/blog/7929/designing-websites-for-iphone-x/), [zoom on typing](https://css-tricks.com/?p=339455), [seven-day rule for cookies](https://webkit.org/tracking-prevention/) |

## Stores and other technologies (chapters 11.6 to 11.8)

| Subject | Pages |
|---|---|
| Apple, read directly | [App review rules](https://developer.apple.com/app-store/review/guidelines/): 4.2, 4.8, 5.1.1 |
| Apple, reported | [Account, 99 dollars a year](https://developer.apple.com/support/enrollment/), [share of Apple in the EU since 1 October 2026](https://developer.apple.com/support/apps-in-the-eu/), [licence agreement for developers](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/) |
| Google, reported | [Account, 25 dollars once](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en), [test rule for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465), [background position](https://support.google.com/googleplay/android-developer/answer/9799150), [web app in Google Play](https://developer.chrome.com/docs/android/trusted-web-activity) |
| Capacitor, reported | [Capacitor 8](https://ionic.io/blog/announcing-capacitor-8), [settings, address of a website](https://capacitorjs.com/docs/v5/config), [background position](https://github.com/capacitor-community/background-geolocation) |
| React Native, Flutter, reported | [React Native 0.88](https://reactnative.dev/blog/2026/10/19/react-native-0.88), [Flutter releases](https://docs.flutter.dev/release/whats-new) |
| Hourly rates, reported | [Senior developers in Cyprus, 17 contracts of one platform](https://lemon.io/rate-calculator/cyprus/), [survey for Eastern Europe](https://freelancedesk.online/blog/freelance-web-developer-rate-survey-2026) |

## Market numbers used in this document

| Number | Source |
|---|---|
| 1,893 taxi licences in Cyprus | [Slides of the Deloitte study of July 2025, stored by StockWatch](https://www.stockwatch.com.cy/storage/library/68e8c45de891d.pdf) |
| Permits of 2025: 91 to Georgian, 28 to Russian nationals (medium confidence) | [Daily Taxi News, March 2026](https://dailytaxinews.gr/archives/15267) |
| Written taxi exam only in Greek and Turkish | [Copy of a notice of the Road Transport Department, 23 May 2026](https://www.tjirkallis.com/news/uploads/Exam-Taxi-27-06-26-20260523181603.pdf) |
