/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import type {
  QuizHistoryEntry,
  QuizQuestion,
  RouteId,
  SharedCourse,
  TransactionRecord,
  UserRole,
  SocialRouteId,
} from "./types/oria";
import {
  INITIAL_QUIZ_HISTORY,
  INITIAL_SHARED_COURSES,
  INITIAL_TRANSACTIONS,
} from "./data/oriaData";
import { RoleModal } from "./components/RoleModal";
import { PortailOrientationView } from "./views/PortailOrientationView";
import { DashboardView } from "./views/DashboardView";
import { QuizView } from "./views/QuizView";
import { QuizAiOcrView } from "./views/QuizAiOcrView";
import { AnnuaireEquipesView } from "./views/AnnuaireEquipesView";
import { MessagerieView } from "./views/MessagerieView";
import { ReelsView } from "./views/ReelsView";
import { PackExamensView } from "./views/PackExamensView";
import { PaiementQuitusView } from "./views/PaiementQuitusView";
import { IncidentsView } from "./views/IncidentsView";
import { SocialHubView } from "./views/SocialHubView";
import { AuthGateView, type AuthSession } from "./views/AuthGateView";
import { MarketplaceView } from "./views/MarketplaceView";
import { CommunityManagementView } from "./views/CommunityManagementView";
import { AdminView } from "./views/AdminView";

const VALID_ROUTES: RouteId[] = [
  "portail",
  "dashboard",
  "quiz",
  "quiz-ia",
  "annuaire",
  "messagerie",
  "reels",
  "pack-examens",
  "paiement",
  "incidents",
  "auth",
  "social-home",
  "social-explorer",
  "social-communities",
  "social-live",
  "social-orientation",
  "social-messages",
  "social-profile",
  "social-events",
  "marketplace",
  "community-tools",
  "admin",
];

const SOCIAL_ROUTES: SocialRouteId[] = [
  "social-home",
  "social-explorer",
  "social-communities",
  "social-live",
  "social-orientation",
  "social-messages",
  "social-profile",
  "social-events",
];

function resolveRoute(requested: RouteId, session: AuthSession | null): RouteId {
  if (!session) return "auth";
  if (requested === "admin" && session.role !== "Administrateur") return "portail";
  if (requested === "community-tools" && session.role !== "Délégué de classe" && session.role !== "Administrateur") return "portail";
  if (requested === "marketplace" && session.role !== "Étudiant") return "portail";
  if (session.role === "Administrateur") {
    if (requested === "auth" || requested === "portail") return "admin";
    return requested;
  }
  if (session.role === "Délégué de classe" && requested === "community-tools") {
    return requested;
  }
  if (session.role !== "Étudiant") return "portail";
  if (requested === "auth" || requested === "portail") return "social-home";
  return requested;
}

function getInitialRoute(session: AuthSession | null): RouteId {
  const hash = window.location.hash.replace(/^#\/?/, "") as RouteId;
  if (!session) return "auth";
  if (!VALID_ROUTES.includes(hash)) {
    return session.role === "Étudiant" ? "social-home" : session.role === "Administrateur" ? "admin" : "portail";
  }
  return resolveRoute(hash, session);
}

export default function App() {
  const [session, setSession] = useState<AuthSession | null>(() => {
    try {
      const saved = localStorage.getItem("oria_session");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [route, setRoute] = useState<RouteId>(() => {
    return getInitialRoute(session);
  });
  const [activeRole, setActiveRole] = useState<UserRole>(session?.role || "Futur bachelier");
  const [roleModalOpen, setRoleModalOpen] = useState(false);

  const [quizHistory, setQuizHistory] = useState<QuizHistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem("oria_quiz_history");
      return saved ? JSON.parse(saved) : INITIAL_QUIZ_HISTORY;
    } catch {
      return INITIAL_QUIZ_HISTORY;
    }
  });

  const [sharedCourses, setSharedCourses] = useState<SharedCourse[]>(() => {
    try {
      const saved = localStorage.getItem("oria_shared_courses");
      return saved ? JSON.parse(saved) : INITIAL_SHARED_COURSES;
    } catch {
      return INITIAL_SHARED_COURSES;
    }
  });

  const [transactions, setTransactions] = useState<TransactionRecord[]>(() => {
    try {
      const saved = localStorage.getItem("oria_transactions");
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [activeQuizTitle, setActiveQuizTitle] = useState<string>("Dév. Web • Ch. 3");
  const [customQuizQuestions, setCustomQuizQuestions] = useState<QuizQuestion[] | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute(session);
      setRoute(next);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [session]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const preference = localStorage.getItem("oria_theme") || "system";
      const resolved = preference === "system"
        ? media.matches ? "dark" : "light"
        : preference;
      document.documentElement.dataset.theme = resolved;
    };
    applyTheme();
    media.addEventListener("change", applyTheme);
    window.addEventListener("oria-theme-change", applyTheme);
    return () => {
      media.removeEventListener("change", applyTheme);
      window.removeEventListener("oria-theme-change", applyTheme);
    };
  }, []);

  const navigate = (nextRoute: RouteId) => {
    if (!session) {
      setRoute("auth");
      window.location.hash = "auth";
      return;
    }
    const safeRoute = resolveRoute(nextRoute, session);
    setRoute(safeRoute);
    window.location.hash = safeRoute;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const authenticate = (nextSession: AuthSession) => {
    setSession(nextSession);
    setActiveRole(nextSession.role);
    try {
      localStorage.setItem("oria_session", JSON.stringify(nextSession));
      localStorage.removeItem("oria_auth_mode");
    } catch {
      // Session remains available for the current page.
    }
    const nextRoute: RouteId = nextSession.role === "Étudiant" ? "social-home" : nextSession.role === "Administrateur" ? "admin" : "portail";
    setRoute(nextRoute);
    window.location.hash = nextRoute;
  };

  const handleLogout = (mode: "login" | "register") => {
    try {
      localStorage.removeItem("oria_session");
      localStorage.setItem("oria_auth_mode", mode);
    } catch {
      // The current route will still switch to authentication.
    }
    setSession(null);
    setRoute("auth");
    window.location.hash = "auth";
  };

  const handleRecordScore = (entry: QuizHistoryEntry) => {
    const next = [entry, ...quizHistory].slice(0, 8);
    setQuizHistory(next);
    try {
      localStorage.setItem("oria_quiz_history", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAddSharedCourse = (course: SharedCourse) => {
    const next = [course, ...sharedCourses];
    setSharedCourses(next);
    try {
      localStorage.setItem("oria_shared_courses", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleValidateCourse = (id: string) => {
    const next = sharedCourses.map((c) => (c.id === id ? { ...c, verifie: true } : c));
    setSharedCourses(next);
    try {
      localStorage.setItem("oria_shared_courses", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleReportCourse = (id: string) => {
    const next = sharedCourses.map((c) => (c.id === id ? { ...c, signale: true } : c));
    setSharedCourses(next);
    try {
      localStorage.setItem("oria_shared_courses", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleLaunchQuiz = (title: string, questions?: QuizQuestion[]) => {
    setActiveQuizTitle(title);
    setCustomQuizQuestions(questions && questions.length > 0 ? questions : null);
    navigate("quiz");
  };

  const handleAddTransaction = (tx: TransactionRecord) => {
    const next = [tx, ...transactions];
    setTransactions(next);
    try {
      localStorage.setItem("oria_transactions", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <>
      {route === "auth" && <AuthGateView onAuthenticate={authenticate} />}

      {SOCIAL_ROUTES.includes(route as SocialRouteId) && (
        <SocialHubView
          mode={route as SocialRouteId}
          activeRole={activeRole}
          session={session as AuthSession}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
          onLogout={handleLogout}
          onSwitchAccount={authenticate}
        />
      )}

      {route === "portail" && (
        <PortailOrientationView
          activeRole={activeRole}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "dashboard" && (
        <DashboardView
          activeRole={activeRole}
          quizHistory={quizHistory}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "quiz" && (
        <QuizView
          activeRole={activeRole}
          activeQuizTitle={activeQuizTitle}
          customQuestions={customQuizQuestions}
          quizHistory={quizHistory}
          onRecordScore={handleRecordScore}
          onClearCustomQuiz={() => setCustomQuizQuestions(null)}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "quiz-ia" && (
        <QuizAiOcrView
          activeRole={activeRole}
          sharedCourses={sharedCourses}
          onAddSharedCourse={handleAddSharedCourse}
          onValidateCourse={handleValidateCourse}
          onReportCourse={handleReportCourse}
          onLaunchQuiz={handleLaunchQuiz}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "annuaire" && (
        <AnnuaireEquipesView
          activeRole={activeRole}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "messagerie" && (
        <MessagerieView
          activeRole={activeRole}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "reels" && (
        <ReelsView
          activeRole={activeRole}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "pack-examens" && (
        <PackExamensView
          activeRole={activeRole}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "paiement" && (
        <PaiementQuitusView
          activeRole={activeRole}
          onAddTransaction={handleAddTransaction}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "incidents" && (
        <IncidentsView
          activeRole={activeRole}
          transactions={transactions}
          onNavigate={navigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === "marketplace" && (
        <MarketplaceView activeRole={activeRole} onNavigate={navigate} onOpenRoleModal={() => setRoleModalOpen(true)} />
      )}

      {route === "community-tools" && (
        <CommunityManagementView activeRole={activeRole} onNavigate={navigate} onOpenRoleModal={() => setRoleModalOpen(true)} />
      )}

      {route === "admin" && (
        <AdminView activeRole={activeRole} onNavigate={navigate} onOpenRoleModal={() => setRoleModalOpen(true)} />
      )}

      <RoleModal
        open={roleModalOpen}
        activeRole={activeRole}
        onSelectRole={(role) => {
          setActiveRole(role);
          const nextSession = session ? { ...session, role } : null;
          if (nextSession) {
            setSession(nextSession);
            try {
              localStorage.setItem("oria_session", JSON.stringify(nextSession));
            } catch {
              // The current page remains usable.
            }
          }
          const nextRoute = resolveRoute(role === "Étudiant" ? "social-home" : role === "Administrateur" ? "admin" : role === "Délégué de classe" ? "community-tools" : "portail", nextSession);
          setRoute(nextRoute);
          window.location.hash = nextRoute;
        }}
        onClose={() => setRoleModalOpen(false)}
      />
    </>
  );
}
