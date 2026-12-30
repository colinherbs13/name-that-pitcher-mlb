import "../../styles/Scoreboard.css";
import React, {useContext, useEffect} from "react";
import {GameContext} from '../GameUI.tsx';
import InputForm from "./InputForm.tsx";

function HighScore() {
    const {highScore} = useContext(GameContext)
    return (
        <>
            <div className={"scoreRow"}>
                <span className={"label"}>HIGH SCORE: </span>
                <span className={"label"}>{highScore}</span>
            </div>
        </>
    )
}

function Score() {
    const {score} = useContext(GameContext);
    return (
        <div className={"scoreRow"}>
            <span className={"label"}>SCORE: </span>
            <span className={"label"}>{score}</span>
        </div>
    )
}

function StrikeCounter() {
    const {strikes} = useContext(GameContext);

    useEffect(() => {
        // Update Strikes
        const strikeLights = document.querySelectorAll('#strikes-lights .light');
        strikeLights.forEach((light, index) => {
            if (index < strikes) {
                light.classList.add('active');
            } else {
                light.classList.remove('active');
            }
        });
    }, [strikes]);

    return(<div className={"scoreRow"}>
            <span className={"label"}>OUTS</span>
            <div className={"lights"} id="strikes-lights">
                <div className={"light strike"}></div>
                <div className={"light strike"}></div>
            </div>
        </div>)
}

function GuessHistory(props: {guesses: any[]}) {
    return (<div className={"guessHistory"}>
        <span className={"label"}>--GUESS HISTORY--</span>
        <div className={"guessList"}> {props.guesses && props.guesses.map((guess) => (
            <GuessElement
              player={guess}
            />
          ))}
        </div>
    </div>)
}

function GuessElement(props: {player: any}) {
    return (<div>
        {props.player}
    </div>)
}

function Scoreboard(props: {player: any, namesList: string[], hintElements: any}) {
    const {guesses} = useContext(GameContext)

    return(<div className={"scoreboard"}>
        <GuessHistory guesses={guesses}></GuessHistory>
        <div className={"inputHintContainer"}>
            <InputForm player={props.player} namesList={props.namesList}></InputForm>
            <div className={"hintContainer"}>
                {props.player ? (<div id={"hints"}> {props.hintElements} </div>) : (<div>Loading Hints...</div>)}
            </div>
            <span className={"label"}>PLAYER HINTS</span>
        </div>
        <div className={"scoreContainer"}>
            <HighScore></HighScore>
            <StrikeCounter></StrikeCounter>
            <Score></Score>
        </div>
     </div>);
}

export default Scoreboard