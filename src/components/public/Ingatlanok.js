import { useEffect, useState } from "react";
import axios from "axios";
import Ingatlan from "./Ingatlan";

export default function Ingatlanok() {
  const [ingatlanok, setIngatlanok] = useState([]);
  const [kategoriak, setKategoriak] = useState([]);
  const [kivalasztottKategoriaId, setKivalasztottKategoriaId] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:8000/api/ingatlanok")
      .then((res) => setIngatlanok(res.data))
      .catch((err) => console.error(err));

    axios.get("http://localhost:8000/api/kategoriak")
      .then((res) => setKategoriak(res.data))
      .catch((err) => console.error(err));
  }, []);

  // szűrés
  const szurtIngatlanok = [];
  for (let i = 0; i < ingatlanok.length; i++) {
    const ing = ingatlanok[i];

    if (kivalasztottKategoriaId === 0) {
      szurtIngatlanok.push(ing);
    } else {
      if (ing.kategoria_id === kivalasztottKategoriaId) {
        szurtIngatlanok.push(ing);
      }
    }
  }

  function kategoriaValtozott(e) {
    setKivalasztottKategoriaId(Number(e.target.value));
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Ingatlanok</h2>

      <div className="mb-3">
        <label className="form-label">Szűrés kategória szerint:</label>
        <select className="form-select" value={kivalasztottKategoriaId} onChange={kategoriaValtozott}>
          <option value={0}>Összes</option>
          {kategoriak.map((kat) => (
            <option key={kat.id} value={kat.id}>
              {kat.kategoria_nev}
            </option>
          ))}
        </select>
      </div>

      <div className="row">
        {szurtIngatlanok.map((ingatlan) => (
          <Ingatlan key={ingatlan.id} ingatlan={ingatlan} />
        ))}
      </div>
    </div>
  );
}
