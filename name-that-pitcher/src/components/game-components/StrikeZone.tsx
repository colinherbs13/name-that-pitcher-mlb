import * as d3 from "d3";
import {useContext, useEffect, useRef, useState} from "react";
import type {Pitch} from "../api/api.tsx";
import {GameContext} from "../GameUI.tsx";
import '../../styles/GameUI.css'

 const colors: Record<string, string> = {
      "4-Seam Fastball": "#D22D49",
      "Sinker": "#FE9800",
      "Curveball": "#00D1ED",
      "Knuckle Curve": "#6236CD",
      "Sweeper": "#DDB33A",
      "Slider": "#C3BD0E",
      "Slurve": "#8a8c04",
      "Changeup": "#1DBE3A",
      "Knuckleball": "#3C44CD",
      "Split Finger": "#3BACAC",
      "Cutter": "#933F2C",
      "Forkball": "#55CCAB",
      "Eephus": "#cf34eb",
      "Gyroball": "#f257cb",
      "Screwball": "#2ab89e"
    }

function PitchKey(props: { pitches: Pitch[], handedness: string }) {
    let pitches = [...props.pitches].sort((a, b) => b.usage - a.usage);
    return (
        <div id={"pitchKey"}>
            <h3 style={{color: "white"}}>{props.handedness}HP</h3>
          <ul>
            {pitches.map((pitch) => (
                <li style={{color: colors[pitch.pitch_type]}}>
                  <span style={{color: "white"}}>{pitch.pitch_type} -  {(pitch.usage * 100).toFixed(1)}%</span>
                </li>
              ))}
          </ul>
        </div>
    )
}

function PitchInfo(props: { isOpen: boolean, pitch: Pitch, color: string }) {
    let pitch = props.pitch;
    return (
        <div id="pitchDetails"
             style={{border: `5px solid ${props.color}`}}
             hidden={!props.isOpen}>
            <ul>
              <li>Type: {pitch.pitch_type}</li>
              <li>Avg. Velocity: {Math.round(pitch.velocity * 100) / 100} mph</li>
              <li>Avg. Spin: {Math.round(pitch.spin)} rpm</li>
            </ul>
        </div>
    );
}

export default function StrikeZone(props: {player: any}) {
  const [showPitchDetails, setShowPitchDetails] = useState([false, {}, ""]);
  const {newGame} = useContext(GameContext);
  const ref = useRef(null);

  function spinPitch(id: string, x: number, y: number, spin: number){
    d3.select(`#${id}`)
      .transition()
      .duration(575000 / spin)
      .ease(d3.easeLinear)
      .attrTween("transform", function() {
        return d3.interpolateString(`rotate(0, ${x}, ${y})`, `rotate(360, ${x}, ${y})`);
      })
      .on("end", () => spinPitch(id, x, y, spin));
  }

  function createPitches(svg: any, pitches: Pitch[], handedness: string) {
    if (pitches.length == 0) return;

    let pitch = pitches[0];

    const zone_width_ratio = 150 / 0.71,
          zone_center_x = 500;

    let id = `pitch-${pitch.pitch_type.replaceAll(" ", "")}`
    let x_start = 0, y_start = 15;
    if (handedness == "R") {
      x_start = 400;
    } else {
      x_start = 600;
    }

    let x_end = (pitch.location[0] * (zone_width_ratio)) + zone_center_x,
        y_end = (75 + ((pitch.zone[0] - pitch.location[1])/(pitch.zone[0] - pitch.zone[1])) * 350)
    svg.append("circle")
      .attr("id", id)
      .attr("cx", x_start)
      .attr("cy", y_start)
      .attr("r", 8)
      .attr("fill", "url(#image-pattern)")
      .attr("stroke", colors[pitch.pitch_type])
      .attr("stroke-width", 4)
      .on("click", () => setShowPitchDetails([true, pitch, colors[pitch.pitch_type]]))
      .transition()
        .duration(57500 / (pitch.velocity * 1.467)) // Velocity in seconds
        .attr("cx", x_end)
        .attr("cy", y_end)
        .attr("r", 25)
        .on("end", () => {spinPitch(id, x_end, y_end, pitch.spin); createPitches(svg, pitches.slice(1), handedness)})
  }

  useEffect(() => {
    if (!newGame || !ref.current || !props.player || !props.player.pitches)  return;

    // Clean up previous SVG before rendering a new one (React idiomatic way)
    d3.select(ref.current).selectAll("svg").remove();

    const width = 1000,
          height = 575,
          zone_width = 300,
          zone_height = 350,
          x_coord = 350,
          y_coord = 75;

    // Append the SVG object
    const svg = d3
      .select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g");

    // Draw outer strike zone
    svg.append("rect")
      .attr("id", "strikezone")
      .attr("x", x_coord)
      .attr("y", y_coord)
      .attr("width", zone_width)
      .attr("height", zone_height)
      .attr("fill", "#16171d")
      .attr("stroke", "white")
      .attr("stroke-width", 2);

    // Draw strike zone partitions (3x3 grid)
    const cellWidth = zone_width / 3;
    const cellHeight = zone_height / 3;

    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 3; i++) {
        svg.append("rect")
          .attr("x", x_coord + (i * cellWidth))
          .attr("y", y_coord + (j * cellHeight))
          .attr("width", cellWidth)
          .attr("height", cellHeight)
          .attr("fill", "#16171d")
          .attr("stroke", "white")
          .attr("stroke-width", 2)
          .attr("opacity", 0.5);
      }
    }

    // Add baseball texture pattern
    const defs = svg.append("defs");
    defs.append("pattern")
      .attr("id", "image-pattern")
      .attr("width", 1)
      .attr("height", 1)
      .attr("patternUnits", "objectBoundingBox")
      .attr("patternContentUnits", "objectBoundingBox")
      .append("image")
      .attr("href", "/static/baseball-18872.png")
      .attr("width", 1)
      .attr("height", 1)
      .attr("preserveAspectRatio", "xMidYMid slice")
      .attr("x", 0)
      .attr("y", 0);

    // Add "home plate" illustration at bottom
    const points = [[x_coord, height - 30], [x_coord + zone_width, height - 30], [x_coord + zone_width, height - 15], [x_coord + (zone_width / 2), height], [x_coord, height - 15]]
    const lineGenerator = d3.line<[number, number]>().curve(d3.curveLinearClosed)
    svg.append("path")
        .datum(points)
        .attr("d", lineGenerator)
        .attr("fill", "#ffffff")
        .attr("stroke", "#111111")
        .attr("stroke-width", 4);

    createPitches(svg, props.player.pitches, props.player.handedness);

    return () => {
      d3.select(ref.current).selectAll("svg").remove();
    };

  }, [newGame, props.player.pitches]);

  return (<>
    <svg width={1000} height={575} id="s" ref={ref}/>
    <PitchInfo isOpen={showPitchDetails[0]} pitch={showPitchDetails[1]} color={showPitchDetails[2]} onClose={() => setShowPitchDetails([false, {}, ""])}/>
    <PitchKey pitches={props.player.pitches} handedness={props.player.handedness}/>
  </>);
}
