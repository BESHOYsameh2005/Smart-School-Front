import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  Calculator,
  CircleCheck,
  FlaskConical,
  Info,
  Megaphone,
  Play,
  RefreshCw,
  Target,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import PageBanner from "../../components/student/PageBanner";
import StatCard from "../../components/student/StatCard";
import { assessments, improvementTips, totalSubjects, weakSubjects } from "../../data/studentData";
import bulbImg from "../../assets/images/early-warning/banner-bulb.png";
import "./student.css";

const warningCount = 2;

// Data sorted oldest to newest so the chart and text read in order
const chartData = [...assessments].reverse();
const scores = chartData.map((a) => a.score);
const average = Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
const isDecreasing = scores[scores.length - 1] < scores[0];
const otherOnTrack = totalSubjects - weakSubjects.length;

// Chart coordinates: X for points, Y from 0 (bottom) to 100 (top)
const toX = (i: number) => 40 + i * 110;
const toY = (score: number) => 105 - score;
const linePoints = chartData.map((a, i) => `${toX(i)},${toY(a.score)}`).join(" ");
const areaPoints = `${toX(0)},${toY(0)} ${linePoints} ${toX(chartData.length - 1)},${toY(0)}`;

const subjectIcons: Record<string, LucideIcon> = {
  Mathematics: Calculator,
  Science: FlaskConical,
};

const stats: { icon: LucideIcon; label: string; value: ReactNode; iconColor?: string }[] = [
  { icon: TriangleAlert, label: "Repeated Warning", value: "Mathematics", iconColor: "#F0AE30" },
  { icon: RefreshCw, label: "Warning Triggered", value: `${warningCount} Times` },
  { icon: Bell, label: "Status", value: <span className="student-badge">Needs Attention</span> },
  { icon: CalendarDays, label: "Last Warning", value: "Oct 20, 2026" },
];

export default function EarlyWarning() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="student-page">
      <PageBanner
        imageSrc={bulbImg}
        withWaves
        title="Let's Improve Together!"
        description="Your learning journey matters. Check your alerts and take small steps to improve."
      />

      <section className="student-stats">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <div className="student-cols">
        {/* ===== Left column ===== */}
        <div>
          <section className="student-card">
            <div className="section-head">
              <Megaphone size={20} color="#2460C6" />
              <h2>Why Did I Receive This Warning?</h2>
            </div>
            <p>
              Your Mathematics scores dropped across your last {chartData.length} recorded assessments (
              {scores.join(" -> ")}), so this warning has been triggered {warningCount} times.
              {showMore && " Some topics may need more practice, especially problem solving."}
            </p>
            <button
              type="button"
              className={`student-badge student-toggle${showMore ? " open" : ""}`}
              onClick={() => setShowMore(!showMore)}
              aria-expanded={showMore}
            >
              {showMore ? "Show Less" : "Show More"}
              <ChevronDown size={14} />
            </button>
          </section>

          <section className="student-card">
            <div className="student-row">
              <h2>Subjects That Need Improvement</h2>
              <span className="student-badge">
                {weakSubjects.length} of {totalSubjects} subjects
              </span>
            </div>

            <div className="student-subjects">
              {weakSubjects.map((subject) => {
                const SubjectIcon = subjectIcons[subject.name] ?? Target;
                return (
                  <div className={`student-subject${subject.warning ? " is-warning" : ""}`} key={subject.name}>
                    <div className="student-row">
                      <div className="subject-head">
                        <span className="subject-icon">
                          <SubjectIcon size={18} />
                        </span>
                        <h3>{subject.name}</h3>
                        {subject.warning && <span className="student-badge strong">Warning subject</span>}
                      </div>
                      <strong className="subject-score">{subject.score}%</strong>
                    </div>
                    <p>Focus: {subject.focus}</p>
                  </div>
                );
              })}
            </div>

            <p className="on-track">
              <CircleCheck size={16} color="#2460C6" />
              The other {otherOnTrack} subjects are on track.
            </p>
          </section>

          <section className="student-card">
            <div className="student-row">
              <h2>Detailed Assessment Breakdown</h2>
              <button type="button" className="student-badge student-badge-button">
                View All
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Assessment Name</th>
                  <th>Date</th>
                  <th>Student Score</th>
                  <th>Max Score</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {assessments.map((assessment) => (
                  <tr key={assessment.name}>
                    <td>{assessment.name}</td>
                    <td>{assessment.date}</td>
                    <td>{assessment.score}</td>
                    <td>{assessment.maxScore}</td>
                    <td>
                      <span className={assessment.status === "Good" ? "student-badge" : "student-badge strong"}>
                        {assessment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="student-card student-note">
            <Info size={18} color="#2460C6" />
            <p>Keep practicing and reviewing your feedback to improve your academic performance.</p>
          </section>
        </div>

        {/* ===== Right column ===== */}
        <div>
          <section className="student-card">
            <h2>My Academic Performance</h2>

            <div className="perf-top">
              <div className="perf-score">
                <svg viewBox="0 0 36 36" className="student-donut" role="img" aria-label={`Average ${average}%`}>
                  <circle cx="18" cy="18" r="15.9155" className="donut-bg" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    className="donut-fg"
                    strokeDasharray={`${average} ${100 - average}`}
                    strokeDashoffset="25"
                  />
                  <text x="18" y="20.5" textAnchor="middle" className="donut-text">
                    {average}%
                  </text>
                </svg>
                <span className="perf-caption">Mathematics Average</span>
              </div>

              <div className="perf-meta">
                <div>
                  <span className="perf-label">Performance Level</span>
                  <span className="student-badge">Needs Improvement</span>
                </div>
                <div>
                  <span className="perf-label">Trend</span>
                  <span className="student-badge">{isDecreasing ? "Decreasing" : "Increasing"}</span>
                </div>
              </div>
            </div>

            <svg className="student-chart" viewBox="0 0 300 130" role="img" aria-label={`Scores went ${scores.join(" to ")}`}>
              {[100, 50, 0].map((v) => (
                <g key={v}>
                  <line x1="32" x2="290" y1={toY(v)} y2={toY(v)} className="chart-grid" />
                  <text x="0" y={toY(v) + 4} className="chart-axis">{v}%</text>
                </g>
              ))}

              <polygon points={areaPoints} className="chart-area" />
              <polyline points={linePoints} fill="none" stroke="#2460C6" strokeWidth="3" />

              {chartData.map((a, i) => (
                <g key={a.name} fill="#2460C6">
                  <circle cx={toX(i)} cy={toY(a.score)} r="5" />
                  <text x={toX(i)} y={toY(a.score) - 9} textAnchor="middle" className="chart-value">
                    {a.score}
                  </text>
                  <text x={toX(i)} y="125" textAnchor="middle" className="chart-axis">
                    {a.name}
                  </text>
                </g>
              ))}
            </svg>
          </section>

          <section className="student-card">
            <h2>How Can I Improve?</h2>
            <ul className="student-list checklist">
              {improvementTips.map((tip) => (
                <li key={tip}>
                  <CircleCheck size={16} color="#2460C6" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <Link className="student-btn student-btn-wide" to="/student/grades">
              <Play size={14} fill="currentColor" stroke="none" />
              Go to Mathematics Course
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
