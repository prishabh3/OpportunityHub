import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/marketing/hero";
import { SourceStrip } from "@/components/marketing/source-strip";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Cta } from "@/components/marketing/cta";
import { getCurrentUser } from "@/lib/current-user";
import { authEnabled } from "@/lib/env";

export default async function Home() {
  const user = await getCurrentUser();
  const isAuthenticated = !!user;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero isAuthenticated={isAuthenticated} />
        <SourceStrip />
        <FeatureGrid />
        {authEnabled && <Cta isAuthenticated={isAuthenticated} />}
      </main>
      <Footer />
    </>
  );
}
