import React, { useState } from "react";
import LoginForm from "./login/loginform";
import ForgotPassword from "./login/forgotpassword";

function App() {
  const [showForgot, setShowForgot] = useState(false);

  return showForgot ? (
    <ForgotPassword onBack={() => setShowForgot(false)} />
  ) : (
    <LoginForm onForgotPassword={() => setShowForgot(true)} />
  );
}

export default App;