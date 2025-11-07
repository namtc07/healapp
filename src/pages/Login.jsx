import React, { useMemo, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { mockAuth } from "@/data/mockData";

export default function LoginPage() {
  const { login, isAuthenticated, status, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(mockAuth.credentials.email);
  const [password, setPassword] = useState(mockAuth.credentials.password);
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTarget = useMemo(() => {
    const from = location.state?.from;
    if (!from || typeof from !== "object" || !from.pathname || from.pathname === "/login") {
      return "/";
    }
    return from.pathname + (from.search ?? "") + (from.hash ?? "");
  }, [location.state]);

  if (isAuthenticated) {
    return <Navigate to={redirectTarget} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);
    setIsSubmitting(true);
    try {
      await login({ email, password });
      navigate(redirectTarget, { replace: true });
    } catch (loginError) {
      setFormError(loginError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayError = formError || error?.message;

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-soft">
        <h1 className="text-2xl font-semibold text-[#414141]">ログイン</h1>
        <p className="mt-2 text-sm text-[#6B7280]">
          モック環境のため、以下の資格情報をご利用ください。
        </p>
        <ul className="mt-2 space-y-1 text-sm text-[#414141]">
          <li>
            <span className="font-medium">メール:</span> {mockAuth.credentials.email}
          </li>
          <li>
            <span className="font-medium">パスワード:</span> {mockAuth.credentials.password}
          </li>
        </ul>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label htmlFor="login-email" className="text-sm font-medium text-[#414141]">
              メールアドレス
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              className="w-full rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#FFCC21] focus:outline-none focus:ring-2 focus:ring-[#FFCC21]/60"
              placeholder="example@domain.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="login-password" className="text-sm font-medium text-[#414141]">
              パスワード
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="w-full rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#FFCC21] focus:outline-none focus:ring-2 focus:ring-[#FFCC21]/60"
              placeholder="********"
              required
            />
          </div>

          {displayError ? (
            <p className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-600">
              {displayError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting || status === "loading"}
            className="flex w-full items-center justify-center rounded-md bg-gradient-to-r from-[#FFCC21] to-[#FF963C] py-3 text-sm font-semibold text-white shadow transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting || status === "loading" ? "サインイン中..." : "サインイン"}
          </button>
        </form>
      </div>
    </div>
  );
}


