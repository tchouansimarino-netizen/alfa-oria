import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ChatMessage, ChatRoom, RouteId, UserRole } from "../types/oria";
import { CHAT_ROOMS_LVL1, CHAT_ROOMS_LVL2, INITIAL_MESSAGES } from "../data/oriaData";
import { WorkspaceShell } from "../components/WorkspaceShell";

interface MessagerieViewProps {
  activeRole: UserRole;
  onNavigate: (route: RouteId) => void;
  onOpenRoleModal: () => void;
}

type DeliveryStatus = "En attente" | "En cours d’envoi" | "Envoyé" | "Reçu" | "Échec";

interface QueueItem {
  roomId: string;
  message: ChatMessage;
  idempotencyKey: string;
}

const CHAT_QUEUE_KEY = "oria_chat_queue";
const CHAT_SYNCED_KEY = "oria_chat_synced";
const CHAT_MESSAGES_KEY = "oria_chat_msgs";

function readQueue(): QueueItem[] {
  try {
    const saved = localStorage.getItem(CHAT_QUEUE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function writeQueue(items: QueueItem[]) {
  localStorage.setItem(CHAT_QUEUE_KEY, JSON.stringify(items));
}

function readSyncedIds(): string[] {
  try {
    const saved = localStorage.getItem(CHAT_SYNCED_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function openVoiceDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("oria_voice", 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("voices")) {
        request.result.createObjectStore("voices");
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Impossible d’ouvrir le stockage vocal local."));
  });
}

async function saveVoiceBlob(id: string, blob: Blob): Promise<void> {
  const db = await openVoiceDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction("voices", "readwrite");
    transaction.objectStore("voices").put(blob, id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(new Error("Impossible d’enregistrer la note vocale hors-ligne."));
  });
  db.close();
}

async function loadVoiceBlob(id: string): Promise<Blob | null> {
  const db = await openVoiceDatabase();
  const blob = await new Promise<Blob | null>((resolve, reject) => {
    const request = db.transaction("voices", "readonly").objectStore("voices").get(id);
    request.onsuccess = () => resolve(request.result instanceof Blob ? request.result : null);
    request.onerror = () => reject(new Error("Impossible de lire la note vocale hors-ligne."));
  });
  db.close();
  return blob;
}

export function MessagerieView({ activeRole, onNavigate, onOpenRoleModal }: MessagerieViewProps) {
  const [activeLevel, setActiveLevel] = useState<1 | 2>(2);
  const [lvl1Rooms, setLvl1Rooms] = useState<ChatRoom[]>(CHAT_ROOMS_LVL1);
  const [lvl2Rooms, setLvl2Rooms] = useState<ChatRoom[]>(CHAT_ROOMS_LVL2);
  const [activeRoomId, setActiveRoomId] = useState<string>(CHAT_ROOMS_LVL2[0].id);
  const [messageInput, setMessageInput] = useState("");
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const syncingRef = useRef(false);
  const [audioUrls, setAudioUrls] = useState<Record<string, string>>({});
  const [queueError, setQueueError] = useState("");
  const [messagesByRoom, setMessagesByRoom] = useState<Record<string, ChatMessage[]>>(() => {
    try {
      const saved = localStorage.getItem("oria_chat_msgs");
      return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
    } catch {
      return INITIAL_MESSAGES;
    }
  });

  const currentRooms = activeLevel === 1 ? lvl1Rooms : lvl2Rooms;
  const activeRoom =
    [...lvl1Rooms, ...lvl2Rooms].find((r) => r.id === activeRoomId) || currentRooms[0];
  const messages = messagesByRoom[activeRoom.id] || [
    {
      sender: "Système ORIA",
      text: `Bienvenue dans le groupe ${activeRoom.name}.`,
      time: "09:00",
      me: false,
    },
  ];

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => {
    messages.forEach((message) => {
      if (!message.audioId || audioUrls[message.audioId]) return;
      loadVoiceBlob(message.audioId).then((blob) => {
        if (blob) {
          setAudioUrls((urls) => ({ ...urls, [message.audioId!]: URL.createObjectURL(blob) }));
        }
      }).catch((error: Error) => setQueueError(error.message));
    });
  }, [messages, audioUrls]);

  const persistMessages = (next: Record<string, ChatMessage[]>) => {
    try {
      localStorage.setItem(CHAT_MESSAGES_KEY, JSON.stringify(next));
    } catch {
      setQueueError("Impossible de persister les messages sur cet appareil.");
    }
  };

  const updateMessageStatus = (roomId: string, messageId: string, status: DeliveryStatus) => {
    setMessagesByRoom((rooms) => {
      const next = {
        ...rooms,
        [roomId]: (rooms[roomId] || []).map((message) =>
          message.id === messageId ? { ...message, status } : message
        ),
      };
      persistMessages(next);
      return next;
    });
  };

  const completeDelivery = (roomId: string, messageId: string) => {
    window.setTimeout(() => updateMessageStatus(roomId, messageId, "Envoyé"), 450);
    window.setTimeout(() => updateMessageStatus(roomId, messageId, "Reçu"), 900);
  };

  useEffect(() => {
    if (!isOnline || syncingRef.current) return;
    const queue = readQueue();
    if (queue.length === 0) return;
    syncingRef.current = true;
    const syncedIds = readSyncedIds();
    queue.forEach((item) => {
      if (syncedIds.includes(item.idempotencyKey)) {
        updateMessageStatus(item.roomId, item.message.id || "", "Reçu");
        return;
      }
      updateMessageStatus(item.roomId, item.message.id || "", "En cours d’envoi");
      completeDelivery(item.roomId, item.message.id || "");
    });
    window.setTimeout(() => {
      const synced = Array.from(new Set([...syncedIds, ...queue.map((item) => item.idempotencyKey)]));
      const remaining = readQueue().filter((item) => !synced.includes(item.idempotencyKey));
      try {
        localStorage.setItem(CHAT_SYNCED_KEY, JSON.stringify(synced));
        writeQueue(remaining);
      } catch {
        setQueueError("Impossible de finaliser la synchronisation hors-ligne.");
        queue.forEach((item) => updateMessageStatus(item.roomId, item.message.id || "", "Échec"));
      }
      syncingRef.current = false;
    }, 950);
  }, [isOnline]);

  const selectRoom = (roomId: string) => {
    setActiveRoomId(roomId);
    if (activeLevel === 1) {
      setLvl1Rooms((prev) => prev.map((r) => (r.id === roomId ? { ...r, unread: 0 } : r)));
    } else {
      setLvl2Rooms((prev) => prev.map((r) => (r.id === roomId ? { ...r, unread: 0 } : r)));
    }
  };

  const pushMessage = (text: string, kind: "text" | "voice" = "text", audioId?: string) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : `msg-${Date.now()}-${Math.random()}`;
    const status: DeliveryStatus = isOnline ? "En cours d’envoi" : "En attente";
    const message: ChatMessage = {
      id,
      sender: "Tchamba (Moi)",
      text,
      time: "Maintenant",
      me: true,
      kind,
      audioId,
      status,
    };
    const next: Record<string, ChatMessage[]> = {
      ...messagesByRoom,
      [activeRoom.id]: [
        ...(messagesByRoom[activeRoom.id] || messages),
        message,
      ],
    };

    setMessagesByRoom(next);
    persistMessages(next);
    if (!isOnline) {
      const queue = readQueue();
      try {
        writeQueue([...queue, { roomId: activeRoom.id, message, idempotencyKey: id }]);
      } catch {
        setQueueError("Impossible d’ajouter le message à la file hors-ligne.");
        updateMessageStatus(activeRoom.id, id, "Échec");
      }
    } else {
      completeDelivery(activeRoom.id, id);
    }
  };

  const toggleVoice = async () => {
    if (recording) {
      mediaRecorderRef.current?.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const supportedMime = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/webm"].find((mime) =>
        MediaRecorder.isTypeSupported(mime)
      );
      const recorder = new MediaRecorder(stream, {
        ...(supportedMime ? { mimeType: supportedMime } : {}),
        audioBitsPerSecond: 32000,
      });
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const audioId = `voice-${Date.now()}`;
        saveVoiceBlob(audioId, blob).then(() => {
          pushMessage("Note vocale", "voice", audioId);
        }).catch((error: Error) => setQueueError(error.message));
        stream.getTracks().forEach((track) => track.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setQueueError("Impossible d’accéder au microphone.");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const txt = messageInput.trim();
    if (!txt) return;
    pushMessage(txt);
    setMessageInput("");
  };

  return (
    <WorkspaceShell
      activeRoute="messagerie"
      onNavigate={onNavigate}
      backRoute="dashboard"
      title="Messagerie IUT"
      subtitle="Canaux structurés en 2 niveaux : Départements et Filières"
      activeRole={activeRole}
      onOpenRoleModal={onOpenRoleModal}
      headerAction={
        <span className="px-2.5 py-1 rounded-md bg-peach text-on-peach font-title text-label-sm whitespace-nowrap">
          2 niveaux
        </span>
      }
    >
      {/* Tabs Niveau 1 / Niveau 2 */}
      <div
        role="tablist"
        aria-label="Hiérarchie messagerie"
        className="bg-surface-container border-b border-outline-variant px-gutter-md lg:px-gutter-xl py-gutter-sm flex items-center gap-gutter-sm"
      >
        <button
          role="tab"
          type="button"
          onClick={() => {
            setActiveLevel(1);
            setActiveRoomId(lvl1Rooms[0].id);
          }}
          className={`flex-1 max-w-xs py-2 rounded-md font-title text-label-sm transition-colors ${
            activeLevel === 1
              ? "bg-primary text-on-primary"
              : "text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          Niveau 1 : Départements
        </button>
        <button
          role="tab"
          type="button"
          onClick={() => {
            setActiveLevel(2);
            setActiveRoomId(lvl2Rooms[0].id);
          }}
          className={`flex-1 max-w-xs py-2 rounded-md font-title text-label-sm transition-colors ${
            activeLevel === 2
              ? "bg-primary text-on-primary"
              : "text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          Niveau 2 : Filières &amp; Niveaux
        </button>
      </div>

      <div className="p-gutter-md lg:p-gutter-xl max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Liste des canaux */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-sm">
          {currentRooms.map((r) => {
            const isAct = activeRoom.id === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => selectRoom(r.id)}
                className={`w-full text-left p-gutter-sm lg:p-gutter-md rounded-md border flex items-center justify-between gap-2 transition-colors ${
                  isAct
                    ? "border-secondary bg-secondary-container"
                    : "border-outline-variant bg-surface-container hover:border-secondary/60"
                }`}
              >
                <div className="min-w-0">
                  <div className="font-title text-label-lg text-primary truncate">{r.name}</div>
                  <div className="text-body-sm text-on-surface-variant truncate">{r.meta}</div>
                </div>
                {r.unread > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-accent text-on-accent font-title text-label-sm tabular-nums shrink-0">
                    {r.unread}
                  </span>
                )}
              </button>
            );
          })}
        </section>

        {/* Fil de discussion actif */}
        <section className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-xs">
            <div>
              <h2 className="font-title text-title-md text-primary">{activeRoom.name}</h2>
              <p className="text-body-sm text-on-surface-variant">{activeRoom.meta}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-label-sm font-title ${isOnline ? "bg-success-container text-on-success-container" : "bg-warning-container text-on-warning-container"}`}>
              {isOnline ? "En ligne" : "Mode hors ligne"}
            </span>
          </div>

          {!isOnline && (
            <div className="rounded-xl bg-warning-container text-on-warning-container px-4 py-2 text-label-sm font-title">
              Mode dégradé actif — Données mobiles
            </div>
          )}
          {queueError && <p role="alert" className="rounded-xl bg-error-container text-on-error-container px-4 py-2 text-body-sm">{queueError}</p>}

          <div className="flex flex-col gap-gutter-sm min-h-[240px] max-h-96 overflow-y-auto py-gutter-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-gutter-sm rounded-md max-w-[85%] ${
                  m.me
                    ? "bg-primary text-on-primary self-end"
                    : "bg-surface-container-low text-on-surface self-start"
                }`}
              >
                <div
                  className={`text-label-sm font-semibold ${
                    m.me ? "text-peach" : "text-primary"
                  }`}
                >
                  {m.sender} • {m.time}
                </div>
                <div className="text-body-sm">{m.text}</div>
                {m.kind === "voice" && m.audioId && audioUrls[m.audioId] && <audio controls src={audioUrls[m.audioId]} className="mt-2 w-full" />}
                {m.me && m.status && <p className="mt-1 text-label-sm opacity-75">{m.status}</p>}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-gutter-xs pt-gutter-xs border-t border-outline-variant"
          >
            <button
              type="button"
              onClick={toggleVoice}
              aria-label={recording ? "Arrêter la note vocale" : "Enregistrer une note vocale"}
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${recording ? "bg-error text-on-error" : "bg-surface-container-low text-primary"}`}
            >
              <span className="material-symbols-outlined text-[18px]">{recording ? "stop" : "mic"}</span>
            </button>
            <button
              type="button"
              onClick={() => pushMessage("Document partagé : Fiche_Revision_MVC_MMI2.pdf")}
              aria-label="Partager un document"
              title="Partager un document PDF"
              className="w-10 h-10 rounded-full bg-surface-container-low text-primary flex items-center justify-center shrink-0 hover:bg-surface-container-high"
            >
              <span className="material-symbols-outlined text-[18px]">attach_file</span>
            </button>
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Écrire un message au groupe..."
              className="flex-1 rounded-full border border-outline-variant bg-surface-container-low px-gutter-md py-2 text-body-sm text-on-surface focus:border-secondary focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Envoyer"
              className="w-10 h-10 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0 hover:opacity-95"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </form>
        </section>
      </div>
    </WorkspaceShell>
  );
}
