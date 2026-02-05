export const JOBS = [
    {
        id: 1,
        title: "Software Engineer - Frontend",
        company: "TechNova Solutions",
        location: "Remote / Bangalore",
        salary: "₹12L - ₹18L",
        tags: ["React", "JavaScript", "CSS"],
        posted: "2 days ago",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=TN"
    },
    {
        id: 2,
        title: "Full Stack Developer",
        company: "CloudScale Systems",
        location: "Hyderabad",
        salary: "₹15L - ₹25L",
        tags: ["Node.js", "React", "AWS"],
        posted: "1 day ago",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=CS"
    },
    {
        id: 3,
        title: "Graduate Engineer Trainee",
        company: "Global Soft",
        location: "Pune",
        salary: "₹6L - ₹10L",
        tags: ["Java", "C++", "SQL"],
        posted: "5 hours ago",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=GS"
    },
    {
        id: 4,
        title: "Data Analyst",
        company: "DataMinds Inc",
        location: "Mumbai",
        salary: "₹10L - ₹15L",
        tags: ["Python", "SQL", "Tableau"],
        posted: "3 days ago",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=DM"
    }
];

export const PREP_MATERIALS = [
    {
        category: "Aptitude",
        items: [
            { id: 1, title: "Quantitative Aptitude Basics", type: "notes", difficulty: "Easy" },
            { id: 2, title: "Logical Reasoning Patterns", type: "video", difficulty: "Medium" },
            { id: 3, title: "Data Interpretation Guide", type: "pdf", difficulty: "Hard" }
        ]
    },
    {
        category: "DSA",
        items: [
            { id: 4, title: "Arrays & Strings Mastery", type: "notes", difficulty: "Easy" },
            { id: 5, title: "Dynamic Programming Patterns", type: "notes", difficulty: "Hard" },
            { id: 6, title: "Graph Algorithms Explained", type: "pdf", difficulty: "Medium" }
        ]
    },
    {
        category: "Technical",
        items: [
            { id: 7, title: "Operating Systems Core", type: "pdf", difficulty: "Medium" },
            { id: 8, title: "DBMS SQL Queries Practice", type: "notes", difficulty: "Medium" },
            { id: 9, title: "Computer Networks Fundamentals", type: "notes", difficulty: "Easy" }
        ]
    },
    {
        category: "HR",
        items: [
            { id: 10, title: "Common HR Interview Questions", type: "notes", difficulty: "Easy" },
            { id: 11, title: "Tell Me About Yourself - Best Frame", type: "video", difficulty: "Easy" },
            { id: 12, title: "Behavioral Interview Prep (STAR)", type: "pdf", difficulty: "Medium" }
        ]
    }
];

export const COMPANY_PROCESSES = [
    {
        id: 1,
        name: "Google",
        process: "4-5 rounds of technical interviews focusing heavily on DSA, system design (for senior), and 'Googliness'.",
        difficulty: "Elite",
        hiringRate: "Medium"
    },
    {
        id: 2,
        name: "Amazon",
        process: "Online assessment followed by 3-4 virtual on-sites. Heavy focus on Leadership Principles and DSA.",
        difficulty: "Hard",
        hiringRate: "High"
    },
    {
        id: 3,
        name: "TCS",
        process: "TCS NQT (Apti + Coding), followed by technical and HR rounds. Focuses on fundamentals.",
        difficulty: "Medium",
        hiringRate: "Mass"
    },
    {
        id: 4,
        name: "Microsoft",
        process: "Shortlisting via Resume/Online test. 3 rounds of technical interviews focusing on coding and problem solving.",
        difficulty: "Elite",
        hiringRate: "Medium"
    }
];
