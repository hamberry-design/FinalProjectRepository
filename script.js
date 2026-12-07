// stores pokemon
let pokemon = [];

//stores the players pokemon choice
let playerpokemon;

//stores the opponents pokemon choice
let opponentpokemon;

let playerHP;

let opponentHP;

let battleOver = false;

//Task 7

let type = {
   Water : {
       Ice: 2,
       Grass: 0.5
},
Normal : {
       Ghost:0
},
Ice : {
       Grass: 2,
    Ground: 2
},
    Ground : {
       Water: 0.5,
        Grass: 0.5
    },
    Ghost : {
       Normal: 0 }
}

//Task 4

//async allows you to load from another file
async function loadpokemon() {
    try {
        const response = await fetch("data/pokedex.json");
        //json to javascript
        pokemon = await response.json();
        console.log(pokemon);
        showSelectScreen();
    } catch (err) {
        console.error("Error loading Pokemon:", err);
    }
}

//Task 5

function showSelectScreen() {

    let wins = Number(localStorage.getItem("wins")) || 0;

let game = document.getElementById("game");

game.innerHTML = `
<h2> Pick your mon! </h2>
<h3> Total Wins: ${wins} </h3>`;

pokemon.forEach(function (p) {
    game.innerHTML += `
            <div class="pokemon-card" onclick="startBattle(${p.id})">
                <h3>${p.name}</h3>
                <img src="${p.sprite}" alt="${p.name}">
                <p>Type: ${p.type}</p>
                <p>Click to choose</p>
            </div>`;

});
}

//Task 6

function startBattle(id) {


    playerpokemon = pokemon.find(function(p) {
        return p.id ===id;
    });

    let opponents = pokemon.filter(function(p) {
        return p.id !== id;
    })
    opponentpokemon = opponents[Math.floor(Math.random() * opponents.length)];
playerHP = playerpokemon.hp;
opponentHP = opponentpokemon.hp;

battleOver = false;


    let game = document.getElementById("game");
    game.innerHTML = `<h2> Battle! </h2>

        <div class = "battle-pokemon">

        <div>
        <h3>${playerpokemon.name}</h3>
    <img src="${playerpokemon.sprite}" alt="${playerpokemon.name}">
<p> HP: <span id="player-hp">${playerHP}</span></p>
</div>

    <div>
    <h3>${opponentpokemon.name}</h3>
<img src="${opponentpokemon.sprite}" alt="${opponentpokemon.name}">
<p>HP: <span id="opponent-hp">${opponentHP}</span></p>
</div>

</div>

<h3> Pick your attack </h3>

<div id= "moves"></div>
`;


    let moves = document.getElementById("moves");
    playerpokemon.moves.forEach(function(move,index){
        moves.innerHTML += `
        <button onClick="playerAttack(${index})">
${move.name}
</button>`;
    });

}

function calculateDamage(move, defender) {
    let hit = Math.random()*100;

    if (hit >= move.accuracy) {
        console.log("the attack missed")
        return 0;
    }

    let multiplier = 1;

    if(type[move.type] &&
        type[move.type][defender.type] !== undefined)  {
        multiplier = type[move.type][defender.type] ;
    }

    let damage = move.power * multiplier;

    return Math.round(damage);
}


function playerAttack(index) {



    if (battleOver) {
        return;
    }

    let move = playerpokemon.moves[index];

    let damage = calculateDamage(move, opponentpokemon);

    opponentHP = Math.max(0,opponentHP - damage);



    document.getElementById("opponent-hp").textContent = opponentHP;

    if (opponentHP === 0) {
        battleOver = true;
        finishbattle(true);
        return;
    }

    console.log("Player used:", move.name);
    console.log("Damage:", damage);
    console.log("Opponent HP:", opponentHP);

    opponentAttack();

}

function opponentAttack() {

    if (battleOver) {
        return;
    }

    let moveIndex = Math.floor(Math.random() * opponentpokemon.moves.length);

    let move = opponentpokemon.moves[moveIndex];

    let damage = calculateDamage (move, playerpokemon);

   playerHP = Math.max(0,playerHP - damage);

    document.getElementById("player-hp").textContent = playerHP;

    if (playerHP === 0) {
        battleOver = true;
        finishbattle(false);
        return;
    }

    console.log("Opponent used:", move.name);
    console.log("Damage:", damage);
    console.log("Your HP:", playerHP);


}

function finishbattle(won) {
    let game = document.getElementById("game");
    if (won) {
        let wins = Number(localStorage.getItem("wins")) || 0;

        wins++;

        localStorage.setItem("wins", wins);
        console.log("You win!");}
    else{console.log("You lose!");}

game.innerHTML = `
<h2>${won ? "you win" : "you lose"}</h2>
    <p> ${won ? "congratulations!" : "try again"}</p>

<button onclick = "showSelectScreen()">
    Play Again
</button>
`};

loadpokemon();
