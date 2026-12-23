import { useState } from "react";
import type { RouteId, UserRole } from "../types/oria";
import { WorkspaceShell } from "../components/WorkspaceShell";

interface Props {
  activeRole: UserRole;
  onNavigate: (route: RouteId) => void;
  onOpenRoleModal: () => void;
}

export function AdminView({ activeRole, onNavigate, onOpenRoleModal }: Props) {
  const [reports, setReports] = useState([
    { id: "r1", title: "Publication suspecte — MMI 2", status: "À examiner" },
    { id: "r2", title: "Compte fictif — TCO", status: "À examiner" },
    { id: "r3", title: "Contenu non conforme — GLT", status: "À examiner" },
  ]);
  const moderate = (id: string, status: string) => setReports((items) => items.map((item) => item.id === id ? { ...item, status } : item));

  return (
    <WorkspaceShell activeRoute="admin" onNavigate={onNavigate} title="Administration ORIA" subtitle="Modération globale et gestion sécurisée" activeRole={activeRole} onOpenRoleModal={onOpenRoleModal}>
      <div className="p-gutter-md lg:p-gutter-xl max-w-5xl mx-auto flex flex-col gap-gutter-md">
        <section className="bg-primary text-on-primary rounded-xl p-gutter-lg">
          <p className="text-label-sm text-peach">ACCÈS ADMINISTRATEUR</p>
          <h2 className="font-headline text-headline-lg">Centre de modération</h2>
          <p className="text-body-sm text-on-primary/75 mt-1">Les actions sont enregistrées dans la session de modération.</p>
        </section>
        <section className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
          {reports.map((item) => (
            <article key={item.id} className="p-gutter-md border-b last:border-0 border-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
              <div className="flex-1"><h3 className="font-title text-title-md text-primary">{item.title}</h3><p className="text-body-sm text-on-surface-variant">{item.status}</p></div>
              <div className="flex gap-2">
                <button type="button" onClick={() => moderate(item.id, "Validé")} className="rounded-full border border-success text-success px-4 py-2 font-title text-label-sm">Valider</button>
                <button type="button" onClick={() => moderate(item.id, "Masqué")} className="rounded-full bg-error text-on-error px-4 py-2 font-title text-label-sm">Masquer</button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </WorkspaceShell>
  );
}
