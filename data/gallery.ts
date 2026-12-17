export type GalleryCategory = "Portraits" | "Outdoors" | "Evenings";

export type GalleryItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  categories: GalleryCategory[];
};

export const galleryCategories: Array<"All" | GalleryCategory> = [
  "All",
  "Portraits",
  "Outdoors",
  "Evenings",
];

export const gallery: GalleryItem[] = [
  {
    id: "evening-portrait",
    src: "/images/portrait-evening.jpg",
    width: 768,
    height: 1024,
    alt: "Yogesh Khanal standing at night in front of a field of illuminated white flowers, facing the camera, wearing a brown jacket with a shearling collar.",
    caption: "Evening portrait beside an installation of illuminated white flowers.",
    categories: ["Portraits", "Evenings"],
  },
  {
    id: "memorial-portrait",
    src: "/images/portrait-memorial.jpg",
    width: 768,
    height: 1024,
    alt: "Yogesh Khanal standing on wet stone paving in front of the Commando Memorial, facing the camera, wearing a light tracksuit.",
    caption: "At the Commando Memorial.",
    categories: ["Portraits", "Outdoors"],
  },
  {
    id: "evening-profile",
    src: "/images/profile-evening.jpg",
    width: 768,
    height: 1024,
    alt: "Yogesh Khanal in profile at night, hands in pockets, with illuminated white flowers and lit townhouses behind him.",
    caption: "Looking across the illuminated flowers at night.",
    categories: ["Evenings"],
  },
  {
    id: "memorial-profile",
    src: "/images/profile-memorial.jpg",
    width: 768,
    height: 1024,
    alt: "Yogesh Khanal in profile and sunglasses, standing in front of the bronze Commando Memorial under an overcast sky.",
    caption: "Commando Memorial, in profile.",
    categories: ["Outdoors"],
  },
];
