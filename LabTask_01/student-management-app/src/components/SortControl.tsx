interface SortControlProps{
    sortOrder: string;
    setSortOrder: (order: string)=>void;

}
export default function SortControls({sortOrder, setSortOrder}: SortControlProps){
    return (
        <div className="sort-controls">
            <button className={sortOrder === "default" ? "active" : ""} onClick={()=>setSortOrder("default")}>Default</button>

            <button className={sortOrder ===  "gpa" ? "active" : ""} onClick={()=> setSortOrder("gpa")}>Name A-Z</button>
            <button className={sortOrder ===  "name" ? "active" : ""} onClick={()=> setSortOrder("name")}>GPA High-Low</button>


        </div>
    )

}