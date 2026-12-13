interface CourseTagsProps{
    courseName: string;
    color: string;
}
export default function CourseTag({courseName, color}: CourseTagsProps){
    return (
        <span className="course-tag" style={{backgroundColor: color}}>
            {courseName}
        </span>
    );
}