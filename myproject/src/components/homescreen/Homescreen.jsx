import React, { useEffect, useState } from "react";
import styles from "./Homescreen.module.css";

const API_KEY = "a3c02314b82ab577d813f5eb59eb134a"; 
const BASE_IMG_URL = "https://image.tmdb.org/t/p/original";

export const Homescreen = () => {
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [modalTrailer, setModalTrailer] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const trendingRes = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
        );
        const trendingData = await trendingRes.json();
        setTrending(trendingData.results);

        const topRatedRes = await fetch(
          `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
        );
        const topRatedData = await topRatedRes.json();
        setTopRated(topRatedData.results);

        // Pick a random featured movie
        const randomFeatured = trendingData.results[Math.floor(Math.random() * trendingData.results.length)];
        setFeatured(randomFeatured);

      } catch (err) {
        console.error(err);
      }
    };
    fetchMovies();
  }, []);

  const handlePlayClick = async (movieId) => {
    try {
      const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`);
      const data = await res.json();
      const trailer = data.results.find(v => v.type === "Trailer" && v.site === "YouTube");
      if (trailer) setModalTrailer(trailer.key);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
  
      <div className={styles.navBar}>
        <div className={styles.leftSection}>
          <button className={styles.userButton}>User</button>
        </div>
        <div className={styles.navLinks}>
          <a href="#">Home</a>
          <a href="#">Shows</a>
          <a href="#">Movies</a>
          <a href="#">Games</a>
        </div>
        <div className={styles.rightSection}>
          <img src="/Netflix_Symbol_RGB.png" alt="Netflix" className={styles.logo} />
        </div>
      </div>

   
      {featured && (
        <div
          className={styles.featured}
          style={{ backgroundImage: `url(${BASE_IMG_URL}${featured.backdrop_path})` }}
        >
          <div className={styles.featuredInfo}>
            <h1>{featured.title}</h1>
            <p>{featured.overview.length > 200 ? featured.overview.slice(0, 200) + "..." : featured.overview}</p>
            <div className={styles.featuredButtons}>
              <button className={styles.playBtn} onClick={() => handlePlayClick(featured.id)}>▶ Play</button>
              <button className={styles.infoBtn}>More Info</button>
            </div>
          </div>
        </div>
      )}

    
      <MovieRow title="Trending Now" movies={trending} setModalTrailer={setModalTrailer} />
      <MovieRow title="Top Rated" movies={topRated} setModalTrailer={setModalTrailer} />


      {modalTrailer && (
        <div className={styles.modalOverlay} onClick={() => setModalTrailer(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <iframe
              width="800"
              height="450"
              src={`https://www.youtube.com/embed/${modalTrailer}?autoplay=1`}
              title="Trailer"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
            <button className={styles.closeBtn} onClick={() => setModalTrailer(null)}>X</button>
          </div>
        </div>
      )}
    </div>
  );
};

const MovieRow = ({ title, movies, setModalTrailer }) => {
  return (
    <div className={styles.row}>
      <h2 className={styles.rowTitle}>{title}</h2>
      <div className={styles.rowPosters}>
        {movies.map(movie => (
          <img
            key={movie.id}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className={styles.poster}
            onClick={async () => {
              try {
                const res = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`);
                const data = await res.json();
                const trailer = data.results.find(v => v.type === "Trailer" && v.site === "YouTube");
                if (trailer) setModalTrailer(trailer.key);
              } catch (err) {
                console.error(err);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
};