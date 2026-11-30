/**
 * Where the landing page links to. Set appLive to true once the app runs on app.stratastax.dev; until then the app
 * button reads "App coming soon" and does not link anywhere.
 */
export const site = {
    appUrl: 'https://app.stratastax.dev',
    appLive: false,
    githubUrl: 'https://github.com/buijs-dev',
    feedbackUrl: 'https://stratastax.featurebase.app/',
    contactEmail: 'buijsdev@gmail.com',
};

/** A path on this site, with the base it is served under (SITE_BASE in astro.config.mjs). */
export const url = (path: string): string => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
