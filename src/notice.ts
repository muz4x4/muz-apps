import { el } from './dom.ts';

export const notice = (beta = false) =>
  el(
    'p',
    { className: 'notice' },
    beta && 'This is a beta, still being tested. ',
    '© 2026 Muz. Free to use at your own risk. The apps come with no support, and no responsibility is taken for any loss, damage or mistake. ',
    el('a', { href: 'terms.html' }, 'Terms of use'),
  );
