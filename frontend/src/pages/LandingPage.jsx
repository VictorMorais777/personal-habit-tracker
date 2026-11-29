import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <header className="glass-bar sticky top-4 z-40 flex items-center justify-between px-6 py-3 max-w-6xl mx-auto mt-4">
        <h1 className="text-2xl font-bold">
          🪐 Saturn <span className="text-orange-500">Habit Tracker</span>
        </h1>
        <nav className="flex gap-4">
          <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-zinc-900 transition">
            {t("landing.nav.login")}
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-semibold transition shadow-[0_0_20px_rgba(249,115,22,0.4)]"
          >
            {t("landing.nav.register")}
          </Link>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-8 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {t("landing.hero.title_pre")}{" "}
          <span className="text-orange-500">{t("landing.hero.title_highlight")}</span>
          {t("landing.hero.title_post")}
        </h2>
        <p className="text-lg text-zinc-400 mb-12">{t("landing.hero.subtitle")}</p>

        <section className="text-left bg-zinc-950 border border-zinc-800 rounded-2xl p-8 mb-12">
          <h3 className="text-xl font-semibold mb-4">{t("landing.howItWorks.title")}</h3>
          <ul className="space-y-3 text-zinc-300">
            <li className="flex gap-3">
              <span className="text-orange-500">✓</span> {t("landing.howItWorks.step1")}
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500">✓</span> {t("landing.howItWorks.step2")}
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500">✓</span> {t("landing.howItWorks.step3")}
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500">✓</span> {t("landing.howItWorks.step4")}
            </li>
          </ul>
        </section>

        <Link
          to="/register"
          className="inline-block px-8 py-3 bg-orange-500 hover:bg-orange-400 text-black rounded-xl font-semibold transition shadow-[0_0_25px_rgba(249,115,22,0.5)]"
        >
          {t("landing.cta")}
        </Link>
      </main>
    </div>
  );
}

export default LandingPage;