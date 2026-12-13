import { useStudents } from "../context/StudentContext";


export default function SearchBar(){
    const {searchQuery, setSearchQuery} = useStudents();
    return(
        <div className="search-container">
            <input type="text" placeholder="search by student name or major" value={searchQuery}
            onChange={(e)=> setSearchQuery(e.target.value)} className="search-input"></input>
        </div>
    )

}