from flask import Flask, render_template, jsonify, request
import random

app = Flask(__name__)

# Pokemon data - First Generation (Kanto)
POKEMONS = {
    # Starters and their evolutions
    "Bulbasaur": {"type": "Grass/Poison", "hp": 90, "attack": 49, "defense": 49, "speed": 45,
                  "moves": ["Razor Leaf", "Sludge Bomb", "Leech Seed", "Tackle"]},
    "Ivysaur": {"type": "Grass/Poison", "hp": 110, "attack": 62, "defense": 63, "speed": 60,
                 "moves": ["Razor Leaf", "Sludge Bomb", "Leech Seed", "Vine Whip"]},
    "Venusaur": {"type": "Grass/Poison", "hp": 140, "attack": 82, "defense": 83, "speed": 80,
                  "moves": ["Solar Beam", "Sludge Bomb", "Earthquake", "Synthesis"]},
                  
    "Charmander": {"type": "Fire", "hp": 85, "attack": 52, "defense": 43, "speed": 65,
                   "moves": ["Ember", "Scratch", "Dragon Rage", "Fire Fang"]},
    "Charmeleon": {"type": "Fire", "hp": 100, "attack": 64, "defense": 58, "speed": 80,
                    "moves": ["Flamethrower", "Dragon Claw", "Fire Fang", "Slash"]},
    "Charizard": {"type": "Fire/Flying", "hp": 120, "attack": 84, "defense": 78, "speed": 100,
                   "moves": ["Flamethrower", "Air Slash", "Dragon Claw", "Fire Blast"]},
                   
    "Squirtle": {"type": "Water", "hp": 88, "attack": 48, "defense": 65, "speed": 43,
                 "moves": ["Bubble", "Tackle", "Water Gun", "Bite"]},
    "Wartortle": {"type": "Water", "hp": 110, "attack": 63, "defense": 80, "speed": 58,
                   "moves": ["Water Pulse", "Bite", "Rapid Spin", "Protect"]},
    "Blastoise": {"type": "Water", "hp": 130, "attack": 83, "defense": 100, "speed": 78,
                   "moves": ["Hydro Pump", "Ice Beam", "Flash Cannon", "Skull Bash"]},
    
    # Pikachu line
    "Pichu": {"type": "Electric", "hp": 60, "attack": 40, "defense": 30, "speed": 60,
              "moves": ["Thunder Shock", "Quick Attack", "Tail Whip", "Sweet Kiss"]},
    "Pikachu": {"type": "Electric", "hp": 100, "attack": 55, "defense": 40, "speed": 90,
                 "moves": ["Thunderbolt", "Quick Attack", "Iron Tail", "Electro Ball"]},
    "Raichu": {"type": "Electric", "hp": 120, "attack": 90, "defense": 55, "speed": 110,
                "moves": ["Thunderbolt", "Quick Attack", "Brick Break", "Thunder Punch"]},
    
    # Legendary Birds
    "Articuno": {"type": "Ice/Flying", "hp": 150, "attack": 85, "defense": 100, "speed": 85,
                 "moves": ["Ice Beam", "Hurricane", "Roost", "Reflect"]},
    "Zapdos": {"type": "Electric/Flying", "hp": 150, "attack": 90, "defense": 85, "speed": 100,
                "moves": ["Thunderbolt", "Drill Peck", "Roost", "Light Screen"]},
    "Moltres": {"type": "Fire/Flying", "hp": 150, "attack": 100, "defense": 90, "speed": 90,
                 "moves": ["Flamethrower", "Air Slash", "Roost", "Will-O-Wisp"]},
    
    # Mewtwo and Mew
    "Mewtwo": {"type": "Psychic", "hp": 180, "attack": 110, "defense": 90, "speed": 130,
                "moves": ["Psychic", "Shadow Ball", "Aura Sphere", "Recover"]},
    "Mew": {"type": "Psychic", "hp": 160, "attack": 100, "defense": 100, "speed": 100,
             "moves": ["Psychic", "Flamethrower", "Thunderbolt", "Ice Beam"]},
    
    # Eeveelutions
    "Eevee": {"type": "Normal", "hp": 95, "attack": 55, "defense": 50, "speed": 55,
              "moves": ["Tackle", "Quick Attack", "Bite", "Swift"]},
    "Vaporeon": {"type": "Water", "hp": 170, "attack": 65, "defense": 60, "speed": 65,
                  "moves": ["Surf", "Ice Beam", "Shadow Ball", "Aqua Ring"]},
    "Jolteon": {"type": "Electric", "hp": 130, "attack": 65, "defense": 60, "speed": 130,
                 "moves": ["Thunderbolt", "Shadow Ball", "Quick Attack", "Thunder Wave"]},
    "Flareon": {"type": "Fire", "hp": 130, "attack": 130, "defense": 60, "speed": 65,
                 "moves": ["Flamethrower", "Quick Attack", "Shadow Ball", "Will-O-Wisp"]},
    
    # Fossil Pokémon
    "Aerodactyl": {"type": "Rock/Flying", "hp": 140, "attack": 105, "defense": 65, "speed": 130,
                    "moves": ["Rock Slide", "Wing Attack", "Earthquake", "Iron Head"]},
    "Kabuto": {"type": "Rock/Water", "hp": 80, "attack": 80, "defense": 90, "speed": 55,
                "moves": ["Waterfall", "Rock Slide", "Aqua Jet", "Slash"]},
    "Kabutops": {"type": "Rock/Water", "hp": 120, "attack": 115, "defense": 105, "speed": 80,
                  "moves": ["Aqua Jet", "Stone Edge", "Slash", "Swords Dance"]},
    "Omanyte": {"type": "Rock/Water", "hp": 70, "attack": 40, "defense": 100, "speed": 35,
                 "moves": ["Bubble Beam", "Ancient Power", "Bite", "Water Gun"]},
    "Omastar": {"type": "Rock/Water", "hp": 110, "attack": 60, "defense": 125, "speed": 55,
                 "moves": ["Hydro Pump", "Ancient Power", "Ice Beam", "Spike Cannon"]},
    
    # Dragon types
    "Dratini": {"type": "Dragon", "hp": 81, "attack": 64, "defense": 45, "speed": 50,
                 "moves": ["Dragon Rage", "Thunder Wave", "Twister", "Slam"]},
    "Dragonair": {"type": "Dragon", "hp": 101, "attack": 84, "defense": 65, "speed": 70,
                   "moves": ["Dragon Pulse", "Thunder Wave", "Waterfall", "Extreme Speed"]},
    "Dragonite": {"type": "Dragon/Flying", "hp": 150, "attack": 134, "defense": 95, "speed": 80,
                    "moves": ["Outrage", "Hurricane", "Fire Punch", "Extreme Speed"]},
    
    # Ghost types
    "Gastly": {"type": "Ghost/Poison", "hp": 60, "attack": 35, "defense": 30, "speed": 80,
                "moves": ["Lick", "Confuse Ray", "Night Shade", "Spite"]},
    "Haunter": {"type": "Ghost/Poison", "hp": 85, "attack": 50, "defense": 45, "speed": 95,
                 "moves": ["Shadow Ball", "Sludge Bomb", "Confuse Ray", "Sucker Punch"]},
    "Gengar": {"type": "Ghost/Poison", "hp": 110, "attack": 65, "defense": 60, "speed": 110,
                "moves": ["Shadow Ball", "Sludge Bomb", "Dark Pulse", "Dazzling Gleam"]},
    
    # Fighting types
    "Machop": {"type": "Fighting", "hp": 90, "attack": 80, "defense": 50, "speed": 35,
                "moves": ["Karate Chop", "Low Kick", "Seismic Toss", "Focus Energy"]},
    "Machoke": {"type": "Fighting", "hp": 110, "attack": 100, "defense": 70, "speed": 45,
                 "moves": ["Cross Chop", "Brick Break", "Seismic Toss", "Bulk Up"]},
    "Machamp": {"type": "Fighting", "hp": 130, "attack": 130, "defense": 80, "speed": 55,
                 "moves": ["Dynamic Punch", "Stone Edge", "Earthquake", "Bullet Punch"]},
    
    # Psychic types
    "Abra": {"type": "Psychic", "hp": 50, "attack": 20, "defense": 15, "speed": 90,
              "moves": ["Teleport", "Flash", "Psybeam", "Shadow Ball"]},
    "Kadabra": {"type": "Psychic", "hp": 80, "attack": 35, "defense": 30, "speed": 105,
                 "moves": ["Psybeam", "Shadow Ball", "Recover", "Reflect"]},
    "Alakazam": {"type": "Psychic", "hp": 95, "attack": 50, "defense": 45, "speed": 120,
                  "moves": ["Psychic", "Shadow Ball", "Dazzling Gleam", "Energy Ball"]},
    
    # Water types
    "Gyarados": {"type": "Water/Flying", "hp": 135, "attack": 125, "defense": 79, "speed": 81,
                  "moves": ["Waterfall", "Ice Fang", "Earthquake", "Dragon Dance"]},
    "Lapras": {"type": "Water/Ice", "hp": 170, "attack": 85, "defense": 80, "speed": 60,
                "moves": ["Surf", "Ice Beam", "Thunderbolt", "Sing"]},
    "Starmie": {"type": "Water/Psychic", "hp": 110, "attack": 75, "defense": 85, "speed": 115,
                 "moves": ["Surf", "Psychic", "Ice Beam", "Thunderbolt"]},
    
    # Rock/Ground types
    "Geodude": {"type": "Rock/Ground", "hp": 80, "attack": 80, "defense": 100, "speed": 20,
                 "moves": ["Rock Throw", "Earthquake", "Rollout", "Defense Curl"]},
    "Graveler": {"type": "Rock/Ground", "hp": 95, "attack": 95, "defense": 115, "speed": 35,
                  "moves": ["Rock Slide", "Earthquake", "Rollout", "Stealth Rock"]},
    "Golem": {"type": "Rock/Ground", "hp": 120, "attack": 120, "defense": 130, "speed": 45,
               "moves": ["Stone Edge", "Earthquake", "Explosion", "Stealth Rock"]},
    
    # Note: This is a sample of the 151 Pokémon. The full list would continue with all remaining Pokémon.
    # For brevity, I've included the most iconic ones. Let me know if you'd like me to add more!
}

# Type effectiveness chart (simplified)
TYPE_EFFECTIVENESS = {
    "Fire": {"Grass": 2, "Water": 0.5, "Fire": 0.5},
    "Water": {"Fire": 2, "Grass": 0.5, "Water": 0.5},
    "Grass": {"Water": 2, "Fire": 0.5, "Grass": 0.5},
    "Electric": {"Water": 2, "Grass": 0.5, "Electric": 0.5},
    "Flying": {"Grass": 2, "Fighting": 2, "Bug": 0.5, "Electric": 0.5},
    "Dragon": {"Dragon": 2},
    "Ghost": {"Ghost": 2, "Psychic": 0},
    "Dark": {"Ghost": 2, "Psychic": 2, "Fighting": 0.5},
    "Psychic": {"Fighting": 2, "Poison": 2, "Dark": 0, "Psychic": 0.5},
    "Fighting": {"Normal": 2, "Rock": 2, "Flying": 0.5, "Poison": 0.5, "Bug": 0.5, "Psychic": 0.5},
    "Rock": {"Fire": 2, "Flying": 2, "Bug": 2, "Fighting": 0.5, "Ground": 0.5},
    "Ground": {"Fire": 2, "Electric": 2, "Poison": 2, "Rock": 2, "Grass": 0.5, "Bug": 0.5},
    "Poison": {"Grass": 2, "Bug": 2, "Poison": 0.5, "Ground": 0.5, "Rock": 0.5, "Ghost": 0.5},
    "Bug": {"Grass": 2, "Psychic": 2, "Fighting": 0.5, "Flying": 0.5, "Ghost": 0.5, "Fire": 0.5, "Poison": 0.5}
}

# Initialize battle state
battle_state = {
    "player_team": [],
    "opponent_team": [],
    "current_pokemon": {"player": None, "opponent": None},
    "turn": "player",
    "message": ""
}

def calculate_damage(attacker, defender, move):
    # Simplified damage calculation
    base_damage = int(attacker["attack"] * 0.5)
    
    # Check for type effectiveness
    effectiveness = 1
    defender_types = defender["type"].split('/')
    for d_type in defender_types:
        if attacker["type"] in TYPE_EFFECTIVENESS and d_type in TYPE_EFFECTIVENESS[attacker["type"]]:
            effectiveness *= TYPE_EFFECTIVENESS[attacker["type"]][d_type]
    
    # Critical hit chance (10%)
    critical = 1.5 if random.random() < 0.1 else 1
    
    # Random factor (0.85 to 1.0)
    random_factor = random.uniform(0.85, 1.0)
    
    # Calculate final damage
    damage = int(base_damage * effectiveness * critical * random_factor)
    
    # Ensure minimum damage of 1
    return max(1, damage)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/pokemon')
def get_pokemon():
    return jsonify(list(POKEMONS.keys()))

@app.route('/start_battle', methods=['POST'])
def start_battle():
    try:
        data = request.get_json()
        if not data or 'team' not in data:
            return jsonify({"error": "No se recibió un equipo válido"}), 400
            
        player_team = data['team']
        if len(player_team) != 3:
            return jsonify({"error": "Debes seleccionar exactamente 3 Pokémon"}), 400
        
        # Reset battle state
        battle_state["player_team"] = []
        for name in player_team:
            pokemon = POKEMONS[name].copy()
            pokemon["name"] = name
            pokemon["current_hp"] = pokemon["hp"]
            battle_state["player_team"].append(pokemon)
        
        # Select random opponent team (3 random Pokémon not in player's team)
        available_pokemon = [p for p in POKEMONS.keys() if p not in player_team]
        random.shuffle(available_pokemon)
        battle_state["opponent_team"] = []
        for name in available_pokemon[:3]:
            pokemon = POKEMONS[name].copy()
            pokemon["name"] = name
            pokemon["current_hp"] = pokemon["hp"]
            battle_state["opponent_team"].append(pokemon)
        
        # Set initial Pokémon
        battle_state["current_pokemon"] = {
            "player": battle_state["player_team"][0],
            "opponent": battle_state["opponent_team"][0]
        }
        
        # Initialize PP for all Pokémon
        for pokemon in battle_state["player_team"] + battle_state["opponent_team"]:
            pokemon["pp"] = {m: {"current": 10, "max": 10} for m in pokemon["moves"]}
        
        battle_state["in_battle"] = True
        battle_state["turn"] = "player"  # Player goes first
        
        return jsonify({
            "player_team": battle_state["player_team"],
            "opponent_team": battle_state["opponent_team"],
            "current_pokemon": battle_state["current_pokemon"],
            "message": f"¡Comienza la batalla! ¡Ve {battle_state['current_pokemon']['player']['name']}!",
            "turn": battle_state["turn"],
            "game_over": False
        })
        
    except Exception as e:
        print(f"Error en start_battle: {str(e)}")
        return jsonify({"error": str(e)}), 500

# Move definitions with power and type
MOVES = {
    # Electric moves
    "Thunderbolt": {"type": "Electric", "power": 90, "accuracy": 100},
    "Thunder Punch": {"type": "Electric", "power": 75, "accuracy": 100},
    "Thunder Shock": {"type": "Electric", "power": 40, "accuracy": 100},
    "Electro Ball": {"type": "Electric", "power": 60, "accuracy": 100},
    
    # Fire moves
    "Flamethrower": {"type": "Fire", "power": 90, "accuracy": 100},
    "Fire Blast": {"type": "Fire", "power": 110, "accuracy": 85},
    "Ember": {"type": "Fire", "power": 40, "accuracy": 100},
    "Fire Punch": {"type": "Fire", "power": 75, "accuracy": 100},
    
    # Water moves
    "Hydro Pump": {"type": "Water", "power": 110, "accuracy": 80},
    "Surf": {"type": "Water", "power": 90, "accuracy": 100},
    "Bubble Beam": {"type": "Water", "power": 65, "accuracy": 100},
    "Water Gun": {"type": "Water", "power": 40, "accuracy": 100},
    
    # Grass moves
    "Solar Beam": {"type": "Grass", "power": 120, "accuracy": 100},
    "Razor Leaf": {"type": "Grass", "power": 55, "accuracy": 95},
    "Vine Whip": {"type": "Grass", "power": 45, "accuracy": 100},
    "Energy Ball": {"type": "Grass", "power": 90, "accuracy": 100},
    
    # Other moves
    "Quick Attack": {"type": "Normal", "power": 40, "priority": 1, "accuracy": 100},
    "Iron Tail": {"type": "Steel", "power": 100, "accuracy": 75},
    "Air Slash": {"type": "Flying", "power": 75, "accuracy": 95},
    "Dragon Claw": {"type": "Dragon", "power": 80, "accuracy": 100},
    "Ice Beam": {"type": "Ice", "power": 90, "accuracy": 100},
    "Flash Cannon": {"type": "Steel", "power": 80, "accuracy": 100},
    "Sludge Bomb": {"type": "Poison", "power": 90, "accuracy": 100},
    "Earthquake": {"type": "Ground", "power": 100, "accuracy": 100},
    "Shadow Ball": {"type": "Ghost", "power": 80, "accuracy": 100},
    "Psychic": {"type": "Psychic", "power": 90, "accuracy": 100},
    "Dark Pulse": {"type": "Dark", "power": 80, "accuracy": 100},
    "Dazzling Gleam": {"type": "Fairy", "power": 80, "accuracy": 100},
    "Outrage": {"type": "Dragon", "power": 120, "accuracy": 100},
    "Hurricane": {"type": "Flying", "power": 110, "accuracy": 70},
    "Extreme Speed": {"type": "Normal", "power": 80, "priority": 2, "accuracy": 100},
    "Dynamic Punch": {"type": "Fighting", "power": 100, "accuracy": 50},
    "Stone Edge": {"type": "Rock", "power": 100, "accuracy": 80},
    "Bullet Punch": {"type": "Steel", "power": 40, "priority": 1, "accuracy": 100},
    "Waterfall": {"type": "Water", "power": 80, "accuracy": 100},
    "Dragon Dance": {"type": "Dragon", "power": 0, "accuracy": 100, "stat_changes": {"attack": 1, "speed": 1}},
    "Crunch": {"type": "Dark", "power": 80, "accuracy": 100}
}

def calculate_damage(attacker, defender, move_name):
    if move_name not in MOVES:
        return 0  # Move not found
    
    move = MOVES[move_name]
    
    # Check for miss
    if random.randint(1, 100) > move["accuracy"]:
        return 0  # Attack missed
    
    # Base power
    power = move["power"]
    
    # STAB (Same Type Attack Bonus)
    stab = 1.5 if move["type"] in attacker["type"] else 1.0
    
    # Type effectiveness
    effectiveness = 1.0
    defender_types = defender["type"].split('/')
    for d_type in defender_types:
        if move["type"] in TYPE_EFFECTIVENESS and d_type in TYPE_EFFECTIVENESS[move["type"]]:
            effectiveness *= TYPE_EFFECTIVENESS[move["type"]][d_type]
    
    # Critical hit (1/16 chance)
    critical = 1.5 if random.random() < 0.0625 else 1.0
    
    # Random factor (0.85 to 1.0)
    random_factor = random.uniform(0.85, 1.0)
    
    # Calculate damage
    level = 50  # Fixed level for simplicity
    attack = attacker["attack"]
    defense = defender["defense"]
    
    # Fórmula de daño más equilibrada
    base_damage = (2 * level + 10) / 250
    damage = ((base_damage * power * attack / defense) + 2) * stab * effectiveness * critical * random_factor
    
    # Asegurar un daño mínimo de 1
    return max(1, int(round(damage)))

def select_ai_move(attacker, defender):
    """Selecciona el mejor movimiento para la IA basado en el daño esperado."""
    best_move = None
    max_damage = -1
    
    # Verificar si el atacante tiene PP definido
    if "pp" not in attacker:
        attacker["pp"] = {m: {"current": 10, "max": 10} for m in attacker["moves"]}
    
    # Filtrar movimientos con PP restante
    available_moves = [m for m in attacker["moves"] if attacker["pp"][m]["current"] > 0]
    
    if not available_moves:
        return None  # No hay movimientos disponibles
    
    # Calcular el daño esperado para cada movimiento
    for move in available_moves:
        if move not in MOVES:
            continue
            
        # Calcular daño base
        damage = calculate_damage(attacker, defender, move)
        
        # Añadir bonificación por efectividad
        move_type = MOVES[move]["type"]
        defender_types = defender["type"].split('/')
        effectiveness = 1.0
        
        for d_type in defender_types:
            if move_type in TYPE_EFFECTIVENESS and d_type in TYPE_EFFECTIVENESS[move_type]:
                effectiveness *= TYPE_EFFECTIVENESS[move_type][d_type]
        
        # Preferir movimientos super efectivos
        if effectiveness > 1:
            damage *= 2
        # Evitar movimientos no muy efectivos
        elif effectiveness < 1:
            damage *= 0.5
        
        # Actualizar el mejor movimiento
        if damage > max_damage or (damage == max_damage and random.random() < 0.5):
            max_damage = damage
            best_move = move
    
    # Si no se encontró un movimiento bueno, elegir uno al azar
    if best_move is None and available_moves:
        best_move = random.choice(available_moves)
    
    return best_move

@app.route('/attack', methods=['POST'])
def attack():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No se recibieron datos"}), 400
            
        move = data.get('move')
        
        # Validate battle state
        if not battle_state.get("in_battle", False):
            return jsonify({"error": "No hay una batalla activa"}), 400
        
        # Validate it's the player's turn
        if battle_state["turn"] != "player":
            return jsonify({"error": "¡No es tu turno!"}), 400
        
        player_pokemon = battle_state["current_pokemon"]["player"]
        opponent_pokemon = battle_state["current_pokemon"]["opponent"]
        
        # Validate move exists and is known by the Pokémon
        if move not in MOVES or move not in player_pokemon.get("moves", []):
            return jsonify({"error": f"{player_pokemon['name']} no puede usar {move}"}), 400
        
        # Process player's move
        damage = calculate_damage(player_pokemon, opponent_pokemon, move)
        opponent_pokemon["current_hp"] = max(0, opponent_pokemon["current_hp"] - damage)
        
        # Build battle message
        message = f"¡{player_pokemon['name']} usó {move}!"
        
        # Check effectiveness
        effectiveness = 1.0
        defender_types = opponent_pokemon["type"].split('/')
        move_type = MOVES[move]["type"]
        for d_type in defender_types:
            if move_type in TYPE_EFFECTIVENESS and d_type in TYPE_EFFECTIVENESS[move_type]:
                effectiveness *= TYPE_EFFECTIVENESS[move_type][d_type]
        
        if effectiveness > 1:
            message += " ¡Es muy efectivo! "
        elif effectiveness < 1 and effectiveness > 0:
            message += " No es muy efectivo... "
        elif effectiveness == 0:
            message += f" No afecta a {opponent_pokemon['name']}... "
        
        message += f"Causó {damage} puntos de daño."
        
        # Check if opponent's Pokémon fainted
        if opponent_pokemon["current_hp"] <= 0:
            message += f"\n¡{opponent_pokemon['name']} se debilitó!"
            
            # Find next available Pokémon
            next_pokemon = next((p for p in battle_state["opponent_team"] if p["current_hp"] > 0), None)
            
            if next_pokemon:
                battle_state["current_pokemon"]["opponent"] = next_pokemon
                message += f"\n¡El rival ha enviado a {next_pokemon['name']}!"
                # Player gets another turn after KO
                battle_state["turn"] = "player"
            else:
                # Battle over, player wins
                message += "\n¡Has ganado la batalla!"
                return jsonify({
                    "player_team": battle_state["player_team"],
                    "opponent_team": battle_state["opponent_team"],
                    "current_pokemon": battle_state["current_pokemon"],
                    "message": message,
                    "game_over": True,
                    "winner": "player"
                })
        else:
            # Switch to opponent's turn
            battle_state["turn"] = "opponent"
        
        # Return updated battle state
        return jsonify({
            "player_team": battle_state["player_team"],
            "opponent_team": battle_state["opponent_team"],
            "current_pokemon": battle_state["current_pokemon"],
            "message": message,
            "turn": battle_state["turn"],
            "game_over": False,
            "next_action": "ai_move" if battle_state["turn"] == "opponent" else "player_turn"
        })
            
    except Exception as e:
        print(f"Error in /attack: {str(e)}")
        return jsonify({"error": f"Error en el servidor: {str(e)}"}), 500

@app.route('/ai_move', methods=['POST'])
def ai_move():
    try:
        # Validate battle state
        if not battle_state.get("in_battle", False):
            return jsonify({"error": "No hay una batalla activa"}), 400
            
        # Validate it's the AI's turn
        if battle_state["turn"] != "opponent":
            return jsonify({"error": "No es el turno del oponente"}), 400
            
        player_pokemon = battle_state["current_pokemon"]["player"]
        opponent_pokemon = battle_state["current_pokemon"]["opponent"]
        
        # Select AI move
        ai_move = select_ai_move(opponent_pokemon, player_pokemon)
        
        if not ai_move:
            # No valid moves, skip turn
            battle_state["turn"] = "player"
            return jsonify({
                "message": f"¡{opponent_pokemon['name']} no pudo moverse!",
                "turn": battle_state["turn"],
                "next_action": "player_turn"
            })
        
        # Process AI's move
        damage = calculate_damage(opponent_pokemon, player_pokemon, ai_move)
        player_pokemon["current_hp"] = max(0, player_pokemon["current_hp"] - damage)
        
        # Build battle message
        message = f"¡El {opponent_pokemon['name']} rival usó {ai_move}!"
        
        # Check effectiveness
        effectiveness = 1.0
        defender_types = player_pokemon["type"].split('/')
        move_type = MOVES[ai_move]["type"]
        for d_type in defender_types:
            if move_type in TYPE_EFFECTIVENESS and d_type in TYPE_EFFECTIVENESS[move_type]:
                effectiveness *= TYPE_EFFECTIVENESS[move_type][d_type]
        
        if effectiveness > 1:
            message += " ¡Es muy efectivo! "
        elif effectiveness < 1 and effectiveness > 0:
            message += " No es muy efectivo... "
        elif effectiveness == 0:
            message += f" No afecta a {player_pokemon['name']}... "
        
        message += f"\nCausó {damage} puntos de daño a {player_pokemon['name']}."
        
        # Check if player's Pokémon fainted
        if player_pokemon["current_hp"] <= 0:
            message += f"\n¡{player_pokemon['name']} se debilitó!"
            
            # Find next available Pokémon
            next_pokemon = next((p for p in battle_state["player_team"] if p["current_hp"] > 0), None)
            
            if next_pokemon:
                battle_state["current_pokemon"]["player"] = next_pokemon
                message += f"\n¡Has cambiado a {next_pokemon['name']}!"
                battle_state["turn"] = "player"
            else:
                # Battle over, opponent wins
                message += "\n¡Has perdido la batalla!"
                return jsonify({
                    "player_team": battle_state["player_team"],
                    "opponent_team": battle_state["opponent_team"],
                    "current_pokemon": battle_state["current_pokemon"],
                    "message": message,
                    "game_over": True,
                    "winner": "opponent"
                })
        else:
            # Switch back to player's turn
            battle_state["turn"] = "player"
        
        # Return updated battle state
        return jsonify({
            "player_team": battle_state["player_team"],
            "opponent_team": battle_state["opponent_team"],
            "current_pokemon": battle_state["current_pokemon"],
            "message": message,
            "turn": battle_state["turn"],
            "game_over": False,
            "next_action": "player_turn"
        })
            
    except Exception as e:
        print(f"Error in /ai_move: {str(e)}")
        return jsonify({"error": f"Error en el servidor: {str(e)}"}), 500

@app.route('/switch_pokemon', methods=['POST'])
def switch_pokemon():
    try:
        data = request.get_json()
        if not data or 'pokemon_index' not in data:
            return jsonify({"error": "Datos inválidos"}), 400
            
        pokemon_index = data['pokemon_index']
        
        # Validate battle state
        if not battle_state.get("in_battle", False):
            return jsonify({"error": "No hay una batalla activa"}), 400
            
        # Validate it's the player's turn
        if battle_state["turn"] != "player":
            return jsonify({"error": "No es tu turno"}), 400
            
        # Validate Pokémon index
        if pokemon_index < 0 or pokemon_index >= len(battle_state["player_team"]):
            return jsonify({"error": "Índice de Pokémon inválido"}), 400
            
        target_pokemon = battle_state["player_team"][pokemon_index]
        
        # Check if Pokémon is already in battle
        if target_pokemon["name"] == battle_state["current_pokemon"]["player"]["name"]:
            return jsonify({"error": "Este Pokémon ya está en batalla"}), 400
            
        # Check if Pokémon is fainted
        if target_pokemon["current_hp"] <= 0:
            return jsonify({"error": "No puedes cambiar a un Pokémon debilitado"}), 400
            
        # Switch Pokémon
        old_pokemon = battle_state["current_pokemon"]["player"]
        battle_state["current_pokemon"]["player"] = target_pokemon
        
        message = f"¡Has cambiado a {target_pokemon['name']}!"
        
        # Switch to opponent's turn
        battle_state["turn"] = "opponent"
        
        # Return updated battle state
        return jsonify({
            "player_team": battle_state["player_team"],
            "opponent_team": battle_state["opponent_team"],
            "current_pokemon": battle_state["current_pokemon"],
            "message": message,
            "turn": battle_state["turn"],
            "game_over": False,
            "next_action": "ai_move"
        })
            
    # except Exception as e:
    #     print(f"Error in /switch_pokemon: {str(e)}")
    #     return jsonify({"error": f"Error en el servidor: {str(e)}"}), 500
            
    #         message += f"\nCausó {damage} puntos de daño a {player_pokemon['name']}."
            
    #         # Check if player's Pokémon fainted
    #         if player_pokemon["current_hp"] <= 0:
    #             message += f"\n¡{player_pokemon['name']} se debilitó!"
                
    #             # Find next available Pokémon
    #             next_pokemon = next((p for p in battle_state["player_team"] if p["current_hp"] > 0), None)
                
    #             if next_pokemon:
    #                 battle_state["current_pokemon"]["player"] = next_pokemon
    #                 message += f"\n¡Has cambiado a {next_pokemon['name']}!"
    #                 battle_state["turn"] = "player"  # Player's turn to choose next action
    #             else:
    #                 # Battle over, opponent wins
    #                 message += "\n¡Has perdido la batalla!"
    #                 return jsonify({
    #                     "player_team": battle_state["player_team"],
    #                     "opponent_team": battle_state["opponent_team"],
    #                     "current_pokemon": battle_state["current_pokemon"],
    #                     "message": message,
    #                     "game_over": True,
    #                     "winner": "opponent"
    #                 })
    #         else:
    #             # Back to player's turn
    #             battle_state["turn"] = "player"
        
    #     return jsonify({
    #         "player_team": battle_state["player_team"],
    #         "opponent_team": battle_state["opponent_team"],
    #         "current_pokemon": battle_state["current_pokemon"],
    #         "message": message,
    #         "turn": battle_state["turn"],
    #         "game_over": False
    #     })
        
    except Exception as e:
        print(f"Error in /switch_pokemon: {str(e)}")
        return jsonify({"error": f"Error en el servidor: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True)
