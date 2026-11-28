import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../../app/config/axiosInstance.jsx";

const toSerializableError = (error) => ({
  message: error.response?.data?.message ?? error.message ?? "Request failed",
  status: error.response?.status ?? null,
  data: error.response?.data ?? null,
});

const isRealName = (value) =>
  typeof value === "string" &&
  value.trim() &&
  !/^(no\s*name|unknown|undefined|null|user)$/i.test(value.trim());

const getAuthErrorMessage = (error, flow) => {
  const status = error.response?.status;
  const serverMessage = error.response?.data?.message;
  const message =
    typeof serverMessage === "string"
      ? serverMessage.toLowerCase()
      : typeof error.message === "string"
        ? error.message.toLowerCase()
        : "";

  if (flow === "register" && (status === 409 || /already exists|duplicate|already registered|email.*taken|email.*in use/.test(message))) {
    return "An account with this email already exists. Sign in instead.";
  }
  if (flow === "login" && (status === 404 || /(user|account|employee|email).*(not found|does not exist|doesn't exist|not exist)|no user|not registered/.test(message))) {
    return "No account was found for this email. Check the address or create an account.";
  }
  if (flow === "login" && (status === 401 || /invalid credential|invalid password|incorrect password|wrong password/.test(message))) {
    return "The email or password is incorrect. Check your details and try again.";
  }
  if (status === 403) {
    return "This account cannot sign in right now. Contact your workspace administrator.";
  }
  if (status === 429) {
    return "There have been too many attempts. Wait a moment and try again.";
  }
  if (!error.response) {
    if (!error.request && error.message) return error.message;
    return "Could not connect to TeamSync. Check your internet connection and try again.";
  }
  if (status >= 500) {
    return "The server is having trouble right now. Please try again in a moment.";
  }
  return serverMessage || error.message || "Something went wrong. Please try again.";
};

const unwrapEmployee = (payload) => {
  let employee = payload;
  for (let level = 0; level < 6; level += 1) {
    const nested =
      employee?.employee ??
      employee?.user ??
      employee?.profile ??
      employee?.employeeDetails ??
      employee?.employeeData ??
      employee?.userData ??
      employee?.account ??
      employee?.data;
    if (!nested || typeof nested !== "object") break;
    employee = nested;
  }

  if (!employee || typeof employee !== "object") return employee;
  const email = employee.email || employee.emailAddress || employee.mail;
  const candidates = [
    employee.name,
    employee.fullName,
    employee.displayName,
    [employee.firstName, employee.lastName].filter(Boolean).join(" "),
    employee.username,
    typeof email === "string" ? email.split("@")[0] : "",
  ];
  const name = candidates.find(isRealName)?.trim();

  return {
    ...employee,
    ...(email ? { email } : {}),
    ...(name ? { name } : {}),
  };
};

export const loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    // Perform the login logic here
    try {
      const response = await axiosInstance.post("/auth/login", credentials);
      if (response.data?.success === false) {
        throw new Error(response.data?.message || "Sign in was not accepted.");
      }
      const loginProfile = unwrapEmployee(
        response.data?.data ?? response.data?.user ?? response.data,
      );
      const loginAccount = {
        ...loginProfile,
        email:
          loginProfile?.email ||
          loginProfile?.emailAddress ||
          loginProfile?.mail ||
          credentials.email,
      };
      // The session endpoint is the source of truth for the signed-in profile.
      try {
        const profileResponse = await axiosInstance.get("/auth/me");
        if (profileResponse.data?.success === false) {
          throw new Error(profileResponse.data?.message || "Could not load account profile.");
        }
        const profile = unwrapEmployee(
          profileResponse.data?.user ??
            profileResponse.data?.data ??
            profileResponse.data,
        );
        return {
          ...loginAccount,
          ...profile,
          ...(isRealName(profile?.name)
            ? { name: profile.name }
            : isRealName(loginAccount?.name)
              ? { name: loginAccount.name }
              : { name: credentials.email?.split("@")[0] }),
          email:
            profile?.email ||
            profile?.emailAddress ||
            profile?.mail ||
            loginAccount?.email ||
            credentials.email,
        };
      } catch {
        const hasLoginIdentity =
          loginAccount?._id ||
          loginAccount?.id ||
          (loginAccount?.email && loginAccount?.role);
        if (hasLoginIdentity) return loginAccount;
        throw new Error(
          "Sign in succeeded, but your account profile could not be loaded. Please try again.",
        );
      }
    } catch (error) {
      return thunkApi.rejectWithValue({
        message: getAuthErrorMessage(error, "login"),
        status: error.response?.status ?? null,
      });
    }
  },
);

export const registerEmployee = createAsyncThunk(
  "auth/register",
  async (credentials, thunkApi) => {
    // Perform the register logic here
    try {
      const response = await axiosInstance.post("/auth/register", credentials);
      if (response.data?.success === false) {
        throw new Error(response.data?.message || "Could not create your account.");
      }
      return response.data?.data ?? response.data;
    } catch (error) {
      return thunkApi.rejectWithValue({
        message: getAuthErrorMessage(error, "register"),
        status: error.response?.status ?? null,
      });
    }
  },
);

export const currentLoggedEmployee = createAsyncThunk(
  "/auth/me",
  async (_, thunkApi) => {
    try {
      const response = await axiosInstance.get("/auth/me");
      if (response.data?.success === false) {
        throw new Error(response.data?.message || "Could not load your account.");
      }
      return unwrapEmployee(
        response.data?.user ?? response.data?.data ?? response.data,
      );
    } catch (error) {
      return thunkApi.rejectWithValue(toSerializableError(error));
    } 
  },
);
