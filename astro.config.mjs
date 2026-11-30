import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fondamenta from '@buijs-dev/fondamenta/starlight';
import { loadEnv } from 'vite';

// Where the site is served: https://stratastax.dev/ (public/CNAME). SITE_URL and SITE_BASE, from the environment or
// .env (written by CI, see .github/workflows/pages.yml), override it, for example for a preview elsewhere.
const env = { ...loadEnv('production', process.cwd(), 'SITE_'), ...process.env };
const site = env.SITE_URL || 'https://stratastax.dev';
const base = env.SITE_BASE || '/';

// The landing page is src/pages/index.astro, a plain Astro page. Starlight renders everything in src/content/docs,
// and all of that lives under docs/, so the documentation is served at /docs/.
export default defineConfig({
    site,
    base,
    trailingSlash: 'always',
    integrations: [
        starlight({
            title: 'Stratastax',
            description: 'Board game night, properly tracked.',
            favicon: '/favicon.svg',
            // The shared style of the buijs-dev sites, in Stratastax's colours.
            plugins: [fondamenta({ product: 'stratastax' })],
            social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/buijs-dev/stratastax-website' }],
            editLink: { baseUrl: 'https://github.com/buijs-dev/stratastax-website/edit/develop/' },
            sidebar: [
                { slug: 'docs' },
                { slug: 'docs/built-on' },
                {
                    // The folders of the design section are numbered to keep them in reading order; the labels here
                    // give them their names.
                    label: 'Design',
                    items: [
                        { slug: 'docs/design' },
                        { label: 'Introduction', items: [{ autogenerate: { directory: 'docs/design/01_introduction' } }] },
                        {
                            label: 'Journeys',
                            collapsed: true,
                            items: [
                                { slug: 'docs/design/02_journeys' },
                                ...['playing', 'identity', 'community', 'ecosystem'].map((group) => ({
                                    label: group[0].toUpperCase() + group.slice(1),
                                    items: [{ autogenerate: { directory: `docs/design/02_journeys/${group}` } }],
                                })),
                            ],
                        },
                        {
                            label: 'Domain model',
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'docs/design/03_domain' } }],
                        },
                    ],
                },
                {
                    label: 'Product',
                    items: [{ autogenerate: { directory: 'docs/product' } }],
                },
                {
                    label: 'Architecture',
                    items: [{ autogenerate: { directory: 'docs/architecture' } }],
                },
            ],
        }),
    ],
});
