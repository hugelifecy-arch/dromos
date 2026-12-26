// DROMOS, one test with two phones, as a pattern for the browser tests. Belongs to 16-TESTING-PLAN.md, chapter 7.5 (finding QA-01).
// What it is: test A2 of chapter 8.2, seen from the side of the drivers. Two drivers look at the same job and tap at the same moment.
//   One must read that the job is theirs, the other that a colleague was faster, both without loading the page again (finding UX-03).
// Place in the repository: e2e/two-phones.spec.ts. Run it with "npx playwright test two-phones". It needs the base of chapter 7.2, a signed-in state for
//   each driver in e2e/.auth/, and a helper that publishes a job and gives back its number. Here its name ends with .test.ts, so that the type check of
//   the app leaves it out.
// State on 24 December 2026: run against a small stand-in page with these words, because the screens of the new design do not exist yet. Green when one
//   driver gets the job. Red when both read "It is yours", and red when nobody reads anything, as on today's page. NOT part of the product yet.
import { test, expect, type Page } from '@playwright/test';
import { newJob } from './helpers';

// The words on the screen, as in the new design (05-UI-UX-AUDIT.md). Change them only here.
const WORDS = { take: 'Take it', yes: 'Yes, I take it', won: 'It is yours', late: 'A colleague was faster' };

test('A2 two drivers take the same job at the same moment', async ({ browser }) => {
  const id = await newJob({ from: 'Paphos', to: 'Larnaca Airport', inHours: 30 });

  const phone = async (driver: string): Promise<Page> => {
    const context = await browser.newContext({ storageState: `e2e/.auth/${driver}.json`, viewport: { width: 360, height: 740 }, timezoneId: 'Europe/Nicosia' });
    const page = await context.newPage();
    await page.goto(`/app/ride/${id}`);
    await page.getByRole('button', { name: WORDS.take, exact: true }).click(); // opens the question with all terms
    return page;
  };
  const phones = [await phone('driver-one'), await phone('driver-two')];

  await Promise.all(phones.map((page) => page.getByRole('button', { name: WORDS.yes }).click()));

  // How many of the two phones show this text now?
  const seen = async (text: string) => (await Promise.all(phones.map((page) => page.getByText(text).first().isVisible()))).filter(Boolean).length;
  await expect.poll(() => seen(WORDS.won), { message: 'exactly one driver has the job', timeout: 5000 }).toBe(1);
  await expect.poll(() => seen(WORDS.late), { message: 'the other driver is told who comes too late', timeout: 5000 }).toBe(1);

  for (const page of phones) await page.context().close();
});
