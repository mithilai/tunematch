export type MatchProfile = {
  id: string;
  name: string;
  age: number;
  profilePicUrl: string;
  profilePicHint: string;
  musicTaste: string;
  topArtists: string[];
  topTracks: { name: string; artist: string }[];
};
