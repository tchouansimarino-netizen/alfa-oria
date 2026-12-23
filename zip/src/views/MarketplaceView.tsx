import { useMemo, useState } from "react";
import type { RouteId, UserRole } from "../types/oria";
import { WorkspaceShell } from "../components/WorkspaceShell";

interface MarketplaceViewProps {
  activeRole: UserRole;
  onNavigate: (route: RouteId) => void;
  onOpenRoleModal: () => void;
}

const PRODUCTS = [
  { id: "p1", name: "Pack universitaire", category: "Essentiels", price: 12500, icon: "school", description: "Cahiers, stylos, pochettes et fournitures." },
  { id: "p2", name: "Clé USB 64 Go", category: "Tech", price: 8500, icon: "usb", description: "Stockage rapide pour projets et cours." },
  { id: "p3", name: "Calculatrice scientifique", category: "Études", price: 18000, icon: "calculate", description: "Calculatrice adaptée aux examens." },
  { id: "p4", name: "Box déjeuner", category: "Restauration", price: 2500, icon: "restaurant", description: "Repas étudiant livré au hall." },
  { id: "p5", name: "Chargeur USB-C", category: "Tech", price: 6500, icon: "bolt", description: "Charge rapide pour ordinateur ou téléphone." },
  { id: "p6", name: "Polo département", category: "Campus", price: 9000, icon: "checkroom", description: "Tenue officielle de votre communauté." },
];

export function MarketplaceView({ activeRole, onNavigate, onOpenRoleModal }: MarketplaceViewProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const [cart, setCart] = useState<Record<string, number>>({});
  const categories = ["Tous", ...Array.from(new Set(PRODUCTS.map((item) => item.category)))];
  const filtered = useMemo(() => PRODUCTS.filter((item) =>
    (category === "Tous" || item.category === category) &&
    item.name.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);
  const total = PRODUCTS.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);

  return (
    <WorkspaceShell activeRoute="marketplace" onNavigate={onNavigate} title="Marketplace ORIA" subtitle="Achats, besoins étudiants et livraison au campus" activeRole={activeRole} onOpenRoleModal={onOpenRoleModal}>
      <div className="p-gutter-md lg:p-gutter-xl max-w-6xl mx-auto flex flex-col gap-gutter-lg">
        <section className="bg-primary text-on-primary rounded-xl p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <div><p className="text-label-sm text-peach">APPLICATION ORIA</p><h2 className="font-headline text-headline-lg">Tout ce qu’il faut pour réussir au campus</h2></div>
          <div className="rounded-full bg-white/15 px-4 py-2 font-title">Panier : {Object.values(cart).reduce((a, b) => a + b, 0)} article(s)</div>
        </section>
        <div className="flex flex-col sm:flex-row gap-gutter-sm">
          <label className="flex-1 flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container px-4 py-3">
            <span className="material-symbols-outlined">search</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un article..." className="w-full bg-transparent outline-none" />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-full border border-outline-variant bg-surface-container px-4 py-3">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {filtered.map((item) => (
            <article key={item.id} className="bg-surface-container border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-sm">
              <span className="w-14 h-14 rounded-xl bg-peach/45 text-primary flex items-center justify-center material-symbols-outlined text-[28px]">{item.icon}</span>
              <span className="text-label-sm text-secondary font-title">{item.category}</span>
              <h3 className="font-title text-title-md text-primary">{item.name}</h3>
              <p className="text-body-sm text-on-surface-variant flex-1">{item.description}</p>
              <div className="flex items-center justify-between">
                <strong className="text-primary">{item.price.toLocaleString("fr-FR")} FCFA</strong>
                <button type="button" onClick={() => setCart((value) => ({ ...value, [item.id]: (value[item.id] || 0) + 1 }))} className="rounded-full bg-accent text-on-accent px-4 py-2 font-title text-label-sm">Ajouter</button>
              </div>
            </article>
          ))}
        </section>
        {total > 0 && (
          <section className="sticky bottom-20 lg:bottom-4 bg-surface-container border border-outline-variant rounded-xl p-gutter-md flex items-center justify-between gap-gutter-md shadow-lg">
            <div><p className="text-body-sm text-on-surface-variant">Total estimé</p><strong className="font-headline text-title-md text-primary">{total.toLocaleString("fr-FR")} FCFA</strong></div>
            <button type="button" onClick={() => setCart({})} className="rounded-full bg-primary text-on-primary px-5 py-2.5 font-title">Commander</button>
          </section>
        )}
      </div>
    </WorkspaceShell>
  );
}
