import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import TopPage from "@/pages/TopPage";
import MyRecord from "@/pages/MyRecord";
import ColumnPage from "@/pages/ColumnPage";
import LoginPage from "@/pages/Login";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-gray-900">
      <Header />
      <main className="p-4 md:max-w-6xl mx-auto">
        <Routes>
          <Route
            path="/"
            element={
              <RequireAuth>
                <MyRecord />
              </RequireAuth>
            }
          />
          <Route
            path="/top-page"
            element={
              <RequireAuth>
                <TopPage />
              </RequireAuth>
            }
          />
          <Route path="/columns" element={<ColumnPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function RequireAuth({ children }) {
  const { isAuthenticated, status } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return children;
  }

  if (status === "loading") {
    return <div className="flex min-h-[50vh] items-center justify-center text-[#414141]">読み込み中...</div>;
  }

  return <Navigate to="/login" state={{ from: location }} replace />;
}
