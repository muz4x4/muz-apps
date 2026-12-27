// Run after a release or when adding an app: checks that every link on the page opens.
import { APPS } from '../src/apps.ts';

const bad = (
  await Promise.all(APPS.map(async ({ path }) => ({ path, status: (await fetch(`https://muz4x4.github.io/${path}`)).status })))
).filter(({ status }) => status !== 200);
if (bad.length) throw new Error(JSON.stringify(bad));
console.log(`All ${APPS.length} links open.`);
