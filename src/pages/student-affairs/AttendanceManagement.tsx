
import { useState } from "react";

import Button from "../../components/common/Button";
import Select from "../../components/common/Select";
import Input from "../../components/common/Input";
import Table from "../../components/common/Table";

import CalendarIcon from "../../assets/images/calendar-icon.svg";
import ClipboardClock from "../../assets/images/clipboard-clock.svg";
import BannerDecoration from "../../assets/images/banner-decoration.svg";
import StudentsIcon from "../../assets/images/svg_margin.svg";
import AbsentIcon from "../../assets/images/svg_margin (2).svg";
import SummaryDecoration from "../../assets/images/Frame.svg";

import "./AttendanceManagement.css";

type AttendanceStatus = "Present" | "Absent";

interface Student {
  id: string;
  name: string;
  status: AttendanceStatus;
  notes: string;
}

// Mock students for each class
const mockStudentsByClass: Record<string, Student[]> = {
  "7A": [
    { id: "701", name: "Omar Ahmed", status: "Present", notes: "" },
    { id: "702", name: "Leen Mohamed", status: "Absent", notes: "" },
    { id: "703", name: "Youssef Khaled", status: "Present", notes: "" },
    { id: "704", name: "Mariam Essam", status: "Absent", notes: "" },
    { id: "705", name: "Ziad Hassan", status: "Present", notes: "" },
  ],

  "7B": [
    { id: "706", name: "Ahmed Mostafa", status: "Present", notes: "" },
    { id: "707", name: "Salma Ali", status: "Present", notes: "" },
    { id: "708", name: "Khaled Samir", status: "Absent", notes: "" },
    { id: "709", name: "Nour Hany", status: "Present", notes: "" },
    { id: "710", name: "Malak Tarek", status: "Absent", notes: "" },
  ],

  "8A": [
    { id: "801", name: "Adam Mohamed", status: "Present", notes: "" },
    { id: "802", name: "Jana Ahmed", status: "Absent", notes: "" },
    { id: "803", name: "Omar Samy", status: "Present", notes: "" },
    { id: "804", name: "Farida Ali", status: "Present", notes: "" },
    { id: "805", name: "Youssef Adel", status: "Absent", notes: "" },
  ],

  "8B": [
    { id: "806", name: "Mariam Omar", status: "Present", notes: "" },
    { id: "807", name: "Seif Ahmed", status: "Absent", notes: "" },
    { id: "808", name: "Laila Hassan", status: "Present", notes: "" },
    { id: "809", name: "Ali Mahmoud", status: "Present", notes: "" },
    { id: "810", name: "Nourhan Samir", status: "Absent", notes: "" },
  ],
};

function RefreshIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  );
}

function PresentIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <circle cx="26" cy="26" r="26" fill="#2864C8" />
      <path
        d="M14 26.5L22 34.5L38 18.5"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
      <path d="M17 21v-8H7v8M7 3v5h8" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="10" />
      <path
        d="M12 10v7m0-10h.01"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2864C8"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </svg>
  );
}

function AttendanceManagement() {
  const [selectedClass, setSelectedClass] = useState("7A");
  const [selectedDate, setSelectedDate] = useState("");

  const [students, setStudents] = useState<Student[]>(
    mockStudentsByClass["7A"].map((student) => ({ ...student }))
  );

  const [lastUpdated, setLastUpdated] = useState("Not saved yet");
  const [savedAttendance, setSavedAttendance] = useState(false);
  const [lockedStudents, setLockedStudents] = useState<string[]>([]);

  // Remember which class and date were loaded
  const [loadedClass, setLoadedClass] = useState("7A");
  const [loadedDate, setLoadedDate] = useState("");

  const classOptions = [
    { label: "Grade 7 - Section A", value: "7A" },
    { label: "Grade 7 - Section B", value: "7B" },
    { label: "Grade 8 - Section A", value: "8A" },
    { label: "Grade 8 - Section B", value: "8B" },
  ];

  // Attendance summary
  const totalStudents = students.length;

  const presentStudents = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentStudents = students.filter(
    (student) => student.status === "Absent"
  ).length;

  const presentPercentage = totalStudents
    ? Math.round((presentStudents / totalStudents) * 100)
    : 0;

  const absentPercentage = totalStudents
    ? Math.round((absentStudents / totalStudents) * 100)
    : 0;

  // Update attendance status
  const updateStatus = (id: string, status: AttendanceStatus) => {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, status } : student
      )
    );

    setSavedAttendance(false);
    setLastUpdated("Unsaved changes");
  };

  // Update student notes
  const updateNote = (id: string, notes: string) => {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, notes } : student
      )
    );

    setSavedAttendance(false);
    setLastUpdated("Unsaved changes");
  };

  // Lock or unlock one student
  const toggleEdit = (id: string) => {
    setLockedStudents((current) =>
      current.includes(id)
        ? current.filter((studentId) => studentId !== id)
        : [...current, id]
    );
  };

  // Load students according to selected class
  const handleLoadStudents = () => {
    if (!selectedDate) {
      alert("Please select a date first.");
      return;
    }

    const classStudents = mockStudentsByClass[selectedClass] || [];

    setStudents(
      classStudents.map((student) => ({ ...student }))
    );

    setLoadedClass(selectedClass);
    setLoadedDate(selectedDate);

    setSavedAttendance(false);
    setLockedStudents([]);
    setLastUpdated("Not saved yet");
  };

  // Save attendance
  const handleSaveAttendance = () => {
    if (!selectedDate) {
      alert("Please select a date first.");
      return;
    }

    if (
      selectedClass !== loadedClass ||
      selectedDate !== loadedDate
    ) {
      alert("Please load students for the selected class and date first.");
      return;
    }

    setSavedAttendance(true);
    setLockedStudents(students.map((student) => student.id));
    setLastUpdated(new Date().toLocaleString());

    alert("Attendance saved successfully!");
  };

  // Table columns
  const columns = [
    { key: "studentNumber", label: "Student Number" },
    { key: "studentName", label: "Student Name" },
    { key: "status", label: "Status" },
    { key: "notes", label: "Notes" },
    { key: "actions", label: "Actions" },
  ];

  // Table data
  const tableData = students.map((student) => {
    const isLocked = lockedStudents.includes(student.id);

    return {
      studentNumber: student.id,
      studentName: student.name,

      status: (
        <div className="attendance-status-actions">
          <Button
            variant={student.status === "Present" ? "primary" : "secondary"}
            disabled={isLocked}
            onClick={() => updateStatus(student.id, "Present")}
          >
            <CheckIcon />
            Present
          </Button>

          <Button
            variant={student.status === "Absent" ? "primary" : "secondary"}
            disabled={isLocked}
            onClick={() => updateStatus(student.id, "Absent")}
          >
            <CrossIcon />
            Absent
          </Button>
        </div>
      ),

      notes: (
        <Input
          placeholder="Write a note..."
          value={student.notes}
          disabled={isLocked}
          onChange={(value) => updateNote(student.id, value)}
        />
      ),

      actions: (
        <Button
          variant="secondary"
          disabled={!savedAttendance}
          onClick={() => toggleEdit(student.id)}
        >
          {isLocked ? <PencilIcon /> : <CheckIcon />}
        </Button>
      ),
    };
  });

  return (
    <div className="attendance-page">

      {/* Attendance Banner */}
      <section className="attendance-banner">
        <div className="attendance-banner-illustration">
          <img src={ClipboardClock} alt="" />
        </div>

        <div className="attendance-banner-content">
          <div className="attendance-calendar">
            <img src={CalendarIcon} alt="" />
          </div>

          <div className="attendance-banner-text">
            <h1>Attendance Management</h1>
            <p>
              Register and view your students' attendance easily.
            </p>
            <img
              src={BannerDecoration}
              alt=""
              className="banner-decoration"
            />
          </div>
        </div>
      </section>

      {/* Attendance Filters */}
      <section className="attendance-filters">
        <div className="filter-item">
          <Select
            label="Class"
            options={classOptions}
            value={selectedClass}
            onChange={setSelectedClass}
          />
        </div>

        <div className="filter-item filter-item--date">
          <Input
            label="Date"
            type="date"
            value={selectedDate}
            onChange={setSelectedDate}
          />
        </div>

        <Button onClick={handleLoadStudents}>
          <RefreshIcon />
          Load Students
        </Button>
      </section>

      {/* Summary Cards */}
      <section className="attendance-summary">

        <div className="summary-card">
          <div className="summary-icon">
            <img src={StudentsIcon} alt="" />
          </div>

          <div className="summary-info">
            <h3>Total Students</h3>
            <p>{totalStudents}</p>
          </div>

          <img
            src={SummaryDecoration}
            alt=""
            className="summary-decoration"
          />
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <PresentIcon />
          </div>

          <div className="summary-info">
            <h3>Present Today</h3>
            <p>
              {presentStudents} <span>({presentPercentage}%)</span>
            </p>
          </div>

          <img
            src={SummaryDecoration}
            alt=""
            className="summary-decoration"
          />
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <img src={AbsentIcon} alt="" />
          </div>

          <div className="summary-info">
            <h3>Absent Today</h3>
            <p>
              {absentStudents} <span>({absentPercentage}%)</span>
            </p>
          </div>

          <img
            src={SummaryDecoration}
            alt=""
            className="summary-decoration"
          />
        </div>

      </section>

      {/* Students Attendance Table */}
      <section className="attendance-table-section">
        <Table
          columns={columns}
          data={tableData}
          emptyMessage="No students available"
        />
      </section>

      {/* Attendance Footer */}
      <section className="attendance-footer">

        <div className="attendance-last-updated">
          <InfoIcon />

          <span>Last updated: {lastUpdated}</span>

          <button
            type="button"
            className="attendance-refresh-button"
            onClick={handleLoadStudents}
            aria-label="Reload attendance"
          >
            <RefreshIcon />
          </button>
        </div>

        <Button onClick={handleSaveAttendance}>
          <SaveIcon />
          Save Attendance
          <span className="save-arrow">→</span>
        </Button>

      </section>

    </div>
  );
}

export default AttendanceManagement;
