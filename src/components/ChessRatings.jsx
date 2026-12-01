import React from 'react';
import ChessChallenge from './ChessChallenge.jsx';

const ratings = [['Blitz', 1810], ['Bullet', 1873]];

export default function ChessRatings() {
  return (
    <div id="chess" className="folio-wrap misc-chess">
      <section className="chess-panel" aria-labelledby="chess-heading">
        <div>
          <p className="folio-kicker">Chess.com</p>
          <h2 id="chess-heading">Chess ratings</h2>
        </div>
        <div className="chess-panel__ratings">
          <dl>
            {ratings.map(([label, rating]) => <div key={label}><dt>{label}</dt><dd>{rating.toLocaleString('en-US')}</dd></div>)}
          </dl>
          <p>Ratings as of</p>
          <time dateTime="2026-11-30">Nov 30, 2026</time>
        </div>
      </section>
      <ChessChallenge />
    </div>
  );
}
