import { Award, BookOpen, TrendingUp } from "lucide-react";
import PageBanner from "../../components/student/PageBanner";
import StatCard from "../../components/student/StatCard";
import { grades } from "../../data/studentData";
import "./student.css";

function getLevel(average: number) {
  if (average >= 85) return "Excellent";
  if (average >= 75) return "Good";
  return "Needs Attention";
}

const total = grades.reduce((sum, grade) => sum + grade.average, 0);
const overallAverage = Math.round(total / grades.length);

export default function MyGrades() {
  return (
    <div className="student-page">
      <PageBanner icon={Award} title="My Grades" description="Follow your results in every subject." />

      <section className="student-stats">
        <StatCard icon={TrendingUp} label="Overall Average" value={`${overallAverage}%`} />
        <StatCard icon={BookOpen} label="Subjects" value={grades.length} />
      </section>

      <section className="student-card">
        <h2>Grades by Subject</h2>
        <table>
          <thead>
            <tr><th>Subject</th><th>Quiz</th><th>Homework</th><th>Average</th><th>Status</th></tr>
          </thead>
          <tbody>
            {grades.map((grade) => (
              <tr key={grade.subject}>
                <td>{grade.subject}</td><td>{grade.quiz}</td><td>{grade.homework}</td><td><strong>{grade.average}%</strong></td>
                <td><span className="student-badge">{getLevel(grade.average)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
