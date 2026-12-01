// stores pokemon
let pokemon = [];

//stores the players pokemon choice
let playerpokemon;

//stores the opponents pokemon choice
let opponentpokemon;

let playerHP;

let opponentHP;

let battleOver = false;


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

function showSelectScreen() {

let game = document.getElementById("game");

game.innerHTML = "<h2> Pick your fighter! </h2>";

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


function playerAttack(index) {

    if (battleOver) {
        return;
    }

    let move = playerpokemon.moves[index];

    opponentHP = Math.max(0,opponentHP - move.power);



    document.getElementById("opponent-hp").textContent = opponentHP;

    if (opponentHP === 0) {
        battleOver = true;
        console.log("You win!");
        return;
    }

    console.log("Player used:", move.name);
    console.log("Damage:", move.power);
    console.log("Opponent HP:", opponentHP);

    opponentAttack();

}

function opponentAttack() {

    if (battleOver) {
        return;
    }

    let moveIndex = Math.floor(Math.random() * opponentpokemon.moves.length);

    let move = opponentpokemon.moves[moveIndex];

   playerHP = Math.max(0,playerHP - move.power);

    document.getElementById("player-hp").textContent = playerHP;

    if (playerHP === 0) {
        battleOver = true;
        console.log("You lose!");
        return;
    }

    console.log("Opponent used:", move.name);
    console.log("Damage:", move.power);
    console.log("Your HP:", playerHP);


}

loadpokemon();
