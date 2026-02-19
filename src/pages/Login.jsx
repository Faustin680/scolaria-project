import { SignIn } from "@clerk/clerk-react";

function Login() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <SignIn />
    </div>
  );
}

export default Login;
