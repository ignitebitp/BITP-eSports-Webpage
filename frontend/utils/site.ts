const configuredOrigin = process.env.APP_BASE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
const configuredUrl = new URL(configuredOrigin);

if (process.env.NODE_ENV === "production" && configuredUrl.protocol === "http:") {
  configuredUrl.protocol = "https:";
}

export const SITE_ORIGIN = configuredUrl.origin;