import { Activity, BriefcaseBusiness, UserPlus, Users } from "lucide-react";
import StatCard from "../StatCard.jsx";

const EmployeeStats = ({ employees = [], pagination }) => {
  const activeEmployees = employees.filter((employee) => employee.status === "active");
  const activeRate = employees.length
    ? Math.round((activeEmployees.length / employees.length) * 100)
    : 0;
  const departmentCount = new Set(
    employees.map((employee) => employee.department).filter(Boolean),
  ).size;
  const lastMonth = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const recentHires = employees.filter((employee) => {
    const date = new Date(employee.createdAt).getTime();
    return Number.isFinite(date) && date >= lastMonth;
  }).length;

  return (
    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      <StatCard
        title="Total Employees"
        value={pagination?.total ?? employees.length}
        detail="Across the employee directory"
        icon={<Users size={21} />}
        badge="Directory"
        accent="primary"
      />
      <StatCard
        title="Active Employees"
        value={activeEmployees.length}
        detail="On this page"
        icon={<Activity size={21} />}
        badge={`${activeRate}% active`}
        badgeTone="positive"
        accent="positive"
      />
      <StatCard
        title="Departments"
        value={departmentCount}
        detail="Represented on this page"
        icon={<BriefcaseBusiness size={21} />}
        badge="Current page"
        accent="tertiary"
      />
      <StatCard
        title="New Hires"
        value={recentHires}
        detail="Joined in the last 30 days · this page"
        icon={<UserPlus size={21} />}
        badge="Last 30 days"
        accent="secondary"
      />
    </div>
  );
};

export default EmployeeStats;
