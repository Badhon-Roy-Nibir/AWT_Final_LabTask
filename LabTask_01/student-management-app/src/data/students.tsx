import type { student } from "../types/student";

export const studentData: student[] = [
    {
        id: 101,
        name: "Rahim Ahmed",
        avatar: "https://i.pravatar.cc/150?img=12",
        gpa: 3.85,
        major: "Computer Science",
        credits: 90,
        courses: [
            { name: "React JS", color: "#dbeafe" },
            { name: "Database", color: "#dcfce7" },
            { name: "Networking", color: "#fef3c7" }
        ]
    },
    {
        id: 102,
        name: "Karim Hasan",
        avatar: "https://i.pravatar.cc/150?img=13",
        gpa: 3.65,
        major: "Software Engineering",
        credits: 85,
        courses: [
            { name: "Java", color: "#fce7f3" },
            { name: "Spring Boot", color: "#dcfce7" }
        ]
    },
    {
        id: 103,
        name: "Nusrat Jahan",
        avatar: "https://i.pravatar.cc/150?img=44",
        gpa: 3.92,
        major: "Data Science",
        credits: 96,
        courses: [
            { name: "Python", color: "#dbeafe" },
            { name: "Machine Learning", color: "#fef3c7" }
        ]
    },
    {
        id: 104,
        name: "Sadia Islam",
        avatar: "https://i.pravatar.cc/150?img=47",
        gpa: 3.75,
        major: "Information Technology",
        credits: 88,
        courses: [
            { name: "Cyber Security", color: "#fce7f3" },
            { name: "Cloud Computing", color: "#dcfce7" }
        ]
    }
];