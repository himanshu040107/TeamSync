import { useEmployees } from "../../hooks/useEmployees.jsx";
import EmployeeHeader from "../components/employees/EmployeeHeader.jsx";
import EmployeeStats from "../components/employees/EmployeeStats.jsx";
import SearchFilterBar from "../components/employees/SearchFilterBar.jsx";
import EmployeeTable from "../components/employees/EmployeeTable.jsx";
import { Outlet } from "react-router";
import Pagination from "../components/employees/Pagination.jsx";
import LoadingScreen from "../../../../../shared/ui/LoadingScreen.jsx";
import { useEmployeeExport } from "../../hooks/useEmployeeExport.jsx";
const Employee = () => {
  let { data, isPending, handlePageChange, isFetching, filters, handleSearchFilters } = useEmployees();
  const { exportEmployees, isExporting } = useEmployeeExport(filters);
  if (isPending) {
    return <LoadingScreen label="Loading employee directory..." />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-8">
      <div className=" mx-auto">
        <Outlet />
        {/* HEADER */}
        <EmployeeHeader onExport={exportEmployees} isExporting={isExporting} />

        {/* STATS */}
        <EmployeeStats employees={data?.employees} pagination={data?.pagination} />

        {/* TABLE SECTION */}
        <div className="mt-8 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-3xl overflow-hidden">
          <SearchFilterBar filters={filters} handleSearchFilters ={handleSearchFilters} />

            {isFetching && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-3 border-b border-[var(--border-color)] bg-[var(--bg-hover)]/40 px-6 py-3 text-sm font-medium text-[var(--text-secondary)]"
              >
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[var(--text-primary)]" />
                <span>Loading next page…</span>
              </div>
            )}

          <EmployeeTable employees={data?.employees} />
          <Pagination
            pagination={data?.pagination}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Employee;
