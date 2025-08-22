import {
  IconHome,
  IconUsers,
  IconLeaf,
  IconHistory,
  IconRobot,
  IconSettings,
  IconChartBar,
} from "@tabler/icons-react";
import type { JSX } from "react";

export type SideNavItem = {
  title: string;
  path: string;
  icon?: JSX.Element;
};

export const ADMIN_SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: <IconHome size={28} />,
  },
  {
    title: "Manage Users",
    path: "/admin/users",
    icon: <IconUsers size={28} />,
  },
  {
    title: "Disease Management",
    path: "/admin/diseases",
    icon: <IconLeaf size={28} />,
  },
  {
    title: "Prediction Logs",
    path: "/admin/predictions",
    icon: <IconHistory size={28} />,
  },
];
