import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { HiCheckCircle, HiXCircle } from "react-icons/hi";
import AuthLayout from "../layouts/AuthLayout";
import { authService } from "../services/authService";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("verifying"); // verifying | success | error

  useEffect(() => {
    const verify = async () => {
      try {
        const { data } = await authService.verifyEmail(token);
        localStorage.setItem("diragrad_token", data.token);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    };
    verify();
  }, [token]);

  return (
    <AuthLayout title="Email verification">
      <div className="text-center">
        {status === "verifying" && <p className="text-slate-500">Verifying your email...</p>}
        {status === "success" && (
          <>
            <HiCheckCircle className="mx-auto text-5xl text-emerald-500" />
            <p className="mt-4 text-slate-600 dark:text-slate-300">Your email is verified!</p>
            <Link to="/dashboard" className="btn-gradient mt-6 inline-flex">
              Go to Dashboard
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <HiXCircle className="mx-auto text-5xl text-rose-500" />
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              This verification link is invalid or has expired.
            </p>
            <Link to="/login" className="btn-outline mt-6 inline-flex">
              Back to Login
            </Link>
          </>
        )}
      </div>
    </AuthLayout>
  );
};

export default VerifyEmail;
