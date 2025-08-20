"use client";

import { useEffect, useState } from "react";
import { getMatches } from "@/app/actions";
import type { MatchProfile } from "@/types";
import { MatchCard } from "./MatchCard";
import { MatchCardSkeleton } from "./MatchCardSkeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Frown } from "lucide-react";

export function MatchesList() {
  const [matches, setMatches] = useState<MatchProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetchedMatches = await getMatches();
        setMatches(fetchedMatches);
      } catch (e) {
        setError("Could not fetch matches. Please try again later.");
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <MatchCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-md mx-auto">
        <Frown className="h-4 w-4" />
        <AlertTitle>Oh no!</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }
  
  if (matches.length === 0) {
    return (
       <div className="text-center py-16">
          <Frown className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No Matches Found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            We couldn't find any potential matches for you right now. Try again later!
          </p>
        </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {matches.map((profile) => (
        <MatchCard key={profile.id} profile={profile} />
      ))}
    </div>
  );
}
