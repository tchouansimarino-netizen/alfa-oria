import type { ReactNode } from "react";
import type { RouteId, UserRole } from "../types/oria";
import { ORIA_IMAGES } from "../data/oriaData";
import { OriaLogo } from "./OriaLogo";
import { SafeImage } from "./SafeImage";

interface WorkspaceShellProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  title: string;
  subtitle?: string;
  headerAction?: ReactNode;
  backRoute?: RouteId;
  activeRole: UserRole;
  onOpenRoleModal: () => void;
  children: ReactNode;
}

const PRIMARY_NAV: { id: RouteId; label: string; icon: string }[] = [
  { id: "social-home", label: "Accueil", icon: "home" },
  { id: "social-explorer", label: "Communauté", icon: "explore" },
  { id: "social-communities", label: "Communautés", icon: "groups" },
  { id: "social-live", label: "Campus Live", icon: "sensors" },
  { id: "social-orientation", label: "Orientation", icon: "school" },
  { id: "social-messages", label: "Messagerie", icon: "chat_bubble" },
  { id: "social-profile", label: "Profil", icon: "person" },
  { id: "social-events", label: "Événements", icon: "event" },
];

const UTILITY_NAV: { id: RouteId; label: string; icon: string }[] = [
  { id: "dashboard", label: "Tableau de bord", icon: "dashboard" },
  { id: "quiz", label: "Révisions", icon: "quiz" },
  { id: "quiz-ia", label: "Quiz IA & OCR", icon: "document_scanner" },
  { id: "marketplace", label: "Marketplace", icon: "storefront" },
  { id: "community-tools", label: "Community Management", icon: "monitoring" },
  { id: "admin", label: "Administration", icon: "admin_panel_settings" },
  { id: "messagerie", label: "Messagerie complète", icon: "forum" },
  { id: "paiement", label: "Paiement Quitus", icon: "payments" },
  { id: "incidents", label: "Incidents", icon: "security" },
];

const MOBILE_NAV: { id: RouteId; label: string; icon: string; publish?: boolean }[] = [
  { id: "social-home", label: "Accueil", icon: "home" },
  { id: "social-explorer", label: "Explorer", icon: "explore" },
  { id: "annuaire", label: "Équipe", icon: "groups", publish: true },
  { id: "social-messages", label: "Messages", icon: "chat_bubble" },
  { id: "social-profile", label: "Profil", icon: "person" },
];

function NavButton({
  item,
  active,
  onNavigate,
  compact = false,
}: {
  item: { id: RouteId; label: string; icon: string };
  active: boolean;
  onNavigate: (route: RouteId) => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(item.id)}
      title={compact ? item.label : undefined}
      className={`group flex items-center rounded-2xl font-title text-label-lg transition-all ${
        compact ? "w-12 h-12 justify-center" : "w-full gap-3 px-3 py-2.5"
      } ${active ? "bg-accent text-on-accent shadow-sm" : "text-primary hover:bg-peach/35"}`}
    >
      <span
        className="material-symbols-outlined text-[21px]"
        aria-hidden="true"
        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        {item.icon}
      </span>
      {!compact && <span className="truncate">{item.label}</span>}
    </button>
  );
}

function RightRail({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  return (
    <aside className="hidden lg:flex w-[280px] xl:w-[320px] shrink-0 border-l border-outline-variant/70 bg-[#FDFBF7] p-5 flex-col gap-5 sticky top-0 h-screen overflow-y-auto no-print">
      <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-headline text-title-md text-primary">Événements à venir</h2>
          <button type="button" onClick={() => onNavigate("social-events")} className="text-label-sm text-accent font-title">
            Voir tout
          </button>
        </div>
        <button type="button" onClick={() => onNavigate("social-events")} className="w-full text-left rounded-xl bg-primary p-4 text-on-primary">
          <span className="text-label-sm text-peach">27 DÉC • 09:00</span>
          <span className="font-title text-title-md block mt-1">Hackathon IUT 2026</span>
          <span className="text-body-sm text-on-primary/75">Amphi A • 248 étudiants</span>
        </button>
      </section>

      <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
        <h2 className="font-headline text-title-md text-primary mb-3">Tendances campus</h2>
        <div className="flex flex-col gap-3">
          {[
            ["#ConcoursIUT2027", "1.8k publications"],
            ["#VieEtudiante", "936 publications"],
            ["#InnovationMMI", "612 publications"],
          ].map(([tag, count], index) => (
            <button key={tag} type="button" onClick={() => onNavigate("social-explorer")} className="flex items-center gap-3 text-left">
              <span className="w-7 h-7 rounded-full bg-peach/55 text-primary font-title text-label-sm flex items-center justify-center">
                {index + 1}
              </span>
              <span>
                <span className="font-title text-label-lg text-primary block">{tag}</span>
                <span className="text-body-sm text-on-surface-variant">{count}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
        <h2 className="font-headline text-title-md text-primary mb-3">À découvrir</h2>
        <div className="flex flex-col gap-3">
          {[
            ["IUT Douala", "12.4k membres", "groups"],
            ["MMI Family", "2.1k membres", "palette"],
            ["TECO Officiel", "1.7k membres", "campaign"],
          ].map(([name, count, icon]) => (
            <button key={name} type="button" onClick={() => onNavigate("social-communities")} className="flex items-center gap-3 text-left">
              <span className="w-10 h-10 rounded-xl bg-peach/45 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{icon}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-title text-label-lg text-primary block truncate">{name}</span>
                <span className="text-body-sm text-on-surface-variant">{count}</span>
              </span>
              <span className="text-accent font-title text-label-sm">Rejoindre</span>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-peach/45 border border-peach p-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
          <span className="font-title text-label-lg text-primary">Campus Live</span>
        </div>
        <p className="text-body-sm text-on-surface-variant mt-1">Conférence à l’IUT • 12.5k spectateurs</p>
        <button type="button" onClick={() => onNavigate("social-live")} className="mt-3 w-full rounded-xl bg-accent text-on-accent py-2 font-title text-label-lg">
          Rejoindre le direct
        </button>
      </section>
    </aside>
  );
}

export function WorkspaceShell({
  activeRoute,
  onNavigate,
  title,
  subtitle,
  headerAction,
  backRoute,
  activeRole,
  onOpenRoleModal,
  children,
}: WorkspaceShellProps) {
  const isSocialRoute = activeRoute.startsWith("social-");
  const showMobileTitle = !isSocialRoute || activeRoute !== "social-home";

  return (
    <div className="min-h-screen flex bg-[#F9F5F0] text-on-surface">
      <aside className="hidden lg:flex w-[240px] xl:w-[264px] shrink-0 bg-[#FDFBF7] border-r border-outline-variant/70 min-h-screen p-5 flex-col justify-between sticky top-0 h-screen overflow-y-auto no-print">
        <div className="flex flex-col gap-6">
          <button type="button" onClick={() => onNavigate("social-home")} className="flex items-center gap-3 text-left">
            <OriaLogo size={42} dashedInner />
            <span>
              <span className="font-display text-headline-lg text-primary block leading-none">ORIA</span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">Réseau campus</span>
            </span>
          </button>

          <nav aria-label="Navigation principale" className="flex flex-col gap-1">
            {PRIMARY_NAV.map((item, index) => (
              <NavButton
                key={`${item.id}-${item.label}-${index}`}
                item={item}
                active={item.id === activeRoute}
                onNavigate={onNavigate}
              />
            ))}
          </nav>

          <div>
            <p className="px-3 mb-2 text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">Outils ORIA</p>
            <nav aria-label="Outils ORIA" className="flex flex-col gap-1">
              {UTILITY_NAV.map((item) => (
                <NavButton key={item.id} item={item} active={activeRoute === item.id} onNavigate={onNavigate} />
              ))}
            </nav>
          </div>
        </div>

        <button type="button" onClick={onOpenRoleModal} className="mt-6 p-3 rounded-2xl border border-outline-variant bg-white flex items-center gap-3 text-left shadow-sm">
          <SafeImage src={ORIA_IMAGES.avatarTchamba} alt="Franck Martial" className="w-10 h-10 rounded-full object-cover border border-peach" fallbackIcon="person" />
          <span className="min-w-0">
            <span className="font-title text-label-lg text-primary block truncate">Franck Martial</span>
            <span className="text-body-sm text-on-surface-variant block truncate">MMI 2 • {activeRole}</span>
          </span>
        </button>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-0">
        <header className="h-16 sticky top-0 z-20 bg-[#F9F5F0]/95 backdrop-blur border-b border-outline-variant/70 px-4 lg:px-6 flex items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3 min-w-0">
            {backRoute ? (
              <button type="button" onClick={() => onNavigate(backRoute)} aria-label="Retour" className="lg:hidden w-10 h-10 rounded-full bg-white border border-outline-variant flex items-center justify-center">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
            ) : (
              <button type="button" onClick={() => onNavigate("social-home")} className="lg:hidden flex items-center gap-2">
                <OriaLogo size={34} dashedInner />
                <span className="font-display text-[22px] font-bold text-primary">ORIA</span>
              </button>
            )}
            <div className="hidden lg:block min-w-0">
              <h1 className="font-headline text-headline-md text-primary truncate">{title}</h1>
              {subtitle && <p className="hidden sm:block text-body-sm text-on-surface-variant truncate">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="hidden md:flex items-center gap-2 w-56 xl:w-72 rounded-full bg-white border border-outline-variant px-4 py-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]" aria-hidden="true">search</span>
              <input type="search" aria-label="Rechercher sur ORIA" placeholder="Rechercher..." className="w-full bg-transparent outline-none text-body-md text-primary" />
            </label>
            <button type="button" aria-label="Rechercher" className="lg:hidden w-10 h-10 rounded-full bg-white border border-outline-variant flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[21px]">search</span>
            </button>
            {headerAction}
            <button type="button" aria-label="Notifications" className="flex w-10 h-10 rounded-full bg-white border border-outline-variant items-center justify-center text-primary relative">
              <span className="material-symbols-outlined text-[21px]">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" />
            </button>
            <button type="button" onClick={onOpenRoleModal} aria-label="Profil utilisateur" className="rounded-full">
              <SafeImage src={ORIA_IMAGES.avatarTchamba} alt="Franck Martial" className="w-10 h-10 rounded-full object-cover border-2 border-peach" fallbackIcon="person" />
            </button>
          </div>
        </header>

        {showMobileTitle && (
          <div className="lg:hidden px-4 pt-4 pb-1">
            <h2 className="font-headline text-headline-lg text-primary">{title}</h2>
            {subtitle && <p className="text-body-sm text-on-surface-variant mt-1">{subtitle}</p>}
          </div>
        )}

        <main className="flex-1 w-full">{children}</main>

        <nav aria-label="Navigation mobile" className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur border-t border-outline-variant px-2 py-2 flex items-center justify-around no-print">
          {MOBILE_NAV.map((item) => {
            const active = activeRoute === item.id && !item.publish;
            return (
              <button key={`${item.id}-${item.label}`} type="button" onClick={() => onNavigate(item.id)} aria-current={active ? "page" : undefined} className={`mobile-nav-button relative flex flex-col items-center gap-1 min-w-[58px] font-title text-label-sm ${active ? "mobile-nav-active text-accent" : "text-on-surface-variant"}`}>
                <span className={item.publish ? "w-11 h-11 -mt-6 rounded-full bg-accent text-on-accent flex items-center justify-center shadow-md border-4 border-white" : "material-symbols-outlined text-[23px]"}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.label === "Messages" && <span className="absolute top-0 right-2 w-4 h-4 rounded-full bg-accent text-on-accent text-[10px] flex items-center justify-center">3</span>}
              </button>
            );
          })}
        </nav>
      </div>

      <RightRail onNavigate={onNavigate} />
    </div>
  );
}
