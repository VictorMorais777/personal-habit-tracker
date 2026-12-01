import i18n from "../i18n";

export const DAYS = [1, 2, 3, 4, 5, 6, 7];

export const DAY_LABELS = [
  { value: 1, label: "Seg" },
  { value: 2, label: "Ter" },
  { value: 3, label: "Qua" },
  { value: 4, label: "Qui" },
  { value: 5, label: "Sex" },
  { value: 6, label: "Sáb" },
  { value: 7, label: "Dom" },
];

export const emptyHabitForm = {
  name: "",
  description: "",
  isPublic: false,
  frequencyType: "DAILY",
  timesPerWeek: 3,
  weekDays: [],
};

export function goalError(form) {
  if (form.frequencyType === "CUSTOM" && form.weekDays.length === 0) {
    return i18n.t("habits.goal.chooseAtLeastOneDay");
  }
  return null;
}

export function buildPayload(form) {
  return {
    name: form.name,
    description: form.description,
    isPublic: form.isPublic,
    frequencyType: form.frequencyType,
    timesPerWeek: form.frequencyType === "WEEKLY" ? Number(form.timesPerWeek) : null,
    weekDays: form.frequencyType === "CUSTOM" ? form.weekDays : [],
  };
}

export function describeGoal(habit) {
  if (habit.frequencyType === "WEEKLY") {
    return i18n.t("habits.goal.timesPerWeek", { count: habit.timesPerWeek || 1 });
  }
  if (habit.frequencyType === "CUSTOM") {
    const names = [...(habit.weekDays || [])]
      .sort((a, b) => a - b)
      .map((day) => i18n.t(`common.days.short.${day}`))
      .filter(Boolean);
    return names.length > 0 ? names.join(" · ") : i18n.t("habits.goal.customDays");
  }
  return i18n.t("habits.goal.daily");
}