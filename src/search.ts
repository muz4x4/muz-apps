import type { App } from './apps.ts';

/** The apps that contain every word typed, whatever the order or capitals. */
export function search(apps: App[], query: string): App[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return apps.filter((app) => {
    const text = plain([app.name, app.category, app.line, app.about, ...app.benefits, ...app.features].join(' '));
    return words.every((word) => text.includes(word));
  });
}

const plain = (text: string) => text.toLowerCase().replaceAll('’', "'");
