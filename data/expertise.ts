import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Handshake,
  Hotel,
  MessageCircle,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
  UtensilsCrossed,
  Award,
} from "lucide-react";

export type Expertise = {
  title: string;
  description: string;
  context: string;
  icon: LucideIcon;
};

export const expertise: Expertise[] = [
  {
    title: "Business Development",
    description:
      "Supporting growth through relationships, planning and a clear reading of the market.",
    context: "Business Development Manager, ASL Management Services.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Hospitality Leadership",
    description:
      "Running shifts and departments in hotels where the standard has to hold on a busy day.",
    context: "Sheraton, Hilton Garden Inn, InterContinental and The Landmark London.",
    icon: Hotel,
  },
  {
    title: "Client Relationships",
    description:
      "Building and looking after relationships with clients, guests and the people who deliver the work.",
    context: "Business development, meetings and events, and front-of-house roles.",
    icon: Handshake,
  },
  {
    title: "Team Leadership",
    description:
      "Briefing teams, assigning work and staying close enough to see how the service is actually landing.",
    context: "Team leader, supervisor and customer service team lead roles.",
    icon: Users,
  },
  {
    title: "Training and Onboarding",
    description:
      "Bringing new colleagues into the standard and supporting the team already on the floor.",
    context: "Training responsibilities at Sheraton, Hilton Garden Inn and The Landmark London.",
    icon: UserCheck,
  },
  {
    title: "Food and Beverage Operations",
    description:
      "Day-to-day food and beverage service, including quality, hygiene and coordination with the kitchen.",
    context: "Supervisor at Sheraton Hotels & Resorts and banquet service at The Landmark London.",
    icon: UtensilsCrossed,
  },
  {
    title: "Meetings and Events",
    description:
      "Coordinating setup, suppliers and the team so an event runs to the plan agreed with the client.",
    context: "Team Leader, Meetings and Events at InterContinental Hotels & Resorts.",
    icon: CalendarDays,
  },
  {
    title: "Guest Experience",
    description:
      "Keeping service consistent and dealing with complaints before they become the guest's lasting impression.",
    context: "Customer Service Team Lead at Hilton Garden Inn and front-of-house work.",
    icon: MessageCircle,
  },
  {
    title: "Operational Planning",
    description:
      "Organising schedules, timelines and the handovers between departments.",
    context: "Strategy and planning in the current role, and daily operations in hotels.",
    icon: Target,
  },
  {
    title: "Market Analysis",
    description:
      "Looking at the market and competitors as part of how proposals and plans are shaped.",
    context: "Part of the business development brief at ASL Management Services.",
    icon: BarChart3,
  },
  {
    title: "Health, Safety and Hygiene",
    description:
      "Holding the line on safety protocols, hygiene and the regulations that sit under service.",
    context: "Food and beverage supervision, events and guest service roles.",
    icon: ShieldCheck,
  },
  {
    title: "Brand Representation",
    description:
      "Representing the business properly with clients, guests and partners.",
    context: "A stated part of the current business development role.",
    icon: Award,
  },
];
