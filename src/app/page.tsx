import { PageHeader } from "@/components/page-header";
import { PageNavigator } from "@/components/page-navigator";
import { H2Consumers } from "@/components/h2-consumers";
import { BottomNavigator } from "@/components/bottom-navigator";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader />
      <PageNavigator currentPage={1} />
      <main>
        <H2Consumers />
      </main>
      <BottomNavigator currentPage={1} />
    </div>
  );
}
