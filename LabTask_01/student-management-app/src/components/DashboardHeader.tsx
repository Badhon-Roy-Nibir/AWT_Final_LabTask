import { useStudents } from "../context/StudentContext";
import {useTheme} from "../context/ThemeContext"
interface DahboardHeaderProps{
    title: string;
    tagline: string;
}

export default function DashboardHeader({title, tagline}: DahboardHeaderProps){
    const {theme, toggleTheme} = useTheme();
    const {favoriteIds} = useStudents();
    return(
        <header className="dashboard-header">
            <div className="header-content">
                <h1>{title}</h1>
                <p>{tagline}</p>
            </div>
            <div className="header-action">
                <span className="favorite-count">{favoriteIds.length}</span>
                <button className="theme-toggle" onClick={toggleTheme}>
                    {theme === "light" ? "Dark Mode" : "Light Mode"}
                </button>
            </div>
            <nav className="navbar">
                <a href="#home">Home</a>
                <a href="#students">Students</a>
                <a href="#courses">Courses</a>
                <a href="#about">About</a>
            </nav>
        </header>
    );

}