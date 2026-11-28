import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "../api/employeeApis.jsx";
import { useState } from "react";
export const useEmployees = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    department: "",
    status: "",
  });
  let { data, isPending, isFetching } = useQuery({
    queryKey: ["employees", page,filters],
    queryFn: () =>
      getAllEmployees({
        page,
        limit: 20,
        role: filters.role,
        department: filters.department,
        status: filters.status,
        search: filters.search,
      }),
    staleTime: 100000,
    keepPreviousData: true,
    placeholderData: (prev)=>prev,
  });

  const handlePageChange = (newPage) => {
    if (newPage < 1) return;
    if (newPage > data?.pagination?.totalPages) return;
    setPage(newPage);
  };

  const handleSearchFilters = (name, value) => {
    setFilters({ ...filters, [name]: value });
  };

  return {
    isPending,
    data,
    handlePageChange,
    isFetching,
    filters,
    handleSearchFilters,
  };
};
