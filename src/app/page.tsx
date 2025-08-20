import { Header } from "@/components/Header";
import { MatchesList } from "@/components/MatchesList";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Your Potential Matches</h1>
          <p className="text-muted-foreground mb-8">
            Based on your music taste, we think you'll vibe with these people.
          </p>
          <MatchesList />
        </div>
      </main>
    </div>
  );
}
