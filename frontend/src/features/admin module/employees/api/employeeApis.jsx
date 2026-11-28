import { axiosInstance } from "../../../../app/config/axiosInstance.jsx";

export const getAllEmployees = async ({
  page = 1,
  limit = 20,
  role = "",
  department = "",
  status = "active",
  search = "",
}) => {
  const response = await axiosInstance.get("/employee", {
    params: { page, limit, role, department, status, search },
  });
  return response.data.data;
};

export const createEmployee = async (data) => {
  try {
    const response = await axiosInstance.post("/employee/create", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const changeEmployeeStatus = async (employeeId, data) => {
  try {
    const response = await axiosInstance.patch(
      `/employee/update/${employeeId}`,
      data,
    );
    return response;
  } catch (error) {
    console.error("Error marking employee as inactive:", error);
  }
};

export const updateEmployee = async (empId, data) => {
  try {
    const response = await axiosInstance.patch(
      `/employee/update/${empId}`,
      data,
    );
    return response.data;
  } catch (error) {
    console.error("Error updating employee:", error);
    throw error;
  }
};

export const deleteEmployee = async (employeeId) => {
  try {
    const res = await axiosInstance.delete(`/employee/delete/${employeeId}`);
    return res.data;
  } catch (error) {
    console.log("error in delete employee api", error);
    throw error;
  }
};
