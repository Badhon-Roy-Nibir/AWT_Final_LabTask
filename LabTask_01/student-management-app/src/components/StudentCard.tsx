import { useStudents } from "../context/StudentContext";
import type { student } from "../types/student";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

interface StudentCardProps extends student{}

export default function StudentCard({name, id, avatar, gpa, major, credits, courses}: StudentCardProps ){
    const {favoriteIds, toggleFavorite, removeStudent} = useStudents();

    const isFavorite = favoriteIds.includes(id);

    return(
        <div className="student-card" >
            <div className="student-info">
                <img src={avatar} alt={name} className="student-avatar"></img>

                <div >
                    <h2>{name}</h2>
                    <p>Student ID: {id}</p>
                    <p>{major}</p>
                </div>
                <div className="student-stats">
                    <StatBadge label="GPA" value={gpa}></StatBadge>
                    <StatBadge label="Credits" value={credits}></StatBadge>
                </div>
                <div className="courses-section">
                    <h4>Enrolled Courses</h4>
                    <div className="course-list">
                        {courses.map((courses, index)=>(
                            <CourseTag key={index} courseName={courses.name} color={courses.color}></CourseTag>
                        ))}
                    </div>
                </div>
                <div className="student-action">
                    <button className={`favorite-btn ${isFavorite ? "favorited" : ""}`} onClick={() => toggleFavorite(id)}>
                        {isFavorite ? "Favorited" : "Add favorite"}
                    </button>
                    <button className="remove-btn" onClick={()=>{
                        if(window.confirm(`Remove ${name} from dashboard`)){
                            removeStudent(id);
                        }
                    }}>Remove Student</button>
                </div>

            </div>
        </div>
    );

}