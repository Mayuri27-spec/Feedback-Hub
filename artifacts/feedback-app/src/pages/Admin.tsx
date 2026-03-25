import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Star, Loader2, ShieldAlert, RefreshCw } from 'lucide-react';

interface FeedbackEntry {
  id: string;
  name: string;
  email: string | null;
  rating: number;
  behavior: string;
  feedback_original: string;
  feedback_english: string;
  language: string;
  original_language: string;
  deviceId: string;
  created_at: { seconds: number } | null;
}

// ─── Delete a single document by its Firestore ID ─────────────────────────────
async function deleteFeedback(docId: string): Promise<void> {
  const ref = doc(db, "feedbacks", docId);
  await deleteDoc(ref);
}

// ─── Star display helper ───────────────────────────────────────────────────────
function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`}
        />
      ))}
    </span>
  );
}

// ─── Behavior badge colors ─────────────────────────────────────────────────────
const behaviorColor: Record<string, string> = {
  Excellent: "bg-emerald-100 text-emerald-700",
  Good: "bg-blue-100 text-blue-700",
  Average: "bg-amber-100 text-amber-700",
  Poor: "bg-red-100 text-red-700",
};

// ─── Admin page ────────────────────────────────────────────────────────────────
export default function Admin() {
  const [entries, setEntries] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Real-time listener — updates automatically when Firestore changes
    const q = query(collection(db, "feedbacks"), orderBy("created_at", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as FeedbackEntry[];
        setEntries(data);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Firestore error:", err);
        setError("Failed to load feedback. Check your Firebase configuration.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    const confirmed = window.confirm(`Are you sure you want to delete feedback from "${name}"? This cannot be undone.`);
    if (!confirmed) return;

    setDeletingId(id);
    try {
      await deleteFeedback(id);
      // The onSnapshot listener will update the list automatically
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete this entry. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (ts: { seconds: number } | null) => {
    if (!ts) return "—";
    return new Date(ts.seconds * 1000).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 px-4 sm:px-8 py-10 font-sans">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Feedback Admin</h1>
            <p className="text-slate-400 mt-1 text-sm">
              {loading ? "Loading…" : `${entries.length} response${entries.length !== 1 ? "s" : ""} collected`}
            </p>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-xs bg-slate-800/60 px-3 py-2 rounded-lg border border-slate-700">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            Admin view only
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-32">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-900/30 border border-red-700/50 rounded-2xl p-6 text-red-300 text-center">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && entries.length === 0 && (
          <div className="text-center py-32 text-slate-500">
            <RefreshCw className="w-10 h-10 mx-auto mb-4 opacity-40" />
            <p className="text-lg font-medium">No feedback yet</p>
            <p className="text-sm mt-1">Responses will appear here once customers submit them.</p>
          </div>
        )}

        {/* Feedback list */}
        <AnimatePresence>
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ type: "spring", damping: 24, stiffness: 250 }}
              className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 mb-4 flex flex-col sm:flex-row sm:items-start gap-4"
            >
              {/* Left: info */}
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-bold text-white text-base truncate">{entry.name}</span>
                  {entry.email && (
                    <span className="text-slate-400 text-sm truncate">{entry.email}</span>
                  )}
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${behaviorColor[entry.behavior] ?? "bg-slate-200 text-slate-700"}`}
                  >
                    {entry.behavior}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Stars count={entry.rating} />
                  <span className="text-slate-400 text-xs">{entry.language}</span>
                  <span className="text-slate-500 text-xs">{formatDate(entry.created_at)}</span>
                </div>

                {entry.feedback_original && (
                  <div className="mt-2 space-y-1">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      <span className="text-slate-500 text-xs uppercase tracking-wider mr-1">Original:</span>
                      {entry.feedback_original}
                    </p>
                    {entry.feedback_english && entry.original_language !== "en" && (
                      <p className="text-slate-400 text-sm leading-relaxed">
                        <span className="text-slate-500 text-xs uppercase tracking-wider mr-1">English:</span>
                        {entry.feedback_english}
                      </p>
                    )}
                  </div>
                )}

                <p className="text-slate-600 text-xs mt-1">Device: {entry.deviceId ?? "—"}</p>
              </div>

              {/* Right: delete button */}
              <div className="flex-shrink-0">
                <button
                  onClick={() => handleDelete(entry.id, entry.name)}
                  disabled={deletingId === entry.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-400 border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  {deletingId === entry.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
