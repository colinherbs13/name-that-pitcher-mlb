import "../../styles/GameUI.css"
import {useState, useContext, useEffect} from 'react';
import {GameContext} from "../GameUI.tsx";

export default function InputForm(props: {player: any, namesList: string[]}) {
    const [inputVal, setInputVal] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const {score, addScore, strikes, addStrike, hints, newGame, guesses, setGuesses} = useContext(GameContext);

    // Reset on new game
    useEffect(() => {
        if (!newGame) return;
        setInputVal("");
    }, [newGame]);

    const handleChange = (e: any) => {
        const value = e.target.value;
        setInputVal(value);

        if (value.trim() === '') {
          setSuggestions([]);
          return;
        }

        const filtered = props.namesList.filter(name =>
          name.toLowerCase().split(" ")[0].substring(0, value.length) == value.toLowerCase(0).trim()
            || name.toLowerCase().split(" ")[1].substring(0, value.length) == value.toLowerCase(0).trim()
            || name.toLowerCase().split(" ").at(-1).substring(0, value.length) == value.toLowerCase(0).trim()
            || name.toLowerCase().substring(0, value.length) == value.toLowerCase(0).trim()
        );
        setSuggestions([...filtered].sort((a, b) => a.split(" ").at(-1).localeCompare(b.split(" ").at(-1))));
    };

    const handleSelect = (name: string) => {
        setInputVal("");
        setSuggestions([]);
        makeGuess(name);
    };

    const calculateHintScore = () => {
        let hintsUsed = 0;
        for (let i = 0; i < hints.length; i++){
            if (hints[i] == 1) {
                hintsUsed++;
            }
        }
        return 6 - hintsUsed;
    }

    const makeGuess = (name: string) => {
        setGuesses((prev: string[]) => [...prev, name]);
        if (name == props.player.name) {
            addScore((prev: number) => prev + calculateHintScore());
            alert("Correct! Score: " + score);
            addStrike(0);
        }
        else {
            addStrike((prev: number) => {
                if (strikes <= 3) {
                   return prev + 1;
                } else return prev;
            })
        }
    }

    return (
        <div id={"inputForm"}>
          <input
            name={"playerGuess"}
            type="text"
            value={inputVal}
            onBlur={() => {
                    setSuggestions([]);
            }}
            onChange={handleChange}
            autoComplete={"off"}
            placeholder="Guess"
          />
          {suggestions.length > 0 && inputVal && (
            <ul>
              {suggestions.map((name, index) => (
                <li
                  key={index}
                  onMouseDown={() => handleSelect(name)}
                  style={{ padding: '8px', cursor: 'pointer'}}
                >
                  {name}
                </li>
              ))}
            </ul>
          )}
        </div>
    );
}