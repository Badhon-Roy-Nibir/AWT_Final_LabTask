import { useState, useEffect } from "react";

import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControl";

import { studentData } from "./data/students";

import type { student } from "./types/student";

import "./App.css";

function App() {

    const [students, setStudents] = useState<student[]>([]);

    const [loading, setLoading] = useState<boolean>(true);

    const [searchQuery, setSearchQuery] = useState<string>("");

    const [sortOrder, setSortOrder] = useState<string>("default");

    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);


    useEffect(() => {

        const timer = setTimeout(() => {

            setStudents(studentData);

            setLoading(false);

        }, 1500);

        return () => clearTimeout(timer);

    }, []);


    const toggleFavorite = (id: number) => {

        setFavoriteIds((previousFavorites) => {

            if (previousFavorites.includes(id)) {

                return previousFavorites.filter(
                    (favoriteId) => favoriteId !== id
                );

            }

            return [...previousFavorites, id];

        });

    };


    const filteredStudents = students.filter((student) => {

        const query = searchQuery.toLowerCase().trim();

        return (
            student.name.toLowerCase().includes(query) ||
            student.major.toLowerCase().includes(query)
        );

    });


    const sortedStudents = [...filteredStudents].sort((a, b) => {

        if (sortOrder === "name") {

            return a.name.localeCompare(b.name);

        }

        if (sortOrder === "gpa") {

            return b.gpa - a.gpa;

        }

        return 0;

    });


    useEffect(() => {

        document.title =
            `Dashboard — ${sortedStudents.length} Students`;

    }, [sortedStudents.length]);


    const averageGPA = students.length > 0
        ? students.reduce(
            (total, student) => total + student.gpa, 0
        ) / students.length
        : 0;


    return (

        <div className="app">

            <DashboardHeader
                title="Student Dashboard"
                tagline="Manage students and academic performance"
                favoriteCount={favoriteIds.length}
            />


            <main className="dashboard-container" id="home">



                <section className="overview">

                    <h2>Dashboard Overview</h2>

                    <div className="overview-stats">

                        <StatBadge
                            label="Total Students"
                            value={students.length}
                        />

                        <StatBadge
                            label="Average GPA"
                            value={averageGPA.toFixed(2)}
                        />

                        <StatBadge
                            label="Total Favorites"
                            value={favoriteIds.length}
                        />

                    </div>

                </section>



                <section className="filter-section">

                    <h2>Find Students</h2>

                    <SearchBar
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />

                    <SortControls
                        sortOrder={sortOrder}
                        setSortOrder={setSortOrder}
                    />

                </section>



                <section className="students-section" id="students">

                    <h2>Our Students ({sortedStudents.length})</h2>


                    {loading ? (

                        <div className="loading-container">

                            <div className="spinner"></div>

                            <p>Loading students...</p>

                        </div>

                    ) : sortedStudents.length === 0 ? (

                        <p className="no-results">
                            No students found!
                        </p>

                    ) : (

                        <div className="student-grid">

                            {sortedStudents.map((student) => (

                                <StudentCard
                                    key={student.id}
                                    {...student}
                                    isFavorite={favoriteIds.includes(student.id)}
                                    onToggleFavorite={toggleFavorite}
                                />

                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>

    );

}

export default App;