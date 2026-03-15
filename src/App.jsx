import { useReducer, useEffect } from "react";
import { favouriteReducer } from "./reducer/favouriteReducer";
import Gallery from "./components/Gallery";

function App() {
  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    JSON.parse(localStorage.getItem("favs")) || []
  );

  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favourites));
  }, [favourites]);

  const toggleFav = (photo) => {
    dispatch({ type: "TOGGLE_FAV", payload: photo });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            Photo Gallery
          </h1>
          <p className="text-lg text-gray-600 mt-2 font-medium">
            {favourites.length} favourite{favourites.length !== 1 ? 's' : ''} saved
          </p>
        </div>
      </header>
      
      <main>
        <Gallery toggleFav={toggleFav} />
      </main>
    </div>
  );
}

export default App;
