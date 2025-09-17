import React from 'react';
import Navbar from './Navbar';
import './Netflix.css';
import HeroCarousel from './HeroCarousel';
import MovieCard from './MovieCard';

import YoungSheldon from './assets/YoungSheldon.png';
import Wednesday from './assets/Wednesday.jpg';
import SquidGame from './assets/SquidGame.jpg';
import allofusaredead from './assets/allofusaredead.jpg';
import bridgerton from './assets/bridgerton.png';

import emilyinparis from './assets/emilyinparis.jpg';
import moneyheist from './assets/moneyheist.jpg';
import neverhaveiever from './assets/neverhaveiever.jpg';
import bossbaby from './assets/bossbaby.jpg'
import legendofthebluesea from './assets/legendofthebluesea.jpg'

import stranger from './assets/stranger.jpg';
import vampirediaries from './assets/vampirediaries.jpg';
import strangerthings from './assets/strangerthings.jpg';
import zombie from './assets/zombie.jpg';
import avengers from './assets/avengers.jpg'


const trendingNow = [
  { image: emilyinparis, title: "Emily In Paris" },
  { image: strangerthings, title: "Stranger Things" },
  { image: SquidGame, title: "Squid Game" },
  { image: allofusaredead, title: "All of Us Are Dead" },
  { image: bridgerton, title: "Bridgerton" }
];

const topPicks = [
  { image: vampirediaries, title: "Vampire Diaries" },
  { image: YoungSheldon, title: "Young Sheldon" },
  { image: neverhaveiever, title: "Never Have I Ever" },
  { image: bossbaby, title: "Boss Baby" },
  { image: legendofthebluesea, title: "Legend of the Blue Sea" }
];

const actionMovies = [
  { image: stranger, title: "Stranger" },
  { image: avengers, title: "Avengers" },
  { image: moneyheist, title: "Money Heist" },
  { image: Wednesday, title: "Wednesday" },
  { image: zombie, title: "Zombie" }
];

function MovieRow({ title, movies}) {
  console.log("MovieRow images:", movies);
  return (
    <div className="movie-row mb-4">
      <h4 className="text-white mb-3 ms-3">{title}</h4>
      <div className="movie-row-scroll">
        {movies.map((movie, index) => (
          <MovieCard key={index} image={movie.image} title={movie.title} />
        ))}
      </div>
      </div>
  );
}

function Home() {
  return (
    <>
    <Navbar/>
    <HeroCarousel />
    <div className="bg-black p-3">
      <MovieRow title = "Trending Now" movies={trendingNow} />
      <MovieRow title = "Top Picks for you" movies={topPicks} />
      <MovieRow title = "Action Movies" movies={actionMovies} />
      </div>
      </>
  );
}
export default Home;
