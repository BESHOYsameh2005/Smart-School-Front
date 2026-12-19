
import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";


import MainLayout from "./components/layout/MainLayout";
import Button from "./components/common/Button";
import Input from "./components/common/Input";
import Table from "./components/common/Table";
import Card from "./components/common/Card";
import Modal from "./components/common/Modal";
import Select from "./components/common/Select";
import LoginPage from "./pages/Login";
import AttendanceManagement from "./pages/student-affairs/AttendanceManagement";



function TestPage({ title }: { title: string }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>Welcome to Smart School</p>
    </div>
  );
}

// Button Component Test

function ButtonTest() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Button Components Test</h2>

      <h3>1. Button Variants</h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Button variant="primary">Primary Button</Button>
        <Button variant="secondary">Secondary Button</Button>
        <Button variant="danger">Danger Button</Button>
      </div>

      <h3>2. Button Sizes</h3>
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
      </div>

      <h3>3. Button States</h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
      </div>

      <h3>4. Click Test</h3>
      <Button onClick={() => alert("Button is working!")}>
        Click Me
      </Button>
    </div>
  );
}


// Input Component Test

function InputTest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [grade, setGrade] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "450px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <h2>Input Components Test</h2>

      <Input
        label="Full Name"
        placeholder="Enter your name"
        value={name}
        onChange={setName}
        required
      />

      <Input
  label="Email Address"
  type="email"
  placeholder="example@school.com"
  value={email}
  onChange={setEmail}
  required
/>
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={setPassword}
      />

      <Input
        label="Student Grade"
        type="number"
        placeholder="Enter grade (0-100)"
        value={grade}
        onChange={setGrade}
        min={0}
        max={100}
      />

      <Input
        label="Attendance Date"
        type="date"
        value={date}
        onChange={setDate}
      />

      <Input
        label="Attendance Notes"
        placeholder="Enter notes"
        value={notes}
        onChange={setNotes}
      />

      <Input
        label="Disabled Input"
        placeholder="Cannot edit this"
        disabled
      />

      <Input
        label="Input with Error"
        placeholder="Enter your name"
        error="This field is required"
      />

      <div
        style={{
          padding: "15px",
          backgroundColor: "#eaf1ff",
          borderRadius: "8px",
        }}
      >
        <h3>Entered Values:</h3>
        <p>Name: {name || "Not entered"}</p>
        <p>Email: {email || "Not entered"}</p>
        <p>Grade: {grade || "Not entered"}</p>
        <p>Date: {date || "Not selected"}</p>
        <p>Notes: {notes || "Not entered"}</p>
      </div>
    </div>
  );
}


// Table Component Test

function TableTest() {
  const columns = [
    { key: "id", label: "Student ID" },
    { key: "name", label: "Student Name" },
    { key: "grade", label: "Grade" },
    { key: "status", label: "Attendance" },
  ];

  const students = [
    {
      id: "1001",
      name: "Ahmed Mohamed",
      grade: "First Preparatory",
      status: "Present",
    },
    {
      id: "1002",
      name: "Omar Ali",
      grade: "First Preparatory",
      status: "Absent",
    },
    {
      id: "1003",
      name: "Mariam Hassan",
      grade: "Second Preparatory",
      status: "Present",
    },
    {
      id: "1004",
      name: "Youssef Mahmoud",
      grade: "Third Preparatory",
      status: "Late",
    },
  ];

  return (
    <div style={{
      padding: "40px",
      display: "flex",
      flexDirection: "column",
      gap: "30px",
    }}>
      <h2>Table Component Test</h2>

      <div>
        <h3>Default Table</h3>
        <Table
          columns={columns}
          data={students}
          rowKey="id"
        />
      </div>

      <div>
        <h3>Striped Table</h3>
        <Table
          columns={columns}
          data={students}
          striped
          rowKey="id"
        />
      </div>

      <div>
        <h3>Compact Table</h3>
        <Table
          columns={columns}
          data={students}
          compact
          hoverable={false}
          rowKey="id"
        />
      </div>

      <div>
        <h3>Empty Table</h3>
        <Table
          columns={columns}
          data={[]}
          emptyMessage="No students found"
        />
      </div>

      <div>
        <h3>Loading Table</h3>
        <Table
          columns={columns}
          data={[]}
          loading
        />
      </div>
    </div>
  );
}

// Card Component Test

function CardTest() {
  return (
    <div style={{
      padding: "40px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      maxWidth: "600px",
    }}>
      <h2>Card Component Test</h2>

      <Card title="Default Card">
        <p>This is a basic card component.</p>
      </Card>

      <Card
        title="Attendance Overview"
        subtitle="Today's attendance summary"
      >
        <h2>85%</h2>
        <p>Attendance Rate</p>
      </Card>

      <Card
        title="Grade Information"
        subtitle="Student academic performance"
        padding="large"
      >
        <p>Average Grade: 92%</p>
      </Card>

      <Card
        title="Disabled Hover Effect"
        hoverable={false}
        padding="small"
      >
        <p>This card has no hover animation.</p>
      </Card>
    </div>
  );
}


// Modal Component Test

function ModalTest() {
  const [isOpen, setIsOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Modal Component Test</h2>

      <div style={{
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
      }}>
        <Button onClick={() => setIsOpen(true)}>
          Open Normal Modal
        </Button>

        <Button
          variant="secondary"
          onClick={() => setConfirmOpen(true)}
        >
          Open Confirmation Modal
        </Button>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Student Information"
      >
        <p>This is a normal modal.</p>
        <p>You can close it using the X button, Escape, or overlay.</p>

        <Button onClick={() => setIsOpen(false)}>
          Close
        </Button>
      </Modal>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm Attendance"
        closeOnOverlayClick={false}
        maxWidth="400px"
      >
        <p>Are you sure you want to save attendance?</p>

        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
          marginTop: "20px",
        }}>
          <Button
            variant="secondary"
            onClick={() => setConfirmOpen(false)}
          >
            Cancel
          </Button>

          <Button onClick={() => setConfirmOpen(false)}>
            Confirm
          </Button>
        </div>
      </Modal>
    </div>
  );
}


// Select Component Test

function SelectTest() {
  const [grade, setGrade] = useState("");
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [subject, setSubject] = useState("");

  const grades = [
    { label: "First Preparatory", value: "first" },
    { label: "Second Preparatory", value: "second" },
    { label: "Third Preparatory", value: "third" },
  ];

  const classes = [
    { label: "Class 1", value: "1" },
    { label: "Class 2", value: "2" },
    { label: "Class 3", value: "3" },
  ];

  const sections = [
    { label: "Section A", value: "A" },
    { label: "Section B", value: "B" },
    { label: "Section C", value: "C" },
  ];

  const subjects = [
    { label: "Arabic", value: "arabic" },
    { label: "English", value: "english" },
    { label: "Mathematics", value: "math" },
    { label: "Science", value: "science" },
  ];

  return (
    <div style={{ padding: "40px", maxWidth: "500px" }}>
      <h2>Select Component Test</h2>

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}>
        <Select
          label="Grade"
          options={grades}
          value={grade}
          onChange={setGrade}
          placeholder="Select Grade"
          required
        />

        <Select
          label="Class"
          options={classes}
          value={className}
          onChange={setClassName}
          placeholder="Select Class"
        />

        <Select
          label="Section"
          options={sections}
          value={section}
          onChange={setSection}
          placeholder="Select Section"
        />

        <Select
          label="Subject"
          options={subjects}
          value={subject}
          onChange={setSubject}
          placeholder="Select Subject"
        />

        <Select
          label="Disabled Select"
          options={grades}
          disabled
          placeholder="This is disabled"
        />

        <Select
          label="Select with Error"
          options={subjects}
          placeholder="Select Subject"
          error="Please select a subject"
        />
      </div>

      <div style={{ marginTop: "25px" }}>
        <h3>Selected Values:</h3>
        <p>Grade: {grade || "Not selected"}</p>
        <p>Class: {className || "Not selected"}</p>
        <p>Section: {section || "Not selected"}</p>
        <p>Subject: {subject || "Not selected"}</p>
      </div>
    </div>
  );
}


function App() {
  return (
    <Routes>
<Route path="/login" element={<LoginPage />} />
      {/* Button Test Route */}
      <Route
        path="/button-test"
        element={<ButtonTest />}
      />

      {/* Input Test Route */}
      <Route
        path="/input-test"
        element={<InputTest />}
      />

      {/* Table Test Route */}
      <Route
        path="/table-test"
        element={<TableTest />}
      />

      {/* Card Test Route */}
      <Route
        path="/card-test"
        element={<CardTest />}
      />

      {/* Modal Test Route */}
      <Route
        path="/modal-test"
        element={<ModalTest />}
      />

      {/* Select Test Route */}
      <Route
        path="/select-test"
        element={<SelectTest />}
      />

      <Route element={<MainLayout />}>
        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={<TestPage title="Student Dashboard" />}
        />

        <Route
          path="/student/grades"
          element={<TestPage title="My Grades" />}
        />

        <Route
          path="/student/attendance"
          element={<TestPage title="My Attendance" />}
        />

        <Route
          path="/student/early-warning"
          element={<TestPage title="Early Warning" />}
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher/dashboard"
          element={<TestPage title="Teacher Dashboard" />}
        />

        <Route
          path="/teacher/grades"
          element={<TestPage title="Grade Entry" />}
        />

        {/* Student Affairs Routes */}
        <Route
          path="/student-affairs/dashboard"
          element={<TestPage title="Student Affairs Dashboard" />}
        />

        <Route
          path="/student-affairs/attendance"
          element={<AttendanceManagement />}
        />
      </Route>

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;
