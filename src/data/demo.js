/* Standalone demo app (all data in the visitor's localStorage).
   `?as=admin` signs the visitor straight in as the seeded admin (see the
   demo repo's router), so nobody has to type credentials. */
export const DEMO_ORIGIN = import.meta.env.VITE_DEMO_ORIGIN || 'https://demo-dashboard.studiomh02.com';
export const DEMO_URL = `${DEMO_ORIGIN}/#/login?as=admin`;
