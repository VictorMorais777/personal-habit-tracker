import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../services/api";
import { saveAuth } from "../services/auth";

function Register() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (form.password.length < 8) {
      setError(t("common.passwordTooShort"));
      return;
    }

    try {
      const response = await api.post("/auth/register", form);
      saveAuth(response.data);
      navigate("/habits");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {t("register.title_pre")} <span className="text-orange-500">Saturn</span>{t("register.title_post")}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-zinc-400 mb-1">{t("register.nameLabel")}</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-orange-500 transition"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">{t("common.email")}</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-orange-500 transition"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">{t("common.password")}</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              maxLength={72}
              className="w-full px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-orange-500 transition"
            />
            <p className="text-xs text-zinc-500 mt-1">{t("common.minPasswordHint")}</p>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-orange-500 hover:bg-orange-400 text-black rounded-lg font-semibold transition shadow-[0_0_20px_rgba(249,115,22,0.3)]"
          >
            {t("register.submit")}
          </button>
        </form>

        {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}

        <p className="text-sm text-zinc-400 mt-6 text-center">
          {t("register.haveAccount")}{" "}
          <Link to="/login" className="text-orange-500 hover:underline">
            {t("common.logIn")}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;