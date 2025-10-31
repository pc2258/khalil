import { useEffect, useState } from "react";
import { listUsers, updateUser, deleteUser } from "../services/auth";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [edit, setEdit] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await listUsers();
    setUsers(data);
  };

  useEffect(()=>{ load(); }, []);

  const startEdit = (u) => setEdit({ ...u, password:"" });
  const cancelEdit = () => setEdit(null);

  const save = async () => {
    const { _id, name, email, role, password } = edit;
    const payload = { name, email, role };
    if (password) payload.password = password;
    await updateUser(_id, payload);
    setMsg("Modifications enregistrées");
    setEdit(null);
    load();
  };

  const del = async (id) => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    await deleteUser(id);
    setMsg("Utilisateur supprimé");
    load();
  };

  return (
    <div className="container-page" style={{paddingTop:40, display:'grid', gap:18}}>
      <h2 style={{margin:'0',fontWeight:800}}>Utilisateurs</h2>
      {msg && <div style={{background:'#ecfdf5',color:'#065f46',padding:'10px 12px',borderRadius:12}}>{msg}</div>}
      <div className="card" style={{overflowX:'auto'}}>
        <table className="table">
          <thead>
            <tr>
              <th>Nom</th><th>E-mail</th><th>Rôle</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              edit?._id === u._id ? (
                <tr key={u._id}>
                  <td><input className="input" value={edit.name} onChange={e=>setEdit({...edit,name:e.target.value})}/></td>
                  <td><input className="input" value={edit.email} onChange={e=>setEdit({...edit,email:e.target.value})}/></td>
                  <td>
                    <select className="select" value={edit.role} onChange={e=>setEdit({...edit,role:e.target.value})}>
                      <option value="acteur">Utilisateur</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                      <input className="input" type="password" placeholder="Nouveau mot de passe (opt.)" value={edit.password} onChange={e=>setEdit({...edit,password:e.target.value})}/>
                      <button className="btn btn-primary" onClick={save}>Sauvegarder</button>
                      <button className="btn btn-muted" onClick={cancelEdit}>Annuler</button>
                    </div>
                  </td>
                </tr>
              ) : (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span style={{background:'#f3f4f6',padding:'6px 10px',borderRadius:10,fontSize:12}}>{u.role}</span></td>
                  <td>
                    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                      <button className="btn btn-primary" onClick={()=>startEdit(u)}>Modifier</button>
                      <button className="btn btn-muted" onClick={()=>del(u._id)}>Supprimer</button>
                    </div>
                  </td>
                </tr>
              )
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
