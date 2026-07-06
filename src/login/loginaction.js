import { useState } from "react";

export function useLoginActions() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [userIdError, setUserIdError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let hasError = false;

    if (!userId) {
      setUserIdError("Please enter your User ID or Email.");
      hasError = true;
    } else {
      setUserIdError("");
    }

    if (!password) {
      setPasswordError("Please enter your password.");
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (hasError) return;

    console.log("Logging in with:", { userId, password, rememberMe });
    // Add your real login logic here
  };

  return {
    userId,
    password,
    showPassword,
    rememberMe,
    userIdError,
    passwordError,
    setUserId,
    setPassword,
    setRememberMe,
    togglePasswordVisibility,
    handleSubmit,
  };
}