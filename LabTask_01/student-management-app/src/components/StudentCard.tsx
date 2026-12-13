import type { student } from "../types/student";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

interface StudentCardProps extends student{
    isFavorite: boolean;
    onToggleFavorite: (id: number) => void;
}

export default function StudentCard({name, id, avatar, gpa, major, credits, courses, isFavorite, onToggleFavorite}: StudentCardProps ){

    return(
        <div className="student-card" >
            <div className="student-info">
                <img src={avatar} alt={name} className="student-avatar"></img>

                <div >
                    <h2>{name}</h2>
                    <p>Student ID: {id}</p>
                    <p>{major}</p>
                </div>
                <button className={`favorite-button ${isFavorite ? "favorited" : ""}`} onClick={()=> onToggleFavorite(id)}>
                    {isFavorite ? "favorited" : "Add favorite"}
                </button>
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
            </div>
        </div>
    );

}