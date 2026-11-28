import Employee from "../../features/admin module/employees/ui/pages/Employee.jsx";
import Department from "../../features/admin module/departments/ui/pages/Department.jsx";
import Task from "../../features/admin module/tasks/ui/pages/Task.jsx";
import Document from "../../features/admin module/documents/ui/pages/Documents.jsx";
import AddEmployee from "../../features/admin module/employees/ui/pages/AddEmployee.jsx";
import EditEmployee from "../../features/admin module/employees/ui/pages/EditEmployee.jsx";
import AllDepartment from "../../features/admin module/departments/ui/pages/AllDepartment.jsx";
export const adminRoutes = [
  {
    path: "/home/employee",
    element: <Employee />,
  },
  {
    path: "/home/add-employee",
    element: <AddEmployee />,
  },
  {
    path: "/home/employee/update/:id",
    element: <EditEmployee />,
  },
  {
    path: "/home/departments",
    element: <Department />,
  },
  {
    path: "/home/all-departments",
    element: <AllDepartment />,
  },
  {
    path: "/home/task",
    element: <Task />,
  },
  {
    path: "/home/documents",
    element: <Document />,
  },
];
