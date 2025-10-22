let hasDownloadedResume = false
const myName = "Tanner"; 
let skillAdded = "";
const projectOne = ["WikiPage", "For this project my group and I created a wiki page detailing what HTML tags were and various examples.", "September 3rd, 2024"];
const projectTwo = ["Weather App", "For this project my group and I created an app that would give the weather at a given location and time.", "June 14th, 2025"];
const projectThree = ["On-Going Suprise Project", "This project is ongoing and is expected to be finished on April 21, 2026.", "April 21, 2026"];
let amountResumeClicked = 0;


document.getElementById("resumeButton").addEventListener("click", resumeCounter);
document.getElementById("resumeCounter").textContent = amountResumeClicked;

function resumeCounter () {
    amountResumeClicked += 1;
    document.getElementById("resumeCounter").textContent = amountResumeClicked;
}

const projectOneDueDate = new Date(projectOne[2]); 
function projectOneDeadline(dueDate) {
    const currentDate = new Date();
    let projectStatus = "";

    if (dueDate > currentDate) {
        projectStatus = "On-going";
    } else {
        projectStatus = "Complete";
    }
    document.getElementById("projectOneStatus").textContent = projectStatus;
}
projectOneDeadline(projectOneDueDate);


const projectTwoDueDate = new Date(projectTwo[2]); 
function projectTwoDeadline(dueDate) {
    const currentDate = new Date();
    let projectStatus = "";

    if (dueDate > currentDate) {
        projectStatus = "On-going";
    } else {
        projectStatus = "Complete";
    }
    document.getElementById("projectTwoStatus").textContent = projectStatus;
}
projectTwoDeadline(projectTwoDueDate);

const projectThreeDueDate = new Date(projectThree[2]); 
function projectThreeDeadline(dueDate) {
    const currentDate = new Date();
    let projectStatus = "";

    if (dueDate > currentDate) {
        projectStatus = "On-going";
    } else {
        projectStatus = "Complete";
    }
    document.getElementById("projectThreeStatus").textContent = projectStatus;
}
projectThreeDeadline(projectThreeDueDate);


function showGreeting () {
    const greetingMessage = "Hello, my name is " + myName + "! Welcome to my portfolio!";
    document.getElementById("greetingDisplay").textContent = greetingMessage;
}
showGreeting();


document.getElementById("resumeButton").addEventListener("click", resumeAlert);

function resumeAlert () {
    if (!hasDownloadedResume) {
    alert ("Resume has been succefully dowonloaded!")
    hasDownloadedResume = true;
    }
}


function daysUntilDeadline(deadline) {
    let currentDate = new Date();
    let end = new Date(deadline);
    let timeDifference = end - currentDate;
    let remainingDays = Math.ceil(timeDifference / (1000 * 3600 * 24));
    return remainingDays;
}

let deadline = '2026-04-21';
let numberDaysUntilDeadline = daysUntilDeadline(deadline);
document.getElementById("daysLeft").textContent = numberDaysUntilDeadline;

daysUntilDeadline();


document.getElementById("addSkillButton").addEventListener("click", addSkill)

function addSkill () {
    skillAdded = document.getElementById("userSkill").value;
    if (skillAdded !== "") {
        const li = document.createElement("li");  
        li.textContent = skillAdded;  
        document.getElementById("skillList").appendChild(li);
    }
}

