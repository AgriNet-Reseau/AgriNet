import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Relie next-intl à src/i18n/request.ts, qui choisit la langue et charge les messages côté serveur.
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone"
};

export default withNextIntl(nextConfig);
