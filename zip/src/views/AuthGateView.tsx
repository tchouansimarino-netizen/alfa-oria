import { useState, type FormEvent } from "react";
import type { UserRole } from "../types/oria";
import { IUT_DEPARTMENTS } from "../data/oriaData";
import { OriaLogo } from "../components/OriaLogo";

export interface AuthSession {
  name: string;
  email: string;
  role: UserRole;
  matricule?: string;
  department?: string;
  filiere?: string;
  niveau?: "Niveau 1" | "Niveau 2" | "Niveau 3";
  miniEntreprise?: string;
}

interface AuthGateViewProps {
  onAuthenticate: (session: AuthSession) => void;
}

interface StoredAccount extends AuthSession {
  password: string;
}

const AUTH_ROLES: { role: UserRole; label: string; description: string; icon: string }[] = [
  { role: "Étudiant", label: "Étudiant IUT", description: "Accès au réseau social campus", icon: "school" },
  { role: "Futur bachelier", label: "Futur bachelier", description: "Orientation, filières et concours", icon: "explore" },
  { role: "Parent", label: "Parent", description: "Accompagnement et orientation", icon: "family_restroom" },
];

function readAccounts(): StoredAccount[] {
  try {
    const saved = localStorage.getItem("oria_accounts");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function AuthGateView({ onAuthenticate }: AuthGateViewProps) {
  const [mode, setMode] = useState<"login" | "register">(() => localStorage.getItem("oria_auth_mode") === "register" ? "register" : "login");
  const [role, setRole] = useState<UserRole>("Étudiant");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [matricule, setMatricule] = useState("");
  const [department, setDepartment] = useState("");
  const [filiere, setFiliere] = useState("");
  const [niveau, setNiveau] = useState<AuthSession["niveau"]>();
  const [miniEntreprise, setMiniEntreprise] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedMatricule = matricule.trim().toUpperCase();

    if (!normalizedEmail || !password) {
      setError("Renseigne ton adresse e-mail et ton mot de passe.");
      return;
    }
    if (role === "Étudiant" && !/^[A-Z0-9]{6,12}$/.test(normalizedMatricule)) {
      setError("Le matricule IUT doit contenir 6 à 12 lettres ou chiffres.");
      return;
    }
    if (mode === "register" && role === "Étudiant" && (!department || !filiere || !niveau)) {
      setError("Choisis ton département, ta filière et ton niveau.");
      return;
    }

    const accounts = readAccounts();
    if (mode === "register") {
      if (!name.trim()) {
        setError("Renseigne ton nom complet.");
        return;
      }
      if (accounts.some((account) => account.email === normalizedEmail)) {
        setError("Un compte existe déjà avec cette adresse.");
        return;
      }
      const account: StoredAccount = {
        name: name.trim(),
        email: normalizedEmail,
        password,
        role,
        ...(role === "Étudiant"
          ? {
              matricule: normalizedMatricule,
              department,
              filiere,
              niveau,
              miniEntreprise: miniEntreprise.trim() || undefined,
            }
          : {}),
      };
      try {
        localStorage.setItem("oria_accounts", JSON.stringify([account, ...accounts]));
      } catch {
        setError("Impossible d’enregistrer le compte sur cet appareil.");
        return;
      }
      onAuthenticate(account);
      return;
    }

    const account = accounts.find((item) => item.email === normalizedEmail && item.role === role);
    if (!account || account.password !== password) {
      setError("E-mail, mot de passe ou profil incorrect.");
      return;
    }
    if (role === "Étudiant" && account.matricule !== normalizedMatricule) {
      setError("Ce matricule ne correspond pas au compte étudiant.");
      return;
    }
    onAuthenticate(account);
  };

  return (
    <div className="min-h-screen bg-[#F9F5F0] text-on-surface flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-5xl overflow-hidden rounded-[28px] bg-white border border-outline-variant shadow-xl grid lg:grid-cols-[0.9fr_1.1fr]">
        <section className="hidden lg:flex relative bg-primary text-on-primary p-10 flex-col justify-between overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border-[44px] border-peach/20" />
          <div className="relative z-10 flex items-center gap-3">
            <OriaLogo size={48} dashedInner />
            <span>
              <span className="font-display text-[30px] font-bold block leading-none">ORIA</span>
              <span className="text-label-sm text-peach">Le campus, au quotidien</span>
            </span>
          </div>
          <div className="relative z-10">
            <p className="font-quote text-quote-lg text-peach">Un espace, deux parcours.</p>
            <h1 className="font-headline text-display-lg mt-3">Étudiants connectés.<br />Futurs étudiants orientés.</h1>
            <p className="text-body-lg text-on-primary/75 mt-4 max-w-md">
              Choisis ton profil pour accéder à l’expérience adaptée à ton parcours.
            </p>
          </div>
          <p className="relative z-10 text-body-sm text-on-primary/60">IUT de Douala • Réseau étudiant ORIA</p>
        </section>

        <section className="p-5 sm:p-8 lg:p-10">
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <OriaLogo size={38} dashedInner />
            <span className="font-display text-[26px] font-bold text-primary">ORIA</span>
          </div>

          <div className="flex rounded-full bg-[#F9F5F0] p-1 mb-7">
            {(["login", "register"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => { setMode(item); setError(""); }}
                className={`flex-1 rounded-full py-2.5 font-title text-label-lg ${mode === item ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant"}`}
              >
                {item === "login" ? "Se connecter" : "Créer un compte"}
              </button>
            ))}
          </div>

          <h2 className="font-headline text-headline-lg text-primary">
            {mode === "login" ? "Bienvenue sur ORIA" : "Rejoins ORIA"}
          </h2>
          <p className="text-body-md text-on-surface-variant mt-1 mb-5">
            {mode === "login" ? "Connecte-toi à ton espace." : "Crée ton compte selon ton parcours."}
          </p>

          <form onSubmit={submit} className="flex flex-col gap-4">
            <fieldset>
              <legend className="font-title text-label-lg text-primary mb-2">Je suis...</legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {AUTH_ROLES.map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => { setRole(item.role); setError(""); }}
                    className={`p-3 rounded-2xl border text-left ${role === item.role ? "border-accent bg-peach/35" : "border-outline-variant bg-white"}`}
                  >
                    <span className="material-symbols-outlined text-primary">{item.icon}</span>
                    <span className="font-title text-label-lg text-primary block mt-1">{item.label}</span>
                    <span className="text-body-sm text-on-surface-variant block leading-tight">{item.description}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {mode === "register" && (
              <label className="flex flex-col gap-1.5">
                <span className="font-title text-label-lg text-primary">Nom complet</span>
                <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex. Franck Martial" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3 outline-none" />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-title text-label-lg text-primary">Adresse e-mail</span>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nom@exemple.com" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3 outline-none" />
            </label>

            {role === "Étudiant" && (
              <>
                <label className="flex flex-col gap-1.5">
                  <span className="font-title text-label-lg text-primary">Matricule étudiant IUT</span>
                  <input value={matricule} onChange={(event) => setMatricule(event.target.value.toUpperCase())} placeholder="Ex. IUTMMI2401" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3 outline-none uppercase" />
                </label>
                {mode === "register" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-title text-label-lg text-primary">Département</span>
                      <select value={department} onChange={(event) => { setDepartment(event.target.value); setFiliere(""); }} className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-3 py-3">
                        <option value="">Choisir</option>
                        {IUT_DEPARTMENTS.map((item) => <option key={item.code} value={item.code}>{item.code}</option>)}
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-title text-label-lg text-primary">Filière</span>
                      <select value={filiere} disabled={!department} onChange={(event) => setFiliere(event.target.value)} className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-3 py-3 disabled:opacity-50">
                        <option value="">Choisir</option>
                        {IUT_DEPARTMENTS.find((item) => item.code === department)?.filieres.map((item) => <option key={item}>{item}</option>)}
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-title text-label-lg text-primary">Niveau</span>
                      <select value={niveau || ""} onChange={(event) => setNiveau(event.target.value as AuthSession["niveau"])} className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-3 py-3">
                        <option value="">Choisir</option>
                        <option>Niveau 1</option>
                        <option>Niveau 2</option>
                        <option>Niveau 3</option>
                      </select>
                    </label>
                  </div>
                )}
                {mode === "register" && (
                  <label className="flex flex-col gap-1.5">
                    <span className="font-title text-label-lg text-primary">Nom de votre mini-entreprise <span className="text-on-surface-variant">(facultatif)</span></span>
                    <input value={miniEntreprise} onChange={(event) => setMiniEntreprise(event.target.value)} placeholder="Ex. Studio MMI" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3 outline-none" />
                  </label>
                )}
              </>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-title text-label-lg text-primary">Mot de passe</span>
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3 outline-none" />
            </label>

            {error && <p role="alert" className="rounded-xl bg-error-container text-on-error-container px-4 py-3 text-body-sm">{error}</p>}

            <button type="submit" className="rounded-full bg-accent text-on-accent px-5 py-3 font-title text-label-lg shadow-sm">
              {mode === "login" ? "Accéder à mon espace" : "Créer mon compte"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
