import React, { useState } from 'react';
import useDictionary from './useDictionary';
import './App.css';

export default function App() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const { data, loading, error } = useDictionary(query);

  const handleSearch = () => {
    if (input.trim()) {
      setQuery(input.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="app">
      <h1>Dictionary</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Try it here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>🔍</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">Word not found or error occurred.</p>}

      {data && (
        <div className="result">
          <h2>{data.word}</h2>

          {data.phonetics?.map((p, i) => (
            <div key={i} className="phonetic">
              {p.text && <p>Phonetic: {p.text}</p>}
              {p.audio && (
                <audio controls src={p.audio}>
                  Your browser does not support audio.
                </audio>
              )}
            </div>
          ))}

          {data.meanings?.map((meaning, i) => (
            <div key={i} className="meaning">
              <h3>{meaning.partOfSpeech}</h3>
              <ul>
                {meaning.definitions.map((d, j) => (
                  <li key={j}>{d.definition}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
