import { useEffect, useState } from "react";
import { getMe, updateMe } from "../services/auth";

export default function Profile() {
  const [me, setMe] = useState(null);
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await getMe();
    setMe(data);
    setForm({ name: data.name || "", email: data.email || "", password:"" });
  };

  useEffect(()=>{ load(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const body = { name: form.name, email: form.email };
    if (form.password) body.password = form.password;
    await updateMe(body);
    setMsg("Profil mis à jour");
    await load();
  };

  if (!me) return <div className="container-page" style={{paddingTop:40}}><div className="card">Chargement…</div></div>;

  return (
    <div className="container-page" style={{paddingTop:40, display:'grid', gap:18}}>
      <div className="card">
        <h2 style={{margin:'0 0 6px 0',fontWeight:800}}>Mon profil</h2>
        <p className="helper" style={{marginBottom:16}}>Rôle : <b>{me.role}</b></p>
        {msg && <div style={{background:'#e7f0ff',color:'#1e40af',padding:'10px 12px',borderRadius:12,marginBottom:10}}>{msg}</div>}
        <form className="form" onSubmit={onSubmit}>
          <input className="input" placeholder="Nom complet" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
          <input className="input" type="email" placeholder="Adresse e-mail" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          <input className="input" type="password" placeholder="Nouveau mot de passe (optionnel)" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          <button className="btn btn-primary" type="submit">Enregistrer</button>
        </form>
      </div>
    </div>
  );
}
