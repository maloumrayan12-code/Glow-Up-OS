const quotes = [
    "La discipline bat la motivation.",
    "Chaque jour est une occasion de progresser.",
    "Le toi de demain dépend de tes actions.",
    "Les petites actions répétées créent les grands résultats.",
    "Cherche la progression, pas la perfection."
];


const quoteElement = document.getElementById("quote");

if(quoteElement){
    quoteElement.textContent =
    quotes[Math.floor(Math.random()*quotes.length)];
}



// DONNEES

let xp = Number(localStorage.getItem("xp")) || 0;

let streak = Number(localStorage.getItem("streak")) || 0;

let lastDay = localStorage.getItem("lastDay");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [

{text:"Boire 2L d'eau",done:false},

{text:"Faire du sport",done:false},

{text:"Lire 10 pages",done:false}

];


let workouts =
JSON.parse(localStorage.getItem("workouts")) || [];


let quranPages =
Number(localStorage.getItem("quranPages")) || 0;



let currentWeight =
localStorage.getItem("currentWeight") || 0;


let goalWeight =
localStorage.getItem("goalWeight") || 0;



let playerName =
localStorage.getItem("playerName") || "Guerrier";


let mainGoal =
localStorage.getItem("mainGoal") ||
"Devenir la meilleure version de moi-même";








function save(){


localStorage.setItem("xp",xp);

localStorage.setItem("streak",streak);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);


localStorage.setItem(
"workouts",
JSON.stringify(workouts)
);


localStorage.setItem(
"quranPages",
quranPages
);


localStorage.setItem(
"playerName",
playerName
);


localStorage.setItem(
"mainGoal",
mainGoal
);


}








// ACCUEIL


function updateHome(){


let level=Math.floor(xp/100)+1;



let xpEl=document.getElementById("xp");

let levelEl=document.getElementById("level");

let progress=document.getElementById("progress");

let streakEl=document.getElementById("streak");



if(xpEl)
xpEl.textContent=xp;


if(levelEl)
levelEl.textContent=level;


if(progress)
progress.style.width=(xp%100)+"%";


if(streakEl)
streakEl.textContent=streak;




let day=document.getElementById("dayProgress");


if(day){


let done=
tasks.filter(t=>t.done).length;


let percent=0;


if(tasks.length)
percent=Math.round(
(done/tasks.length)*100
);



day.textContent=percent;


}



}







// TACHES


function displayTasks(){


let box=document.getElementById("tasks");


if(!box)
return;



box.innerHTML="";



tasks.forEach(task=>{


let div=document.createElement("div");

div.className="task";


let check=document.createElement("input");

check.type="checkbox";

check.checked=task.done;



let span=document.createElement("span");

span.textContent=task.text;



check.onchange=()=>{


if(task.done){

task.done=false;

xp-=10;

}

else{

task.done=true;

xp+=10;

}


save();

updateHome();

updateStats();

};


div.appendChild(check);

div.appendChild(span);

box.appendChild(div);


});


}




let addTask=document.getElementById("addTask");


if(addTask){

addTask.onclick=()=>{


let text=prompt("Nouvelle tâche");


if(text){


tasks.push({

text:text,

done:false

});


save();

displayTasks();


}



};


}









// ROUTINE


const routines=[

"morning1",
"morning2",
"morning3",
"morning4",

"day1",
"day2",
"day3",

"night1",
"night2",
"night3"

];



function loadRoutine(){


routines.forEach(id=>{


let box=document.getElementById(id);


if(box){


box.checked =
localStorage.getItem(id)==="true";



box.onchange=()=>{


localStorage.setItem(
id,
box.checked
);


};


}


});


}







// SPORT


function updateSport(){


let cw=document.getElementById("currentWeight");

let gw=document.getElementById("goalWeight");

let list=document.getElementById("workouts");



if(cw)
cw.textContent=currentWeight;


if(gw)
gw.textContent=goalWeight;



if(list){


list.innerHTML="";


workouts.forEach(w=>{


let div=document.createElement("div");

div.className="task";

div.textContent="🏋️ "+w;


list.appendChild(div);


});


}


}





let setWeight=document.getElementById("setWeight");


if(setWeight){


setWeight.onclick=()=>{


currentWeight=
prompt(
"Poids actuel",
currentWeight
);



goalWeight=
prompt(
"Objectif",
goalWeight
);



localStorage.setItem(
"currentWeight",
currentWeight
);



localStorage.setItem(
"goalWeight",
goalWeight
);



updateSport();


};


}







let addWorkout=document.getElementById("addWorkout");


if(addWorkout){


addWorkout.onclick=()=>{


let w=prompt(
"Nom séance"
);


if(w){


workouts.push(w);


save();


updateSport();


}


};


}









// ISLAM


[
"fajr",
"dhuhr",
"asr",
"maghrib",
"isha"

].forEach(id=>{


let box=document.getElementById(id);


if(box){


box.checked =
localStorage.getItem(id)==="true";


box.onchange=()=>{


localStorage.setItem(
id,
box.checked
);


};


}


});




let quran=document.getElementById("quranPages");

let addQuran=document.getElementById("addQuran");



if(quran)
quran.textContent=quranPages;




if(addQuran){


addQuran.onclick=()=>{


quranPages++;


localStorage.setItem(
"quranPages",
quranPages
);


quran.textContent=quranPages;


};


}








// STATS


function updateStats(){


let level=Math.floor(xp/100)+1;



let elements={

totalXp:xp,

totalLevel:level,

totalStreak:streak,

completedTasks:
tasks.filter(t=>t.done).length,

totalWorkouts:
workouts.length,

totalQuran:
quranPages

};



for(let id in elements){


let el=document.getElementById(id);


if(el)
el.textContent=elements[id];


}



updateProfile();


}








// PROFIL


function updateProfile(){


let name=document.getElementById("playerName");

let rank=document.getElementById("rank");

let goal=document.getElementById("mainGoal");



if(name)
name.textContent=playerName;


if(goal)
goal.textContent=mainGoal;



if(rank){


let level=Math.floor(xp/100)+1;


if(level>=20)
rank.textContent="Légende";


else if(level>=10)
rank.textContent="Maître";


else if(level>=5)
rank.textContent="Guerrier";


else
rank.textContent="Débutant";


}



let badges=document.getElementById("badges");


if(badges){


badges.innerHTML="";


let list=[];


if(xp>=100)
list.push("⚡ Premier niveau");


if(streak>=7)
list.push("🔥 Série de 7 jours");


if(workouts.length>=5)
list.push("💪 Sportif");


if(quranPages>=10)
list.push("📖 Lecteur");


if(list.length===0)
list.push("Aucun badge");


list.forEach(b=>{


let div=document.createElement("div");

div.className="task";

div.textContent=b;


badges.appendChild(div);


});


}


}





let edit=document.getElementById("editProfile");


if(edit){


edit.onclick=()=>{


playerName=
prompt(
"Nom",
playerName
);



mainGoal=
prompt(
"Objectif",
mainGoal
);



save();

updateProfile();


};


}







// NAVIGATION


window.showPage=function(page){


document
.querySelectorAll(".page")
.forEach(p=>{

p.classList.remove("active");

});



let selected=document.getElementById(page);


if(selected)
selected.classList.add("active");



if(page==="stats")
updateStats();


if(page==="profile")
updateProfile();


};








function checkStreak(){


let today=new Date().toDateString();



if(lastDay!==today){


if(lastDay)
streak++;

else
streak=1;


localStorage.setItem(
"lastDay",
today
);


}


}






checkStreak();

updateHome();

displayTasks();

loadRoutine();

updateSport();

updateStats();