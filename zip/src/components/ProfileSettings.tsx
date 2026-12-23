import { useEffect, useState } from "react";
import type { AuthSession } from "../views/AuthGateView";

type ThemePreference = "light" | "dark" | "system";

interface ProfileSettingsProps {
  session: AuthSession;
  onLogout: (mode: "login" | "register") => void;
  onSwitchAccount: (session: AuthSession) => void;
}

interface StoredAccount extends AuthSession {
  password: string;
}

function readAccounts(): StoredAccount[] {
  try {
    const saved = localStorage.getItem("oria_accounts");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ProfileSettings({ session, onLogout, onSwitchAccount }: ProfileSettingsProps) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("Déconnexion");
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [theme, setTheme] = useState<ThemePreference>(() => {
    const saved = localStorage.getItem("oria_theme");
    return saved === "light" || saved === "dark" || saved === "system" ? saved : "system";
  });
  const [language, setLanguage] = useState(() => localStorage.getItem("oria_language") || "fr");
  const [accounts, setAccounts] = useState<StoredAccount[]>([]);
  const [storageBytes, setStorageBytes] = useState<number | null>(null);
  const [storageCleared, setStorageCleared] = useState(false);
  const [delegateName, setDelegateName] = useState("");
  const [delegateStatus, setDelegateStatus] = useState("");
  const [delegated, setDelegated] = useState(false);

  useEffect(() => {
    if (open) setAccounts(readAccounts());
  }, [open]);

  useEffect(() => {
    if (!open || section !== "Stockage") return;
    let active = true;
    navigator.storage?.estimate().then((estimate) => {
      if (active) setStorageBytes(estimate.usage ?? null);
    }).catch(() => {
      if (active) setStorageBytes(null);
    });
    return () => {
      active = false;
    };
  }, [open, section]);

  const changeTheme = (next: ThemePreference) => {
    setTheme(next);
    localStorage.setItem("oria_theme", next);
    window.dispatchEvent(new Event("oria-theme-change"));
  };

  const changeLanguage = (next: string) => {
    setLanguage(next);
    localStorage.setItem("oria_language", next);
  };

  const clearMediaCache = () => {
    localStorage.removeItem("oria_media_cache");
    localStorage.removeItem("oria_chat_queue");
    setStorageCleared(true);
  };

  const items = ["Déconnexion", "Changement de compte", "Stockage", "Langue", "Thème", "Accès"];

  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} className="rounded-full border border-outline-variant px-4 py-2 font-title text-label-lg text-primary flex items-center gap-2">
        <span className="material-symbols-outlined text-[20px]">settings</span>
        Paramètres
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-40 w-[min(92vw,420px)] rounded-2xl border border-outline-variant bg-white shadow-xl p-4">
          <div className="flex gap-2 overflow-x-auto pb-3">
            {items.map((item) => (
              <button key={item} type="button" onClick={() => setSection(item)} className={`rounded-full px-3 py-2 text-label-sm font-title whitespace-nowrap ${section === item ? "bg-primary text-on-primary" : "bg-peach/30 text-primary"}`}>
                {item}
              </button>
            ))}
          </div>

          {section === "Déconnexion" && (
            <div className="flex flex-col gap-3">
              <p className="text-body-sm text-on-surface-variant">Fermer la session active sur cet appareil.</p>
              {!confirmLogout ? (
                <button type="button" onClick={() => setConfirmLogout(true)} className="rounded-full bg-error text-on-error px-4 py-2.5 font-title">Déconnexion</button>
              ) : (
                <div className="rounded-xl bg-error-container p-3">
                  <p className="text-body-sm text-on-error-container mb-3">Confirmer la déconnexion ?</p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => onLogout("login")} className="rounded-full bg-error text-on-error px-4 py-2 font-title text-label-sm">Oui, déconnecter</button>
                    <button type="button" onClick={() => setConfirmLogout(false)} className="rounded-full border border-outline-variant px-4 py-2 font-title text-label-sm text-primary">Annuler</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {section === "Changement de compte" && (
            <div className="flex flex-col gap-2">
              <p className="text-body-sm text-on-surface-variant">Basculez vers un compte enregistré ou ajoutez-en un nouveau.</p>
              {accounts.filter((account) => account.email !== session.email).map((account) => (
                <button key={account.email} type="button" onClick={() => onSwitchAccount(account)} className="rounded-xl border border-outline-variant p-3 text-left">
                  <strong className="block font-title text-primary">{account.name}</strong>
                  <span className="text-body-sm text-on-surface-variant">{account.email} • {account.role}</span>
                </button>
              ))}
              {accounts.every((account) => account.email === session.email) && <p className="text-body-sm text-on-surface-variant">Aucun autre compte enregistré.</p>}
              <button type="button" onClick={() => onLogout("register")} className="rounded-full bg-accent text-on-accent px-4 py-2.5 font-title">Ajouter un compte</button>
            </div>
          )}

          {section === "Stockage" && (
            <div className="flex flex-col gap-3">
              <p className="text-body-sm text-on-surface-variant">Gestion de l’espace local, du cache média et des données hors-ligne.</p>
              <div className="rounded-xl bg-peach/30 p-3">
                <strong className="font-title text-primary">{storageBytes === null ? "Estimation indisponible" : `${Math.round(storageBytes / 1024 / 1024)} Mo utilisés`}</strong>
                <p className="text-body-sm text-on-surface-variant mt-1">Données hors-ligne conservées sur cet appareil.</p>
              </div>
              <button type="button" onClick={clearMediaCache} className="rounded-full border border-outline-variant px-4 py-2.5 font-title text-primary">Nettoyer le cache média</button>
              {storageCleared && <p className="text-body-sm text-success">Cache média et file hors-ligne nettoyés.</p>}
            </div>
          )}

          {section === "Langue" && (
            <div>
              <label className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
                Langue de l’interface
                <select value={language} onChange={(event) => changeLanguage(event.target.value)} className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-4 py-3 text-primary">
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </label>
            </div>
          )}

          {section === "Thème" && (
            <div>
              <p className="text-body-sm text-on-surface-variant mb-3">Le mode système suit automatiquement les préférences de votre appareil.</p>
              <div className="grid grid-cols-3 gap-2">
                {(["light", "dark", "system"] as const).map((item) => (
                  <button key={item} type="button" onClick={() => changeTheme(item)} className={`rounded-xl px-3 py-3 font-title text-label-sm ${theme === item ? "bg-primary text-on-primary" : "border border-outline-variant text-primary"}`}>
                    {item === "light" ? "Clair" : item === "dark" ? "Sombre" : "Système"}
                  </button>
                ))}
              </div>
            </div>
          )}

          {section === "Accès" && (
            <div className="flex flex-col gap-3">
              <div className="rounded-xl bg-peach/30 p-3">
                <p className="font-title text-primary">Rôle actif : {session.role}</p>
                <p className="text-body-sm text-on-surface-variant">Droits de lecture, publication et sécurité appliqués au compte.</p>
              </div>
              <input value={delegateName} onChange={(event) => setDelegateName(event.target.value)} placeholder="Compte Community Manager" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-3 py-2.5" />
              <input value={delegateStatus} onChange={(event) => setDelegateStatus(event.target.value)} placeholder="Statut officiel" className="rounded-xl border border-outline-variant bg-[#F9F5F0] px-3 py-2.5" />
              <button type="button" onClick={() => setDelegated(delegateStatus.trim().toLowerCase() === "community management")} disabled={!delegateName.trim() || !delegateStatus.trim()} className="rounded-full bg-accent text-on-accent px-4 py-2.5 font-title disabled:opacity-40">
                Valider la délégation
              </button>
              {delegated && <p className="text-body-sm text-success">{delegateName} peut gérer les publications et statistiques.</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
