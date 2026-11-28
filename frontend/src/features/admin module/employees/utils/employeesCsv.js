const csvCell = (value) => {
  const text = String(value ?? "");
  const safeText = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replaceAll('"', '""')}"`;
};

const getDepartmentName = (department) =>
  typeof department === "object" ? department?.name || "" : department || "";

export const downloadEmployeesCsv = (employees) => {
  const columns = ["Name", "Email", "Role", "Department", "Status", "Joined date"];
  const rows = employees.map((employee) => [
    employee.name,
    employee.email,
    employee.role,
    getDepartmentName(employee.department),
    employee.status,
    employee.createdAt ? new Date(employee.createdAt).toISOString() : "",
  ]);
  const csv = [columns, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `teamsync-employees-${new Date().toISOString().slice(0, 10)}.csv`;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};
