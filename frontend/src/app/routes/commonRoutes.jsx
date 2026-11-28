import Home from "../../features/dashboard/ui/pages/Home.jsx";
import Settings from "../../features/settings/ui/pages/Settings.jsx";
import Chat from "../../features/chats/ui/pages/Chat.jsx";
export const commonRoutes = [
  {
    path: "",
    element: <Home />,
  },
  {
    path: "settings",
    element: <Settings />,
  },
  {
    path: "chats",
    element: <Chat />,
  },
];
