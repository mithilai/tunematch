import type { MatchProfile } from "@/types";

export const currentUserMusicTaste = "Loves indie pop, alternative rock, and lofi beats. Big fan of artists like Phoebe Bridgers, Tame Impala, and Clairo. Enjoys discovering new music and going to small venue concerts.";

export const potentialMatches: Omit<MatchProfile, 'id'>[] = [
  {
    name: "Alex",
    age: 28,
    profilePicUrl: "https://placehold.co/400x400.png",
    profilePicHint: "man portrait",
    musicTaste: "Passionate about 80s synth-pop and new wave. Regularly listens to The Cure, Depeche Mode, and New Order. Also enjoys modern electronic music like Daft Punk.",
    topArtists: ["The Cure", "Depeche Mode", "Daft Punk"],
    topTracks: [
      { name: "Just Like Heaven", artist: "The Cure" },
      { name: "Enjoy the Silence", artist: "Depeche Mode" },
      { name: "Get Lucky", artist: "Daft Punk" },
    ],
  },
  {
    name: "Chloe",
    age: 25,
    profilePicUrl: "https://placehold.co/400x400.png",
    profilePicHint: "woman smiling",
    musicTaste: "Loves everything from 2000s R&B to modern hyperpop. A big fan of Beyoncé, Charli XCX, and SZA. Always on the lookout for fresh sounds.",
    topArtists: ["Beyoncé", "Charli XCX", "SZA"],
    topTracks: [
      { name: "Crazy In Love", artist: "Beyoncé" },
      { name: "Vroom Vroom", artist: "Charli XCX" },
      { name: "Good Days", artist: "SZA" },
    ],
  },
  {
    name: "Ben",
    age: 29,
    profilePicUrl: "https://placehold.co/400x400.png",
    profilePicHint: "man outside",
    musicTaste: "Deeply into classic rock and folk. Listens to Led Zeppelin, Bob Dylan, and Neil Young. Spends weekends vinyl hunting.",
    topArtists: ["Led Zeppelin", "Bob Dylan", "Neil Young"],
    topTracks: [
      { name: "Stairway to Heaven", artist: "Led Zeppelin" },
      { name: "Like a Rolling Stone", artist: "Bob Dylan" },
      { name: "Heart of Gold", artist: "Neil Young" },
    ],
  },
  {
    name: "Sophia",
    age: 26,
    profilePicUrl: "https://placehold.co/400x400.png",
    profilePicHint: "woman portrait",
    musicTaste: "All about indie rock and dream pop. Favorite artists include Beach House, The War on Drugs, and Alvvays. My happy place is a live show.",
    topArtists: ["Beach House", "The War on Drugs", "Alvvays"],
    topTracks: [
      { name: "Space Song", artist: "Beach House" },
      { name: "Red Eyes", artist: "The War on Drugs" },
      { name: "Archie, Marry Me", artist: "Alvvays" },
    ],
  },
    {
    name: "Liam",
    age: 27,
    profilePicUrl: "https://placehold.co/400x400.png",
    profilePicHint: "man smiling",
    musicTaste: "Hip-hop head. From old school like A Tribe Called Quest to modern lyricists like Kendrick Lamar and J. Cole. Loves analyzing lyrics.",
    topArtists: ["Kendrick Lamar", "J. Cole", "A Tribe Called Quest"],
    topTracks: [
      { name: "Alright", artist: "Kendrick Lamar" },
      { name: "No Role Modelz", artist: "J. Cole" },
      { name: "Can I Kick It?", artist: "A Tribe Called Quest" },
    ],
  },
  {
    name: "Olivia",
    age: 24,
    profilePicUrl: "https://placehold.co/400x400.png",
    profilePicHint: "woman outside",
    musicTaste: "Pop-punk and emo revival enthusiast. Listens to My Chemical Romance, Paramore, and Fall Out Boy. Knows all the words to Sugar, We're Goin Down.",
    topArtists: ["My Chemical Romance", "Paramore", "Fall Out Boy"],
    topTracks: [
      { name: "Welcome to the Black Parade", artist: "My Chemical Romance" },
      { name: "Misery Business", artist: "Paramore" },
      { name: "Sugar, We're Goin Down", artist: "Fall Out Boy" },
    ],
  },
];

export const potentialMatchesAsString = potentialMatches.map((match, index) => JSON.stringify({ ...match, id: `match-${index}` }));
