import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./StudentDashboard.css";
import heroImg from "../../assets/images/student-dashboard/hero.png";
import robotImg from "../../assets/images/student-dashboard/robot.png";
import mathImg from "../../assets/images/student-dashboard/math.png";
import arabicImg from "../../assets/images/student-dashboard/arabic.png";
import scienceImg from "../../assets/images/student-dashboard/science.png";

const paths = {
  cap: "M2 9l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5",
  chart: "M5 20v-6M12 20V9M19 20V4",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4",
  alert: "M12 4l9 16H3zM12 10v4M12 17v.5",
  book: "M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v14",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2",
};

type IconName = keyof typeof paths;

const Icon = ({ name }: { name: IconName }) => (
  <svg className="sd-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d={paths[name]} />
  </svg>
);

const stats: { title: string; value: string; icon: IconName }[] = [
  { title: "Courses Enrolled", value: "6", icon: "cap" },
  { title: "Overall Average Grade", value: "81%", icon: "chart" },
  { title: "Attendance Rate", value: "95%", icon: "calendar" },
  { title: "Academic Alerts", value: "2", icon: "alert" },
];

const courses = [
  { name: "Mathematics", code: "MATH101", grade: "Good", tone: "blue", mark: 80, progress: 70, image: mathImg },
  { name: "Arabic Language", code: "ARAB102", grade: "Excellent", tone: "navy", mark: 85, progress: 80, image: arabicImg },
  { name: "Science", code: "SCI103", grade: "Needs Attention", tone: "amber", mark: 68, progress: 65, image: scienceImg },
];

const alerts = [
  { subject: "Science", badge: "High Priority", text: "Your latest quiz score is 62%. Some topics need more practice." },
  { subject: "Mathematics", badge: "Needs Attention", text: "Your Mathematics homework is overdue by 1 day." },
];

const activities = [
  { title: "New grade recorded: Mathematics Quiz", detail: "Today, 10:30 AM" },
  { title: "New alert: Science Quiz needs practice", detail: "Today, 9:00 AM" },
  { title: "Test result updated: Arabic Language", detail: "Yesterday, 2:15 PM" },
];

type HeadingProps = {
  icon: IconName;
  title: string;
  note?: string;
  children?: ReactNode;
};

const Heading = ({ icon, title, note, children }: HeadingProps) => (
  <div className="sd-heading">
    <Icon name={icon} />
    <h2>{title}</h2>
    {note && <span className="sd-muted">{note}</span>}
    {children && <div className="sd-heading-end">{children}</div>}
  </div>
);

function StudentDashboard() {
  return (
    <div className="student-dashboard">
      <section className="sd-welcome">
        <h1>Welcome Back, Student!</h1>
        <p>Your learning journey continues. Keep making steady progress!</p>
        <div className="sd-overall">
          <span>Overall Progress</span>
          <div className="sd-track" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>
            <div style={{ width: "75%" }} />
          </div>
          <strong>75%</strong>
          <Link className="sd-btn" to="/student/grades">Continue Learning</Link>
        </div>
        <img className="sd-hero-img" src={heroImg} alt="" />
      </section>

      <section className="sd-stats">
        {stats.map((s) => (
          <div className="sd-card sd-stat" key={s.title}>
            <span className="sd-stat-icon"><Icon name={s.icon} /></span>
            <div><p>{s.title}</p><strong>{s.value}</strong></div>
          </div>
        ))}
      </section>

      <div className="sd-grid">
        <section className="sd-card sd-courses">
          <Heading icon="book" title="My Courses" note="(Showing 3 of 5 Courses)">
            {/* Courses page route is not built yet, so a plain anchor is kept for now */}
            <a href="/student/courses">View All</a>
          </Heading>
          <div className="sd-course-list">
            {courses.map((c) => (
              <article className="sd-course" key={c.code}>
                <img src={c.image} alt="" loading="lazy" decoding="async" />
                <div className="sd-row">
                  <h3>{c.name}</h3>
                  <span className={`sd-badge ${c.tone}`}>{c.grade}</span>
                </div>
                <div className="sd-row"><span>Current Grade</span><strong>{c.mark}%</strong></div>
                <div className="sd-row"><span>Progress</span><strong>{c.progress}%</strong></div>
                <div className="sd-track" role="progressbar" aria-valuenow={c.progress} aria-valuemin={0} aria-valuemax={100}>
                  <div style={{ width: `${c.progress}%` }} />
                </div>
                <a href="/student/courses">Open Course</a>
              </article>
            ))}
          </div>
        </section>

        <section className="sd-card sd-tutor">
          <span className="sd-badge blue">AI Tutor</span>
          <h2>Need help with your studies?</h2>
          <p>Ask our AI Tutor for homework help and step-by-step explanations.</p>
          <button className="sd-btn" type="button">Ask AI Tutor</button>
          <img src={robotImg} alt="" loading="lazy" decoding="async" />
        </section>

        <section className="sd-card sd-third">
          <Heading icon="calendar" title="Overall Attendance" />
          <div className="sd-attendance">
            <div className="sd-circle"><strong>95%</strong></div>
            <ul>
              <li><span>Total Days</span><strong>100 Days</strong></li>
              <li><span>Present</span><strong>95 Days</strong></li>
              <li className="absent"><span>Absent</span><strong>5 Days</strong></li>
            </ul>
          </div>
          <Link className="sd-footer-link" to="/student/attendance">View Details</Link>
        </section>

        <section className="sd-card sd-third">
          <Heading icon="alert" title="Early Warning">
            <span className="sd-badge blue">2 Active</span>
          </Heading>
          {alerts.map((a) => (
            <div className="sd-alert" key={a.subject}>
              <div className="sd-row">
                <h3>{a.subject}</h3>
                <span className="sd-badge blue">{a.badge}</span>
              </div>
              <p>{a.text}</p>
              <Link to="/student/early-warning">View Details</Link>
            </div>
          ))}
          <Link className="sd-footer-link" to="/student/early-warning">View All Alerts</Link>
        </section>

        <section className="sd-card sd-third">
          <Heading icon="clock" title="Recent Activity">
            <Link to="/student/grades">View All Activity</Link>
          </Heading>
          <ul className="sd-timeline">
            {activities.map((a) => (
              <li key={a.title}><h3>{a.title}</h3><p>{a.detail}</p></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default StudentDashboard;
