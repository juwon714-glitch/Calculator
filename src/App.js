import { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] =useState("");
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false);

  // const handlePress = (value) => {
  //   setInput ((prev) => prev + value);
  // }

  //Play button click sound
  const playClick = () => {
    const audio = new Audio("/sound/click.wav");
    audio.volume = 0.5; //
    audio.play();
  }

  const shortyClick = () => {
    const audio = new Audio("/sound/shorty.mp3");
    audio.volume = 1; //
    audio.play();
  }

  // const shotgunClick = () => {
  //   const audio = new Audio("/sound/shotgun.wav");
  //   audio.volume = 0.5; //
  //   audio.play();
  // }

  const gunClick = () => {
    const audio = new Audio("/sound/shotgun.wav");
    audio.volume = 0.5; //
    audio.play();
  }

  const handleClick = (value) => {
    gunClick();
    setInput(input + value);
  };

  const clearInput =() => {
    shortyClick();
   setInput("");
  };

  //delete last character
  const deleteLast = () => {
    playClick();
    setInput(input.slice(0,-1));
  }

    const calculate =() => {
      shortyClick();
      try {
        //evaluate the expression safely
        const result = eval(input);
        const entry = `${input} = ${result}`;
        setHistory((prev) => [...prev, entry])
        setInput(String(result));
      } catch (error) {
      setInput ("Error ");
    }
  };

  return (
    <div className="calculator-container">
     <div className='display'>{input || "0"}</div> 

     {showHistory && (
        <div className='display '>
          <h3>History</h3>
          {/* <button onClick={() => setHistory([])} className='history'>Clear History </button> */}
          {history.length === 0 ? (
            <p> No calculations yet.</p>
          ) :(
            history.map((h,i) => (
              <div key={i} className=''>{h}</div>
            ))
          )}
        </div>
      )}

     <div className='history'>
      <button onClick={() => setShowHistory((prev) => !prev)} >
        {showHistory ? "Hide History" : "Show History "}
        </button> 

        <button onClick={() => setHistory([])} >Clear History </button>
     </div>

     <div className="buttons-grid">

      {/* NEW DELETE BUTTON  */}
      <button onClick={deleteLast} className='btn del'>Del</button>

      <button onClick={clearInput} className='btn clear'>C</button>
      <button onClick={() => handleClick("/")} className='btn operator'>/</button>
      <button onClick={() => handleClick("*")} className='btn operator'>*</button>
      <button onClick={() => handleClick("-")} className='btn operator'>-</button>

      <button onClick={() => handleClick("7")} className='btn'>7</button>
      <button onClick={() => handleClick("8")} className='btn'>8</button>
      <button onClick={() => handleClick("9")} className='btn'>9</button>
      <button onClick={() => handleClick("+")} className='btn operator'>+</button>

      <button onClick={() => handleClick("4")} className='btn'>4</button>
      <button onClick={() => handleClick("5")} className='btn'>5</button>
      <button onClick={() => handleClick("6")} className='btn'>6</button>
      <button onClick={calculate}     className='btn equals'>=</button>

      <button onClick={() => handleClick("1")} className='btn'>1</button>
      <button onClick={() => handleClick("2")} className='btn'>2</button>
      <button onClick={() => handleClick("3")} className='btn'>3</button>

      <button onClick={() => handleClick("0")} className='btn zero'>0</button>
      <button onClick={() => handleClick(".")} className='btn'>.</button>
     </div>
    </div>
  );
}

export default App;
