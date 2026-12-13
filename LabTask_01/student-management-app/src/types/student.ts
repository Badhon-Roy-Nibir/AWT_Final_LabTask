export interface course {
    name: string;
    color: string;
}

export interface student{
    name: string,
    id: number,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: course[];
}