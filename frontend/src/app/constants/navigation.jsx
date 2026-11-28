import {
  Building2,
  CalendarCheck2,
  CircleUserRound,
  ClipboardList,
  Files,
  LayoutDashboard,
  MessageCircleMore,
  Settings2,
  UsersRound,
} from "lucide-react";

const iconProps = { size: 19, strokeWidth: 1.8 };

export const employeeNavigation = [
  {
    path: "/home",
    title: "Dashboard",
    Icon: <LayoutDashboard {...iconProps} />,
  },
  {
    path: "/home/myTask",
    title: "My Tasks",
    Icon: <ClipboardList {...iconProps} />,
  },
  {
    path: "/home/attendance",
    title: "Attendance",
    Icon: <CalendarCheck2 {...iconProps} />,
  },
  {
    path: "/home/chats",
    title: "Team Chat",
    Icon: <MessageCircleMore {...iconProps} />,
  },
  {
    path: "/home/profile",
    title: "Profile",
    Icon: <CircleUserRound {...iconProps} />,
  },
  {
    path: "/home/settings",
    title: "Settings",
    Icon: <Settings2 {...iconProps} />,
  },
];

export const adminNavigation = [
  {
    path: "/home",
    title: "Dashboard",
    Icon: <LayoutDashboard {...iconProps} />,
  },
  {
    path: "/home/task",
    title: "Tasks",
    Icon: <ClipboardList {...iconProps} />,
  },
  {
    path: "/home/employee",
    title: "Employees",
    Icon: <UsersRound {...iconProps} />,
  },
  {
    path: "/home/chats",
    title: "Chats",
    Icon: <MessageCircleMore {...iconProps} />,
  },
  {
    path: "/home/documents",
    title: "Documents",
    Icon: <Files {...iconProps} />,
  },
  {
    path: "/home/departments",
    title: "Departments",
    Icon: <Building2 {...iconProps} />,
  },
  {
    path: "/home/settings",
    title: "Settings",
    Icon: <Settings2 {...iconProps} />,
  },
];
