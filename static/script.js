// Global variables
let selectedPokemon = [];
let currentBattleState = null;

// Move definitions with power and type
const MOVES = {
    // Electric moves
    "Thunderbolt": { "type": "Electric", "power": 90, "accuracy": 100 },
    "Thunder Punch": { "type": "Electric", "power": 75, "accuracy": 100 },
    "Thunder Shock": { "type": "Electric", "power": 40, "accuracy": 100 },
    "Electro Ball": { "type": "Electric", "power": 60, "accuracy": 100 },
    "Thunder": { "type": "Electric", "power": 110, "accuracy": 70 },
    
    // Fire moves
    "Flamethrower": { "type": "Fire", "power": 90, "accuracy": 100 },
    "Fire Blast": { "type": "Fire", "power": 110, "accuracy": 85 },
    "Ember": { "type": "Fire", "power": 40, "accuracy": 100 },
    "Fire Punch": { "type": "Fire", "power": 75, "accuracy": 100 },
    "Flamethrower": { "type": "Fire", "power": 90, "accuracy": 100 },
    
    // Water moves
    "Hydro Pump": { "type": "Water", "power": 110, "accuracy": 80 },
    "Surf": { "type": "Water", "power": 90, "accuracy": 100 },
    "Bubble Beam": { "type": "Water", "power": 65, "accuracy": 100 },
    "Water Gun": { "type": "Water", "power": 40, "accuracy": 100 },
    "Hydro Cannon": { "type": "Water", "power": 150, "accuracy": 90 },
    
    // Grass moves
    "Solar Beam": { "type": "Grass", "power": 120, "accuracy": 100 },
    "Razor Leaf": { "type": "Grass", "power": 55, "accuracy": 95 },
    "Vine Whip": { "type": "Grass", "power": 45, "accuracy": 100 },
    "Energy Ball": { "type": "Grass", "power": 90, "accuracy": 100 },
    "Leaf Blade": { "type": "Grass", "power": 90, "accuracy": 100 },
    
    // Normal moves
    "Quick Attack": { "type": "Normal", "power": 40, "accuracy": 100, "priority": 1 },
    "Tackle": { "type": "Normal", "power": 40, "accuracy": 100 },
    "Scratch": { "type": "Normal", "power": 40, "accuracy": 100 },
    "Pound": { "type": "Normal", "power": 40, "accuracy": 100 },
    "Slash": { "type": "Normal", "power": 70, "accuracy": 100 },
    "Body Slam": { "type": "Normal", "power": 85, "accuracy": 100 },
    "Hyper Beam": { "type": "Normal", "power": 150, "accuracy": 90 },
    "Giga Impact": { "type": "Normal", "power": 150, "accuracy": 90 },
    "Skull Bash": { "type": "Normal", "power": 130, "accuracy": 100 },
    
    // Fighting moves
    "Karate Chop": { "type": "Fighting", "power": 50, "accuracy": 100 },
    "Brick Break": { "type": "Fighting", "power": 75, "accuracy": 100 },
    "Close Combat": { "type": "Fighting", "power": 120, "accuracy": 100 },
    "Cross Chop": { "type": "Fighting", "power": 100, "accuracy": 80 },
    "Dynamic Punch": { "type": "Fighting", "power": 100, "accuracy": 50 },
    
    // Add more moves as needed
    "Dragon Claw": { "type": "Dragon", "power": 80, "accuracy": 100 },
    "Dragon Pulse": { "type": "Dragon", "power": 85, "accuracy": 100 },
    "Outrage": { "type": "Dragon", "power": 120, "accuracy": 100 },
    "Hurricane": { "type": "Flying", "power": 110, "accuracy": 70 },
    "Aerial Ace": { "type": "Flying", "power": 60, "accuracy": 100 },
    "Air Slash": { "type": "Flying", "power": 75, "accuracy": 95 },
    "Brave Bird": { "type": "Flying", "power": 120, "accuracy": 100 },
    "Earthquake": { "type": "Ground", "power": 100, "accuracy": 100 },
    "Earth Power": { "type": "Ground", "power": 90, "accuracy": 100 },
    "Dig": { "type": "Ground", "power": 80, "accuracy": 100 },
    "Psychic": { "type": "Psychic", "power": 90, "accuracy": 100 },
    "Psybeam": { "type": "Psychic", "power": 65, "accuracy": 100 },
    "Dark Pulse": { "type": "Dark", "power": 80, "accuracy": 100 },
    "Crunch": { "type": "Dark", "power": 80, "accuracy": 100 },
    "Iron Tail": { "type": "Steel", "power": 100, "accuracy": 75 },
    "Flash Cannon": { "type": "Steel", "power": 80, "accuracy": 100 },
    "Moonblast": { "type": "Fairy", "power": 95, "accuracy": 100 },
    "Play Rough": { "type": "Fairy", "power": 90, "accuracy": 90 },
    "Ice Beam": { "type": "Ice", "power": 90, "accuracy": 100 },
    "Blizzard": { "type": "Ice", "power": 110, "accuracy": 70 },
    "Shadow Ball": { "type": "Ghost", "power": 80, "accuracy": 100 },
    "Sludge Bomb": { "type": "Poison", "power": 90, "accuracy": 100 },
    "Poison Jab": { "type": "Poison", "power": 80, "accuracy": 100 },
    "Rock Slide": { "type": "Rock", "power": 75, "accuracy": 90 },
    "Stone Edge": { "type": "Rock", "power": 100, "accuracy": 80 },
    "Bug Buzz": { "type": "Bug", "power": 90, "accuracy": 100 },
    "X-Scissor": { "type": "Bug", "power": 80, "accuracy": 100 }
};

// Pokémon sprite base URL
const SPRITE_BASE_URL = 'https://img.pokemondb.net/sprites/black-white/anim/normal/';

// Helper function to get move type
function getMoveType(moveName) {
    if (!moveName) return "Normal";
    
    // Mapeo de movimientos a tipos
    const moveTypes = {
        // Electric moves
        "Thunderbolt": "Electric",
        "Thunder Punch": "Electric",
        "Thunder Shock": "Electric",
        "Electro Ball": "Electric",
        
        // Fire moves
        "Flamethrower": "Fire",
        "Fire Blast": "Fire",
        "Ember": "Fire",
        "Fire Punch": "Fire",
        
        // Water moves
        "Hydro Pump": "Water",
        "Surf": "Water",
        "Bubble Beam": "Water",
        "Water Gun": "Water",
        
        // Grass moves
        "Solar Beam": "Grass",
        "Razor Leaf": "Grass",
        "Vine Whip": "Grass",
        "Energy Ball": "Grass",
        
        // Normal moves
        "Quick Attack": "Normal",
        "Tackle": "Normal",
        "Scratch": "Normal",
        "Pound": "Normal",
        "Slash": "Normal",
        "Body Slam": "Normal",
        "Hyper Beam": "Normal",
        "Giga Impact": "Normal",
        "Skull Bash": "Normal",
        
        // Fighting moves
        "Karate Chop": "Fighting",
        "Brick Break": "Fighting",
        "Close Combat": "Fighting",
        "Dynamic Punch": "Fighting",
        
        // Psychic moves
        "Psychic": "Psychic",
        "Psybeam": "Psychic",
        "Confusion": "Psychic",
        "Zen Headbutt": "Psychic",
        
        // Ghost moves
        "Shadow Ball": "Ghost",
        "Shadow Claw": "Ghost",
        "Shadow Punch": "Ghost",
        "Lick": "Ghost",
        
        // Dark moves
        "Dark Pulse": "Dark",
        "Crunch": "Dark",
        "Bite": "Dark",
        "Night Slash": "Dark",
        
        // Rock moves
        "Rock Slide": "Rock",
        "Stone Edge": "Rock",
        "Rock Throw": "Rock",
        
        // Ground moves
        "Earthquake": "Ground",
        "Dig": "Ground",
        "Bone Club": "Ground",
        
        // Flying moves
        "Wing Attack": "Flying",
        "Aerial Ace": "Flying",
        "Drill Peck": "Flying"
    };
    
    return moveTypes[moveName] || "Normal";
}

// Initialize the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Show team selection by default
    document.querySelector('.team-selection').style.display = 'block';
    
    // Set up event listeners
    document.getElementById('start-battle')?.addEventListener('click', startBattle);
    document.getElementById('new-battle')?.addEventListener('click', resetGame);
    
    // Fetch and display Pokémon list
    fetchPokemonList();
});


// Fetch the list of available Pokémon from the server
async function fetchPokemonList() {
    try {
        const response = await fetch('/pokemon');
        const pokemonList = await response.json();
        
        const container = document.getElementById('pokemon-selection');
        container.innerHTML = '';
        
        pokemonList.forEach(pokemon => {
            const pokemonCard = document.createElement('div');
            pokemonCard.className = 'col-md-4 col-sm-6';
            pokemonCard.innerHTML = `
                <div class="pokemon-card" data-pokemon="${pokemon}">
                    <h4>${pokemon}</h4>
                    <img src="${SPRITE_BASE_URL}${pokemon.toLowerCase()}.gif" 
                         alt="${pokemon}" 
                         class="img-fluid"
                         onerror="this.onerror=null; this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png'"
                         style="width: 100px; height: 100px; object-fit: contain;">
                    <p>Type: ${getPokemonType(pokemon)}</p>
                </div>
            `;
            
            pokemonCard.addEventListener('click', () => togglePokemonSelection(pokemon, pokemonCard));
            container.appendChild(pokemonCard);
        });
    } catch (error) {
        console.error('Error fetching Pokémon list:', error);
        alert('Failed to load Pokémon list. Please refresh the page.');
    }
}

// Toggle Pokémon selection for the team
function togglePokemonSelection(pokemon, element) {
    const index = selectedPokemon.indexOf(pokemon);
    const startButton = document.getElementById('start-battle');
    
    if (index === -1) {
        if (selectedPokemon.length >= 3) {
            alert('You can only select up to 3 Pokémon!');
            return;
        }
        selectedPokemon.push(pokemon);
        element.classList.add('selected');
    } else {
        selectedPokemon.splice(index, 1);
        element.classList.remove('selected');
    }
    
    // Enable/disable start battle button
    startButton.disabled = selectedPokemon.length !== 3;
}

// Start the battle with selected Pokémon
async function startBattle() {
    try {
        const response = await fetch('/start_battle', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ team: selectedPokemon })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to start battle');
        }
        
        const battleData = await response.json();
        updateBattleInterface(battleData);
        
        // Switch to battle interface
        document.querySelector('.team-selection').style.display = 'none';
        document.querySelector('.battle-interface').style.display = 'block';
        
    } catch (error) {
        console.error('Error starting battle:', error);
        alert(error.message);
    }
}

// Update the battle interface with current state
function updateBattleInterface(battleData) {
    currentBattleState = battleData;
    
    // Update player's Pokémon
    const playerPokemon = battleData.current_pokemon.player;
    document.getElementById('player-name').textContent = playerPokemon.name;
    updatePokemonSprite('player', playerPokemon.name);
    updateHP('player', playerPokemon.current_hp, playerPokemon.hp);
    updatePokemonType('player', playerPokemon.type);
    
    // Update opponent's Pokémon
    const opponentPokemon = battleData.current_pokemon.opponent;
    document.getElementById('opponent-name').textContent = opponentPokemon.name;
    updatePokemonSprite('opponent', opponentPokemon.name);
    updateHP('opponent', opponentPokemon.current_hp, opponentPokemon.hp);
    updatePokemonType('opponent', opponentPokemon.type);
    
    // Update opponent's team display
    updateOpponentTeam(battleData.opponent_team);
    
    // Update battle log
    if (battleData.message) {
        addToBattleLog(battleData.message);
    }
    
    // Clear the moves container and its parent to remove any duplicate containers
    const movesContainer = document.getElementById('moves-row');
    if (movesContainer) {
        movesContainer.innerHTML = '';
        // Remove any duplicate move containers that might have been created
        const allMoveContainers = document.querySelectorAll('#moves-row');
        if (allMoveContainers.length > 1) {
            for (let i = 1; i < allMoveContainers.length; i++) {
                allMoveContainers[i].remove();
            }
        }
    } else {
        // If moves-row doesn't exist, create it
        const battleInterface = document.querySelector('.battle-interface');
        if (battleInterface) {
            const newMovesContainer = document.createElement('div');
            newMovesContainer.id = 'moves-row';
            battleInterface.appendChild(newMovesContainer);
        }
    }
    
    // Clear any existing game over messages
    const existingGameOver = document.querySelector('.game-over-message');
    if (existingGameOver) {
        existingGameOver.remove();
    }
    
    if (battleData.game_over) {
        const gameOverDiv = document.createElement('div');
        gameOverDiv.className = 'game-over-message text-center mt-4';
        
        const gameOverMessage = document.createElement('h3');
        gameOverMessage.className = battleData.winner === 'player' ? 'text-success' : 'text-danger';
        gameOverMessage.textContent = battleData.winner === 'player' ? '¡Has ganado la batalla!' : '¡Has perdido la batalla!';
        
        gameOverDiv.appendChild(gameOverMessage);
        movesContainer.parentNode.insertBefore(gameOverDiv, movesContainer.nextSibling);
        
        // Show new battle button
        document.getElementById('new-battle').classList.remove('d-none');
        return;
    }
    
    // Only show battle controls if it's the player's turn
    if (battleData.turn === 'player') {
        // Create tabs container
        const tabsContainer = document.createElement('div');
        tabsContainer.className = 'tabs mb-3';
        
        // Moves tab button
        const movesTab = document.createElement('button');
        movesTab.className = 'tab-button active';
        movesTab.textContent = 'Movimientos';
        movesTab.onclick = () => switchTab('moves');
        
        // Pokémon tab button
        const pokemonTab = document.createElement('button');
        pokemonTab.className = 'tab-button';
        pokemonTab.textContent = 'Cambiar Pokémon';
        pokemonTab.onclick = () => switchTab('pokemon');
        
        // Add tabs to container
        tabsContainer.appendChild(movesTab);
        tabsContainer.appendChild(pokemonTab);
        
        // Create content container
        const contentContainer = document.createElement('div');
        contentContainer.className = 'tab-content-container';
        
        // Moves tab content
        const movesContent = document.createElement('div');
        movesContent.id = 'moves-tab';
        movesContent.className = 'tab-content active';
        
        // Create moves grid
        const movesGrid = document.createElement('div');
        movesGrid.className = 'row g-2';
        
        // Add moves to the grid
        if (playerPokemon.moves && playerPokemon.moves.length > 0) {
            playerPokemon.moves.forEach(move => {
                const moveDiv = document.createElement('div');
                moveDiv.className = 'col-6';
                
                const moveBtn = document.createElement('button');
                moveBtn.className = 'move-btn';
                moveBtn.innerHTML = `
                    <span class="move-name">${move}</span>
                    <span class="move-type">${getMoveType(move)}</span>
                    <span class="pp">PP ${playerPokemon.pp && playerPokemon.pp[move] ? playerPokemon.pp[move].current : '?'}/${playerPokemon.pp && playerPokemon.pp[move] ? playerPokemon.pp[move].max : '?'}</span>
                `;
                
                // Add type class for styling
                const type = getMoveType(move).toLowerCase();
                moveBtn.classList.add(`type-${type}`);
                
                // Disable button if no PP left
                if (playerPokemon.pp && playerPokemon.pp[move] && playerPokemon.pp[move].current <= 0) {
                    moveBtn.disabled = true;
                    moveBtn.classList.add('disabled');
                }
                
                moveBtn.onclick = () => useMove(move);
                moveDiv.appendChild(moveBtn);
                movesGrid.appendChild(moveDiv);
            });
        }
        
        movesContent.appendChild(movesGrid);
        
        // Pokémon tab content
        const pokemonContent = document.createElement('div');
        pokemonContent.id = 'pokemon-tab';
        pokemonContent.className = 'tab-content';
        
        // Create Pokémon grid
        const pokemonGrid = document.createElement('div');
        pokemonGrid.className = 'row g-2';
        
        // Add Pokémon to the grid
        if (battleData.player_team && battleData.player_team.length > 0) {
            battleData.player_team.forEach((pokemon, index) => {
                const pokemonDiv = document.createElement('div');
                pokemonDiv.className = 'col-6';
                
                const pokemonBtn = document.createElement('button');
                pokemonBtn.className = `pokemon-option ${pokemon.current_hp <= 0 ? 'fainted' : ''} ${playerPokemon.name === pokemon.name ? 'current' : ''}`;
                
                // Calculate HP percentage for the health bar
                const hpPercentage = (pokemon.current_hp / pokemon.hp) * 100;
                let hpColor = '#4CAF50'; // Green
                if (hpPercentage < 20) hpColor = '#F44336'; // Red
                else if (hpPercentage < 50) hpColor = '#FFC107'; // Yellow
                
                pokemonBtn.innerHTML = `
                    <img src="https://img.pokemondb.net/sprites/black-white/anim/normal/${pokemon.name.toLowerCase()}.gif" 
                         onerror="this.onerror=null; this.src='https://img.pokemondb.net/sprites/black-white/normal/${pokemon.name.toLowerCase()}.png'"
                         class="pokemon-sprite" alt="${pokemon.name}">
                    <div class="pokemon-name">${pokemon.name}</div>
                    <div class="pokemon-hp">
                        <div class="hp-text">HP: ${pokemon.current_hp}/${pokemon.hp}</div>
                        <div class="hp-bar">
                            <div class="hp-fill" style="width: ${hpPercentage}%; background-color: ${hpColor};"></div>
                        </div>
                    </div>
                    ${pokemon.current_hp <= 0 ? '<div class="pokemon-status">DEBILITADO</div>' : ''}
                `;
                
                // Add click handler if Pokémon is not fainted and not current
                if (pokemon.current_hp > 0 && playerPokemon.name !== pokemon.name) {
                    pokemonBtn.onclick = () => switchToPokemon(index);
                } else {
                    pokemonBtn.style.cursor = 'default';
                }
                
                pokemonDiv.appendChild(pokemonBtn);
                pokemonGrid.appendChild(pokemonDiv);
            });
        }
        
        pokemonContent.appendChild(pokemonGrid);
        
        // Add contents to the container
        contentContainer.appendChild(movesContent);
        contentContainer.appendChild(pokemonContent);
        
        // Add everything to the moves container
        movesContainer.appendChild(tabsContainer);
        movesContainer.appendChild(contentContainer);
    } else {
        // Show message when it's not player's turn
        const message = document.createElement('p');
        message.className = 'text-center';
        message.textContent = 'Esperando al oponente...';
        movesContainer.appendChild(message);
    }
}

// Update Pokémon sprite with error handling
function updatePokemonSprite(side, pokemonName) {
    const spriteElement = document.getElementById(`${side}-sprite`);
    const spriteUrl = `${SPRITE_BASE_URL}${pokemonName.toLowerCase()}.gif`;
    
    // Reset classes and add loading state
    spriteElement.className = 'pokemon-sprite';
    spriteElement.classList.add('loading');
    
    // Create a new image to test if the sprite exists
    const testImage = new Image();
    testImage.onload = function() {
        // If image loads successfully, set it
        spriteElement.src = spriteUrl;
        spriteElement.classList.remove('loading');
        spriteElement.classList.add('bounce');
        
        // Remove bounce animation after it completes
        setTimeout(() => {
            spriteElement.classList.remove('bounce');
        }, 1000);
    };
    
    testImage.onerror = function() {
        // If image fails to load, use a placeholder
        spriteElement.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';
        spriteElement.classList.remove('loading');
    };
    
    testImage.src = spriteUrl;
}

// Update Pokémon type badges
function updatePokemonType(side, typeString) {
    const typeContainer = document.getElementById(`${side}-type`);
    if (!typeContainer) return;
    
    typeContainer.innerHTML = ''; // Clear existing types
    
    const types = typeString.split('/');
    types.forEach(type => {
        if (type) {
            const typeBadge = document.createElement('span');
            typeBadge.className = `type-badge type-${type.toLowerCase()}`;
            typeBadge.textContent = type;
            typeContainer.appendChild(typeBadge);
            typeContainer.appendChild(document.createTextNode(' '));
        }
    });
}

// Update opponent's team display
function updateOpponentTeam(opponentTeam) {
    const opponentTeamContainer = document.getElementById('opponent-team');
    if (!opponentTeamContainer) return;
    
    opponentTeamContainer.innerHTML = ''; // Clear existing team
    
    opponentTeam.forEach((pokemon, index) => {
        const pokemonDiv = document.createElement('div');
        pokemonDiv.className = 'col-4 col-md-2 mb-2';
        
        const pokemonCard = document.createElement('div');
        pokemonCard.className = `pokemon-team-card ${pokemon.current_hp <= 0 ? 'fainted' : ''} ${currentBattleState?.current_pokemon?.opponent?.name === pokemon.name ? 'active' : ''}`;
        
        // Add sprite
        const sprite = document.createElement('img');
        sprite.src = getPokemonSpriteUrl(pokemon.name);
        sprite.className = 'pokemon-team-sprite';
        sprite.alt = pokemon.name;
        
        // Add name and HP
        const infoDiv = document.createElement('div');
        infoDiv.className = 'pokemon-team-info';
        
        const name = document.createElement('div');
        name.className = 'pokemon-team-name';
        name.textContent = pokemon.name;
        
        const hpBar = document.createElement('div');
        hpBar.className = 'pokemon-team-hp-bar';
        
        const hpFill = document.createElement('div');
        const hpPercentage = Math.max(0, (pokemon.current_hp / pokemon.hp) * 100);
        hpFill.className = 'pokemon-team-hp-fill';
        hpFill.style.width = `${hpPercentage}%`;
        hpFill.style.backgroundColor = hpPercentage > 50 ? '#4CAF50' : hpPercentage > 20 ? '#FFC107' : '#F44336';
        
        hpBar.appendChild(hpFill);
        
        infoDiv.appendChild(name);
        infoDiv.appendChild(hpBar);
        
        pokemonCard.appendChild(sprite);
        pokemonCard.appendChild(infoDiv);
        pokemonDiv.appendChild(pokemonCard);
        
        opponentTeamContainer.appendChild(pokemonDiv);
    });
}

// Helper function to get Pokémon sprite URL
function getPokemonSpriteUrl(pokemonName) {
    const formattedName = pokemonName.toLowerCase().replace(/[^a-z0-9]/g, '');
    return `https://img.pokemondb.net/sprites/black-white/anim/normal/${formattedName}.gif`;
}

// Helper function to calculate move effectiveness
function calculateEffectiveness(moveType, defenderTypes) {
    let effectiveness = 1.0;
    const typeChart = {
        'Fire': { 'Grass': 2, 'Water': 0.5, 'Fire': 0.5 },
        'Water': { 'Fire': 2, 'Grass': 0.5, 'Water': 0.5 },
        'Grass': { 'Water': 2, 'Fire': 0.5, 'Grass': 0.5 },
        'Electric': { 'Water': 2, 'Grass': 0.5, 'Electric': 0.5, 'Ground': 0 },
        'Ice': { 'Grass': 2, 'Water': 0.5, 'Fire': 0.5, 'Ice': 0.5 },
        'Fighting': { 'Normal': 2, 'Rock': 2, 'Ice': 2, 'Poison': 0.5, 'Flying': 0.5, 'Psychic': 0.5, 'Bug': 0.5, 'Ghost': 0 },
        'Poison': { 'Grass': 2, 'Poison': 0.5, 'Ground': 0.5, 'Rock': 0.5, 'Ghost': 0.5 },
        'Ground': { 'Fire': 2, 'Electric': 2, 'Grass': 0.5, 'Bug': 0.5, 'Flying': 0 },
        'Flying': { 'Grass': 2, 'Fighting': 2, 'Bug': 2, 'Electric': 0.5, 'Rock': 0.5 },
        'Psychic': { 'Fighting': 2, 'Poison': 2, 'Psychic': 0.5 },
        'Bug': { 'Grass': 2, 'Poison': 2, 'Fire': 0.5, 'Fighting': 0.5, 'Flying': 0.5, 'Ghost': 0.5 },
        'Rock': { 'Fire': 2, 'Ice': 2, 'Flying': 2, 'Bug': 2, 'Fighting': 0.5, 'Ground': 0.5 },
        'Ghost': { 'Psychic': 2, 'Ghost': 2, 'Normal': 0 },
        'Dragon': { 'Dragon': 2 },
        'Dark': { 'Psychic': 2, 'Ghost': 2, 'Fighting': 0.5, 'Dark': 0.5 },
        'Steel': { 'Ice': 2, 'Rock': 2, 'Steel': 0.5, 'Fire': 0.5, 'Water': 0.5, 'Electric': 0.5 },
        'Fairy': { 'Fighting': 2, 'Dragon': 2, 'Dark': 2, 'Fire': 0.5, 'Poison': 0.5, 'Steel': 0.5 }
    };

    for (const defType of defenderTypes) {
        if (typeChart[moveType] && typeChart[moveType][defType] !== undefined) {
            effectiveness *= typeChart[moveType][defType];
        }
    }

    return effectiveness;
}

// Select the best move for the AI to use
function selectBestAIMove(attacker, defender) {
    if (!attacker.moves || attacker.moves.length === 0) return null;
    
    const defenderTypes = defender.type ? defender.type.split('/') : ['Normal'];
    let bestMove = null;
    let bestScore = -Infinity;
    
    for (const move of attacker.moves) {
        const moveData = MOVES[move];
        if (!moveData) continue;
        
        // Calculate effectiveness
        const effectiveness = calculateEffectiveness(moveData.type, defenderTypes);
        
        // Simple scoring: power * effectiveness
        const score = (moveData.power || 50) * effectiveness;
        
        // Random factor to add some unpredictability
        const randomFactor = 0.8 + Math.random() * 0.4; // Between 0.8 and 1.2
        const finalScore = score * randomFactor;
        
        if (finalScore > bestScore) {
            bestScore = finalScore;
            bestMove = move;
        }
    }
    
    return bestMove || attacker.moves[0]; // Fallback to first move if no good move found
}

// Use a move in battle
async function useMove(move) {
    try {
        if (!currentBattleState) {
            throw new Error('No hay una batalla activa');
        }
        if (!move) {
            throw new Error('No se especificó ningún movimiento');
        }

        // Check if it's the player's turn
        if (currentBattleState.turn !== 'player') {
            throw new Error('No es tu turno');
        }

        // Disable all move buttons to prevent multiple clicks
        const moveButtons = document.querySelectorAll('.move-btn');
        moveButtons.forEach(btn => {
            btn.disabled = true;
        });

        // Add loading state
        addToBattleLog(`¡${currentBattleState.current_pokemon.player.name} usó ${move}!`);

        // Send move to server
        const response = await fetch('/attack', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                move: move
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Error al realizar el ataque');
        }

        const data = await response.json();
        
        // Update battle state
        currentBattleState = data;
        
        // Update the interface with the new battle state
        updateBattleInterface(data);

        // If the battle is over, don't continue
        if (data.game_over) {
            return;
        }

        // If it's the AI's turn, trigger AI move after a short delay
        if (data.turn === 'opponent' && !data.game_over) {
            // Small delay before AI makes its move
            setTimeout(() => {
                const aiMove = selectBestAIMove(
                    data.current_pokemon.opponent, 
                    data.current_pokemon.player
                );
                if (aiMove) {
                    useAIMove(aiMove);
                } else {
                    // If no valid move, just pass the turn back to the player
                    currentBattleState.turn = 'player';
                    updateBattleInterface(currentBattleState);
                }
            }, 1500); // 1.5 second delay before AI moves
        } else if (data.turn === 'player') {
            // Re-enable move buttons for player's turn
            const currentMoveButtons = document.querySelectorAll('.move-btn');
            currentMoveButtons.forEach(btn => {
                btn.disabled = false;
            });
        }

    } catch (error) {
        console.error('Error al usar el movimiento:', error);
        addToBattleLog(`Error: ${error.message}`, 0);
        
        // Re-enable move buttons on error
        const currentMoveButtons = document.querySelectorAll('.move-btn');
        currentMoveButtons.forEach(btn => {
            btn.disabled = false;
        });
        
        // Ensure it's the player's turn after an error
        if (currentBattleState) {
            currentBattleState.turn = 'player';
            updateBattleInterface(currentBattleState);
        }
    }
}


// Handle AI moves
async function useAIMove(move) {
    try {
        if (!currentBattleState || !move) return;
        
        // Show AI is thinking
        addToBattleLog(`El ${currentBattleState.current_pokemon.opponent.name} salvaje está pensando...`);
        
        // Add attack animation to opponent's Pokémon
        const opponentSprite = document.getElementById('opponent-sprite');
        opponentSprite.classList.add('shake');
        
        try {
            // Send AI move to server
            const response = await fetch('/ai_move', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    move: move
                })
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to execute AI move');
            }
            
            const battleData = await response.json();
            
            // Update battle state
            currentBattleState = battleData;
            
            // Update UI with battle results
            updateBattleInterface(battleData);
            
            // If battle is over, don't continue
            if (battleData.game_over) {
                return;
            }
            
            // If it's still the AI's turn (e.g., multi-turn moves), make another move
            if (battleData.turn === 'opponent' && !battleData.game_over) {
                setTimeout(() => {
                    const nextMove = selectBestAIMove(
                        battleData.current_pokemon.opponent, 
                        battleData.current_pokemon.player
                    );
                    if (nextMove) {
                        useAIMove(nextMove);
                    }
                }, 1500);
            }
        } catch (error) {
            console.error('Error in AI move:', error);
            // If there's an error, make sure to update the UI and pass the turn back to the player
            if (currentBattleState) {
                currentBattleState.turn = 'player';
                updateBattleInterface(currentBattleState);
            }
        } finally {
            // Always remove shake animation
            opponentSprite.classList.remove('shake');
        }
        
    } catch (error) {
        console.error('Error in AI move:', error);
        addToBattleLog(`Error: ${error.message}`);
        
        // If there's an error, make sure to re-enable the player's turn
        if (currentBattleState) {
            currentBattleState.turn = 'player';
            updateBattleInterface(currentBattleState);
        }
    }
}

// Update HP bar and text with smooth animation
function updateHP(side, currentHP, maxHP) {
    const hpPercentage = Math.max(0, (currentHP / maxHP) * 100);
    const hpBar = document.getElementById(`${side}-hp-fill`);
    const hpText = document.getElementById(`${side}-hp-text`);
    const pokemonSprite = document.getElementById(`${side}-sprite`);
    
    // Add damage or heal animation
    if (parseInt(hpBar.style.width || '100') > hpPercentage) {
        // Damage taken
        pokemonSprite.classList.add('shake');
        setTimeout(() => pokemonSprite.classList.remove('shake'), 500);
    } else if (parseInt(hpBar.style.width || '0') < hpPercentage) {
        // HP restored
        pokemonSprite.classList.add('bounce');
        setTimeout(() => pokemonSprite.classList.remove('bounce'), 500);
    }
    
    // Update HP bar with smooth transition
    hpBar.style.transition = 'width 0.5s ease, background-color 0.3s ease';
    hpBar.style.width = `${hpPercentage}%`;
    
    // Update HP bar color based on percentage
    if (hpPercentage <= 20) {
        hpBar.style.background = 'linear-gradient(90deg, #dc3545, #ff6b6b)';
    } else if (hpPercentage <= 50) {
        hpBar.style.background = 'linear-gradient(90deg, #ffc107, #ffd93d)';
    } else {
        hpBar.style.background = 'linear-gradient(90deg, #28a745, #8bc34a)';
    }
    
    // Update HP text with animation
    const currentHPDisplay = parseInt(hpText.textContent.split('/')[0].split(': ')[1] || '0');
    animateNumber(hpText, currentHPDisplay, currentHP, 500, value => {
        hpText.textContent = `HP: ${value}/${maxHP}`;
    });
    
    // Flash red background if HP is critical
    if (hpPercentage <= 20) {
        hpText.classList.add('text-danger');
        hpText.classList.add('fw-bold');
    } else {
        hpText.classList.remove('text-danger');
        hpText.classList.remove('fw-bold');
    }
}

// Helper function to animate number changes
function animateNumber(element, start, end, duration, callback) {
    const range = end - start;
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = Math.floor(start + (progress * range));
        
        callback(currentValue);
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Add a message to the battle log with typing effect
function addToBattleLog(message, delay = 0) {
    const battleLog = document.getElementById('battle-log');
    if (!battleLog) return;
    
    // If there's a pending message, clear it first
    if (window.typingEffect) {
        clearTimeout(window.typingEffect);
    }
    
    // Create a new message element
    const messageElement = document.createElement('p');
    battleLog.appendChild(messageElement);
    
    // Split message into parts if it contains newlines
    const messageParts = message.split('\n');
    let currentPart = 0;
    
    function typeWriter() {
        if (currentPart < messageParts.length) {
            const part = messageParts[currentPart];
            if (part.trim() !== '') {  // Skip empty lines
                const partElement = document.createElement('p');
                battleLog.appendChild(partElement);
                let i = 0;
                
                function typePart() {
                    if (i < part.length) {
                        partElement.textContent += part.charAt(i);
                        i++;
                        window.typingEffect = setTimeout(typePart, 10);
                    } else {
                        currentPart++;
                        battleLog.scrollTop = battleLog.scrollHeight;
                        window.typingEffect = setTimeout(typeWriter, 500);
                    }
                }
                
                typePart();
            } else {
                currentPart++;
                window.typingEffect = setTimeout(typeWriter, 0);
            }
        } else {
            window.typingEffect = null;
        }
        battleLog.scrollTop = battleLog.scrollHeight;
    }
    
    // Start the typing effect after the specified delay
    window.typingEffect = setTimeout(typeWriter, delay * 1000);
}

// Reset the game to team selection with smooth transition
function resetGame() {
    // Add fade out animation to battle interface
    const battleInterface = document.querySelector('.battle-interface');
    battleInterface.style.opacity = '0';
    battleInterface.style.transition = 'opacity 0.5s ease';
    
    // After fade out, reset everything
    setTimeout(() => {
        // Reset game state
        selectedPokemon = [];
        currentBattleState = null;
        
        // Reset UI elements
        document.querySelectorAll('.pokemon-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        // Reset battle log
        document.getElementById('battle-log').innerHTML = '<p>¡Una batalla salvaje está por comenzar!</p>';
        
        // Hide battle interface and show team selection
        document.querySelector('.battle-interface').style.display = 'none';
        document.querySelector('.team-selection').style.display = 'block';
        
        // Reset start battle button
        const startButton = document.getElementById('start-battle');
        startButton.disabled = true;
        startButton.textContent = 'Comenzar Batalla';
        
        // Hide new battle button
        document.getElementById('new-battle').classList.add('d-none');
        
        // Reset sprites
        document.getElementById('player-sprite').src = '';
        document.getElementById('opponent-sprite').src = '';
        
        // Reset HP bars
        document.getElementById('player-hp-fill').style.width = '100%';
        document.getElementById('opponent-hp-fill').style.width = '100%';
        
        // Reset HP text
        document.getElementById('player-hp-text').textContent = 'HP: 100/100';
        document.getElementById('opponent-hp-text').textContent = 'HP: 100/100';
        
        // Reset move buttons
        document.getElementById('moves-row').innerHTML = '';
        
        // Reset opacity for next time
        battleInterface.style.opacity = '1';
    }, 500);
}

// Helper function to get Pokémon type
function getPokemonType(pokemonName) {
    // This is a simplified version - in a real app, this would come from the server
    const pokemonData = {
        'Pikachu': 'Electric',
        'Charizard': 'Fire/Flying',
        'Blastoise': 'Water',
        'Venusaur': 'Grass/Poison',
        'Gengar': 'Ghost/Poison',
        'Dragonite': 'Dragon/Flying',
        'Machamp': 'Fighting',
        'Alakazam': 'Psychic',
        'Gyarados': 'Water/Flying',
        'Snorlax': 'Normal',
        'Lapras': 'Water/Ice',
        'Jolteon': 'Electric',
        'Flareon': 'Fire',
        'Vaporeon': 'Water',
        'Exeggutor': 'Grass/Psychic',
        'Rhydon': 'Ground/Rock',
        'Golem': 'Rock/Ground',
        'Aerodactyl': 'Rock/Flying',
        'Arcanine': 'Fire',
        'Poliwrath': 'Water/Fighting',
        'Mewtwo': 'Psychic',
        'Mew': 'Psychic',
        'Articuno': 'Ice/Flying',
        'Zapdos': 'Electric/Flying',
        'Moltres': 'Fire/Flying',
        'Gengar': 'Ghost/Poison',
        'Dragonite': 'Dragon/Flying',
        'Mewtwo': 'Psychic',
        'Mew': 'Psychic',
        'Articuno': 'Ice/Flying',
        'Zapdos': 'Electric/Flying',
        'Moltres': 'Fire/Flying'
    };
    
    return pokemonData[pokemonName] || 'Normal';
}

// Function to switch between Moves and Pokémon tabs
function switchTab(tabName) {
    try {
        // Hide all tab contents
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(tab => {
            if (tab) tab.classList.remove('active');
        });
        
        // Deactivate all tab buttons
        const tabButtons = document.querySelectorAll('.tab-button');
        tabButtons.forEach(button => {
            if (button) button.classList.remove('active');
        });
        
        // Show the selected tab content
        const selectedTab = document.getElementById(`${tabName}-tab`);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        // Activate the clicked tab button
        const clickedButton = event?.target;
        if (clickedButton && clickedButton.classList) {
            clickedButton.classList.add('active');
        }
    } catch (error) {
        console.error('Error switching tabs:', error);
    }
}

// Function to switch to a different Pokémon
async function switchToPokemon(pokemonIndex) {
    try {
        const response = await fetch('/switch_pokemon', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ pokemon_index: pokemonIndex })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            updateBattleInterface(data);
            
            // If it's the opponent's turn after switching, let them make a move
            if (data.turn === 'opponent') {
                // Add a small delay before AI moves
                setTimeout(() => {
                    // The server will handle the AI move and return the result
                    // We just need to refresh the battle state
                    fetch('/battle_status')
                        .then(res => res.json())
                        .then(updateBattleInterface);
                }, 1000);
            }
        } else {
            addToBattleLog(data.error || 'Error al cambiar de Pokémon');
        }
    } catch (error) {
        console.error('Error switching Pokémon:', error);
        addToBattleLog('Error al cambiar de Pokémon');
    }
}

// Make functions globally available for inline event handlers
window.fetchPokemonList = fetchPokemonList;
window.togglePokemonSelection = togglePokemonSelection;
window.startBattle = startBattle;
window.useMove = useMove;
window.resetGame = resetGame;
window.getMoveType = getMoveType;
window.switchToPokemon = switchToPokemon;
