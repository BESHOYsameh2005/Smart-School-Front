import { CalendarCheck, CircleCheck, CircleX } from "lucide-react";
import PageBanner from "../../components/student/PageBanner";
import StatCard from "../../components/student/StatCard";
import { attendanceRecords, attendanceSummary } from "../../data/studentData";
import "./student.css";

const { totalDays, presentDays } = attendanceSummary;
const absentDays = totalDays - presentDays;
const attendanceRate = Math.round((presentDays / totalDays) * 100);

export default function MyAttendance() {
  return (
    <div className="student-page">
      <PageBanner icon={CalendarCheck} title="My Attendance" description="Check your attendance record." />

      <section className="student-stats">
        <StatCard icon={CalendarCheck} label="Total Days" value={totalDays} />
        <StatCard icon={CircleCheck} label="Present" value={presentDays} />
        <StatCard icon={CircleX} label="Absent" value={absentDays} />
      </section>

      <section className="student-card">
        <div className="student-row"><h2>Attendance Rate</h2><strong>{attendanceRate}%</strong></div>
        <div className="student-bar"><div style={{ width: `${attendanceRate}%` }} /></div>
      </section>

      <section className="student-card">
        <h2>Recent Days</h2>
        <table>
          <thead><tr><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {attendanceRecords.map((record) => (
              <tr key={record.date}>
                <td>{record.date}</td>
                <td><span className={record.isPresent ? "student-badge" : "student-badge strong"}>{record.isPresent ? "Present" : "Absent"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
