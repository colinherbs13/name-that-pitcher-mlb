import ReactFlipCard from "reactjs-flip-card";
import '../../styles/GameUI.css'
import {type MouseEventHandler, useContext, useEffect, useState} from "react";
import {GameContext} from "../GameUI.tsx";

const teamTranslations = {
    'Arizona Diamondbacks': 'ARI',
    'Atlanta Falcons': 'ATL',
    'Chicago Cubs': 'CHC',
    'Cincinnati Reds': 'CIN',
    'Colorado Rockies': 'COL',
    'Los Angeles Dodgers': 'LAD',
    'Miami Marlins': 'FLA',
    'Milwaukee Brewers': 'MIL',
    'New York Mets': 'NYM',
    'Philadelphia Phillies': 'PHI',
    'Pittsburgh Pirates': 'PIT',
    'San Diego Padres': 'SDP',
    'San Francisco Giants': 'SFG',
    'St. Louis Cardinals': 'STL',
    'Washington Nationals': 'WSN',
    'Baltimore Orioles': 'BAL',
    'Boston Red Sox': 'BOS',
    'Chicago White Sox': 'CHW',
    'Cleveland Guardians': 'CLE',
    'Detroit Tigers': 'DET',
    'Houston Astros': 'HOU',
    'Kansas City Royals': 'KC',
    'Los Angeles Angels': 'LAA',
    'Minnesota Twins': 'MIN',
    'New York Yankees': 'NYY',
    'Oakland Athletics': 'OAK',
    'Seattle Mariners': 'SEA',
    'Tampa Bay Rays': 'TBR',
    'Texas Rangers': 'TEX',
    'Toronto Blue Jays': 'TOR'
}

function HintBlock(props: { hintId: number; hint: string; answer: string; }) {
    const {hints, revealHint, newGame} = useContext(GameContext);
    const [flip, setFlip] = useState(false);
    const styles = {
        size: {width: '60px', height: '60px'},
        front: {background: '#3b5c51', color: 'white', border: '2px solid white', borderRadius: 10, display: 'flex', alignItems: 'center', fontSize: 12, justifyContent: 'center'},
        back: {background: '#3b5c51', color: 'white', border: '2px solid white', borderRadius: 10, display: 'flex', alignItems: 'center', fontSize: 12, justifyContent: 'center'},
    }

    // Reset on New Game
    useEffect(() => {
        setFlip(false);
         revealHint((prev) => {
            prev[props["hintId"]] = 0;
            return prev
        });
    }, [newGame]);

    const flipHint: MouseEventHandler<HTMLInputElement> | undefined = () => {
      revealHint((prev) => {
          prev[props["hintId"]] = 1;
          return prev
      });
      if (hints[props["hintId"]] == 1) {
          setFlip(true);
      }
    }

    function getHintAnswer() {
        if (props.hint == "Team") {
            return (<img src={`https://cdn.ssref.net/req/202409300/tlogo/br/ig/dark/${teamTranslations[props.answer]}.svg`} alt={teamTranslations[props.answer]} style={{width: "30px"}}></img>)
        }
        return props.answer;
    }

    return (
        <ReactFlipCard
            containerStyle={styles.size}
            frontStyle={styles.front}
            backStyle={styles.back}
            direction={"vertical"}
            frontComponent={<div className={"hintFront"}>{props.hint}</div>}
            backComponent={<div className={"hintBack"}>{getHintAnswer()}<span className={"hintTooltip"}>{props.hint + ": " + props.answer}</span></div>}
            onClick={flipHint}
            flipTrigger={"disabled"}
            flipByProp={flip}
        />
    );
}

export default HintBlock