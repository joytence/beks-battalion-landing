export const socialProofVideos = [
  {
    title: "Canada's Crowd Energy",
    description: "Crowd energy from packed Beks Battalion shows.",
    poster: "/assets/beks-battalion-poster.png",
    src: "/assets/social-proof/beks-sold-out-shows-canada.mp4",
  },
  {
    title: "Sold-Out Australia Shows",
    description: "Another full-room show moment from the Beks Battalion tour.",
    poster: "/assets/beks-battalion-poster.png",
    src: "/assets/social-proof/australia.mp4",
  },
] as const;

export const soldOutShowMoments = [
  {
    name: "Packed House",
    role: "Sold-Out Energy",
    tone: "gold",
    image: "/assets/social-proof/social-proof-01.jpg",
    position: "center center",
  },
  {
    name: "Crowd Reaction",
    role: "Audience Moment",
    tone: "pink",
    image: "/assets/social-proof/social-proof-02.jpg",
    position: "center center",
  },
  {
    name: "Full Room",
    role: "Live Show Excitement",
    tone: "orange",
    image: "/assets/social-proof/social-proof-03.jpg",
    position: "center center",
  },
  {
    name: "Big Energy",
    role: "Show Highlight",
    tone: "gold",
    image: "/assets/social-proof/social-proof-04.jpg",
    position: "center center",
  },
  {
    name: "Laughs All Night",
    role: "Audience Excitement",
    tone: "pink",
    image: "/assets/social-proof/social-proof-05.jpg",
    position: "center center",
  },
  {
    name: "Room Was Ready",
    role: "Live Crowd",
    tone: "orange",
    image: "/assets/social-proof/social-proof-06.jpg",
    position: "center center",
  },
  {
    name: "Show Night",
    role: "Event Moment",
    tone: "gold",
    image: "/assets/social-proof/social-proof-07.jpg",
    position: "center center",
  },
  {
    name: "Sold-Out Vibe",
    role: "Crowd Moment",
    tone: "pink",
    image: "/assets/social-proof/social-proof-08.jpg",
    position: "center center",
  },
  {
    name: "Packed Room Energy",
    role: "Don't Miss This",
    tone: "orange",
    image: "/assets/social-proof/social-proof-09.jpg",
    position: "center center",
  },
  {
    name: "Night To Remember",
    role: "Show Memory",
    tone: "gold",
    image: "/assets/social-proof/social-proof-10.jpg",
    position: "center center",
  },
] as const;

export const galleryCategories = [
  {
    title: "SVIP",
    description: "The closest seats, best moments, and special access.",
    items: soldOutShowMoments.slice(0, 3),
  },
  {
    title: "Guests",
    description: "The crowd, the laughs, and the energy in the room.",
    items: soldOutShowMoments.slice(3, 7),
  },
  {
    title: "Crew",
    description: "The people behind the scenes who make show night happen.",
    items: soldOutShowMoments.slice(7),
  },
] as const;
