"use server";

import { generateMatchList } from "@/ai/flows/generate-match-list";
import { currentUserMusicTaste, potentialMatchesAsString } from "@/lib/mock-data";
import { MatchProfile } from "@/types";

export async function getMatches(): Promise<MatchProfile[]> {
  try {
    const result = await generateMatchList({
      userMusicTaste: currentUserMusicTaste,
      potentialMatches: potentialMatchesAsString,
    });
    
    // The AI returns a list of stringified JSONs. We need to parse them.
    const orderedMatches = result.matchList.map(matchString => JSON.parse(matchString));
    
    return orderedMatches as MatchProfile[];

  } catch (error) {
    console.error("Error generating match list:", error);
    // Return an empty array or throw a new error to be handled by the UI
    return [];
  }
}
