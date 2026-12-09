import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Discover from './pages/Discover';
import RecipeDetails from './pages/RecipeDetails';
import MyMeals from './pages/MyMeals'

import './App.css'

function App() {
  return (
    <BrowserRouter>

      <div className="app">
        
        <NavBar></NavBar>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home></Home>}></Route>

            <Route path="/discover" element={<Discover></Discover>}></Route>

            <Route path="/recipe/:id" element={<RecipeDetails></RecipeDetails>}></Route>

            <Route path="/myMeals" element={<MyMeals></MyMeals>}></Route>

            <Route path="*" element={<h1>404 - Page Note Found</h1>}></Route>
          </Routes>
        </main>

        <Footer></Footer>

      </div>

    </BrowserRouter>
  );
}

export default App
