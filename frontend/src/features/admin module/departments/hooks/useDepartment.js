import { useQuery } from "@tanstack/react-query";
import {
  getAllDepartmentsApi,
  getDepartmentAnalyticsApi,
} from "../api/departmentApi";
import { useNavigate } from "react-router";

export const useDepartment = (enabled = true) => {
  let navigate = useNavigate();

  let { data, isPending, isError, error } = useQuery({
    queryKey: ["department"],
    queryFn: getAllDepartmentsApi,
    enabled,
  });
  let {
    data: analytics,
    isPending: isAnalyticsPending,
    isError: isAnalyticsError,
  } = useQuery({
    queryKey: ["department-analytics"],
    queryFn: getDepartmentAnalyticsApi,
    enabled,
  });

  return {
    data,
    isPending,
    isError,
    error,
    analytics,
    isAnalyticsPending,
    isAnalyticsError,
    navigate,
  };
};
