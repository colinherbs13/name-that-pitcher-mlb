import "../styles/Buttons.css";
import "../styles/GameUI.css";
import React, {createContext, useEffect, useState} from 'react';
import Scoreboard from './game-components/Scoreboard.tsx';
import StrikeZone from './game-components/StrikeZone.tsx';
import HintBlock from './game-components/HintBlock.tsx';
import InputForm from './game-components/InputForm.tsx';
import GameOver from './game-components/GameOver.tsx';
import {getAllPitchers, getPitchArsenalById, type Pitcher} from "./api/api.tsx";

const hintTranslations = {
        jersey_number: "Jersey #",
        team: "Team",
        age: "Age",
        birthplace: "Birthplace",
        position: "SP/RP"
    }

interface GameContextType {
    pitcher: Pitcher;
    setPitcher: React.Dispatch<React.SetStateAction<Pitcher>>;
    strikes: number;
    addStrike: React.Dispatch<React.SetStateAction<number>>;
    score: number;
    addScore: React.Dispatch<React.SetStateAction<number>>;
    highScore: number;
    setHighScore: React.Dispatch<React.SetStateAction<number>>;
    hints: number[];
    revealHint: React.Dispatch<React.SetStateAction<number[]>>;
    newGame: boolean;
    setNewGame: React.Dispatch<React.SetStateAction<boolean>>;
    guesses: string[];
    setGuesses: React.Dispatch<React.SetStateAction<string[]>>;
}
export const GameContext = createContext<GameContextType>({} as GameContextType);

const Game = () => {
    const [pitcherNames, setPitcherNames] = useState<string[]>([]);
    const [pitcher, setPitcher] = useState<Pitcher>({
        age: "",
        birthplace: "",
        division: "",
        handedness: "",
        id: 0,
        jersey_number: "",
        name: "",
        position: "",
        team: "",
        pitches: []
    });
    const [strikes, addStrike] = useState(0);
    const [score, addScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [hints, revealHint] = useState([0, 0, 0, 0, 0, 0])
    const [newGame, setNewGame] = useState(true);
    const [guesses, setGuesses] = useState([]);

    const gameState = {
        pitcher, setPitcher,
        strikes, addStrike,
        score, addScore,
        highScore, setHighScore,
        hints, revealHint,
        newGame, setNewGame,
        guesses, setGuesses
    }

    let hintElements = []
    let hintCount = 0;
    for (const[key, value] of Object.entries(hintTranslations)){
        hintElements.push(<HintBlock hintId={hintCount - 1} hint={hintTranslations[key as keyof typeof hintTranslations]} answer={pitcher[key]}></HintBlock>)
        hintCount++;
    }

    useEffect(() => {
        if (!newGame) return;

        const loadPitcherData = async () => {
          try {
            // Fetch all pitchers
            const allData = await getAllPitchers();
            const pitchersList = allData['pitchers'];
            setPitcherNames(pitchersList.map((p: { name: any; }) => p.name));

            // Select a random pitcher locally to avoid state delay
            const randomPitcher = pitchersList[Math.floor(Math.random() * pitchersList.length)];

            // Fetch the pitch arsenal using the local copy's ID
            const arsenalData = await getPitchArsenalById(randomPitcher.id);

            // Combine data and update the pitcher state once safely
            const updatedPitcher = {
              ...randomPitcher,
              pitches: arsenalData['pitch_data']
            };

            setPitcher(updatedPitcher);

            console.log("ANSWER: " + updatedPitcher.name);
            return allData;

          } catch (err) {
            console.error("Error loading pitcher data:", err);
          }
        };
        loadPitcherData();

        addScore(0);
        addStrike(0);
        setGuesses([]);
    }, [newGame]);

    useEffect(() => {
        if (score > highScore) {
            setHighScore(score);
        }
    }, [score, highScore])

  return (
      <div id={"game"}>
        <GameContext.Provider value={gameState}>
            <Scoreboard player={pitcher} namesList={pitcherNames} hintElements={hintElements}></Scoreboard>

            <div className={"game"}>
                {pitcher && pitcher.pitches ? (<StrikeZone player={pitcher}/>) : (<div>Loading pitcher data...</div>)}
            </div>
            <GameOver></GameOver>
        </GameContext.Provider>
      </div>

  )
}

export default Game