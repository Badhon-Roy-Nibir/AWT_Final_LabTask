interface DahboardHeaderProps{
    title: string;
    tagline: string;
    favoriteCount: number;
}

export default function DashboardHeader({title, tagline, favoriteCount}: DahboardHeaderProps){
    return(
        <header className="dashboard-header">
            <div className="header-content">
                <h1>{title}</h1>
                <p>{tagline}</p>
                <h3 className="favorite-count">Favorite Students: {favoriteCount}</h3>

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