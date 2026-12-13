interface DahboardHeaderProps{
    title: string;
    tagline: string;
}

export default function DashboardHeader({title, tagline}: DahboardHeaderProps){
    return(
        <header className="dashboard-header">
            <div className="header-content">
                <h1>{title}</h1>
                <p>{tagline}</p>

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