import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "../../admin module/employees/api/employeeApis.jsx";
import { useDepartment } from "../../admin module/departments/hooks/useDepartment.js";
import {
  useTaskAnalytics,
  useTaskList,
} from "../../admin module/tasks/hooks/useTasks.js";

export const useDashboardData = (isAdmin) => {
  const taskAnalytics = useTaskAnalytics();
  const taskList = useTaskList();
  const departments = useDepartment(isAdmin);

  const totalEmployees = useQuery({
    queryKey: ["dashboard", "employees", "all"],
    queryFn: () => getAllEmployees({ page: 1, limit: 1, status: "" }),
    enabled: isAdmin,
    staleTime: 60_000,
  });
  const activeEmployees = useQuery({
    queryKey: ["dashboard", "employees", "active"],
    queryFn: () => getAllEmployees({ page: 1, limit: 1, status: "active" }),
    enabled: isAdmin,
    staleTime: 60_000,
  });

  return {
    taskAnalytics,
    taskList,
    departments,
    totalEmployees,
    activeEmployees,
  };
};
