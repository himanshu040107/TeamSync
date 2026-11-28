import { axiosInstance } from "../../../app/config/axiosInstance.jsx";

export const updateProfileApi = async (employeeId, profile) => {
  const response = await axiosInstance.patch(
    `/employee/update/${employeeId}`,
    profile,
  );
  return response.data?.data ?? response.data;
};
