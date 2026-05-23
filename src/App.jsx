import "./css/App.css";
import MovieCard from "./components/MovieCards";
import NavBar from "./components/NavBar";
import Favorites from "./pages/favorites";
import Home from "./pages/home";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <NavBar/>
<<<<<<< HEAD
      <main className="main-content">
=======
      <main class="main-content">
>>>>>>> f2e7fd9d696a543d17bebd63c58f2d9bcf12e353
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
