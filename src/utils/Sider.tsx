import {
  IconBulb,
  IconHistory,
  IconHome,
  IconLeaf,
  IconRobot,
} from "@tabler/icons-react";
import type { JSX } from "react";

export type SideNavItem = {
  title: string;
  path: string;
  icon?: JSX.Element;
};

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/user/dashboard",
    icon: <IconHome size={28} />,
  },
  {
    title: "Predict Disease",
    path: "/user/predict",
    icon: <IconLeaf size={28} />,
  },
  {
    title: "Prediction History",
    path: "/user/history",
    icon: <IconHistory size={28} />,
  },
  {
    title: "Chatbot",
    path: "/user/chatbot",
    icon: <IconRobot size={28} />,
  },
  {
    title: "FAQ",
    path: "/user/faq",
    icon: <IconBulb size={28} />,
  },
];
