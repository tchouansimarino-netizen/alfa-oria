import { useState } from "react";
import type { RouteId, UserRole } from "../types/oria";
import { WorkspaceShell } from "../components/WorkspaceShell";

interface Props {
  activeRole: UserRole;
  onNavigate: (route: RouteId) => void;
  onOpenRoleModal: () => void;
}

export function CommunityManagementView({ activeRole, onNavigate, onOpenRoleModal }: Props) {
  const [tab, setTab] = useState("Statistiques");
  const [boostTarget, setBoostTarget] = useState("MMI Niveau 2");
  const [boosted, setBoosted] = useState(false);
  const [manager, setManager] = useState("");
  const [role, setRole] = useState("Éditeur");
  const [rbacSaved, setRbacSaved] = useState(false);

  return (
    <WorkspaceShell activeRoute="community-tools" onNavigate={onNavigate} title="Community Management" subtitle="Métriques, boost ciblé et permissions" activeRole={activeRole} onOpenRoleModal={onOpenRoleModal}>
      <div className="p-gutter-md lg:p-gutter-xl max-w-5xl mx-auto flex flex-col gap-gutter-md">
        <div className="flex gap-2 overflow-x-auto">
          {["Statistiques", "Boost", "RBAC"].map((item) => (
            <button key={item} type="button" onClick={() => setTab(item)} className={`rounded-full px-4 py-2 font-title text-label-lg ${tab === item ? "bg-primary text-on-primary" : "bg-surface-container border border-outline-variant text-primary"}`}>{item}</button>
          ))}
        </div>
        {tab === "Statistiques" && (
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
            {[["12.4k", "Portée"], ["8.8%", "Engagement"], ["1 284", "Interactions"], ["342", "Nouveaux membres"]].map(([value, label]) => (
              <article key={label} className="bg-surface-container border border-outline-variant rounded-xl p-gutter-md"><strong className="font-headline text-headline-lg text-primary">{value}</strong><p className="text-body-sm text-on-surface-variant">{label}</p></article>
            ))}
          </section>
        )}
        {tab === "Boost" && (
          <section className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-primary">Boost ciblé par niveau et filière</h2>
            <select value={boostTarget} onChange={(event) => setBoostTarget(event.target.value)} className="rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3">
              <option>MMI Niveau 2</option><option>TCO Niveau 1</option><option>GLT Niveau 3</option><option>Tout le département TCO</option>
            </select>
            <button type="button" onClick={() => setBoosted(true)} className="w-fit rounded-full bg-accent text-on-accent px-5 py-2.5 font-title">{boosted ? "Boost activé" : "Activer le boost"}</button>
            {boosted && <p className="text-body-sm text-success">Publication ciblée sur {boostTarget}.</p>}
          </section>
        )}
        {tab === "RBAC" && (
          <section className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-primary">Gestion fine des accès</h2>
            <input value={manager} onChange={(event) => setManager(event.target.value)} placeholder="Nom du Community Manager" className="rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3" />
            <select value={role} onChange={(event) => setRole(event.target.value)} className="rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3">
              <option>Éditeur</option><option>Modérateur</option><option>Administrateur communautaire</option>
            </select>
            <button type="button" disabled={!manager.trim()} onClick={() => setRbacSaved(true)} className="w-fit rounded-full bg-accent text-on-accent px-5 py-2.5 font-title disabled:opacity-40">Attribuer le rôle</button>
            {rbacSaved && <p className="text-body-sm text-success">{manager} : {role} confirmé.</p>}
          </section>
        )}
      </div>
    </WorkspaceShell>
  );
}
