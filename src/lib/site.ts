// Set NEXT_PUBLIC_SITE_URL once the real domain exists.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const pdfPath = "/downloads/BSHM_Corporate_Capability_Statement.pdf";

/** "On the ground in Germany" section on the home page. Set to true to show it. */
export const showGermanySection: boolean = false;
