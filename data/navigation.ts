import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  House,
  Images,
  Layers,
  Mail,
  UserRound,
} from "lucide-react";

export type NavItem = {
  id: string;
  href: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  placement: "primary" | "more";
  prominent?: boolean;
};

export const navigation: NavItem[] = [
  {
    id: "home",
    href: "#home",
    label: "Home",
    shortLabel: "Home",
    icon: House,
    placement: "primary",
  },
  {
    id: "about",
    href: "#about",
    label: "About Me",
    shortLabel: "About",
    icon: UserRound,
    placement: "primary",
  },
  {
    id: "career",
    href: "#career",
    label: "Career Journey",
    shortLabel: "Career",
    icon: BriefcaseBusiness,
    placement: "primary",
    prominent: true,
  },
  {
    id: "expertise",
    href: "#expertise",
    label: "Expertise",
    shortLabel: "Expertise",
    icon: Layers,
    placement: "more",
  },
  {
    id: "leadership",
    href: "#leadership",
    label: "Leadership",
    shortLabel: "Leadership",
    icon: Compass,
    placement: "more",
  },
  {
    id: "education",
    href: "#education",
    label: "Education",
    shortLabel: "Education",
    icon: GraduationCap,
    placement: "more",
  },
  {
    id: "gallery",
    href: "#gallery",
    label: "Gallery",
    shortLabel: "Gallery",
    icon: Images,
    placement: "primary",
  },
  {
    id: "contact",
    href: "#contact",
    label: "Contact",
    shortLabel: "Contact",
    icon: Mail,
    placement: "more",
  },
];

export const sectionIds = navigation.map((item) => item.id);

export const mobilePrimary = navigation.filter(
  (item) => item.placement === "primary"
);

export const mobileMore = navigation.filter((item) => item.placement === "more");
