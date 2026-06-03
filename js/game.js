let currentTurn = "player"; 

const CARDS=[

{id:1,name:"Má khóc thiệt chứ",element:"Alent",image:"assets/alent1.jpg",atk:12,def:8},
{id:2,name:"Ôi vãi",element:"Alent",image:"assets/alent2.jpg",atk:10,def:10},
{id:3,name:"Làm cái gì mà khó coi zậy?",element:"Alent",image:"assets/alent3.jpg",atk:14,def:5},
{id:4,name:"HALO HI",element:"Alent",image:"assets/alent4.jpg",atk:9,def:12},

{id:5,name:"Súc động mão",element:"Simon",image:"assets/simon1.jpg",atk:12,def:8},
{id:6,name:"Hỡi thế gian pate là gì..",element:"Simon",image:"assets/simon2.jpg",atk:11,def:9},
{id:7,name:"À ờ",element:"Simon",image:"assets/simon3.jpg",atk:13,def:6},
{id:8,name:"Tui là mèo nha...",element:"Simon",image:"assets/simon4.jpg",atk:10,def:11},

{id:9,name:"WHOAAA",element:"Trikle",image:"assets/trikle1.jpg",atk:13,def:6},
{id:10,name:"Huhhh??",element:"Trikle",image:"assets/trikle2.jpg",atk:12,def:7},
{id:11,name:"tÔI đến để MOEW moew vÀI lời",element:"Trikle",image:"assets/trikle3.jpg",atk:11,def:8},
{id:12,name:"Mỡ mèo gặp bèo cũng gãy",element:"Trikle",image:"assets/trikle4.jpg",atk:15,def:4},

{id:13,name:"Tôi yêu em ❤️",element:"Diari",image:"assets/diari1.jpg",atk:11,def:8},
{id:14,name:"Sự thật luôn chỉ có nhì",element:"Diari",image:"assets/diari2.jpg",atk:9,def:10},
{id:15,name:"Bầy hầy",element:"Diari",image:"assets/diari3.jpg",atk:14,def:5},
{id:16,name:"Hứ",element:"Diari",image:"assets/diari4.jpg",atk:12,def:8}

];

let selectedCardId=null;
let playerCard=null;
let enemyCard=null;

let playerHP=50;
let enemyHP=50;

let itemChance=25;
let inventory=[];

const cardGrid=document.getElementById("card-grid");
const battleBtn=document.getElementById("battleBtn");

function renderCards(){

cardGrid.innerHTML="";

CARDS.forEach(card=>{

    cardGrid.innerHTML+=`

    <div class="card element-${card.element.toLowerCase()}" data-id="${card.id}">

        <img src="${card.image}">

        <div class="card-info">

            <h3>${card.name}</h3>

            <p>${card.element}</p>

            <p>
                ⚔️ ${card.atk}
                |
                🛡️ ${card.def}
            </p>

        </div>

    </div>

    `;

});


}

function enemyTurn(){

    const damageToPlayer =
    Math.max(
        0,
        enemyCard.atk -
        playerCard.def *
        getMultiplier(
            enemyCard.element,
            playerCard.element
        )
    );

    playerHP = Math.max(
        0,
        playerHP - damageToPlayer
    );

    playerCard.def =
    Math.max(
        0,
        playerCard.def - 1
    );

    addLog(
        `🤖 ${enemyCard.name} gây ${damageToPlayer} sát thương`
    );
	const playerEl = document.getElementById("player-card").getBoundingClientRect();

showDamage(
    "-" + damageToPlayer,
    playerEl.left + playerEl.width / 2,
    playerEl.top + playerEl.height / 2
);

    rollItem();

    renderBattle();

    if(playerHP<=0){

        addLog("💀 BẠN THUA!");
        return;
    }

    currentTurn="player";

    document.getElementById("turn-text")
    .textContent="Lượt của bạn";
}

renderCards();

cardGrid.addEventListener("click",(e)=>{


const card=e.target.closest(".card");

if(!card) return;

document
.querySelectorAll(".card")
.forEach(c=>c.classList.remove("selected"));

card.classList.add("selected");

selectedCardId=
Number(card.dataset.id);


});

function getMultiplier(attacker,defender){

if(attacker==="Alent"&&defender==="Simon") return 0.5;
if(attacker==="Simon"&&defender==="Trikle") return 0.5;
if(attacker==="Trikle"&&defender==="Diari") return 0.5;
if(attacker==="Diari"&&defender==="Alent") return 0.5;

if(attacker==="Simon"&&defender==="Alent") return 2;
if(attacker==="Trikle"&&defender==="Simon") return 2;
if(attacker==="Diari"&&defender==="Trikle") return 2;
if(attacker==="Alent"&&defender==="Diari") return 2;

return 1;


}

battleBtn.addEventListener("click",()=>{


if(!selectedCardId){

    alert("Hãy chọn 1 lá bài trước!");

    return;
}

playerCard=
structuredClone(
    CARDS.find(
        c=>c.id===selectedCardId
    )
);

enemyCard=
structuredClone(
    CARDS[
        Math.floor(
            Math.random()*CARDS.length
        )
    ]
);

document
.getElementById("select-screen")
.style.display="none";

document
.getElementById("battle-screen")
.style.display="block";

renderBattle();


});

function addLog(text){


const log=
document.getElementById("battle-log");

log.innerHTML=
"<div>"+text+"</div>"+
log.innerHTML;


}

function rollItem(){

if(
    Math.random()*100
    < itemChance
){

    const pool=[
        "ATK +3",
        "DEF +3",
        "HP +10"
    ];

    const item=
    pool[
        Math.floor(
            Math.random()*pool.length
        )
    ];

    inventory.push(item);

    itemChance=25;

    addLog(
        "🎁 Nhận vật phẩm: "+item
    );

}
else{

    itemChance+=25;

}


}

function renderBattle(){

document.getElementById("player-hp-fill").style.width =
(playerHP/50*100)+"%";

document.getElementById("enemy-hp-fill").style.width =
(enemyHP/50*100)+"%";

document.getElementById("player-hp")
.textContent = playerHP + "/50";

document.getElementById("enemy-hp")
.textContent = enemyHP + "/50";

document
.getElementById("player-hp")
.textContent=
playerHP+"/50";

document
.getElementById("enemy-hp")
.textContent=
enemyHP+"/50";

document
.getElementById("player-card")
.innerHTML=`

<div class="battle-card element-${playerCard.element.toLowerCase()}">

    <img src="${playerCard.image}">

    <div class="card-info">

        <h3>${playerCard.name}</h3>

        <p>${playerCard.element}</p>

        <p>
            ⚔️ ${playerCard.atk}
        </p>

        <p>
            🛡️ ${playerCard.def}
        </p>

    </div>

</div>

`;

document
.getElementById("enemy-card")
.innerHTML=`

<div class="battle-card element-${enemyCard.element.toLowerCase()}">

    <img src="${enemyCard.image}">

    <div class="card-info">

        <h3>${enemyCard.name}</h3>

        <p>${enemyCard.element}</p>

        <p>
            ⚔️ ${enemyCard.atk}
        </p>

        <p>
            🛡️ ${enemyCard.def}
        </p>

    </div>

</div>

`;

document
.getElementById("inventory")
.innerHTML=
inventory
.map(
    item=>
    `<div class="item">${item}</div>`
)
.join("");


}

document
.getElementById("attackBtn")
.addEventListener("click",()=>{


if(
    playerHP<=0 ||
    enemyHP<=0
) return;

document
.getElementById("attackBtn")
.addEventListener("click",()=>{

    if(playerHP<=0 || enemyHP<=0)
        return;

    if(currentTurn !== "player")
        return;

    // PLAYER ATTACK

    const damageToEnemy =
    Math.max(
        0,
        playerCard.atk -
        enemyCard.def *
        getMultiplier(
            playerCard.element,
            enemyCard.element
        )
    );

    enemyHP = Math.max(
        0,
        enemyHP - damageToEnemy
    );

    enemyCard.def =
    Math.max(
        0,
        enemyCard.def - 1
    );

    addLog(
        `⚔️ ${playerCard.name} gây ${damageToEnemy} sát thương`
    );
const enemyEl = document.getElementById("enemy-card").getBoundingClientRect();

showDamage(
    "-" + damageToEnemy,
    enemyEl.left + enemyEl.width / 2,
    enemyEl.top + enemyEl.height / 2
);

    renderBattle();

    if(enemyHP<=0){

        addLog("🎉 BẠN THẮNG!");
        return;
    }

    currentTurn="enemy";

    document.getElementById("turn-text")
    .textContent="Lượt của máy";

    setTimeout(enemyTurn,1000);

});

enemyHP = Math.max(
    0,
    enemyHP - damageToEnemy
);

playerHP = Math.max(
    0,
    playerHP - damageToPlayer
);

playerCard.def=
Math.max(
    0,
    playerCard.def-1
);

enemyCard.def=
Math.max(
    0,
    enemyCard.def-1
);

addLog(
    `${playerCard.name} gây ${damageToEnemy} sát thương`
);

addLog(
    `${enemyCard.name} gây ${damageToPlayer} sát thương`
);

rollItem();

if(enemyHP<=0){

    addLog("🎉 BẠN THẮNG!");

}

if(playerHP<=0){

    addLog("💀 BẠN THUA!");

}

renderBattle();
});

document
.getElementById("playAgainBtn")
.addEventListener("click",()=>{

```
location.reload();
```

});

function showDamage(text, x, y) {
    const dmg = document.createElement("div");
    dmg.className = "damage-text";
    dmg.textContent = text;

    dmg.style.left = x + "px";
    dmg.style.top = y + "px";

    document.body.appendChild(dmg);

    setTimeout(() => {
        dmg.remove();
    }, 800);
}