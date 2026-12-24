export const assessments = [
  { name: "Math Quiz #2", date: "Oct 20, 2026", score: 55, maxScore: 100, status: "Needs Review" },
  { name: "Math Quiz #1", date: "Oct 06, 2026", score: 68, maxScore: 100, status: "Needs Review" },
  { name: "Homework Set 4", date: "Sep 28, 2026", score: 80, maxScore: 100, status: "Good" },
];

export const improvementTips = [
  "Review the Mathematics topics where you faced difficulties (e.g., problem solving).",
  "Practice more questions from past quizzes.",
  "Complete any pending homework.",
  "Use AI Tutor for step-by-step explanations.",
  "Track your progress in the next assessment.",
];

export const totalSubjects = 5;

export const weakSubjects = [
  { name: "Mathematics", score: 55, focus: "Problem solving - Practice more problems", warning: true },
  { name: "Science", score: 68, focus: "Review key concepts", warning: false },
];

export const grades = [
  { subject: "Mathematics", quiz: 55, homework: 80, average: 68 },
  { subject: "Arabic Language", quiz: 86, homework: 84, average: 85 },
  { subject: "Science", quiz: 62, homework: 74, average: 68 },
  { subject: "English", quiz: 90, homework: 92, average: 91 },
  { subject: "Social Studies", quiz: 92, homework: 94, average: 93 },
];

export const attendanceSummary = { totalDays: 100, presentDays: 95 };

export const attendanceRecords = [
  { date: "Oct 22, 2026", isPresent: true },
  { date: "Oct 21, 2026", isPresent: true },
  { date: "Oct 20, 2026", isPresent: true },
  { date: "Oct 19, 2026", isPresent: false },
  { date: "Oct 18, 2026", isPresent: true },
];
