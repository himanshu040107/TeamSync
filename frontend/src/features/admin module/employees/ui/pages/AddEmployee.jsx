// ========================================
// UPDATED AddEmployee.jsx
// WITH REACT HOOK FORM
// ========================================

import { useState } from "react";
import { useForm } from "react-hook-form";
import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import { createEmployee } from "../../api/employeeApis";

const AddEmployee = () => {
  const [submitError, setSubmitError] = useState("");
  const [created, setCreated] = useState(false);
  // REACT HOOK FORM
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      bio: "",
      department: "",
      role: "",
      joiningDate: "",
      status: "active",
      avatar: "",
      password: "12345678",
    },
  });

  // SUBMIT
  const onSubmit = async (data) => {
    setSubmitError("");
    setCreated(false);
    try {
      await createEmployee(data);
      reset();
      setCreated(true);
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "Could not create employee. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-8">
      <div className="mx-auto">
        {/* HEADER */}
        <AddEmployeeHeader />

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* PERSONAL INFO */}
          <PersonalInfoForm
            register={register}
            errors={errors}
            setValue={setValue}
            watch={watch}
          />

          {(submitError || created) && (
            <p
              role={submitError ? "alert" : "status"}
              className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                submitError
                  ? "border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]"
                  : "border-[var(--positive)]/30 bg-[var(--positive-soft)] text-[var(--positive)]"
              }`}
            >
              {submitError || "Employee created successfully."}
            </p>
          )}

          {/* EMPLOYMENT DETAILS */}
          <EmploymentDetailsForm register={register} errors={errors} />

          {/* ACTIONS */}
          <FormActions isSubmitting={isSubmitting} onCancel={() => reset()} />
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
