import React from "react";

import { range } from "../../utils";

function Guess({ value }) {
  if (!value) {
    return (
      <p className="guess">
        {range(5).map((num) => (
          <span key={num} className="cell"></span>
        ))}
      </p>
    );
  }
  return (
    <p className="guess">
      {range(5).map((num) => (
        <span key={num} className={`cell ${value[num].status}`}>
          {value[num].letter}
        </span>
      ))}
    </p>
  );
}

export default Guess;
