import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/auth";

export default function Login() {
  const [form, setForm] = useState({ email:"", password:"" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault(); setErr("");
    try {
      const { data } = await login(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/profile");
    } catch (e) { setErr(e?.response?.data?.message || "Échec de connexion"); }
  };

  return (
    <div className="container-page" style={{paddingTop:40}}>
      <div className="card" style={{maxWidth:420, margin:'0 auto'}}>
        <h2 style={{margin:'0 0 6px 0',fontWeight:800}}>Connexion</h2>
        <p className="helper" style={{marginBottom:16}}>Accédez à votre compte</p>
        {err && <div style={{background:'#ffe5e9',color:'#9f1239',padding:'10px 12px',borderRadius:12,marginBottom:10}}>{err}</div>}
        <form className="form" onSubmit={onSubmit}>
          <input className="input" type="email" placeholder="Adresse e-mail" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          <input className="input" type="password" placeholder="Mot de passe" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          <button className="btn btn-primary" type="submit">Se connecter</button>
        </form>
        <p className="helper" style={{marginTop:12}}>Pas de compte ? <Link to="/register">Créer un compte</Link></p>
      </div>
    </div>
  );
}
