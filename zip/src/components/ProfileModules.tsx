import { useEffect, useState } from "react";

function RadarChart() {
  const points = "100,18 178,74 154,158 46,158 22,74";
  return (
    <svg viewBox="0 0 200 180" className="w-full h-44" role="img" aria-label="Radar des compétences">
      <polygon points="100,18 178,74 154,158 46,158 22,74" fill="none" stroke="currentColor" opacity=".25" />
      <polygon points={points} fill="#EB8334" opacity=".25" stroke="#EB8334" strokeWidth="3" />
      {points.split(" ").map((point) => {
        const [x, y] = point.split(",");
        return <circle key={point} cx={x} cy={y} r="4" fill="#EB8334" />;
      })}
    </svg>
  );
}

function StackedBars() {
  return (
    <div className="flex flex-col gap-3">
      {[
        ["Développement", 68, 22, 10],
        ["Infographie", 52, 31, 17],
        ["Communication", 76, 16, 8],
      ].map(([label, acquired, progress, missing]) => (
        <div key={String(label)}>
          <p className="text-label-sm font-title text-primary mb-1">{label}</p>
          <div className="h-6 flex overflow-hidden rounded-full">
            <span className="bg-success" style={{ width: `${acquired}%` }} />
            <span className="bg-warning" style={{ width: `${progress}%` }} />
            <span className="bg-error" style={{ width: `${missing}%` }} />
          </div>
        </div>
      ))}
      <div className="flex gap-3 text-label-sm text-on-surface-variant"><span>Acquis</span><span>En cours</span><span>Non acquis</span></div>
    </div>
  );
}

function DonutChart() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-36 h-36 rounded-full flex items-center justify-center" style={{ background: "conic-gradient(#EB8334 0 72%, #E8E1D8 72% 100%)" }}>
        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
          <strong className="font-headline text-headline-md text-primary">72%</strong>
        </div>
      </div>
    </div>
  );
}

function ProgressCurve() {
  return (
    <svg viewBox="0 0 360 150" className="w-full h-40" role="img" aria-label="Courbe de progression">
      <polyline points="20,120 90,105 160,82 230,60 340,28" fill="none" stroke="#EB8334" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[["20","120"],["90","105"],["160","82"],["230","60"],["340","28"]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#1A2B4B" />)}
    </svg>
  );
}

function Evaluation() {
  return (
    <section className="grid sm:grid-cols-2 gap-4">
      {[
        ["Radar / Spider", <RadarChart />],
        ["Barres empilées", <StackedBars />],
        ["Donut", <DonutChart />],
        ["Progression temporelle", <ProgressCurve />],
      ].map(([title, chart]) => (
        <article key={String(title)} className="rounded-2xl border border-outline-variant bg-white p-4">
          <h3 className="font-headline text-title-md text-primary mb-3">{title}</h3>
          {chart}
        </article>
      ))}
    </section>
  );
}

function GreeceCode() {
  return (
    <section className="bg-white border border-outline-variant rounded-2xl p-4">
      <h3 className="font-headline text-headline-md text-primary">Rappel du Grèce Code</h3>
      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        {[
          ["Respect", "Respecter les personnes, les sources et les espaces de travail."],
          ["Vérification", "Croiser les sources avant toute publication."],
          ["Collaboration", "Partager les rôles et reconnaître les contributions."],
          ["Responsabilité", "Signaler les erreurs et protéger les données."],
        ].map(([title, text]) => (
          <article key={title} className="rounded-xl bg-peach/30 p-3">
            <strong className="font-title text-primary">{title}</strong>
            <p className="text-body-sm text-on-surface-variant mt-1">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function QuizInvitation() {
  const [mates, setMates] = useState(["", ""]);
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-white border border-outline-variant rounded-2xl p-4">
      <h3 className="font-headline text-headline-md text-primary">Quiz entre camarades</h3>
      <p className="text-body-sm text-on-surface-variant mt-1">Invitez 1 ou 2 camarades à une session de révision.</p>
      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        {mates.map((mate, index) => (
          <input key={index} value={mate} onChange={(event) => setMates((items) => items.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} placeholder={`Camarade ${index + 1}`} className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3" />
        ))}
      </div>
      <button type="button" disabled={!mates[0].trim()} onClick={() => setSent(true)} className="mt-4 rounded-full bg-accent text-on-accent px-5 py-2.5 font-title disabled:opacity-40">
        {sent ? "Invitations envoyées" : "Inviter à jouer"}
      </button>
    </section>
  );
}

function RealCampus() {
  const [tiktokUrl, setTiktokUrl] = useState(() => localStorage.getItem("oria_real_campus_tiktok") || "");
  const [facebookUrl, setFacebookUrl] = useState(() => localStorage.getItem("oria_real_campus_facebook") || "");
  const [lastSync, setLastSync] = useState(() => localStorage.getItem("oria_real_campus_sync") || "");
  const [published, setPublished] = useState(false);

  const sync = () => {
    const now = new Date().toISOString();
    localStorage.setItem("oria_real_campus_tiktok", tiktokUrl);
    localStorage.setItem("oria_real_campus_facebook", facebookUrl);
    localStorage.setItem("oria_real_campus_sync", now);
    setLastSync(now);
  };

  useEffect(() => {
    const last = localStorage.getItem("oria_real_campus_sync");
    if (!last || Date.now() - new Date(last).getTime() > 24 * 60 * 60 * 1000) sync();
  }, []);

  return (
    <section className="bg-white border border-outline-variant rounded-2xl p-4">
      <h3 className="font-headline text-headline-md text-primary">Real Campus · Benchmark quotidien IUT</h3>
      <p className="text-body-sm text-on-surface-variant mt-1">Configurez les pages officielles TikTok et Facebook pour le benchmark quotidien.</p>
      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        <input type="url" value={tiktokUrl} onChange={(event) => setTiktokUrl(event.target.value)} placeholder="Lien officiel TikTok" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3" />
        <input type="url" value={facebookUrl} onChange={(event) => setFacebookUrl(event.target.value)} placeholder="Lien officiel Facebook" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3" />
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={sync} className="rounded-full bg-accent text-on-accent px-5 py-2.5 font-title">Synchroniser maintenant</button>
        <button type="button" disabled={!tiktokUrl && !facebookUrl} onClick={() => setPublished(true)} className="rounded-full border border-outline-variant px-5 py-2.5 font-title text-primary disabled:opacity-40">
          {published ? "Publié dans le flux" : "Publier le benchmark"}
        </button>
      </div>
      {lastSync && <p className="text-body-sm text-on-surface-variant mt-3">Dernière synchronisation : {new Date(lastSync).toLocaleString("fr-FR")}</p>}
      {published && <p className="text-body-sm text-success mt-2">Benchmark ajouté au flux social du campus.</p>}
    </section>
  );
}

function NotesReferences() {
  const [notes, setNotes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("oria_profile_notes");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [draft, setDraft] = useState("");

  const save = () => {
    const text = draft.trim();
    if (!text) return;
    const next = [text, ...notes];
    setNotes(next);
    setDraft("");
    localStorage.setItem("oria_profile_notes", JSON.stringify(next));
  };

  const remove = (index: number) => {
    const next = notes.filter((_, itemIndex) => itemIndex !== index);
    setNotes(next);
    localStorage.setItem("oria_profile_notes", JSON.stringify(next));
  };

  return (
    <section className="bg-white border border-outline-variant rounded-2xl p-4">
      <h3 className="font-headline text-headline-md text-primary">Notes et références</h3>
      <textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Note personnelle, référence ou consigne pédagogique..." className="mt-4 w-full min-h-24 rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3" />
      <button type="button" disabled={!draft.trim()} onClick={save} className="mt-3 rounded-full bg-accent text-on-accent px-5 py-2.5 font-title disabled:opacity-40">Ajouter la note</button>
      <div className="flex flex-col gap-2 mt-4">
        {notes.map((note, index) => (
          <article key={`${note}-${index}`} className="rounded-xl bg-peach/30 p-3 flex gap-3">
            <p className="flex-1 text-body-sm text-primary">{note}</p>
            <button type="button" onClick={() => remove(index)} aria-label="Supprimer la note" className="material-symbols-outlined text-error">delete</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProfileModules() {
  const [module, setModule] = useState("Évaluation");
  const modules = ["Évaluation", "Grèce Code", "Quiz camarades", "Real Campus", "Notes"];
  return (
    <section className="bg-white border border-outline-variant rounded-2xl p-4">
      <h2 className="font-headline text-headline-md text-primary mb-3">Mes outils profil</h2>
      <div className="flex gap-2 overflow-x-auto pb-3">
        {modules.map((item) => (
          <button key={item} type="button" onClick={() => setModule(item)} className={`rounded-full px-4 py-2 font-title text-label-sm whitespace-nowrap ${module === item ? "bg-primary text-on-primary" : "bg-peach/30 text-primary"}`}>
            {item}
          </button>
        ))}
      </div>
      {module === "Évaluation" && <Evaluation />}
      {module === "Grèce Code" && <GreeceCode />}
      {module === "Quiz camarades" && <QuizInvitation />}
      {module === "Real Campus" && <RealCampus />}
      {module === "Notes" && <NotesReferences />}
    </section>
  );
}
