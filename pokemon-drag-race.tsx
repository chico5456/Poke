import React, { useState, useEffect } from 'react';
import { Crown, Star, Flame, TrendingUp, Users, Sparkles, ChevronRight, Trophy, Heart, Zap } from 'lucide-react';

// Types
type PlacementType = 'WIN' | 'HIGH' | 'SAFE' | 'LOW' | 'BTM2' | 'ELIM' | 'WINNER';

interface Pokemon {
  id: number;
  name: string;
  image: string;
  stats: {
    acting: number;
    improv: number;
    comedy: number;
    dance: number;
    design: number;
    runway: number;
    lipsync: number;
    makeover: number;
    rusical: number;
    rumix: number;
  };
  trackRecord: PlacementType[];
  storyline: string;
  relationships: { [key: string]: string };
  isEliminated: boolean;
  eliminationEpisode?: number;
}

interface Episode {
  number: number;
  challenge: string;
  type: keyof Pokemon['stats'];
  results: { [key: number]: PlacementType };
  lipSyncSong?: string;
  eliminated?: number;
  drama: string[];
  performances: { [key: number]: string };
}

// Pokemon Data
const POKEMON_DATA: Omit<Pokemon, 'trackRecord' | 'isEliminated'>[] = [
  {
    id: 1,
    name: "Gardevoir",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/282.png",
    stats: { acting: 9, improv: 7, comedy: 6, dance: 8, design: 9, runway: 10, lipsync: 8, makeover: 9, rusical: 8, rumix: 7 },
    storyline: "The elegant fashion queen with a heart of gold",
    relationships: { "Lopunny": "Best friends, supportive", "Tsareena": "Rivalry over runway looks" }
  },
  {
    id: 2,
    name: "Lopunny",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/428.png",
    stats: { acting: 7, improv: 8, comedy: 9, dance: 10, design: 6, runway: 8, lipsync: 9, makeover: 7, rusical: 9, rumix: 10 },
    storyline: "The dancing diva with killer moves",
    relationships: { "Gardevoir": "Best friends", "Cinderace": "Dance battle tension" }
  },
  {
    id: 3,
    name: "Milotic",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/350.png",
    stats: { acting: 8, improv: 6, comedy: 5, dance: 7, design: 8, runway: 10, lipsync: 7, makeover: 9, rusical: 7, rumix: 6 },
    storyline: "The pageant queen learning to show personality",
    relationships: { "Primarina": "Underwater sisters", "Tsareena": "Pageant rivalry" }
  },
  {
    id: 4,
    name: "Primarina",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/730.png",
    stats: { acting: 9, improv: 7, comedy: 7, dance: 8, design: 7, runway: 8, lipsync: 9, rusical: 10, makeover: 7, rumix: 8 },
    storyline: "The theatrical powerhouse vocalist",
    relationships: { "Milotic": "Water type alliance", "Jigglypuff": "Vocal rivalry" }
  },
  {
    id: 5,
    name: "Tsareena",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/763.png",
    stats: { acting: 7, improv: 8, comedy: 7, dance: 9, design: 8, runway: 9, lipsync: 8, makeover: 7, rusical: 8, rumix: 8 },
    storyline: "The confident queen who isn't afraid of drama",
    relationships: { "Gardevoir": "Runway competition", "Milotic": "Fierce rivals" }
  },
  {
    id: 6,
    name: "Jigglypuff",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png",
    stats: { acting: 8, improv: 9, comedy: 10, dance: 6, design: 7, runway: 6, lipsync: 9, rusical: 9, makeover: 6, rumix: 7 },
    storyline: "The comedy queen with a voice to die for",
    relationships: { "Primarina": "Singing competition", "Sylveon": "Comedy duo" }
  },
  {
    id: 7,
    name: "Sylveon",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png",
    stats: { acting: 8, improv: 9, comedy: 9, dance: 7, design: 8, runway: 8, lipsync: 7, rusical: 7, makeover: 8, rumix: 7 },
    storyline: "The lovable narrator and confessional queen",
    relationships: { "Jigglypuff": "Comedy partners", "Gardevoir": "Fairy type sisterhood" }
  },
  {
    id: 8,
    name: "Cinderace",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
    stats: { acting: 6, improv: 7, comedy: 8, dance: 10, design: 6, runway: 7, lipsync: 9, rusical: 8, makeover: 6, rumix: 9 },
    storyline: "The athletic performer bringing high energy",
    relationships: { "Lopunny": "Dance floor rivals", "Braixen": "Fire type friendship" }
  },
  {
    id: 9,
    name: "Braixen",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/654.png",
    stats: { acting: 8, improv: 8, comedy: 7, dance: 7, design: 9, runway: 8, lipsync: 7, rusical: 7, makeover: 8, rumix: 7 },
    storyline: "The mystical witch with design skills",
    relationships: { "Cinderace": "Fire sisters", "Mismagius": "Magic rivalry" }
  },
  {
    id: 10,
    name: "Mismagius",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/429.png",
    stats: { acting: 9, improv: 8, comedy: 6, dance: 7, design: 8, runway: 9, lipsync: 8, rusical: 8, makeover: 7, rumix: 7 },
    storyline: "The mysterious spooky glamour girl",
    relationships: { "Braixen": "Witchy competition", "Froslass": "Ghost type alliance" }
  },
  {
    id: 11,
    name: "Froslass",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/478.png",
    stats: { acting: 7, improv: 6, comedy: 5, dance: 8, design: 9, runway: 9, lipsync: 7, rusical: 7, makeover: 8, rumix: 6 },
    storyline: "The ice queen with a cold exterior but warm heart",
    relationships: { "Mismagius": "Spooky sisters", "Glaceon": "Ice rivalry" }
  },
  {
    id: 12,
    name: "Glaceon",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/471.png",
    stats: { acting: 6, improv: 6, comedy: 6, dance: 7, design: 8, runway: 9, lipsync: 6, rusical: 6, makeover: 8, rumix: 6 },
    storyline: "The underdog fighting to prove herself",
    relationships: { "Froslass": "Ice type tension", "Sylveon": "Eeveelution bond" }
  },
  {
    id: 13,
    name: "Roserade",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/407.png",
    stats: { acting: 7, improv: 7, comedy: 7, dance: 8, design: 9, runway: 8, lipsync: 7, rusical: 7, makeover: 9, rumix: 7 },
    storyline: "The sophisticated flower with poison personality",
    relationships: { "Lilligant": "Grass type drama", "Tsareena": "Design competition" }
  },
  {
    id: 14,
    name: "Lilligant",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/549.png",
    stats: { acting: 6, improv: 6, comedy: 7, dance: 9, design: 7, runway: 7, lipsync: 7, rusical: 8, makeover: 7, rumix: 7 },
    storyline: "The sweet but fierce dancing flower",
    relationships: { "Roserade": "Plant rivalry", "Lopunny": "Dance friendship" }
  },
  {
    id: 15,
    name: "Vespiquen",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/416.png",
    stats: { acting: 8, improv: 7, comedy: 6, dance: 7, design: 8, runway: 9, lipsync: 6, rusical: 7, makeover: 8, rumix: 7 },
    storyline: "The regal queen bee who rules the workroom",
    relationships: { "Tsareena": "Queen rivalry", "Gardevoir": "Respect and admiration" }
  },
  {
    id: 16,
    name: "Delcatty",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/301.png",
    stats: { acting: 7, improv: 8, comedy: 8, dance: 7, design: 6, runway: 7, lipsync: 8, rusical: 7, makeover: 6, rumix: 7 },
    storyline: "The quirky cat with unpredictable performances",
    relationships: { "Jigglypuff": "Comedy buddies", "Sylveon": "Cute but deadly" }
  },
  {
    id: 17,
    name: "Florges",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/671.png",
    stats: { acting: 8, improv: 7, comedy: 5, dance: 7, design: 9, runway: 9, lipsync: 6, rusical: 7, makeover: 9, rumix: 6 },
    storyline: "The eternal fairy with timeless elegance",
    relationships: { "Gardevoir": "Fairy friendship", "Roserade": "Flower power" }
  },
  {
    id: 18,
    name: "Ninetales",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/38.png",
    stats: { acting: 9, improv: 8, comedy: 6, dance: 7, design: 8, runway: 9, lipsync: 7, rusical: 8, makeover: 8, rumix: 7 },
    storyline: "The mystical fox with ancient wisdom and drama",
    relationships: { "Braixen": "Fire fox tension", "Mismagius": "Mystical alliance" }
  },
  {
    id: 19,
    name: "Meowstic",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/678.png",
    stats: { acting: 8, improv: 9, comedy: 8, dance: 6, design: 7, runway: 7, lipsync: 7, rusical: 7, makeover: 7, rumix: 7 },
    storyline: "The psychic performer reading everyone's thoughts",
    relationships: { "Gardevoir": "Psychic connection", "Delcatty": "Cat rivalry" }
  },
  {
    id: 20,
    name: "Hatterene",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/858.png",
    stats: { acting: 9, improv: 7, comedy: 5, dance: 6, design: 10, runway: 10, lipsync: 7, rusical: 7, makeover: 9, rumix: 6 },
    storyline: "The silent but deadly design genius",
    relationships: { "Gardevoir": "Fashion rivalry", "Meowstic": "Psychic drama" }
  }
];

const CHALLENGES = [
  { name: "Talent Show", type: "improv" as const, song: "Superstar by Rupaul" },
  { name: "Ball Challenge", type: "design" as const, song: "Call Me Mother by Rupaul" },
  { name: "Acting Challenge", type: "acting" as const, song: "Sissy That Walk by Rupaul" },
  { name: "Snatch Game", type: "comedy" as const, song: "Cover Girl by Rupaul" },
  { name: "Rusical", type: "rusical" as const, song: "U Wear It Well by Rupaul" },
  { name: "Makeover Challenge", type: "makeover" as const, song: "Born Naked by Rupaul" },
  { name: "Stand-Up Comedy", type: "comedy" as const, song: "The Realness by Rupaul" },
  { name: "Dance Challenge", type: "dance" as const, song: "Adrenaline by Rupaul" },
  { name: "Design Challenge", type: "design" as const, song: "Charisma by Rupaul" },
  { name: "Rumix", type: "rumix" as const, song: "Catwalk by Rupaul" }
];

const LIPSYNC_SONGS = [
  "I'm Coming Out - Diana Ross",
  "Malambo No. 1 - Yma Sumac",
  "So Emotional - Whitney Houston",
  "Respect - Aretha Franklin",
  "It's Raining Men - The Weather Girls",
  "I Will Survive - Gloria Gaynor",
  "Don't Leave Me This Way - Thelma Houston",
  "MacArthur Park - Donna Summer",
  "Whip My Hair - Willow",
  "Stronger - Britney Spears"
];

const DRAMA_TEMPLATES = [
  "{queen1} and {queen2} had a heated argument in the workroom about {topic}",
  "{queen1} felt threatened by {queen2}'s performance",
  "{queen1} threw shade at {queen2} during critiques",
  "The judges lived for {queen1}'s {skill} performance",
  "{queen1} had an emotional moment remembering her journey",
  "{queen1} and {queen2} formed an unexpected alliance",
  "{queen1} called out {queen2} for being fake",
  "Tensions rose when {queen1} accused {queen2} of copying her style",
  "{queen1} broke down about the pressure of the competition",
  "{queen1}'s confessional about {queen2} was iconic"
];

// Main Component
export default function PokemonDragRace() {
  const [gameState, setGameState] = useState<'cast-selection' | 'entrance' | 'promo' | 'challenge-select' | 'challenge-announce' | 'performances' | 'results' | 'lipsync' | 'finale'>('cast-selection');
  const [selectedCast, setSelectedCast] = useState<number[]>([]);
  const [contestants, setContestants] = useState<Pokemon[]>([]);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [currentEpisode, setCurrentEpisode] = useState(0);
  const [bottomTwo, setBottomTwo] = useState<number[]>([]);
  const [showProducersRoom, setShowProducersRoom] = useState(false);
  const [seasonTea, setSeasonTea] = useState<string[]>([]);

  // Initialize contestants from selected cast
  const initializeContestants = () => {
    const initialContestants = selectedCast.map(id => {
      const pokemon = POKEMON_DATA.find(p => p.id === id)!;
      return {
        ...pokemon,
        trackRecord: [],
        isEliminated: false
      };
    });
    setContestants(initialContestants);
    setGameState('entrance');
  };

  // Calculate performance score
  const calculatePerformance = (pokemon: Pokemon, challengeType: keyof Pokemon['stats']): number => {
    const baseStat = pokemon.stats[challengeType];
    const randomFactor = Math.random() * 3 - 1.5; // -1.5 to +1.5
    return baseStat + randomFactor;
  };

  // Generate performance description
  const generatePerformanceDescription = (pokemon: Pokemon, score: number, challengeType: string): string => {
    const descriptions = {
      high: [
        `${pokemon.name} absolutely SLAYED the ${challengeType} challenge! The judges were gagging!`,
        `${pokemon.name} brought it to the runway and the judges are living for it!`,
        `The way ${pokemon.name} commanded that stage was everything!`,
        `${pokemon.name} showed the judges what a winner looks like!`
      ],
      mid: [
        `${pokemon.name} had a solid performance but didn't quite stand out`,
        `${pokemon.name} was safe but the judges wanted to see more`,
        `A respectable showing from ${pokemon.name}, but not memorable`,
        `${pokemon.name} played it safe this week`
      ],
      low: [
        `${pokemon.name} struggled with the ${challengeType} challenge`,
        `The judges were not impressed with ${pokemon.name}'s performance`,
        `${pokemon.name} missed the mark this week`,
        `${pokemon.name} failed to deliver what the judges wanted`
      ]
    };

    if (score > 8) return descriptions.high[Math.floor(Math.random() * descriptions.high.length)];
    if (score > 5) return descriptions.mid[Math.floor(Math.random() * descriptions.mid.length)];
    return descriptions.low[Math.floor(Math.random() * descriptions.low.length)];
  };

  // Generate drama
  const generateDrama = (activeContestants: Pokemon[]): string => {
    const template = DRAMA_TEMPLATES[Math.floor(Math.random() * DRAMA_TEMPLATES.length)];
    const queen1 = activeContestants[Math.floor(Math.random() * activeContestants.length)];
    const queen2 = activeContestants[Math.floor(Math.random() * activeContestants.length)];
    const topics = ["runway looks", "challenge performance", "attitude", "screentime", "favoritism"];
    const skills = Object.keys(queen1.stats);

    return template
      .replace("{queen1}", queen1.name)
      .replace("{queen2}", queen2.name)
      .replace("{topic}", topics[Math.floor(Math.random() * topics.length)])
      .replace("{skill}", skills[Math.floor(Math.random() * skills.length)]);
  };

  // Simulate episode
  const simulateEpisode = () => {
    const activeContestants = contestants.filter(c => !c.isEliminated);
    const challenge = CHALLENGES[currentEpisode] || CHALLENGES[CHALLENGES.length - 1];

    // Calculate scores
    const scores = activeContestants.map(c => ({
      id: c.id,
      score: calculatePerformance(c, challenge.type)
    }));

    scores.sort((a, b) => b.score - a.score);

    // Assign placements
    const results: { [key: number]: PlacementType } = {};
    const performances: { [key: number]: string } = {};

    const contestantCount = activeContestants.length;

    if (contestantCount <= 4) {
      // Finale
      scores.forEach((s, idx) => {
        results[s.id] = idx === 0 ? 'WIN' : idx < 2 ? 'HIGH' : 'BTM2';
        const contestant = contestants.find(c => c.id === s.id)!;
        performances[s.id] = generatePerformanceDescription(contestant, s.score, challenge.name);
      });
      setBottomTwo(scores.slice(-2).map(s => s.id));
    } else if (contestantCount === 5) {
      // Top 5 format: 1 WIN, 2 HIGH, 2 BTM2
      scores.forEach((s, idx) => {
        if (idx === 0) results[s.id] = 'WIN';
        else if (idx < 3) results[s.id] = 'HIGH';
        else results[s.id] = 'BTM2';

        const contestant = contestants.find(c => c.id === s.id)!;
        performances[s.id] = generatePerformanceDescription(contestant, s.score, challenge.name);
      });
      setBottomTwo(scores.slice(-2).map(s => s.id));
    } else {
      // Regular format: 1 WIN, 2 HIGH, 1 LOW, 2 BTM2, rest SAFE
      scores.forEach((s, idx) => {
        if (idx === 0) results[s.id] = 'WIN';
        else if (idx < 3) results[s.id] = 'HIGH';
        else if (idx === contestantCount - 3) results[s.id] = 'LOW';
        else if (idx >= contestantCount - 2) results[s.id] = 'BTM2';
        else results[s.id] = 'SAFE';

        const contestant = contestants.find(c => c.id === s.id)!;
        performances[s.id] = generatePerformanceDescription(contestant, s.score, challenge.name);
      });
      setBottomTwo(scores.slice(-2).map(s => s.id));
    }

    // Generate drama
    const drama = Array.from({ length: 3 }, () => generateDrama(activeContestants));

    const episode: Episode = {
      number: episodes.length + 1,
      challenge: challenge.name,
      type: challenge.type,
      results,
      lipSyncSong: LIPSYNC_SONGS[Math.floor(Math.random() * LIPSYNC_SONGS.length)],
      drama,
      performances
    };

    setEpisodes([...episodes, episode]);
    setGameState('results');
  };

  // Eliminate queen
  const eliminateQueen = (queenId: number) => {
    const updatedContestants = contestants.map(c => {
      if (c.id === queenId) {
        return {
          ...c,
          trackRecord: [...c.trackRecord, 'ELIM'],
          isEliminated: true,
          eliminationEpisode: episodes.length
        };
      }
      const placement = episodes[episodes.length - 1].results[c.id];
      return {
        ...c,
        trackRecord: placement ? [...c.trackRecord, placement] : c.trackRecord
      };
    });

    setContestants(updatedContestants);

    const eliminatedQueen = contestants.find(c => c.id === queenId)!;
    setSeasonTea([...seasonTea, `💔 ${eliminatedQueen.name} sashayed away on Episode ${episodes.length}`]);

    // Update episode with elimination
    const updatedEpisodes = [...episodes];
    updatedEpisodes[updatedEpisodes.length - 1].eliminated = queenId;
    setEpisodes(updatedEpisodes);

    const remaining = updatedContestants.filter(c => !c.isEliminated);

    if (remaining.length === 4) {
      setGameState('finale');
    } else {
      setCurrentEpisode(currentEpisode + 1);
      setGameState('challenge-select');
    }
  };

  // Crown winner
  const crownWinner = (queenId: number) => {
    const updatedContestants = contestants.map(c => ({
      ...c,
      trackRecord: c.id === queenId ? [...c.trackRecord, 'WINNER'] : c.trackRecord
    }));
    setContestants(updatedContestants);
    const winner = contestants.find(c => c.id === queenId)!;
    setSeasonTea([...seasonTea, `👑 ${winner.name} was CROWNED the winner!`]);
  };

  // Get placement color
  const getPlacementColor = (placement: PlacementType): string => {
    const colors = {
      WIN: 'bg-yellow-400 text-yellow-900',
      HIGH: 'bg-green-400 text-green-900',
      SAFE: 'bg-gray-300 text-gray-700',
      LOW: 'bg-orange-400 text-orange-900',
      BTM2: 'bg-red-400 text-red-900',
      ELIM: 'bg-black text-white',
      WINNER: 'bg-purple-500 text-white'
    };
    return colors[placement];
  };

  // Render cast selection
  const renderCastSelection = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-white mb-4 drop-shadow-lg">
            POKEMON DRAG RACE
          </h1>
          <p className="text-2xl text-white font-semibold">Select Your Cast (Choose 10-14 Queens)</p>
          <p className="text-lg text-pink-100 mt-2">Selected: {selectedCast.length}/14</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
          {POKEMON_DATA.map(pokemon => (
            <div
              key={pokemon.id}
              onClick={() => {
                if (selectedCast.includes(pokemon.id)) {
                  setSelectedCast(selectedCast.filter(id => id !== pokemon.id));
                } else if (selectedCast.length < 14) {
                  setSelectedCast([...selectedCast, pokemon.id]);
                }
              }}
              className={`cursor-pointer transform transition-all duration-200 hover:scale-105 ${
                selectedCast.includes(pokemon.id)
                  ? 'ring-4 ring-yellow-400 scale-105'
                  : 'hover:ring-2 hover:ring-white'
              }`}
            >
              <div className="bg-white rounded-2xl p-4 shadow-2xl">
                <img src={pokemon.image} alt={pokemon.name} className="w-full h-32 object-contain mb-2" />
                <h3 className="text-center font-bold text-gray-800 text-lg">{pokemon.name}</h3>
                {selectedCast.includes(pokemon.id) && (
                  <div className="text-center mt-2">
                    <Star className="inline text-yellow-500 fill-yellow-500" size={24} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {selectedCast.length >= 10 && (
          <div className="text-center">
            <button
              onClick={initializeContestants}
              className="bg-gradient-to-r from-yellow-400 to-pink-500 text-white px-12 py-4 rounded-full text-2xl font-black shadow-2xl hover:scale-110 transform transition-all duration-200"
            >
              START THE RACE! <ChevronRight className="inline" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // Render entrance
  const renderEntrance = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-black text-white mb-6 animate-pulse drop-shadow-lg">
            ✨ GRAND ENTRANCE ✨
          </h1>
          <p className="text-2xl text-pink-200 italic">The queens enter the werkroom for the first time...</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {contestants.map((queen, idx) => (
            <div
              key={queen.id}
              className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-6 border-4 border-pink-400 transform hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="flex items-center gap-6">
                <img src={queen.image} alt={queen.name} className="w-32 h-32 object-contain rounded-full bg-white p-2" />
                <div className="flex-1">
                  <h2 className="text-3xl font-black text-white mb-2">{queen.name}</h2>
                  <p className="text-pink-200 italic mb-3">{queen.storyline}</p>
                  <div className="bg-gradient-to-r from-yellow-400 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold inline-block">
                    "I'm here to win!"
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setGameState('promo')}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-12 py-4 rounded-full text-2xl font-black shadow-2xl hover:scale-110 transform transition-all"
          >
            VIEW PROMO CHART <ChevronRight className="inline" />
          </button>
        </div>
      </div>
    </div>
  );

  // Render promo
  const renderPromo = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-white mb-4 drop-shadow-lg">📸 PROMO CHART 📸</h1>
          <p className="text-xl text-purple-200">Meet your Season 1 Cast!</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4 mb-12">
          {contestants.map(queen => (
            <div key={queen.id} className="transform hover:scale-110 transition-all duration-200">
              <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-1 rounded-2xl shadow-2xl">
                <div className="bg-white rounded-2xl p-3">
                  <img src={queen.image} alt={queen.name} className="w-full h-24 object-contain mb-2" />
                  <p className="text-center font-black text-xs text-gray-800">{queen.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setGameState('challenge-select')}
            className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white px-12 py-4 rounded-full text-2xl font-black shadow-2xl hover:scale-110 transform transition-all"
          >
            START EPISODE 1 <Flame className="inline" />
          </button>
        </div>
      </div>
    </div>
  );

  // Render challenge select
  const renderChallengeSelect = () => {
    const activeContestants = contestants.filter(c => !c.isEliminated);

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 border-4 border-pink-500 mb-8">
            <h1 className="text-5xl font-black text-white text-center mb-6">
              EPISODE {episodes.length + 1}
            </h1>
            <p className="text-2xl text-center text-pink-200 mb-4">
              {activeContestants.length} Queens Remaining
            </p>

            <div className="flex justify-center gap-4 flex-wrap mb-6">
              {activeContestants.map(queen => (
                <div key={queen.id} className="text-center">
                  <img src={queen.image} alt={queen.name} className="w-20 h-20 object-contain rounded-full bg-white p-2 mb-2" />
                  <p className="text-white text-sm font-bold">{queen.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {CHALLENGES.slice(0, Math.min(episodes.length + 1, CHALLENGES.length)).map((challenge, idx) => {
              if (idx !== episodes.length) return null;

              return (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl p-8 cursor-pointer transform hover:scale-105 transition-all border-4 border-yellow-400 shadow-2xl"
                  onClick={() => setGameState('challenge-announce')}
                >
                  <div className="text-center">
                    <Trophy className="inline text-white mb-4" size={48} />
                    <h2 className="text-4xl font-black text-white mb-4">{challenge.name}</h2>
                    <p className="text-xl text-pink-100 mb-4">
                      Tests: {challenge.type.toUpperCase()}
                    </p>
                    <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-black text-xl hover:bg-yellow-400 transition-all">
                      ANNOUNCE CHALLENGE
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowProducersRoom(!showProducersRoom)}
              className="bg-red-900 bg-opacity-50 text-white px-6 py-3 rounded-full font-bold hover:bg-opacity-70 transition-all border-2 border-red-500"
            >
              🎬 PRODUCERS ROOM
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render challenge announcement
  const renderChallengeAnnouncement = () => {
    const challenge = CHALLENGES[currentEpisode] || CHALLENGES[CHALLENGES.length - 1];

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 p-8 flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-bounce">
            <Sparkles className="inline text-yellow-400" size={64} />
          </div>

          <h1 className="text-7xl font-black text-white mb-8 drop-shadow-2xl animate-pulse">
            {challenge.name.toUpperCase()}
          </h1>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-3xl p-12 border-4 border-yellow-400 mb-8">
            <p className="text-3xl text-white font-bold mb-6">
              "This week, queens, you'll need to bring your {challenge.type} skills to the maxi challenge!"
            </p>
            <p className="text-2xl text-pink-100 italic">
              - RuPaul
            </p>
          </div>

          <button
            onClick={() => {
              simulateEpisode();
            }}
            className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white px-16 py-6 rounded-full text-3xl font-black shadow-2xl hover:scale-110 transform transition-all"
          >
            WATCH PERFORMANCES <Zap className="inline" />
          </button>
        </div>
      </div>
    );
  };

  // Render results
  const renderResults = () => {
    const currentEp = episodes[episodes.length - 1];
    const activeContestants = contestants.filter(c => !c.isEliminated);

    // Sort contestants by placement
    const sortedByPlacement = [...activeContestants].sort((a, b) => {
      const placements = ['WIN', 'HIGH', 'SAFE', 'LOW', 'BTM2'];
      const aPlace = placements.indexOf(currentEp.results[a.id]);
      const bPlace = placements.indexOf(currentEp.results[b.id]);
      return aPlace - bPlace;
    });

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-black text-white mb-4 drop-shadow-lg">
              EPISODE {currentEp.number} RESULTS
            </h1>
            <p className="text-2xl text-pink-300 font-bold">{currentEp.challenge}</p>
          </div>

          {/* Drama Section */}
          <div className="bg-red-900 bg-opacity-30 backdrop-blur-lg rounded-3xl p-6 mb-8 border-2 border-red-500">
            <h2 className="text-3xl font-black text-white mb-4 flex items-center gap-2">
              <Flame className="text-red-500" /> WERKROOM DRAMA <Flame className="text-red-500" />
            </h2>
            {currentEp.drama.map((drama, idx) => (
              <p key={idx} className="text-pink-200 text-lg mb-2">• {drama}</p>
            ))}
          </div>

          {/* Performances */}
          <div className="mb-8">
            <h2 className="text-4xl font-black text-white mb-6 text-center">PERFORMANCES</h2>
            <div className="space-y-4">
              {sortedByPlacement.map(queen => (
                <div
                  key={queen.id}
                  className={`${getPlacementColor(currentEp.results[queen.id])} rounded-2xl p-6 shadow-xl transform hover:scale-102 transition-all`}
                >
                  <div className="flex items-center gap-6">
                    <img src={queen.image} alt={queen.name} className="w-24 h-24 object-contain rounded-full bg-white p-2" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-black">{queen.name}</h3>
                        <span className="px-4 py-1 bg-black bg-opacity-30 rounded-full font-black text-lg">
                          {currentEp.results[queen.id]}
                        </span>
                      </div>
                      <p className="text-lg">{currentEp.performances[queen.id]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom 2 */}
          {bottomTwo.length === 2 && (
            <div className="bg-black bg-opacity-50 backdrop-blur-lg rounded-3xl p-8 border-4 border-red-600 mb-8">
              <h2 className="text-5xl font-black text-red-500 text-center mb-8">
                BOTTOM TWO
              </h2>
              <div className="grid grid-cols-2 gap-8">
                {bottomTwo.map(queenId => {
                  const queen = contestants.find(c => c.id === queenId)!;
                  return (
                    <div key={queenId} className="text-center">
                      <img src={queen.image} alt={queen.name} className="w-40 h-40 object-contain rounded-full bg-white p-4 mx-auto mb-4" />
                      <h3 className="text-3xl font-black text-white mb-4">{queen.name}</h3>
                      <p className="text-pink-200 mb-4">Lip Sync Skill: {queen.stats.lipsync}/10</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="text-center">
            <button
              onClick={() => setGameState('lipsync')}
              className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-12 py-6 rounded-full text-3xl font-black shadow-2xl hover:scale-110 transform transition-all"
            >
              LIP SYNC FOR YOUR LIFE! 💋
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render lip sync
  const renderLipSync = () => {
    const currentEp = episodes[episodes.length - 1];

    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-pink-900 to-purple-900 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-7xl font-black text-white mb-8 animate-pulse drop-shadow-2xl">
              💋 LIP SYNC FOR YOUR LIFE 💋
            </h1>
            <div className="bg-black bg-opacity-50 backdrop-blur-lg rounded-3xl p-8 border-4 border-pink-500 mb-8">
              <p className="text-4xl text-white font-black mb-4">
                "{currentEp.lipSyncSong}"
              </p>
              <p className="text-2xl text-pink-300 italic">The ultimate battle...</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 mb-12">
            {bottomTwo.map(queenId => {
              const queen = contestants.find(c => c.id === queenId)!;
              const lipSyncScore = queen.stats.lipsync + Math.random() * 2;

              return (
                <div
                  key={queenId}
                  className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 border-4 border-red-500 transform hover:scale-105 transition-all"
                >
                  <img src={queen.image} alt={queen.name} className="w-48 h-48 object-contain rounded-full bg-white p-6 mx-auto mb-6" />
                  <h2 className="text-4xl font-black text-white text-center mb-4">{queen.name}</h2>

                  <div className="space-y-3 mb-6">
                    <div className="bg-pink-600 rounded-full p-3 text-white text-center font-bold">
                      Lip Sync Power: {queen.stats.lipsync}/10
                    </div>
                    <div className="bg-purple-600 rounded-full p-3 text-white text-center font-bold">
                      Performance Score: {lipSyncScore.toFixed(1)}
                    </div>
                  </div>

                  <button
                    onClick={() => eliminateQueen(queenId === bottomTwo[0] ? bottomTwo[1] : bottomTwo[0])}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-full text-xl font-black hover:scale-105 transform transition-all shadow-xl"
                  >
                    SHANTAY, YOU STAY! ✨
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-2xl text-pink-200 italic">
              Choose wisely... One queen will sashay away tonight.
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Render finale
  const renderFinale = () => {
    const finalists = contestants.filter(c => !c.isEliminated);

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-yellow-900 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-8xl font-black text-white mb-6 animate-pulse drop-shadow-2xl">
              👑 GRAND FINALE 👑
            </h1>
            <p className="text-3xl text-yellow-300 font-bold">The Final Four</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {finalists.map(queen => {
              const wins = queen.trackRecord.filter(p => p === 'WIN').length;
              const highs = queen.trackRecord.filter(p => p === 'HIGH').length;
              const btms = queen.trackRecord.filter(p => p === 'BTM2').length;

              return (
                <div
                  key={queen.id}
                  className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl p-6 border-4 border-yellow-400 shadow-2xl transform hover:scale-105 transition-all"
                >
                  <img src={queen.image} alt={queen.name} className="w-full h-40 object-contain rounded-full bg-white p-4 mb-4" />
                  <h2 className="text-3xl font-black text-white text-center mb-4">{queen.name}</h2>

                  <div className="bg-black bg-opacity-30 rounded-2xl p-4 mb-4">
                    <p className="text-white text-center mb-2">
                      <span className="font-black text-yellow-400 text-2xl">{wins}</span> WINS
                    </p>
                    <p className="text-white text-center mb-2">
                      <span className="font-black text-green-400 text-xl">{highs}</span> HIGHS
                    </p>
                    <p className="text-white text-center">
                      <span className="font-black text-red-400 text-xl">{btms}</span> BTM2s
                    </p>
                  </div>

                  <button
                    onClick={() => crownWinner(queen.id)}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-4 rounded-full text-xl font-black hover:scale-105 transform transition-all shadow-xl"
                  >
                    CROWN {queen.name}! 👑
                  </button>
                </div>
              );
            })}
          </div>

          {/* Track Record Table */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 border-4 border-pink-500">
            <h2 className="text-4xl font-black text-white text-center mb-6">TRACK RECORD</h2>
            {renderTrackRecordTable()}
          </div>
        </div>
      </div>
    );
  };

  // Render track record table
  const renderTrackRecordTable = () => {
    // Sort: non-eliminated first (by track record), then eliminated by elimination episode (descending)
    const sortedContestants = [...contestants].sort((a, b) => {
      if (!a.isEliminated && !b.isEliminated) {
        const aWins = a.trackRecord.filter(p => p === 'WIN').length;
        const bWins = b.trackRecord.filter(p => p === 'WIN').length;
        if (aWins !== bWins) return bWins - aWins;

        const aHighs = a.trackRecord.filter(p => p === 'HIGH').length;
        const bHighs = b.trackRecord.filter(p => p === 'HIGH').length;
        return bHighs - aHighs;
      }

      if (a.isEliminated && !b.isEliminated) return 1;
      if (!a.isEliminated && b.isEliminated) return -1;

      return (b.eliminationEpisode || 0) - (a.eliminationEpisode || 0);
    });

    return (
      <div className="overflow-x-auto">
        <table className="w-full text-white">
          <thead>
            <tr className="border-b-4 border-pink-500">
              <th className="p-4 text-left font-black text-xl">RANK</th>
              <th className="p-4 text-left font-black text-xl">QUEEN</th>
              {episodes.map((ep, idx) => (
                <th key={idx} className="p-2 text-center font-black">EP{idx + 1}</th>
              ))}
              <th className="p-4 text-center font-black text-xl">STATS</th>
            </tr>
          </thead>
          <tbody>
            {sortedContestants.map((queen, idx) => {
              const wins = queen.trackRecord.filter(p => p === 'WIN').length;
              const highs = queen.trackRecord.filter(p => p === 'HIGH').length;

              return (
                <tr key={queen.id} className="border-b-2 border-pink-900 hover:bg-white hover:bg-opacity-10">
                  <td className="p-4 font-black text-2xl">{idx + 1}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={queen.image} alt={queen.name} className="w-12 h-12 object-contain rounded-full bg-white p-1" />
                      <span className="font-bold text-lg">{queen.name}</span>
                    </div>
                  </td>
                  {episodes.map((ep, epIdx) => (
                    <td key={epIdx} className="p-2">
                      {queen.trackRecord[epIdx] && (
                        <div className={`${getPlacementColor(queen.trackRecord[epIdx])} px-2 py-1 rounded text-center text-xs font-black`}>
                          {queen.trackRecord[epIdx]}
                        </div>
                      )}
                    </td>
                  ))}
                  <td className="p-4 text-center">
                    <div className="text-yellow-400 font-black">{wins}W</div>
                    <div className="text-green-400 font-bold">{highs}H</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  // Render producers room
  const renderProducersRoom = () => {
    if (!showProducersRoom) return null;

    const activeContestants = contestants.filter(c => !c.isEliminated);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-8 overflow-y-auto">
        <div className="bg-red-900 rounded-3xl p-8 max-w-6xl w-full border-4 border-red-500">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-black text-white">🎬 PRODUCERS ROOM</h2>
            <button
              onClick={() => setShowProducersRoom(false)}
              className="bg-red-700 text-white px-6 py-3 rounded-full font-bold hover:bg-red-600"
            >
              CLOSE
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-black text-yellow-400 mb-4">SEASON TEA ☕</h3>
              <div className="bg-black bg-opacity-50 rounded-2xl p-6 max-h-60 overflow-y-auto">
                {seasonTea.length === 0 ? (
                  <p className="text-gray-400 italic">No tea yet... Let the drama unfold!</p>
                ) : (
                  seasonTea.map((tea, idx) => (
                    <p key={idx} className="text-pink-200 mb-2">• {tea}</p>
                  ))
                )}
              </div>
            </div>

            {episodes.length > 0 && (
              <div>
                <h3 className="text-2xl font-black text-yellow-400 mb-4">TRACK RECORD TABLE</h3>
                <div className="bg-black bg-opacity-50 rounded-2xl p-6 max-h-96 overflow-y-auto">
                  {renderTrackRecordTable()}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-2xl font-black text-yellow-400 mb-4">SEASON STATS</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-black bg-opacity-50 rounded-2xl p-4 text-center">
                  <p className="text-4xl font-black text-white mb-2">{episodes.length}</p>
                  <p className="text-pink-300 font-bold">Episodes</p>
                </div>
                <div className="bg-black bg-opacity-50 rounded-2xl p-4 text-center">
                  <p className="text-4xl font-black text-white mb-2">{activeContestants.length}</p>
                  <p className="text-green-300 font-bold">Queens Left</p>
                </div>
                <div className="bg-black bg-opacity-50 rounded-2xl p-4 text-center">
                  <p className="text-4xl font-black text-white mb-2">{contestants.filter(c => c.isEliminated).length}</p>
                  <p className="text-red-300 font-bold">Eliminated</p>
                </div>
                <div className="bg-black bg-opacity-50 rounded-2xl p-4 text-center">
                  <p className="text-4xl font-black text-white mb-2">{seasonTea.length}</p>
                  <p className="text-yellow-300 font-bold">Drama Moments</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main render
  return (
    <div className="relative">
      {gameState === 'cast-selection' && renderCastSelection()}
      {gameState === 'entrance' && renderEntrance()}
      {gameState === 'promo' && renderPromo()}
      {gameState === 'challenge-select' && renderChallengeSelect()}
      {gameState === 'challenge-announce' && renderChallengeAnnouncement()}
      {gameState === 'results' && renderResults()}
      {gameState === 'lipsync' && renderLipSync()}
      {gameState === 'finale' && renderFinale()}
      {renderProducersRoom()}
    </div>
  );
}
