export default function Ingatlan(props) {
  const ingatlan = props.ingatlan;

  if (!ingatlan) return null;

  return (
    <div className="col-12 col-md-6 col-lg-4 mb-3">
      <div className="border p-3 h-100">

        <div className="fw-bold mb-2">{ingatlan.kategoria?.kategoria_nev}</div>

        <div className="mb-2">{ingatlan.leiras}</div>

        <div className="mb-1">Ár: {Number(ingatlan.ar).toLocaleString("hu-HU")} Ft</div>

        <div className="mb-1">{ingatlan.tehermentes ? "Tehermentes" : "Nem tehermentes"}</div>

        <div className="text-muted">{ingatlan.datum ? new Date(ingatlan.datum).toLocaleDateString("hu-HU") : "—"}</div>

      </div>
    </div>
  );
}
