import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const MovieCard = ({
  movie: {title, vote_average, release_date, original_language, poster_path }
}) => {
  const releaseYear = release_date ? release_date.split('-')[0] : 'N/A';
  const justWatchUrl = title ? `https://www.justwatch.com/in/search?q=${encodeURIComponent(title)}` : '#';

  return (
    <motion.div
      className='movie-card'
      variants={fadeInUp}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <img
        src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'}
        alt={title}
      />

      <div className='mt-4'>
        <h3>{title || 'No Title'}</h3>
      </div>

      <div className='content'>
        <div className='rating'>
          <img src="star.svg" alt="star" />
          <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
        </div>
        <span>.</span>
        <p className='lang'>{original_language || 'N/A'}</p>
        <span>.</span>
        <p className='year'>
          {releaseYear}
          {title && (
            <>
              {' '} .{' '}
              <a
                href={justWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                Where to Watch
              </a>
            </>
          )}
        </p>
      </div>
    </motion.div>
  );
};

export default MovieCard;
