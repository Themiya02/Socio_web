import { useState, useEffect } from "react";
import bgTech from "../../assets/images/bg-tech.jpg";
import AuthCardHeader from "../../components/auth/AuthCardHeader";
import LoginForm from "../../components/auth/LoginForm";
import ForgotPasswordModal from "../../components/auth/ForgotPasswordModal";

export default function LoginPage({ onSwitchToSignup }) {
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  // Ensure light mode is enforced even if dark mode was previously cached
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.removeItem("theme");
  }, []);

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col items-center p-4 sm:p-6 md:p-8"
      style={{ backgroundImage: `url(${bgTech})` }}
    >
      <div className="absolute inset-0 bg-white/10 pointer-events-none" />

      <main className="relative z-10 my-auto w-full max-w-[360px] sm:max-w-[390px] md:max-w-[400px] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white/20 dark:border-slate-800">
        <AuthCardHeader />
        <LoginForm
          onSwitchToSignup={onSwitchToSignup}
          onForgotPassword={() => setIsForgotOpen(true)}
        />
      </main>

      {/* Forgot Password Popup Modal */}
      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
      />
    </div>
  );
}