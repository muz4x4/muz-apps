import type { App } from './apps.ts';

type Child = Node | string | false | undefined;

/** Makes an element. Text is always added as text, never as HTML. */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter((child) => child !== false && child !== undefined));
  return node;
}

export const statusLabel = (status: App['status']) => el('span', { className: `status ${status.toLowerCase()}` }, status);

/** Links to the licence file in one of Muz's repos. */
export const licenceLink = (repo: string) =>
  el('a', { className: 'link', href: `https://github.com/muz4x4/${repo}/blob/main/LICENSE` }, 'MIT licence');
