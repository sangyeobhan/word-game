import React from "react";

function GuessInput({ handleGuessSbumit }) {
  const [tentativeGuess, setTentativeGuess] = React.useState("");

  return (
    <form
      className="guess-input-wrapper"
      onSubmit={(e) => {
        e.preventDefault();
        handleGuessSbumit(tentativeGuess);
        setTentativeGuess("");
      }}
    >
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        required
        minLength="5"
        maxLength="5"
        pattern="[a-zA-Z]{5}"
        title="5 letter word, only letters allowed"
        id="guess-input"
        type="text"
        value={tentativeGuess}
        onChange={(e) => {
          setTentativeGuess(e.target.value.toUpperCase());
        }}
      />
    </form>
  );
}

export default GuessInput;
