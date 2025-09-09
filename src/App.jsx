import React, { useState, useEffect } from "react"
import Search from "./components/Search.jsx"
import MovieCard from "./components/MovieCard.jsx"
import Loader from "./components/Loader.jsx"
import { useDebounce } from "react-use"
import { updateSearchCount } from "./appwrite" 

const DISCOVER_URL = "https://api.themoviedb.org/3/discover/movie"
const SEARCH_URL = "https://api.themoviedb.org/3/search/movie"
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = "") => {
    setIsLoading(true)
    setErrorMessage("")

    try {
      const endpoint = query
        ? `${SEARCH_URL}?query=${encodeURIComponent(query)}`
        : `${DISCOVER_URL}?sort_by=popularity.desc`

      const response = await fetch(endpoint, API_OPTIONS)
      if (!response.ok) throw new Error("Failed to fetch movies")

      const data = await response.json()
      setMovies(data.results || [])

      // Only update search count if it's a user search and movies exist
      if (query && data.results.length > 0) {
        await updateSearchCount(query.toLowerCase(), data.results[0])
      }
    } catch (error) {
      console.error(`Error while fetching: ${error}`)
      setErrorMessage("Error fetching movies. Try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm)
  }, [debouncedSearchTerm])

  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('/BG.png')" }}
    >
      {isLoading && <Loader />}

      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img
            src="/hero-img.png"
            alt="Hero Banner"
            style={{ maxWidth: "100%", height: "auto", width: "300px" }}
          />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <h1 className="text-white">{searchTerm}</h1>
        </header>

        <section className="all-movies">
          <h2 className="text-white text-xxl mb-4">Trending Movies📈</h2>

          {errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul className="text-white space-y-2">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
