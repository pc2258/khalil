import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import AdminUsers from "./components/AdminUsers";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const Hero = () => (
    <div className="hero">
      <div className="wrap">
        <div>
          <div className="badges">
            <span className="badge red">Nouveau</span>
            <span className="badge">Livraison express</span>
          </div>
          <h1>Votre pizza, chaude et croustillante, en quelques clics.</h1>
          <p>Composez, personnalisez et recommandez votre favorite. Simple, rapide et délicieux.</p>
          <div className="cta">
            {user ? (
              <>
                <Link to="/profile" className="btn btn-primary">Mon profil</Link>
                {user?.role==="admin" && <Link to="/admin/users" className="btn btn-muted">Tableau Admin</Link>}
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary">Commencer</Link>
                <Link to="/register" className="btn btn-muted">Créer un compte</Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-visual">
  <img src="/images/pizza-hero.png" alt="Pizza" className="pizza-img" onError={(e)=>{ 
    e.currentTarget.replaceWith(Object.assign(document.createElement('div'),{className:'pizza-fallback'}));
  }} />
</div>

      </div>
    </div>
  );

  const Tiles = () => (
    <div className="section">
      <div className="tile">
        <div>
          <h3>Commandes rapides</h3>
          <p>Nouvelle pizza, favoris, ou Surprise Me.</p>
        </div>
        <Link to="/login" className="btn btn-primary">J’y vais</Link>
      </div>
      <div className="tile">
        <div>
          <h3>Personnalisation</h3>
          <p>Taille, pâte, garnitures premium.</p>
        </div>
        <Link to="/login" className="btn btn-muted">Voir</Link>
      </div>
      <div className="tile">
        <div>
          <h3>Suivi & historique</h3>
          <p>Commandes, favoris, re-order en 1 clic.</p>
        </div>
        <Link to="/login" className="btn btn-muted" style={{background:'#fff',color:'#111'}}>Découvrir</Link>
      </div>
    </div>
  );

  return (
    <BrowserRouter>
      <Navbar />
      <main className="container-page" style={{paddingTop:24,paddingBottom:24}}>
        <Routes>
          <Route path="/" element={<><Hero/><Tiles/></>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role="admin"><AdminUsers/></ProtectedRoute>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
