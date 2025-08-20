import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { MatchProfile } from "@/types";
import { Heart, Music, X } from "lucide-react";

export function MatchCard({ profile }: {profile: MatchProfile}) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="relative h-64 w-full">
        <Image
          src={profile.profilePicUrl}
          alt={profile.name}
          fill
          className="object-cover"
          data-ai-hint={profile.profilePicHint}
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <CardHeader className="p-0">
          <CardTitle className="text-2xl font-bold font-headline">
            {profile.name}, <span className="font-normal text-muted-foreground">{profile.age}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 p-0 mt-4">
          <p className="text-sm text-muted-foreground line-clamp-2">{profile.musicTaste}</p>
          <div className="mt-4">
            <h4 className="text-sm font-semibold flex items-center gap-2 mb-2">
              <Music className="h-4 w-4 text-primary" />
              Top Artists
            </h4>
            <div className="flex flex-wrap gap-2">
              {profile.topArtists.slice(0, 3).map((artist) => (
                <Badge key={artist} variant="secondary">{artist}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-0 pt-6 mt-auto flex gap-4">
           <Button variant="outline" size="lg" className="w-full border-muted-foreground/50 text-muted-foreground hover:bg-muted hover:text-foreground">
            <X className="h-5 w-5 mr-2" />
            Pass
          </Button>
          <Button size="lg" className="w-full">
            <Heart className="h-5 w-5 mr-2" />
            Like
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
