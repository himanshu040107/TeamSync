import { useState } from "react";
import { getAllEmployees } from "../api/employeeApis.jsx";
import { downloadEmployeesCsv } from "../utils/employeesCsv.js";

const EXPORT_PAGE_SIZE = 20;
const PAGE_BATCH_SIZE = 5;

export const useEmployeeExport = (filters) => {
  const [isExporting, setIsExporting] = useState(false);

  const exportEmployees = async () => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      const query = {
        limit: EXPORT_PAGE_SIZE,
        role: filters.role,
        department: filters.department,
        status: filters.status,
        search: filters.search,
      };
      const firstPage = await getAllEmployees({ ...query, page: 1 });
      const employees = [...(firstPage?.employees || [])];
      const totalPages = Math.max(1, Number(firstPage?.pagination?.totalPages) || 1);

      for (let start = 2; start <= totalPages; start += PAGE_BATCH_SIZE) {
        const pages = Array.from(
          { length: Math.min(PAGE_BATCH_SIZE, totalPages - start + 1) },
          (_, index) => start + index,
        );
        const results = await Promise.all(
          pages.map((page) => getAllEmployees({ ...query, page })),
        );
        results.forEach((result) => employees.push(...(result?.employees || [])));
      }

      downloadEmployeesCsv(employees);
    } catch (error) {
      window.alert(
        error.response?.data?.message ||
          "Could not export employees. Please try again.",
      );
    } finally {
      setIsExporting(false);
    }
  };

  return { exportEmployees, isExporting };
};
