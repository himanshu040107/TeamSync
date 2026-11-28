import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { loginEmployee,registerEmployee } from "../state/auth/authAction.jsx";
export let useAuth = () => {
  let dispatch = useDispatch();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const onRegisterSubmit = async (data) => {
    setAuthError("");
    const credentials = {
      name: data.name.trim().replace(/\s+/g, " "),
      email: data.email.trim().toLowerCase(),
      password: data.password,
    };

    try {
      await dispatch(registerEmployee(credentials)).unwrap();
      reset();
      navigate("/", {
        replace: true,
        state: {
          registrationSuccess: true,
          registeredEmail: credentials.email,
        },
      });
    } catch (error) {
      setAuthError(error?.message || "Could not create your account. Please try again.");
    }
  };

  const onLoginSubmit = async (data) => {
    setAuthError("");
    const credentials = {
      email: data.email.trim().toLowerCase(),
      password: data.password,
    };

    try {
      await dispatch(loginEmployee(credentials)).unwrap();
      navigate("/home", { replace: true });
    } catch (error) {
      setAuthError(error?.message || "Could not sign in. Please try again.");
    }
  };
  return {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    errors,
    isSubmitting,
    authError,
    clearAuthError: () => setAuthError(""),
    showPasswordHelp: () =>
      setAuthError("Password reset is not configured yet. Contact your workspace administrator for help."),
    onRegisterSubmit,
    onLoginSubmit,
    navigate,
  };
};
