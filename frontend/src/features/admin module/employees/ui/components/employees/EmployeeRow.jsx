import { useState } from "react";
import EmployeeActions from "./EmployeeActions.jsx";
import StatusBadge from "./StatusBadge.jsx";
import DefaultProfileAvatar from "../../../../../dashboard/ui/components/DefaultProfileAvatar.jsx";
import {
  changeEmployeeStatus,
  deleteEmployee,
} from "../../../api/employeeApis.jsx";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
const EmployeeRow = ({ employee }) => {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return (
    <tr className="border-b border-[var(--border-color)]">
      {/* PROFILE */}
      <td className="py-6 px-6">
        <div className="flex items-center gap-4">
          {employee.avatar && !avatarFailed ? (
            <img
              src={employee.avatar}
              alt=""
              onError={() => setAvatarFailed(true)}
              className="size-12 shrink-0 rounded-full border border-[var(--border-color)] object-cover sm:size-14"
            />
          ) : (
            <DefaultProfileAvatar className="size-12 shrink-0 border border-[var(--border-color)] sm:size-14" />
          )}

          <div>
            <h3 className="font-semibold text-lg text-[var(--text-primary)]">
              {employee.name}
            </h3>

            <p className="text-[var(--text-secondary)]">{employee.email}</p>
          </div>
        </div>
      </td>

      {/* ROLE */}
      <td className="px-6">
        <span className="px-4 py-2 rounded-xl bg-[var(--secondary-soft)] text-[var(--text-secondary)] font-medium text-sm">
          {employee.role}
        </span>
      </td>

      {/* DEPARTMENT */}
      <td className="px-6 text-[var(--text-primary)] capitalize">
        {employee.department}
      </td>

      {/* STATUS */}
      <td className="px-6">
        <StatusBadge status={employee.status} />
      </td>

      {/* DATE */}
      <td className="px-6 text-[var(--text-secondary)]">
        {new Date(employee.createdAt).toDateString()}
      </td>

      {/* ACTIONS */}
      <td className="px-6">
        <EmployeeActions
          employee={employee}
          onEdit={() =>
            navigate(`/home/employee/update/${employee._id}`, {
              state: { employee },
            })
          }
          onDelete={async () => {
            try {
              await deleteEmployee(employee._id);
              await queryClient.invalidateQueries({ queryKey: ["employees"] });
            } catch (error) {
              alert(
                error.response?.data?.message ||
                  "Could not delete employee. Please try again.",
              );
            }
          }}
          onInactive={async () => {
            if (employee.status === "inactive") {
              await changeEmployeeStatus(employee._id, { status: "active" });
            } else {
              await changeEmployeeStatus(employee._id, { status: "inactive" });
            }
            alert(
              "Employee status updated. Please refresh the page to see the changes.",
            );
          }}
        />
      </td>
    </tr>
  );
};

export default EmployeeRow;
