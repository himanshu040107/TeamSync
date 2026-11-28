import { getAllEmployees } from "../../admin module/employees/api/employeeApis.jsx";
import { getAllDepartmentsApi } from "../../admin module/departments/api/departmentApi.js";

const normalizeEmployees = (result) => {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.employees)) return result.employees;
  if (Array.isArray(result?.data?.employees)) return result.data.employees;
  return [];
};

const getContactsFromDepartments = async () => {
  const departments = await getAllDepartmentsApi();
  const contactsById = new Map();

  departments.forEach((department) => {
    const departmentContacts = [
      ...(Array.isArray(department.employees) ? department.employees : []),
      department.manager,
    ];

    departmentContacts.forEach((contact) => {
      if (!contact || typeof contact !== "object" || !contact._id) return;
      const previousContact = contactsById.get(contact._id);
      contactsById.set(contact._id, {
        ...previousContact,
        ...contact,
        department: contact.department || department.name,
      });
    });
  });

  return [...contactsById.values()];
};

export const getChatContacts = async ({ role } = {}) => {
  // Employee accounts cannot read the admin-only employee directory.
  if (role?.toLowerCase() !== "admin") {
    return getContactsFromDepartments();
  }

  try {
    return normalizeEmployees(
      await getAllEmployees({ page: 1, limit: 100, status: "" }),
    );
  } catch (error) {
    if (error.response?.status !== 403) throw error;
    return getContactsFromDepartments();
  }
};
