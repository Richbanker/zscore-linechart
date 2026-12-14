import React from 'react';
import ZScoreChart from './ZScoreChart';
import './App.css';

function App() {
  return (
    <main className="instrument">
      <header>
        <p className="instrument-kicker">Instrument 01 / Sample data</p>
        <h1>Z-Score Line Chart</h1>
        <p>Compare UV and PV across seven pages. Red markers flag values more than one standard deviation from their series mean.</p>
      </header>
      <section className="instrument-plot" aria-label="UV and PV by page">
        <ZScoreChart />
      </section>
    </main>
  );
}

export default App;
