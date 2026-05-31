const data = {

education: {
title: "Education",
content: `
B.Sc Artificial Intelligence and Data Science<br><br>

KPR College of Arts Science and Research, Coimbatore
(2024 - Present)<br><br>

Higher Secondary Certificate (HSC)<br>
Kongu Vellallar Matric Hr. Sec. School, Tirupur<br><br>

Secondary School Leaving Certificate (SSLC)<br>
Kongu Vellallar Matric Hr. Sec. School, Tirupur
`
},

skills: {
title: "Technical Skills",
content: `
✔ Python Programming<br>
✔ Data Structures<br>
✔ SQL Basics<br>
✔ Generative AI
`
},

project: {
title: "Smart Public Grievance Priority System",
content: `
Developed a web-based complaint management system using
Python, Flask, HTML, CSS, JavaScript and MySQL.

<br><br>

Implemented keyword detection and Naive Bayes algorithm
to automatically classify complaints and assign priorities.

<br><br>

Features include complaint submission, tracking,
dashboard and reporting.
`
},

achievement: {
title: "Achievements",
content: `
🏆 Best Paper Award - National Conference 2026

<br><br>

🏆 Department Proficiency Award

<br><br>

🏆 Published Book Chapter:
AI-Driven Smart IoT Systems for Real-Time Monitoring
and Decision Making
`
},

certification: {
title: "Certifications",
content: `
• PGDIT (Grade A)<br>
• Learning Analytics Tools - NPTEL<br>
• Generative AI Workshop<br>
• Full Stack Development MasterClass<br>
• Bharatiya Antariksh Hackathon 2025
`
},

softskills: {
title: "Soft Skills",
content: `
Communication<br>
Teamwork<br>
Time Management
`
},

hobbies: {
title: "Hobbies",
content: `
Painting<br>
Travelling<br>
Listening to Music
`
},

languages: {
title: "Languages",
content: `
Tamil - Native<br>
English - Professional<br>
Hindi - Elementary
`
}

};

function showContent(section){

document.getElementById("home").style.display="none";
document.getElementById("details").style.display="flex";

document.getElementById("title").innerHTML =
data[section].title;

document.getElementById("content").innerHTML =
data[section].content;

window.scrollTo(0,0);
}

function goHome(){

document.getElementById("details").style.display="none";
document.getElementById("home").style.display="flex";

window.scrollTo(0,0);
}