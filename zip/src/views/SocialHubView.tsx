import { useEffect, useRef, useState } from "react";
import type { RouteId, SocialRouteId, UserRole } from "../types/oria";
import { IUT_DEPARTMENTS, ORIA_IMAGES } from "../data/oriaData";
import { SafeImage } from "../components/SafeImage";
import { WorkspaceShell } from "../components/WorkspaceShell";
import type { AuthSession } from "./AuthGateView";
import { ProfileSettings } from "../components/ProfileSettings";
import { ProfileModules } from "../components/ProfileModules";

interface SocialHubViewProps {
  mode: SocialRouteId;
  activeRole: UserRole;
  session: AuthSession;
  onNavigate: (route: RouteId) => void;
  onOpenRoleModal: () => void;
  onLogout: (mode: "login" | "register") => void;
  onSwitchAccount: (session: AuthSession) => void;
}

const SCREEN_META: Record<SocialRouteId, { title: string; subtitle: string }> = {
  "social-home": { title: "Bonjour, Franck !", subtitle: "Le campus vit ici. Partage, découvre et reste connecté." },
  "social-explorer": { title: "Communauté", subtitle: "Explore les départements, filières et niveaux de l’IUT." },
  "social-communities": { title: "Communautés", subtitle: "Retrouve les groupes qui te ressemblent." },
  "social-live": { title: "Campus Live", subtitle: "Les temps forts de l’IUT en direct." },
  "social-orientation": { title: "Orientation & Filières", subtitle: "Trouve la formation qui correspond à ton parcours." },
  "social-messages": { title: "Le Hall", subtitle: "Tes conversations campus, au même endroit." },
  "social-profile": { title: "Profil Franck Martial", subtitle: "Étudiant MMI 2 • IUT de Douala" },
  "social-events": { title: "Événements & Agenda", subtitle: "Ne rate rien de la vie étudiante." },
};

const SOCIAL_PEOPLE = {
  sarah: "/src/assets/images/sarah.jpg",
  theo: "/src/assets/images/theo.jpg",
  ines: "/src/assets/images/ines.jpg",
  junior: "/src/assets/images/junior.jpg",
};

const COMMERCE_POSTS = [
  {
    id: "coffee",
    author: "Sarah N.",
    role: "MMI 2 • Café étudiant",
    avatar: SOCIAL_PEOPLE.sarah,
    image: "/src/assets/images/coffee.jpg",
    text: "Pause café avant le cours ? Notre café glacé maison est prêt à partir de 500 FCFA, près de l’amphi B.",
    tag: "Café & gourmandise",
    likes: 86,
  },
  {
    id: "fashion",
    author: "Junior K.",
    role: "TECO 2 • Style Campus",
    avatar: SOCIAL_PEOPLE.junior,
    image: "/src/assets/images/fashion.jpg",
    text: "Nouvelle collection universitaire : t-shirts, casquettes et sacs personnalisés pour les groupes de filière.",
    tag: "Mode étudiant",
    likes: 124,
  },
  {
    id: "snacks",
    author: "Inès M.",
    role: "GESTION 1 • Inès Snacks",
    avatar: SOCIAL_PEOPLE.ines,
    image: "/src/assets/images/snacks.jpg",
    text: "Box déjeuner du midi : sandwich, jus frais et fruit. Commandes avant 11h pour être livré au hall.",
    tag: "Restauration",
    likes: 97,
  },
  {
    id: "tech",
    author: "Théo B.",
    role: "INFO 2 • Campus Tech",
    avatar: SOCIAL_PEOPLE.theo,
    image: "/src/assets/images/tech.jpg",
    text: "Accessoires étudiant disponibles : chargeurs, clés USB, écouteurs et dépannage rapide de téléphone.",
    tag: "Tech & accessoires",
    likes: 153,
  },
];

function Story({ label, image, create = false }: { label: string; image?: string; create?: boolean }) {
  return (
    <button type="button" className="flex flex-col items-center gap-1.5 shrink-0">
      <span className={`w-16 h-16 rounded-full p-[3px] ${create ? "bg-peach" : "bg-accent"}`}>
        <span className="w-full h-full rounded-full bg-white p-[2px] flex items-center justify-center overflow-hidden">
          {image ? (
            <SafeImage src={image} alt="" className="w-full h-full rounded-full object-cover" fallbackIcon="person" />
          ) : (
            <span className="material-symbols-outlined text-primary text-[28px]">{create ? "add" : "person"}</span>
          )}
        </span>
      </span>
      <span className="text-label-sm text-primary font-title max-w-16 truncate">{label}</span>
    </button>
  );
}

function TabBar({
  tabs,
  active,
  onChange,
}: {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
}) {
  return (
    <div className="flex gap-2 border-b border-outline-variant">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`px-4 py-3 font-title text-label-lg border-b-2 -mb-px ${active === tab ? "border-accent text-primary" : "border-transparent text-on-surface-variant"}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function CommercePost({
  post,
}: {
  post: (typeof COMMERCE_POSTS)[number];
}) {
  const [liked, setLiked] = useState(false);
  return (
    <article className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
      <header className="p-4 flex items-center gap-3">
        <SafeImage src={post.avatar} alt={post.author} className="w-11 h-11 rounded-full object-cover" fallbackIcon="person" />
        <div className="flex-1 min-w-0">
          <p className="font-title text-label-lg text-primary">{post.author} <span className="text-accent">✓</span></p>
          <p className="text-body-sm text-on-surface-variant truncate">{post.role} • Aujourd’hui</p>
        </div>
        <span className="rounded-full bg-peach/55 px-3 py-1 text-label-sm text-primary font-title">{post.tag}</span>
      </header>
      <p className="px-4 pb-3 text-body-md text-on-surface">{post.text}</p>
      <SafeImage src={post.image} alt={post.tag} className="w-full h-[300px] object-cover" fallbackIcon="storefront" />
      <footer className="p-4 flex items-center gap-5">
        <button type="button" onClick={() => setLiked((value) => !value)} className={`flex items-center gap-1.5 font-title ${liked ? "text-accent" : "text-primary"}`}>
          <span className="material-symbols-outlined" style={liked ? { fontVariationSettings: "'FILL' 1" } : undefined}>favorite</span>
          {post.likes + (liked ? 1 : 0)}
        </button>
        <button type="button" className="flex items-center gap-1.5 text-primary font-title">
          <span className="material-symbols-outlined">chat_bubble</span>Commander
        </button>
        <button type="button" className="ml-auto material-symbols-outlined text-primary">bookmark</button>
      </footer>
    </article>
  );
}

function HomeScreen({ onNavigate, session }: { onNavigate: (route: RouteId) => void; session: AuthSession }) {
  const [liked, setLiked] = useState(false);
  const [composer, setComposer] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [humorOpen, setHumorOpen] = useState(false);
  const [selectedSticker, setSelectedSticker] = useState("");
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  const [publishedPosts, setPublishedPosts] = useState<{ id: number; text: string; photo?: string; sticker?: string }[]>([]);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const stickers = ["😂", "🔥", "✨", "🤝", "🎓", "💡", "🚀", "👏"];

  const publish = () => {
    const text = composer.trim();
    if (!text && !photoPreview && !selectedSticker) return;
    setPublishedPosts((items) => [{ id: Date.now(), text, photo: photoPreview || undefined, sticker: selectedSticker || undefined }, ...items]);
    setComposer("");
    setPhotoPreview("");
    setSelectedSticker("");
    setHumorOpen(false);
  };

  const submitComment = () => {
    const text = commentText.trim();
    if (!text) return;
    setComments((items) => [...items, text]);
    setCommentText("");
  };

  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
        <div className="flex gap-3">
          <SafeImage src={ORIA_IMAGES.avatarTchamba} alt="Franck Martial" className="w-11 h-11 rounded-full object-cover" fallbackIcon="person" />
          <div className="flex-1">
            <p className="font-title text-label-lg text-primary">Salut {session.name.split(" ")[0]} !</p>
            <p className="text-body-sm text-on-surface-variant">{session.miniEntreprise || `${session.department || "TCO"} • ${session.filiere || "MMI"} • ${session.niveau || "Niveau 2"}`}</p>
            <textarea
              value={composer}
              onChange={(event) => setComposer(event.target.value)}
              placeholder="Quoi de neuf aujourd’hui ?"
              className="mt-2 w-full min-h-12 resize-none bg-[#F9F5F0] rounded-xl px-4 py-3 outline-none text-body-md"
            />
          </div>
        </div>
        {photoPreview && <SafeImage src={photoPreview} alt="Aperçu de la photo" className="mt-3 w-full max-h-72 object-cover rounded-xl" fallbackIcon="photo" />}
        {humorOpen && (
          <div className="mt-3 flex flex-wrap gap-2 rounded-xl bg-peach/30 p-3">
            {stickers.map((sticker) => (
              <button key={sticker} type="button" onClick={() => setSelectedSticker(sticker)} className={`w-10 h-10 rounded-full text-xl ${selectedSticker === sticker ? "bg-accent" : "bg-white"}`}>{sticker}</button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2 mt-3 pl-14">
          <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setPhotoPreview(URL.createObjectURL(file));
          }} />
          <button type="button" onClick={() => photoInputRef.current?.click()} className="flex items-center gap-1.5 rounded-full border border-outline-variant px-3 py-2 text-label-sm font-title text-primary hover:bg-peach/35">
            <span className="material-symbols-outlined text-[18px]">image</span>Photo
          </button>
          <button type="button" onClick={() => setHumorOpen((value) => !value)} className="flex items-center gap-1.5 rounded-full border border-outline-variant px-3 py-2 text-label-sm font-title text-primary hover:bg-peach/35">
            <span className="material-symbols-outlined text-[18px]">sentiment_satisfied</span>Humour
          </button>
          <button type="button" className="flex items-center gap-1.5 rounded-full border border-outline-variant px-3 py-2 text-label-sm font-title text-primary hover:bg-peach/35">
            <span className="material-symbols-outlined text-[18px]">volunteer_activism</span>Entraide
          </button>
          <button type="button" onClick={publish} disabled={!composer.trim() && !photoPreview && !selectedSticker} className="ml-auto rounded-full bg-accent text-on-accent px-5 py-2 font-title text-label-lg disabled:opacity-40">
            Publier
          </button>
        </div>
      </section>

      <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
        <div className="flex gap-4 overflow-x-auto pb-1">
          <Story label="Créer" create />
          <Story label="Sarah" image={ORIA_IMAGES.mockupStorySarah} />
          <Story label="MMI2" image={ORIA_IMAGES.mockupStoryMmi} />
          <Story label="Théo" image={ORIA_IMAGES.mockupStoryTheo} />
          <Story label="Inès" image={ORIA_IMAGES.mockupStoryInes} />
        </div>
      </section>

      {publishedPosts.map((post) => (
        <article key={post.id} className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
          <p className="font-title text-label-lg text-primary">{session.name}</p>
          {post.text && <p className="mt-2 text-body-md text-on-surface">{post.text}</p>}
          {post.sticker && <span className="block mt-2 text-3xl">{post.sticker}</span>}
          {post.photo && <SafeImage src={post.photo} alt="Photo publiée" className="mt-3 w-full max-h-80 object-cover rounded-xl" fallbackIcon="photo" />}
        </article>
      ))}

      <article className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
        <header className="p-4 flex items-center gap-3">
          <SafeImage src={ORIA_IMAGES.avatarTchamba} alt="Franck Martial" className="w-11 h-11 rounded-full object-cover" fallbackIcon="person" />
          <div className="flex-1">
            <p className="font-title text-label-lg text-primary">Franck Martial <span className="text-accent">✓</span></p>
            <p className="text-body-sm text-on-surface-variant">IUT • MMI • Niveau 2 • Bâtiment D • Il y a 18 min</p>
          </div>
          <span className="rounded-full bg-primary text-on-primary px-3 py-1 text-label-sm font-title">[TCO]</span>
        </header>
        <p className="px-4 pb-3 text-body-md text-on-surface">Une belle journée d’équipe sur le campus. On a finalisé notre projet de création digitale !</p>
        <div className="flex gap-2 px-4 pb-3">
          <span className="rounded-full bg-peach/50 px-3 py-1 text-label-sm text-primary">#VieDeCampus</span>
          <span className="rounded-full bg-primary/5 px-3 py-1 text-label-sm text-primary">📍 Amphi A</span>
        </div>
        <SafeImage src={ORIA_IMAGES.mockupCampus} alt="Étudiants sur le campus" className="w-full h-[220px] object-cover" fallbackIcon="photo" />
        <footer className="p-4 flex items-center gap-5">
          <button type="button" onClick={(event) => { event.stopPropagation(); setLiked((value) => !value); }} className={`flex items-center gap-1.5 font-title ${liked ? "text-accent" : "text-primary"}`}>
            <span className="material-symbols-outlined" style={liked ? { fontVariationSettings: "'FILL' 1" } : undefined}>favorite</span>
            {liked ? "249" : "248"}
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setCommentsOpen((value) => !value); }} className="flex items-center gap-1.5 text-primary font-title"><span className="material-symbols-outlined">chat_bubble</span>{32 + comments.length}</button>
          <button type="button" onClick={() => onNavigate("social-messages")} className="ml-auto material-symbols-outlined text-primary">bookmark</button>
        </footer>
        {commentsOpen && (
          <div className="px-4 pb-4 flex flex-col gap-2">
            {comments.map((comment, index) => <p key={`${comment}-${index}`} className="rounded-xl bg-peach/30 px-3 py-2 text-body-sm text-primary">{comment}</p>)}
            <div className="flex gap-2">
              <input value={commentText} onChange={(event) => setCommentText(event.target.value)} onClick={(event) => event.stopPropagation()} placeholder="Écrire un commentaire..." className="flex-1 rounded-full border border-outline-variant px-4 py-2 outline-none" />
              <button type="button" onClick={(event) => { event.stopPropagation(); submitComment(); }} className="rounded-full bg-accent text-on-accent px-4 py-2 font-title text-label-sm">Envoyer</button>
            </div>
          </div>
        )}
      </article>

      <div className="flex items-center gap-3 py-1">
        <span className="h-px flex-1 bg-outline-variant" />
        <span className="text-label-sm uppercase tracking-[0.12em] text-on-surface-variant font-title">Petits commerces étudiants</span>
        <span className="h-px flex-1 bg-outline-variant" />
      </div>

      {COMMERCE_POSTS.map((post) => <CommercePost key={post.id} post={post} />)}
    </div>
  );
}

function ExplorerScreen({ session }: { session: AuthSession }) {
  const [departmentCode, setDepartmentCode] = useState("");
  const [filiere, setFiliere] = useState("");
  const [level, setLevel] = useState("");
  const [statusText, setStatusText] = useState("");
  const [statuses, setStatuses] = useState<{ community: string; text: string; department: string }[]>([]);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [innovationOpen, setInnovationOpen] = useState("");
  const [capsuleText, setCapsuleText] = useState("");
  const [capsuleSaved, setCapsuleSaved] = useState(false);
  const [studyDays, setStudyDays] = useState(0);
  const [vote, setVote] = useState("");
  const department = IUT_DEPARTMENTS.find((item) => item.code === departmentCode);
  const isMember = session.department === departmentCode;
  const communityName = level ? `${filiere} • ${level}` : filiere || departmentCode;

  const publish = () => {
    if (!isMember || !statusText.trim()) return;
    setStatuses((items) => [{ community: communityName, text: statusText.trim(), department: departmentCode }, ...items]);
    setStatusText("");
  };

  if (department) {
    return (
      <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
        <button type="button" onClick={() => { setDepartmentCode(""); setFiliere(""); setLevel(""); }} className="w-fit flex items-center gap-2 text-primary font-title">
          <span className="material-symbols-outlined">arrow_back</span> Tous les départements
        </button>
        <section className="bg-primary text-on-primary rounded-2xl p-5">
          <span className="text-label-sm text-peach">Département</span>
          <h2 className="font-headline text-headline-lg">{department.code}</h2>
          <p className="text-body-md text-on-primary/75">{department.nom}</p>
          <span className={`inline-block mt-3 rounded-full px-3 py-1 text-label-sm font-title ${isMember ? "bg-accent text-on-accent" : "bg-white/15"}`}>
            {isMember ? "Membre — publication autorisée" : "Externe — consultation uniquement"}
          </span>
        </section>
        {!filiere ? (
          <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {department.filieres.map((item) => (
              <button key={item} type="button" onClick={() => setFiliere(item)} className="bg-white border border-outline-variant rounded-2xl p-5 text-left hover:border-accent">
                <SafeImage src={department.logo || ""} alt={`Logo ${item}`} className="w-12 h-12 object-contain rounded-xl bg-white p-1 mb-3" fallbackIcon="school" fallbackLabel={item} />
                <span className="font-headline text-title-md text-primary">{item}</span>
                <span className="block text-body-sm text-on-surface-variant mt-1">Groupe de filière</span>
              </button>
            ))}
          </section>
        ) : !level ? (
          <section>
            <button type="button" onClick={() => setFiliere("")} className="text-label-sm text-accent font-title mb-3">← Changer de filière</button>
            <div className="grid grid-cols-3 gap-3">
              {(["Niveau 1", "Niveau 2", "Niveau 3"] as const).map((item) => (
                <button key={item} type="button" onClick={() => setLevel(item)} className="bg-white border border-outline-variant rounded-2xl p-4 text-center hover:border-accent">
                  <span className="font-title text-label-lg text-primary">{filiere} {item.replace("Niveau ", "")}</span>
                  <span className="block text-body-sm text-on-surface-variant mt-1">{item}</span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="flex flex-col gap-4">
            <button type="button" onClick={() => setLevel("")} className="text-label-sm text-accent font-title text-left">← {filiere}</button>
            {isMember ? (
              <div className="bg-white border border-outline-variant rounded-2xl p-4">
                <h2 className="font-headline text-title-md text-primary mb-3">Statut {communityName}</h2>
                <textarea value={statusText} onChange={(event) => setStatusText(event.target.value)} placeholder="Une info flash pour ta communauté..." className="w-full min-h-20 rounded-xl bg-[#F9F5F0] px-4 py-3 outline-none" />
                <button type="button" onClick={publish} disabled={!statusText.trim()} className="ml-auto mt-3 block rounded-full bg-accent text-on-accent px-5 py-2 font-title disabled:opacity-40">Publier le statut</button>
              </div>
            ) : (
              <div className="bg-peach/40 border border-peach rounded-2xl p-4 text-primary"><strong>Accès externe.</strong> Tu peux consulter et envoyer une demande d’amitié.</div>
            )}
          </section>
        )}
        <section className="bg-white border border-outline-variant rounded-2xl p-4">
          <h2 className="font-headline text-title-md text-primary mb-3">Statuts agrégés {filiere || department.code}</h2>
          {statuses.filter((item) => item.department === departmentCode).length === 0 ? (
            <p className="text-body-sm text-on-surface-variant">Les statuts des sous-groupes remonteront automatiquement ici.</p>
          ) : statuses.filter((item) => item.department === departmentCode).map((item, index) => (
            <article key={`${item.community}-${index}`} className="border-b last:border-0 border-outline-variant py-3">
              <span className="text-label-sm text-accent font-title">{item.community}</span>
              <p className="text-body-md text-primary mt-1">{item.text}</p>
            </article>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <section className="bg-peach/40 border border-peach rounded-2xl p-5">
        <h2 className="font-headline text-headline-lg text-primary">Communauté IUT</h2>
        <p className="text-body-md text-on-surface-variant mt-1">Département → Groupe de filière → Niveau d’étude.</p>
      </section>
      <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {IUT_DEPARTMENTS.map((item) => (
          <button key={item.code} type="button" onClick={() => setDepartmentCode(item.code)} className="relative min-h-36 rounded-2xl overflow-hidden bg-primary p-4 text-left text-on-primary hover:opacity-95">
            <SafeImage src={item.logo || ""} alt={`Logo ${item.code}`} className="w-16 h-16 object-contain mb-3 rounded-xl bg-white p-2" fallbackIcon="groups" fallbackLabel={item.code} />
            <span className="font-headline text-headline-md">{item.code}</span>
            <span className="block text-body-sm text-on-primary/75 mt-1">{item.nom}</span>
            <span className="absolute right-3 bottom-3 material-symbols-outlined">chevron_right</span>
          </button>
        ))}
      </section>
      <section className="bg-white border border-outline-variant rounded-2xl p-4">
        <div className="flex items-center justify-between gap-3">
          <div><h2 className="font-headline text-headline-md text-primary">À propos de l’IUT</h2><p className="text-body-sm text-on-surface-variant">Direction, gouvernance et benchmark institutionnel.</p></div>
          <button type="button" onClick={() => setAboutOpen((value) => !value)} className="rounded-full bg-accent text-on-accent px-4 py-2 font-title text-label-sm">À propos</button>
        </div>
        {aboutOpen && (
          <div className="mt-4 grid sm:grid-cols-[120px_1fr] gap-4">
            <SafeImage src="" alt="Photo officielle du Pr Jacques Étamé" className="w-full h-32 rounded-xl object-cover" fallbackIcon="account_circle" fallbackLabel="Photo officielle à fournir" />
            <div>
              <h3 className="font-headline text-title-md text-primary">Pr Jacques Étamé</h3>
              <p className="text-body-sm text-on-surface-variant">Directeur de l’IUT de Douala.</p>
              <p className="text-body-sm text-on-surface-variant mt-2">Spécialité officielle : à confirmer dans la documentation institutionnelle.</p>
              <p className="text-body-sm text-on-surface mt-2">Benchmark : gouvernance académique, innovation pédagogique, insertion professionnelle et rayonnement du campus.</p>
            </div>
          </div>
        )}
      </section>
      <section className="bg-white border border-outline-variant rounded-2xl p-4">
        <h2 className="font-headline text-headline-md text-primary mb-3">Innovations Explorer</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["capsule", "Capsule temporelle", "hourglass_empty"],
            ["suivi", "Suivi & entraide", "monitoring"],
            ["lockers", "Casiers partagés", "inventory_2"],
            ["panneau", "Panneau & votes", "how_to_vote"],
          ].map(([id, label, icon]) => (
            <button key={id} type="button" onClick={() => setInnovationOpen(innovationOpen === id ? "" : id)} className="rounded-xl bg-peach/30 p-4 text-left">
              <span className="material-symbols-outlined text-primary">{icon}</span><span className="block font-title text-label-lg text-primary mt-2">{label}</span>
            </button>
          ))}
        </div>
        {innovationOpen === "capsule" && (
          <div className="mt-4 flex flex-col gap-2">
            <textarea value={capsuleText} onChange={(event) => setCapsuleText(event.target.value)} placeholder="Un souvenir à ouvrir plus tard..." className="min-h-24 rounded-xl border border-outline-variant px-4 py-3" />
            <button type="button" onClick={() => setCapsuleSaved(true)} disabled={!capsuleText.trim()} className="w-fit rounded-full bg-accent text-on-accent px-4 py-2 font-title text-label-sm disabled:opacity-40">{capsuleSaved ? "Capsule enregistrée" : "Déposer la capsule"}</button>
          </div>
        )}
        {innovationOpen === "suivi" && (
          <div className="mt-4 flex items-center justify-between rounded-xl bg-peach/30 p-4">
            <div><p className="font-title text-primary">Régularité d’étude</p><p className="text-body-sm text-on-surface-variant">{studyDays} jour(s) consécutifs</p></div>
            <button type="button" onClick={() => setStudyDays((value) => value + 1)} className="rounded-full bg-accent text-on-accent px-4 py-2 font-title text-label-sm">Ajouter un jour</button>
          </div>
        )}
        {innovationOpen === "lockers" && (
          <label className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-secondary p-4 cursor-pointer text-primary font-title">
            <span className="material-symbols-outlined">upload_file</span>Ajouter un document partagé
            <input type="file" className="hidden" />
          </label>
        )}
        {innovationOpen === "panneau" && (
          <div className="mt-4">
            <p className="font-title text-primary mb-2">Vote : quel événement organiser ?</p>
            <div className="flex gap-2">
              {["Hackathon", "Forum métiers", "Soirée talents"].map((item) => <button key={item} type="button" onClick={() => setVote(item)} className={`rounded-full px-4 py-2 text-label-sm font-title ${vote === item ? "bg-primary text-on-primary" : "border border-outline-variant text-primary"}`}>{item}</button>)}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function CommunitiesScreen({ session }: { session: AuthSession }) {
  const [tab, setTab] = useState("Mes commu");
  const [joined, setJoined] = useState<Record<string, boolean>>({});
  const [community, setCommunity] = useState("MMI Family");
  const [postText, setPostText] = useState("");
  const [media, setMedia] = useState<{ url: string; type: string } | null>(null);
  const [publishedPosts, setPublishedPosts] = useState<{ community: string; text: string; media?: { url: string; type: string } }[]>([]);
  const groups = ["IUT Douala", "MMI Family", "TECO Officiel", "Génie Électrique"];
  const canPublish = community === "IUT Douala" || ((community === "MMI Family" || community === "TECO Officiel") && session.department === "TCO");

  const publishCommunityPost = () => {
    if (!canPublish) return;
    const text = postText.trim();
    if (!text && !media) return;
    setPublishedPosts((posts) => [{ community, text, media: media || undefined }, ...posts]);
    setPostText("");
    setMedia(null);
  };

  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <TabBar tabs={["Mes commu", "Populaires"]} active={tab} onChange={setTab} />
      <section className="relative h-44 rounded-2xl overflow-hidden">
        <SafeImage src={ORIA_IMAGES.mockupCommunity} alt="IUT Douala" className="w-full h-full object-cover" fallbackIcon="groups" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 to-primary/15 p-5 flex flex-col justify-end text-on-primary">
          <h2 className="font-headline text-headline-lg">IUT Douala</h2>
          <p className="text-body-md text-on-primary/75">Unis pour un meilleur avenir.</p>
          <button type="button" className="mt-3 w-fit rounded-full bg-accent text-on-accent px-4 py-2 font-title">Rejoindre la communauté</button>
        </div>
      </section>
      <section className="bg-white border border-outline-variant rounded-2xl p-4">
        <h2 className="font-headline text-headline-md text-primary mb-3">Groupes d’étude</h2>
        {groups.map((group, index) => (
          <div key={group} className="flex items-center gap-3 py-3 border-b last:border-0 border-outline-variant">
            <span className="w-11 h-11 rounded-xl bg-peach/45 text-primary flex items-center justify-center material-symbols-outlined">{["groups", "palette", "campaign", "bolt"][index]}</span>
            <span className="flex-1"><span className="font-title text-label-lg text-primary block">{group}</span><span className="text-body-sm text-on-surface-variant">{[340, 214, 180, 128][index]} membres</span></span>
            <button type="button" onClick={() => setJoined((prev) => ({ ...prev, [group]: !prev[group] }))} className={`rounded-full px-4 py-2 font-title text-label-sm ${joined[group] ? "bg-peach/45 text-primary" : "bg-accent text-on-accent"}`}>
              {joined[group] ? "Rejoint" : "Rejoindre"}
            </button>
          </div>
        ))}
      </section>
      <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <SafeImage src={ORIA_IMAGES.avatarTchamba} alt="Franck Martial" className="w-10 h-10 rounded-full object-cover" fallbackIcon="person" />
          <div>
            <h2 className="font-headline text-title-md text-primary">Publier dans une communauté</h2>
            <p className="text-body-sm text-on-surface-variant">Annonce, photo ou vidéo pour ta filière.</p>
          </div>
        </div>
        <select
          value={community}
          onChange={(event) => setCommunity(event.target.value)}
          aria-label="Communauté ou filière"
          className="w-full rounded-xl border border-outline-variant bg-[#F9F5F0] px-3 py-2.5 text-body-md text-primary mb-3"
        >
          {groups.map((group) => <option key={group}>{group}</option>)}
          <option>INFO 2 • Filière</option>
          <option>GESTION 1 • Filière</option>
        </select>
        <textarea
          value={postText}
          onChange={(event) => setPostText(event.target.value)}
          placeholder="Partage une annonce, une actualité ou une question..."
          className="w-full min-h-24 resize-none rounded-xl bg-[#F9F5F0] px-4 py-3 outline-none text-body-md"
        />
        {media && (
          <div className="mt-3 rounded-xl overflow-hidden border border-outline-variant">
            {media.type.startsWith("video") ? (
              <video src={media.url} controls className="w-full max-h-72 object-cover" />
            ) : (
              <SafeImage src={media.url} alt="Aperçu du média" className="w-full max-h-72 object-cover" fallbackIcon="photo" />
            )}
          </div>
        )}
        <div className="flex items-center gap-2 mt-3">
          <label className="flex items-center gap-1.5 rounded-full border border-outline-variant px-3 py-2 text-label-sm font-title text-primary cursor-pointer hover:bg-peach/35">
            <span className="material-symbols-outlined text-[18px]">add_photo_alternate</span>
            Photo / vidéo
            <input
              type="file"
              accept="image/*,video/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setMedia({ url: URL.createObjectURL(file), type: file.type });
              }}
            />
          </label>
          {!canPublish && <p className="text-body-sm text-error mb-3">Accès externe : consultation uniquement. Envoie une demande d’amitié pour participer.</p>}
          <button
            type="button"
            onClick={publishCommunityPost}
            disabled={!canPublish || (!postText.trim() && !media)}
            className="ml-auto rounded-full bg-accent text-on-accent px-5 py-2 font-title text-label-lg disabled:opacity-40"
          >
            Publier
          </button>
        </div>
      </section>

      {publishedPosts.map((post, index) => (
        <article key={`${post.community}-${index}`} className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-10 rounded-xl bg-peach/55 text-primary flex items-center justify-center material-symbols-outlined">groups</span>
            <div>
              <p className="font-title text-label-lg text-primary">{post.community}</p>
              <p className="text-body-sm text-on-surface-variant">Franck Martial • À l'instant</p>
            </div>
          </div>
          {post.text && <p className="text-body-md text-on-surface mb-3">{post.text}</p>}
          {post.media && (post.media.type.startsWith("video") ? (
            <video src={post.media.url} controls className="w-full max-h-80 rounded-xl object-cover" />
          ) : (
            <SafeImage src={post.media.url} alt="Publication communauté" className="w-full max-h-80 rounded-xl object-cover" fallbackIcon="photo" />
          ))}
        </article>
      ))}

    </div>
  );
}

function LiveScreen({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <section className="relative h-48 rounded-2xl overflow-hidden">
        <SafeImage src={ORIA_IMAGES.mockupLive} alt="Conférence IUT" className="w-full h-full object-cover" fallbackIcon="sensors" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-primary/35" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="rounded-full bg-error text-on-error px-3 py-1.5 font-title text-label-sm">● LIVE</span>
          <span className="rounded-full bg-primary/75 text-on-primary px-3 py-1.5 font-title text-label-sm">👁 12.5k</span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 text-on-primary">
          <h2 className="font-headline text-headline-lg">Conférence à l’IUT</h2>
          <p className="text-body-md text-on-primary/75">L’innovation au service du campus.</p>
          <button type="button" onClick={() => onNavigate("reels")} className="mt-4 rounded-full bg-accent text-on-accent px-5 py-2.5 font-title">Ouvrir le live complet</button>
        </div>
      </section>
      <section className="bg-white border border-outline-variant rounded-2xl p-4">
        <h2 className="font-headline text-headline-md text-primary mb-3">Événements récents</h2>
        {["Forum des métiers", "Hackathon IUT", "Soirée des talents"].map((event, index) => (
          <button key={event} type="button" onClick={() => onNavigate("social-events")} className="w-full flex items-center gap-3 py-3 border-b last:border-0 border-outline-variant text-left">
            <span className="w-12 h-12 rounded-xl bg-peach/45 text-primary flex items-center justify-center font-title">{27 - index * 3}</span>
            <span className="flex-1"><span className="font-title text-label-lg text-primary block">{event}</span><span className="text-body-sm text-on-surface-variant">Replay disponible</span></span>
            <span className="material-symbols-outlined text-accent">play_circle</span>
          </button>
        ))}
      </section>
    </div>
  );
}

function OrientationScreen({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  const departments = ["CGE", "Génie Élec", "Génie Méca", "MMI", "TECO", "INFO", "GESTION", "GLT", "GCF", "GIM", "QHSE", "Génie Civil", "Tourisme"];
  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <section className="relative overflow-hidden rounded-2xl bg-peach/55 border border-peach p-5 min-h-44">
        <div className="relative z-10 max-w-[63%]">
          <h2 className="font-headline text-headline-md text-primary">Quelle filière vous correspond ?</h2>
          <p className="text-body-sm text-on-surface-variant mt-1">Répondez à 4 questions simples.</p>
          <button type="button" onClick={() => onNavigate("portail")} className="mt-3 rounded-full bg-accent text-on-accent px-4 py-2 font-title text-label-sm">Faire le test</button>
        </div>
        <SafeImage src={ORIA_IMAGES.mockupOrientation} alt="Étudiante en orientation" className="absolute right-0 bottom-0 w-[42%] h-full object-cover" fallbackIcon="person" />
      </section>
      <section>
        <h2 className="font-headline text-headline-md text-primary mb-3">13 départements</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {departments.map((department, index) => (
            <button key={department} type="button" onClick={() => onNavigate("portail")} className="rounded-2xl bg-white border border-outline-variant p-4 text-center hover:border-accent">
              <span className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center material-symbols-outlined text-primary ${index % 2 ? "bg-peach/55" : "bg-primary/10"}`}>{["account_balance", "bolt", "settings", "palette", "campaign", "code", "payments", "local_shipping", "trending_up", "precision_manufacturing", "verified_user", "foundation", "hotel"][index]}</span>
              <span className="font-title text-label-lg text-primary block mt-2">{department}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="bg-white border border-outline-variant rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-headline text-headline-md text-primary">Filières populaires</h2>
          <button type="button" onClick={() => onNavigate("portail")} className="text-label-sm text-accent font-title">Voir tout</button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["MMI", "TECO", "INFO", "GESTION"].map((field, index) => (
            <button key={field} type="button" onClick={() => onNavigate("portail")} className="rounded-xl bg-peach/30 p-3 text-left">
              <span className={`w-9 h-9 rounded-lg flex items-center justify-center material-symbols-outlined text-primary ${index % 2 ? "bg-white" : "bg-primary/10"}`}>{["palette", "campaign", "code", "payments"][index]}</span>
              <span className="font-title text-label-lg text-primary block mt-2">{field}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function MessagesScreen({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  const chats = [
    ["Sarah", "On se voit à 14h ?", "09:42", "3", SOCIAL_PEOPLE.sarah],
    ["MMI Family", "Nouvelle fiche partagée", "09:12", "7", ORIA_IMAGES.campusLab],
    ["TECO Officiel", "Réunion demain", "Hier", "1", ORIA_IMAGES.campusLibrary],
    ["Théo", "J’ai envoyé le lien", "Hier", "", SOCIAL_PEOPLE.theo],
  ];
  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6">
      <label className="flex items-center gap-2 rounded-full bg-white border border-outline-variant px-4 py-3">
        <span className="material-symbols-outlined text-on-surface-variant">search</span>
        <input type="search" placeholder="Rechercher une conversation..." className="w-full outline-none bg-transparent" />
      </label>
      <section className="mt-5 bg-white border border-outline-variant rounded-2xl overflow-hidden">
        {chats.map(([name, message, time, unread, image], index) => (
          <button key={name} type="button" onClick={() => onNavigate("messagerie")} className="w-full flex items-center gap-3 p-4 border-b last:border-0 border-outline-variant text-left">
            <span className="relative w-12 h-12 rounded-full bg-peach/55 flex items-center justify-center text-primary font-title overflow-visible">
              <SafeImage src={image} alt={name} className="w-12 h-12 rounded-full object-cover" fallbackIcon="person" />
              <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${index === 0 ? "bg-success" : "bg-outline"}`} />
            </span>
            <span className="flex-1 min-w-0"><span className="font-title text-label-lg text-primary block">{name}</span><span className="text-body-sm text-on-surface-variant block truncate">{message}</span></span>
            <span className="text-label-sm text-on-surface-variant text-right">{time}{unread && <span className="block mt-1 ml-auto w-5 h-5 rounded-full bg-accent text-on-accent flex items-center justify-center">{unread}</span>}</span>
          </button>
        ))}
      </section>
    </div>
  );
}

function ProfileScreen({
  session,
  onLogout,
  onSwitchAccount,
}: {
  session: AuthSession;
  onLogout: (mode: "login" | "register") => void;
  onSwitchAccount: (session: AuthSession) => void;
}) {
  const [tab, setTab] = useState("Publications");
  const [profilePhoto, setProfilePhoto] = useState("");
  const profileInputRef = useRef<HTMLInputElement | null>(null);
  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <section className="bg-white border border-outline-variant rounded-2xl overflow-hidden">
        <SafeImage src={ORIA_IMAGES.mockupProfile} alt="Campus" className="w-full h-32 object-cover" fallbackIcon="photo" />
        <div className="p-5">
          <div className="flex items-end gap-4 -mt-14">
            <SafeImage src={profilePhoto || ORIA_IMAGES.mockupProfileAvatar} alt={session.name} className="w-24 h-24 rounded-full object-cover border-4 border-white" fallbackIcon="person" />
            <input ref={profileInputRef} type="file" accept="image/*" className="hidden" onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setProfilePhoto(URL.createObjectURL(file));
            }} />
            <button type="button" onClick={() => profileInputRef.current?.click()} className="ml-auto rounded-full border border-outline-variant px-4 py-2 font-title text-label-lg text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              Modifier la photo
            </button>
          </div>
          {session.miniEntreprise && (
            <h2 className="font-headline text-headline-lg text-primary mt-3">{session.miniEntreprise}</h2>
          )}
          <h2 className={`${session.miniEntreprise ? "text-title-md" : "font-headline text-headline-lg"} text-primary ${session.miniEntreprise ? "mt-1" : "mt-3"}`}>
            {session.name} <span className="text-accent">✓</span>
          </h2>
          <p className="text-body-md text-on-surface-variant">Étudiant MMI • Passionné de création digitale et de technologies.</p>
          <div className="flex gap-6 mt-4">
            {[["126", "Publications"], ["5.2k", "Abonnés"], ["384", "Abonnements"]].map(([value, label]) => <span key={label}><strong className="font-headline text-title-md text-primary">{value}</strong><span className="text-body-sm text-on-surface-variant ml-1">{label}</span></span>)}
          </div>
        </div>
      </section>
      <div className="flex justify-end">
        <ProfileSettings session={session} onLogout={onLogout} onSwitchAccount={onSwitchAccount} />
      </div>
      <ProfileModules />
      <section className="bg-white border border-outline-variant rounded-2xl p-4">
        <h2 className="font-headline text-headline-md text-primary mb-3">Mes badges</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["Actif", "Collaborateur", "Innovateur", "Champion"].map((badge, index) => (
            <div key={badge} className="rounded-2xl bg-peach/35 p-4 text-center"><span className="material-symbols-outlined text-accent text-[28px]">{["bolt", "handshake", "lightbulb", "emoji_events"][index]}</span><p className="font-title text-label-sm text-primary mt-1">{badge}</p></div>
          ))}
        </div>
      </section>
      <TabBar tabs={["Publications", "Médias", "Favoris"]} active={tab} onChange={setTab} />
      <div className="grid grid-cols-3 gap-2">
        {[ORIA_IMAGES.campusLife, ORIA_IMAGES.campusLab, ORIA_IMAGES.campusLibrary].map((image) => <SafeImage key={image} src={image} alt="" className="w-full aspect-square object-cover rounded-xl" fallbackIcon="photo" />)}
      </div>
    </div>
  );
}

function EventsScreen({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  const [filter, setFilter] = useState("À venir");
  return (
    <div className="max-w-[680px] mx-auto p-4 lg:p-6 flex flex-col gap-5">
      <section className="relative rounded-2xl overflow-hidden">
        <SafeImage src={ORIA_IMAGES.mockupEvent} alt="Hackathon IUT 2026" className="w-full h-48 object-cover" fallbackIcon="emoji_events" />
        <button type="button" onClick={() => onNavigate("pack-examens")} className="absolute left-5 bottom-4 rounded-full bg-accent text-on-accent px-5 py-2.5 font-title">S’inscrire</button>
      </section>
      <TabBar tabs={["À venir", "Passés", "Recommandés"]} active={filter} onChange={setFilter} />
      {[
        ["27", "DÉC", "Hackathon IUT 2026", "09:00 • Amphi A"],
        ["30", "DÉC", "Anniversaire de Sarah", "18:00 • Cafétéria"],
        ["03", "JAN", "Rencontre des filières", "10:00 • Hall principal"],
      ].map(([day, month, title, meta]) => (
        <button key={title} type="button" onClick={() => onNavigate("pack-examens")} className="w-full bg-white border border-outline-variant rounded-2xl p-4 flex items-center gap-4 text-left">
          <span className="w-16 h-16 rounded-xl bg-peach/45 text-primary flex flex-col items-center justify-center"><strong className="font-headline text-title-md">{day}</strong><span className="text-label-sm">{month}</span></span>
          <span className="flex-1"><span className="font-title text-label-lg text-primary block">{title}</span><span className="text-body-sm text-on-surface-variant">{meta}</span></span>
          <span className="material-symbols-outlined text-accent">arrow_forward</span>
        </button>
      ))}
    </div>
  );
}

export function SocialHubView({
  mode,
  activeRole,
  session,
  onNavigate,
  onOpenRoleModal,
  onLogout,
  onSwitchAccount,
}: SocialHubViewProps) {
  const meta = SCREEN_META[mode];
  const content = {
    "social-home": <HomeScreen onNavigate={onNavigate} session={session} />,
    "social-explorer": <ExplorerScreen session={session} />,
    "social-communities": <CommunitiesScreen session={session} />,
    "social-live": <LiveScreen onNavigate={onNavigate} />,
    "social-orientation": <OrientationScreen onNavigate={onNavigate} />,
    "social-messages": <MessagesScreen onNavigate={onNavigate} />,
    "social-profile": <ProfileScreen session={session} onLogout={onLogout} onSwitchAccount={onSwitchAccount} />,
    "social-events": <EventsScreen onNavigate={onNavigate} />,
  }[mode];

  return (
    <WorkspaceShell
      activeRoute={mode}
      onNavigate={onNavigate}
      title={meta.title}
      subtitle={meta.subtitle}
      activeRole={activeRole}
      onOpenRoleModal={onOpenRoleModal}
    >
      {content}
    </WorkspaceShell>
  );
}
