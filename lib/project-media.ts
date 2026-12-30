import type { PatternId } from "@/components/projects/BrandPattern";
import type { DeviceKind, WatchArt } from "@/lib/project-brands";

export interface DemoClip {
  name?: string;
  device: DeviceKind;
  video: string;
  poster: string;
  watch?: WatchArt;
}

export interface DemoMedia {
  kind: "demo";
  ground: string;
  pattern: PatternId;
  clips: [DemoClip, ...DemoClip[]];
}

export interface ProjectFigure {
  name: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface FigureMedia {
  kind: "figures";
  ground: string;
  pattern: PatternId;
  figures: [ProjectFigure, ...ProjectFigure[]];
}

export type ProjectMedia = DemoMedia | FigureMedia;

export const listingMedia: Record<string, ProjectMedia> = {
  "ai-scheduling-agent": {
    kind: "demo",
    ground: "#dde5f2",
    pattern: "ai-scheduling-agent",
    clips: [
      {
        device: "macbook",
        video: "/projects/ai-scheduling-agent/demo.mp4",
        poster: "/projects/ai-scheduling-agent/poster.webp",
      },
    ],
  },
  neuroview: {
    kind: "demo",
    ground: "#1f2740",
    pattern: "neuroview",
    clips: [
      {
        name: "Web app",
        device: "macbook",
        video: "/projects/neuroview/demo.mp4",
        poster: "/projects/neuroview/poster.webp",
      },
      {
        name: "Mobile app",
        device: "android",
        video: "/projects/neuroview/android-demo.mp4",
        poster: "/projects/neuroview/android-poster.webp",
      },
    ],
  },
  adsafecare: {
    kind: "demo",
    ground: "#dfe7f7",
    pattern: "adsafecare",
    clips: [
      {
        device: "macbook",
        video: "/projects/adsafecare/demo.mp4",
        poster: "/projects/adsafecare/poster.webp",
      },
    ],
  },
  metrowatch: {
    kind: "demo",
    ground: "#d6def3",
    pattern: "metrowatch",
    clips: [
      {
        name: "Mobile app",
        device: "iphone",
        video: "/projects/metrowatch/ios-demo.mp4",
        poster: "/projects/metrowatch/ios-poster.webp",
      },
      {
        name: "Web app",
        device: "macbook",
        video: "/projects/metrowatch/map-demo.mp4",
        poster: "/projects/metrowatch/map-poster.webp",
      },
    ],
  },
  presenza: {
    kind: "demo",
    ground: "#e0e4f3",
    pattern: "presenza",
    clips: [
      {
        device: "macbook",
        video: "/projects/presenza/check-in-demo.mp4",
        poster: "/projects/presenza/check-in-poster.webp",
      },
    ],
  },
  ecotrack: {
    kind: "demo",
    ground: "#d8e7d4",
    pattern: "ecotrack",
    clips: [
      {
        device: "android",
        video: "/projects/ecotrack/challenge-demo.mp4",
        poster: "/projects/ecotrack/challenge-poster.webp",
      },
    ],
  },
  wizzy: {
    kind: "demo",
    ground: "#003875",
    pattern: "wizzy",
    clips: [
      {
        device: "macbook",
        video: "/projects/wizzy/demo.mp4",
        poster: "/projects/wizzy/poster.webp",
      },
    ],
  },
  classmate: {
    kind: "demo",
    ground: "#1d4634",
    pattern: "classmate",
    clips: [
      {
        device: "android",
        video: "/projects/classmate/demo.mp4",
        poster: "/projects/classmate/poster.webp",
      },
    ],
  },
  "breast-cancer-diagnosis": {
    kind: "figures",
    ground: "#f2dde4",
    pattern: "breast-cancer-diagnosis",
    figures: [
      {
        name: "Errors",
        src: "/projects/breast-cancer-diagnosis/errors.webp",
        width: 984,
        height: 862,
        alt: "Confusion matrices of logistic regression, KNN, SVM and random forest on the test set",
        caption: "On 114 tumors the models had not seen, SVM made one mistake: a malignant tumor (1) that it called benign (0). The other models made two or three.",
      },
      {
        name: "ROC",
        src: "/projects/breast-cancer-diagnosis/roc.webp",
        width: 863,
        height: 727,
        alt: "ROC curves of the four models, all close to the top left corner",
        caption: "The closer a curve is to the top left corner, the better the model separates benign from malignant. All four reach an AUC of at least 0.98.",
      },
      {
        name: "F1 scores",
        src: "/projects/breast-cancer-diagnosis/cross-validation.webp",
        width: 864,
        height: 532,
        alt: "Box plot of the F1 scores of the four models across five folds",
        caption: "Across five data splits, SVM has the highest average F1 score, 0.979. The gap between the four models is not statistically significant.",
      },
      {
        name: "Features",
        src: "/projects/breast-cancer-diagnosis/correlation.webp",
        width: 1359,
        height: 1335,
        alt: "Correlation heatmap of the thirty features",
        caption: "How the 30 cell measurements relate. Radius, perimeter, and area rise together, so they carry much of the same information.",
      },
    ],
  },
};
