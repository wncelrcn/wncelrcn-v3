export type DeviceKind = "iphone" | "android" | "macbook";

export interface Art {
  src: string;
  width: number;
  height: number;
}

export type MascotMove = "fly" | "guide" | "ride";

export interface Puppet {
  move: MascotMove;
  body: Art;
  parts: { name: string; src: string; pivot: string }[];
}

export type Gather = "fold" | "swoop" | "stack";

export interface WatchArt {
  still: string;
  demo: string;
}

export interface ProjectBrand {
  ground: string;
  logo: Art;
  name: Art;
  nameHasLogo?: boolean;
  mascot?: Art;
  puppet?: Puppet;
  device: DeviceKind;
  gather: Gather;
  screens: [front: string, left: string, right: string];
  demo: string;
  watch?: WatchArt;
}

const art = (src: string, width: number, height: number): Art => ({
  src: `/projects/${src}`,
  width,
  height,
});

const shots = (app: string, front: string, left: string, right: string): ProjectBrand["screens"] => [
  `/projects/${app}/${front}.webp`,
  `/projects/${app}/${left}.webp`,
  `/projects/${app}/${right}.webp`,
];

const wrist = (app: string): WatchArt => ({
  still: `/projects/${app}/watch-home.webp`,
  demo: `/projects/${app}/wrist-demo.mp4`,
});

export const projectBrands = {
  airphabets: {
    ground: "#0446a6",
    logo: art("airphabets/logo.webp", 192, 192),
    name: art("airphabets/name.webp", 900, 230),
    nameHasLogo: true,
    mascot: art("airphabets/mascot.webp", 640, 629),
    puppet: { move: "fly", body: art("airphabets/skye-fly.webp", 560, 550), parts: [] },
    device: "android",
    gather: "swoop",
    screens: shots("airphabets", "umbrella", "home", "modes"),
    demo: "/projects/airphabets/learn-demo.mp4",
    watch: wrist("airphabets"),
  },
  kusho: {
    ground: "#e4f2fd",
    logo: art("kusho/logo.webp", 161, 128),
    name: art("kusho/name.webp", 529, 153),
    nameHasLogo: true,
    mascot: art("kusho/mascot.webp", 303, 273),
    puppet: {
      move: "ride",
      body: art("kusho/cloud-ride.webp", 640, 595),
      parts: [],
    },
    device: "android",
    gather: "stack",
    screens: shots("kusho", "tutorial", "word", "modes"),
    demo: "/projects/kusho/writing-demo.mp4",
    watch: wrist("kusho"),
  },
  tala: {
    ground: "#a881c2",
    logo: art("tala/logo.webp", 256, 256),
    name: art("tala/name.svg", 199, 72),
    device: "iphone",
    gather: "fold",
    screens: shots("tala", "voice", "freeform", "exercise"),
    demo: "/projects/tala/voice-demo.mp4",
  },
  rippl: {
    ground: "#012d1d",
    logo: art("rippl/logo.svg", 960, 992),
    name: art("rippl/name.svg", 233, 96),
    device: "iphone",
    gather: "fold",
    screens: shots("rippl", "feed", "badge", "habits"),
    demo: "/projects/rippl/demo.mp4",
  },
  sanka: {
    ground: "#d3eefb",
    logo: art("sanka/logo.webp", 168, 214),
    name: art("sanka/name.svg", 318, 72),
    mascot: art("sanka/mascot.webp", 448, 461),
    puppet: {
      move: "guide",
      body: art("sanka/guide-body.webp", 500, 520),
      parts: [
        { name: "arm", src: "/projects/sanka/guide-arm.webp", pivot: "75% 58%" },
        { name: "pin", src: "/projects/sanka/guide-pin.webp", pivot: "75% 58%" },
      ],
    },
    device: "iphone",
    gather: "fold",
    screens: shots("sanka", "places", "commute", "booking"),
    demo: "/projects/sanka/trip-demo.mp4",
  },
  mindmap: {
    ground: "#ebe6fa",
    logo: art("mindmap/logo.webp", 146, 146),
    name: art("mindmap/name.webp", 644, 141),
    device: "macbook",
    gather: "fold",
    screens: shots("mindmap", "home", "profile", "emotions"),
    demo: "/projects/mindmap/recap-demo.mp4",
  },
} satisfies Record<string, ProjectBrand>;

export type BrandId = keyof typeof projectBrands;
