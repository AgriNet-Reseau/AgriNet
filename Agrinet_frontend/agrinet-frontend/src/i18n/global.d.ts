import type { Locale } from "./config";
import type messages from "../../messages/fr.json";

// Clés de traduction vérifiées à la compilation : fr.json fait référence, en.json doit le suivre.
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
