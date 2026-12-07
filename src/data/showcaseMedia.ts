/** Single source for verified existing portfolio photography across homepage and service pages. */
import { projects } from './projects';

const selections: Record<string, string[]> = {
  store: ['regine', 'thulth-al-youm', 'batatis-muscat', 'estikana-tea', 'network-gate'],
  website: ['eventlive', 'almethali', 'shabouk-rayat-najd', 'rayatnajd', 'rawafid-al-janoub'],
  app: ['ambassador-of-growth', 'nucleus', 'nbos'],
  erp_crm: ['nmo-erp', 'nbos', 'nucleus'],
  ai: ['store-intelligence', 'nucleus', 'ambassador-of-growth'],
};
export const getShowcaseMedia = (category: string) =>
  (selections[category] || [])
    .map(slug => projects.find(project => project.slug === slug && Boolean(project.coverImage)))
    .filter((project): project is (typeof projects)[number] => Boolean(project))
    .map(project => ({ src: project.coverImage!, alt: project.titleAr }));
