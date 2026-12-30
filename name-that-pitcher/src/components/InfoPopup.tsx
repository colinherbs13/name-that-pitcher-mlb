import '../styles/InfoPopup.css'
import {useContext} from 'react';
import {AppContext} from "../App.tsx";

const InfoPopup = () => {
    const {info, setInfo} = useContext(AppContext);
    return (
      <div id={"backdrop"} hidden={!info}>
          <div id={"infoWindow"}>
              <button id={"closeButton"} onClick={() => setInfo(false)}>X</button>
              <span></span>
              <h2>About We Want a Pitcher</h2>
              <div style={{marginBottom: "20px"}}>We Want a Pitcher is a MLB guessing game developed by Colin Herbert.</div>
              <h2>How To Play</h2>
              <div style={{marginBottom: "20px"}}>
                  <p>You will be provided with the pitch arsenal of a mystery MLB pitcher. Make a guess based on the pitches shown. Players who qualify are all players who have made 5 or more appearances at the Major League level in 2026. All data shown is from the 2026 MLB season.
                      <br></br><br></br>
                      Clicking a pitch displays the pitch usage, spin rate, and average velocity. The key breaks down the pitch usage.
                      <br></br><br></br>
                      You get 3 guesses per round: 3 strikes and you're out! Keep guessing until you strike out and rack up a high score!
                  </p>
              </div>
              <h2>Scoring/Hints</h2>
              <div style={{marginBottom: "20px"}}>
                  <p>The maximum amount of points that can be received from a guess is 6. Total score is deducted by 1 for every hint revealed.
                      <br></br><br></br>
                     Hints can help you determine a player's position, team, birthplace, jersey number, and age.
                  </p>
              </div>
              <h2>Tech Stack</h2>
              <div id={"libraries"}>
                  <div><h3>Frontend</h3> <p>React 19.2.8 * Typescript 6.0.3 * Vite 8.2.2 * D3.js 7.9.0 * Node.js 24.13.3 * Tailwind CSS 4.3.3 * reactjs-flip-card 2.0.3 * react-icons 5.7.0</p></div>
                  <div><h3>Backend</h3> <p>Python 3.15.2 * Django 6.1.2 * matplotlib 3.11.2 * MLB-StatsAPI 1.9.0 * mysql-connector-python 26.10.0 * numpy 2.5.4 * pandas 3.1.0 * pybaseball 2.2.7 * sqlparse 0.6.0</p></div>
              </div>
              <div style={{marginTop: "10px", fontSize: "10px"}}>Please Note: I am not affiliated with MLB or the MLBPA in any way. All team logos and player likenesses are property of their respective leagues, teams, and organizations.</div>
          </div>
      </div>
    )
}

export default InfoPopup