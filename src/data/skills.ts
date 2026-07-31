export interface Skill {

  id:number;

  title:string;

  icon:string;

  level:string;

  technologies:string[];

  color:string;

}

export const skills:Skill[]=[

{
id:1,

title:"Java",

icon:"☕",

level:"Advanced",

technologies:[
"OOP",
"Collections",
"JDBC",
"Multithreading"
],

color:"#F97316"
},

{
id:2,

title:"React",

icon:"⚛️",

level:"Intermediate",

technologies:[
"Hooks",
"Router",
"Context API",
"Vite"
],

color:"#38BDF8"
},

{
id:3,

title:"Firebase",

icon:"🔥",

level:"Intermediate",

technologies:[
"Firestore",
"Authentication",
"Hosting"
],

color:"#FACC15"
},

{
id:4,

title:"DSA",

icon:"🧠",

level:"Intermediate",

technologies:[
"Arrays",
"Trees",
"Graphs",
"DP"
],

color:"#22C55E"
},

{
id:5,

title:"SQL",

icon:"🗄️",

level:"Intermediate",

technologies:[
"Joins",
"Normalization",
"Queries",
"Procedures"
],

color:"#8B5CF6"
},

{
id:6,

title:"Git",

icon:"🌍",

level:"Intermediate",

technologies:[
"Git",
"GitHub",
"Branching",
"Merge"
],

color:"#06B6D4"
}

];