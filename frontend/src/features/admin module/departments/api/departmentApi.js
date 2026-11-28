import { axiosInstance } from "../../../../app/config/axiosInstance";

const getResponseData = (response) => response.data?.data ?? response.data;

export const createDepartmentApi = async (data) => {
  const response = await axiosInstance.post("/departments/create", data);
  return getResponseData(response);
};

export const getAllDepartmentsApi = async () => {
  const response = await axiosInstance.get("/departments");
  const departments = getResponseData(response);

  if (!Array.isArray(departments)) {
    throw new Error("The departments API returned an unexpected response format.");
  }

  return departments;
};

export const assignEmployeeToDepartmentApi = async (departmentId, employeeId) => {
  const response = await axiosInstance.patch(
    `/departments/assign/${departmentId}`,
    { employees: [employeeId] },
  );
  return getResponseData(response);
};

export const getDepartmentAnalyticsApi = async () => {
  const response = await axiosInstance.get("/departments/analytics");
  const analytics = getResponseData(response);

  if (!Array.isArray(analytics)) {
    throw new Error("The department analytics API returned an unexpected response format.");
  }

  return analytics;
};
