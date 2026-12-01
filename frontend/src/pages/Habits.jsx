import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../services/api";
import { getUserId, logout } from "../services/auth";
import { todayLocal } from "../services/date";
import { describeGoal, buildPayload, emptyHabitForm, goalError } from "../services/goal";
import FrequencyFields from "../components/FrequencyFields";

function Habits() {
  const { t } = useTranslation();
  const userId = getUserId();
  const navigate = useNavigate();
  const [habits, setHabits] = useState([]);
  const [form, setForm] = useState(emptyHabitForm);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [error, setError] = useState(null);
  const [checkedToday, setCheckedToday] = useState({});

  const today = todayLocal();

  async function loadHabits() {
    try {
      const response = await api.get(`/habits/user/${userId}`);
      setHabits(response.data);
      setError(null);
      loadTodayStatus(response.data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadTodayStatus(habitList) {
    const statusMap = {};
    await Promise.all(
      habitList.map(async (habit) => {
        try {
          const response = await api.get(`/habits/${habit.id}/logs`);
          const logs = response.data;
          const todayLog = logs.find((log) => log.date === today);
          statusMap[habit.id] = todayLog ? todayLog.completed : false;
        } catch {
          statusMap[habit.id] = false;
        }
      })
    );
    setCheckedToday(statusMap);
  }

  useEffect(() => {
    loadHabits();
  }, []);

  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function mergeForm(patch) {
    setForm({ ...form, ...patch });
  }

  function handleCheckboxChange(e) {
    setForm({ ...form, isPublic: e.target.checked });
  }

  async function handleCreateHabit(e) {
    e.preventDefault();
    const problem = goalError(form);
    if (problem) {
      setError(problem);
      return;
    }
    try {
      await api.post("/habits", buildPayload(form));
      setForm(emptyHabitForm);
      setError(null);
      loadHabits();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  function startEdit(habit) {
    setEditingId(habit.id);
    setEditForm({
      name: habit.name,
      description: habit.description || "",
      isPublic: !!habit.isPublic,
      frequencyType: habit.frequencyType,
      timesPerWeek: habit.timesPerWeek || 3,
      weekDays: habit.weekDays || [],
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm(null);
  }

  function handleEditChange(e) {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  }

  function mergeEdit(patch) {
    setEditForm({ ...editForm, ...patch });
  }

  function handleEditCheckbox(e) {
    setEditForm({ ...editForm, isPublic: e.target.checked });
  }

  async function handleUpdateHabit(e) {
    e.preventDefault();
    const problem = goalError(editForm);
    if (problem) {
      setError(problem);
      return;
    }
    try {
      await api.put(`/habits/${editingId}`, buildPayload(editForm));
      cancelEdit();
      setError(null);
      loadHabits();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  async function handleDelete(habitId) {
    if (!window.confirm(t("habits.item.deleteConfirm"))) {
      return;
    }
    try {
      await api.delete(`/habits/${habitId}`);
      loadHabits();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  async function handleCheckIn(habitId) {
    try {
      await api.post(`/habits/${habitId}/logs`, { date: today, completed: true });
      setCheckedToday({ ...checkedToday, [habitId]: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const inputClass =
    "w-full px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-orange-500 transition";
  const navButtonClass =
    "px-4 py-2 rounded-lg glass transition text-sm";

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <header className="glass-bar sticky top-4 z-40 flex items-center justify-between gap-2 px-4 py-3 mb-8">
          <div className="flex gap-2">
            <button onClick={() => navigate("/profile")} className={navButtonClass}>
              {t("habits.nav.profile")}
            </button>
            <button onClick={() => navigate("/friends")} className={navButtonClass}>
              {t("habits.nav.friends")}
            </button>
            <button onClick={() => navigate("/stats")} className={navButtonClass}>
              {t("habits.nav.progress")}
            </button>
            <button onClick={() => navigate("/assistant")} className={navButtonClass}>
              {t("habits.nav.assistant")}
            </button>
          </div>
          <h1 className="text-3xl font-bold">
            🪐 {t("habits.title_pre")} <span className="text-orange-500">{t("habits.title_highlight")}</span>
          </h1>
          <button onClick={handleLogout} className={navButtonClass}>
            {t("habits.nav.logout")}
          </button>
        </header>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">{t("habits.create.title")}</h2>
          <form onSubmit={handleCreateHabit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm text-zinc-400 mb-1">{t("habits.create.nameLabel")}</label>
              <input name="name" value={form.name} onChange={handleFormChange} required className={inputClass} />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-1">{t("habits.create.descriptionLabel")}</label>
              <input name="description" value={form.description} onChange={handleFormChange} className={inputClass} />
            </div>

            <FrequencyFields goal={form} onChange={mergeForm} inputClass={inputClass} />

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isPublic"
                checked={form.isPublic}
                onChange={handleCheckboxChange}
                className="w-4 h-4 accent-orange-500"
              />
              <label htmlFor="isPublic" className="text-sm text-zinc-400">
                {t("habits.create.publicCheckbox")}
              </label>
            </div>

            <div className="flex items-end md:col-span-2">
              <button
                type="submit"
                className="w-full py-2 bg-orange-500 hover:bg-orange-400 text-black rounded-lg font-semibold transition shadow-[0_0_20px_rgba(249,115,22,0.3)]"
              >
                {t("habits.create.submit")}
              </button>
            </div>
          </form>
        </div>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <h2 className="text-lg font-semibold mb-4">{t("habits.list.title")}</h2>
        {habits.length === 0 && (
          <p className="text-zinc-400">{t("habits.list.empty")}</p>
        )}

        <ul className="space-y-3">
          {habits.map((habit) => (
            <li
              key={habit.id}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
            >
              {editingId === habit.id ? (
                <form onSubmit={handleUpdateHabit} className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="block text-sm text-zinc-400 mb-1">{t("habits.create.nameLabel")}</label>
                    <input name="name" value={editForm.name} onChange={handleEditChange} required className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-1">{t("habits.create.descriptionLabel")}</label>
                    <input name="description" value={editForm.description} onChange={handleEditChange} className={inputClass} />
                  </div>

                  <FrequencyFields goal={editForm} onChange={mergeEdit} inputClass={inputClass} />

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`edit-public-${habit.id}`}
                      checked={editForm.isPublic}
                      onChange={handleEditCheckbox}
                      className="w-4 h-4 accent-orange-500"
                    />
                    <label htmlFor={`edit-public-${habit.id}`} className="text-sm text-zinc-400">
                      {t("habits.item.publicCheckbox")}
                    </label>
                  </div>
                  <div className="flex gap-3 md:col-span-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-orange-500 hover:bg-orange-400 text-black rounded-lg font-semibold transition"
                    >
                      {t("habits.item.save")}
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="flex-1 py-2 glass rounded-lg transition"
                    >
                      {t("habits.item.cancel")}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-lg">{habit.name}</strong>
                      <span className="text-xs px-2 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300">
                        {describeGoal(habit)}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full border ${
                          habit.isPublic
                            ? "bg-orange-500/10 text-orange-400 border-orange-500/30"
                            : "bg-zinc-900 text-zinc-400 border-zinc-700"
                        }`}
                      >
                        {habit.isPublic ? t("habits.item.public") : t("habits.item.private")}
                      </span>
                    </div>
                    {habit.description && (
                      <p className="text-zinc-400 text-sm mt-1">{habit.description}</p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => handleCheckIn(habit.id)}
                      disabled={checkedToday[habit.id]}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                        checkedToday[habit.id]
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 cursor-default"
                          : "bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_15px_rgba(249,115,22,0.25)]"
                      }`}
                    >
                      {checkedToday[habit.id] ? t("habits.item.doneToday") : t("habits.item.checkIn")}
                    </button>
                    <div className="flex gap-3 text-xs">
                      <button
                        onClick={() => startEdit(habit)}
                        className="text-zinc-400 hover:text-orange-400 transition"
                      >
                        {t("habits.item.edit")}
                      </button>
                      <button
                        onClick={() => handleDelete(habit.id)}
                        className="text-zinc-400 hover:text-red-400 transition"
                      >
                        {t("habits.item.delete")}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Habits;