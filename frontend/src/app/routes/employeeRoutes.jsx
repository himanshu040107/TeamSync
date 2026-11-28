import MyTask from "../../features/employee module/myTasks/ui/pages/MyTasks.jsx";
import Attendance from "../../features/employee module/Attendance/ui/pages/Attendance.jsx";
import Profile from "../../features/employee module/Profile/ui/pages/Profile.jsx";
export const employeeRoutes = [
  {
    path: "/home/myTask",
    element: <MyTask />,
  },
  {
    path: "/home/attendance",
    element: <Attendance />,
  },
  {
    path: "/home/profile",
    element: <Profile />,
  },
];
