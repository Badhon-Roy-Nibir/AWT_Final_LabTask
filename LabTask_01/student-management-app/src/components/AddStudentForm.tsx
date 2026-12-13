
import { useEffect, useState } from "react";
import { useStudents } from "../context/StudentContext";
import type { student } from "../types/student";

interface FormErrors {
  name?: string;
  id?: string;
  major?: string;
  gpa?: string;
}

function AddStudentForm() {
  const { students, addStudent } = useStudents();

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [major, setMajor] = useState("");
  const [gpa, setGpa] = useState("");
  const [courses, setCourses] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [notification, setNotification] = useState("");

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!studentId.trim()) {
      newErrors.id = "Student ID is required.";
    } else if (!/^\d+$/.test(studentId.trim())) {
      newErrors.id = "Student ID must contain only numbers.";
    } else if (students.some(student => student.id === Number(studentId))) {
      newErrors.id = "This Student ID already exists.";
    }

    if (!major.trim()) {
      newErrors.major = "Major is required.";
    }

    if (gpa.trim() === "") {
      newErrors.gpa = "GPA is required.";
    } else {
      const numericGpa = Number(gpa);

      if (!Number.isFinite(numericGpa) || numericGpa < 0 || numericGpa > 4) {
        newErrors.gpa = "GPA must be between 0.00 and 4.00.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    const courseList = courses
      .split(",")
      .map(course => course.trim())
      .filter(course => course.length > 0)
      .map((course, index) => ({
        name: course,
        color: ["#dbeafe", "#dcfce7", "#fef3c7", "#fce7f3"][index % 4]
      }));

    const newStudent: student = {
      name: name.trim(),
      id: Number(studentId),
      major: major.trim(),
      gpa: Number(gpa),
      avatar: `https://i.pravatar.cc/150?u=${studentId}`,
      credits: 0,
      courses: courseList
    };

    addStudent(newStudent);

    setName("");
    setStudentId("");
    setMajor("");
    setGpa("");
    setCourses("");
    setErrors({});

    setNotification(`${newStudent.name} was added successfully!`);
  };

  return (
    <section className="add-student-section" id="add-student">
      <h2>Add New Student</h2>
      <p className="form-description">
        Enter student information to register a new student.
      </p>

      {notification && (
        <div className="success-notification" role="status">
          <span>✓ {notification}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="student-form" noValidate>
        <div className="form-group">
          <label htmlFor="student-name">Full Name</label>
          <input
            id="student-name"
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          {errors.name && <small className="error-message">{errors.name}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="student-id">Student ID</label>
          <input
            id="student-id"
            type="text"
            inputMode="numeric"
            placeholder="Enter numeric student ID"
            value={studentId}
            onChange={e => setStudentId(e.target.value)}
          />
          {errors.id && <small className="error-message">{errors.id}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="student-major">Major</label>
          <input
            id="student-major"
            type="text"
            placeholder="Enter major"
            value={major}
            onChange={e => setMajor(e.target.value)}
          />
          {errors.major && <small className="error-message">{errors.major}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="student-gpa">GPA</label>
          <input
            id="student-gpa"
            type="number"
            step="0.01"
            min="0"
            max="4"
            placeholder="Example: 3.75"
            value={gpa}
            onChange={e => setGpa(e.target.value)}
          />
          {errors.gpa && <small className="error-message">{errors.gpa}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="student-courses">Courses</label>
          <input
            id="student-courses"
            type="text"
            placeholder="React, Database, Networking"
            value={courses}
            onChange={e => setCourses(e.target.value)}
          />
          <small className="field-hint">
            Separate course names with commas.
          </small>
        </div>

        <button type="submit" className="submit-btn">
          + Register Student
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;
