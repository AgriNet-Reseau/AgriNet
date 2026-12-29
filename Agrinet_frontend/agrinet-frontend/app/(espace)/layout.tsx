import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopBar } from "@/components/layout/TopBar";
import { QueryProvider } from "@/providers/QueryProvider";

/**
 * Zone connectée. La garde de session (redirection vers /connexion sans session OneID)
 * sera ajoutée avec la route SSO. React Query n'est chargé qu'ici : les pages publiques restent légères.
 */
export default function EspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <main className="flex-1 bg-muted/40">
        <QueryProvider>{children}</QueryProvider>
      </main>
      <SiteFooter />
    </div>
  );
}
