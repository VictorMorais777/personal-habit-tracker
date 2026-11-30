import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../services/api";

function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      setSent(true);
    } catch {
      setError(t("forgotPassword.genericError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-2 text-center">
          {t("forgotPassword.title_pre")} <span className="text-orange-500">{t("forgotPassword.title_highlight")}</span>
        </h1>

        {sent ? (
          <div className="text-center">
            <p className="text-zinc-300 mt-4">{t("forgotPassword.sentMessage")}</p>
            <Link to="/login" className="inline-block mt-6 text-orange-500 hover:underline">
              {t("forgotPassword.backToLogin")}
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-zinc-400 mb-6 text-center">{t("forgotPassword.subtitle")}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">{t("common.email")}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-orange-500 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-black rounded-lg font-semibold transition shadow-[0_0_20px_rgba(249,115,22,0.3)]"
              >
                {loading ? t("forgotPassword.sending") : t("forgotPassword.submit")}
              </button>
            </form>

            {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}

            <p className="text-sm text-zinc-400 mt-6 text-center">
              {t("forgotPassword.rememberedPassword")}{" "}
              <Link to="/login" className="text-orange-500 hover:underline">
                {t("common.logIn")}
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;