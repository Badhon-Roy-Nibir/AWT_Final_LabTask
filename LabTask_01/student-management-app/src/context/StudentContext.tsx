import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { student } from "../types/student";
import { studentData } from "../data/students";

interface StudentContextType {
  students: student[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortOrder: string;
  setSortOrder: (order: string) => void;
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
  addStudent: (student: student) => void;
  removeStudent: (id: number) => void;
}

const studentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({children}: {children: ReactNode}){
    const [students, setStudents] = useState<student[]>(()=>{
        try{
            const savedStudents = localStorage.getItem("students");
            if(savedStudents){
                return JSON.parse(savedStudents) as student[];
            }
        }catch(error){
            console.error("Could not load students:", error);
        }
        return studentData;
    });

    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

    const toggleFavorite = (id: number) => {
        setFavoriteIds(previous => previous.includes(id)
        ? previous.filter(favoriteId => favoriteId !== id) : [...previous, id]);
    };
    const addStudent = (student: student) => {
        setStudents(previous => [...previous, student]);
    };
    const removeStudent = (id: number) => {
        setStudents(previous => previous.filter(student => student.id !== id));
        setFavoriteIds(previous => previous.filter(favoriteId => favoriteId !== id));
    };

    return(
        <studentContext.Provider value={{students, searchQuery, setSearchQuery, sortOrder, setSortOrder, favoriteIds, toggleFavorite,
        addStudent, removeStudent}}>{children}</studentContext.Provider>
    )



}

export function useStudents(){
    const context = useContext(studentContext);
    if(!context){
        throw new Error("useStudents must be used inside StudentProvider");
    }
    return context;
}