let participant=[];

const addBtn=document.getElementById("addBtn");
const leaderboard=document.getElementById("leaderboard");

addBtn.addEventListener("click",function(){

    const name=document.getElementById("name").value;
    const score=document.getElementById("score").value;

    if(name==="" || score==="")
    {
        alert("Please enter all fields");
        return;
    }

    if(score < 0 || score > 10){
        alert("Score must be between 0 and 10");
        return;
    }

    participant.push({
        name:name,
        score:Number(score)
    });

    participant.sort((a,b)=>b.score-a.score);

    displayParticipants();

    document.getElementById("name").value="";
    document.getElementById("score").value="";
});

function displayParticipants(){

    leaderboard.innerHTML="";

    participant.forEach((participant,index)=>{

        leaderboard.innerHTML += `
        <tr>
            <td class="border border-gray-300 px-4 py-3 text-center">${index+1}</td>

            <td class="border border-gray-300 px-4 py-3 text-center">${participant.name}</td>

            <td class="border border-gray-300 px-4 py-3 text-center">${participant.score}</td>
        </tr>
        `;
    });
}