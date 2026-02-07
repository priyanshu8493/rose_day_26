import { useState } from "react";
import Typewriter from "typewriter-effect";
import Rose from "./Rose"; // Ensure this matches your file path
import "./App.css";

function App() {
  const [bloomed, setBloomed] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleBloom = () => {
    setBloomed(true);
    // Delay showing the text until the rose finishes drawing (approx 4 seconds)
    setTimeout(() => {
      setShowText(true);
    }, 4500);
  };

  return (
    <div className="container">
      {!bloomed && (
        <button className="bloom-btn" onClick={handleBloom}>
          For my Jiniya... (Click to see what I planted for you) 🌹
        </button>
      )}

      <div className="rose-wrapper">
        <Rose isBlooming={bloomed} />
      </div>

      {showText && (
        <div className="message">
          <Typewriter
            onInit={(typewriter) => {
              typewriter
                .changeDelay(60) // Slightly slower typing for dramatic effect
                .typeString("They say a rose speaks of love silently, in a language known only to the heart. Today, I wanted to give you one that speaks of forever.....")
                .pauseFor(1000)
                .typeString("<br/>You are the best part of my life.")
                .pauseFor(1500)
                .typeString("<br/>In moments of goodness, I want to celebrate with you.")
                .pauseFor(1500)
                .typeString("<br/><br/><strong>In moments of worse, I want to be the rock you lean on.</strong>")
                .pauseFor(1000)
                .typeString("<br/> No matter what comes our way, I promise to always be standing by your side.")
                .pauseFor(500)
                .typeString("<br/>Happy Rose Day, my wife. I choose you, today and every day")
                .start();
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;