interface SearchBarProps{
    searchQuery: string;
    setSearchQuery: (query: string)=>void;

}

export default function SearchBar({searchQuery, setSearchQuery}: SearchBarProps){
    return(
        <div className="search-container">
            <input type="text" placeholder="search by student name or major" value={searchQuery}
            onChange={(e)=> setSearchQuery(e.target.value)} className="search-input"></input>
        </div>
    )

}