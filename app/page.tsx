'use client';

import { useEffect, useState } from 'react';
import { auth, db, signInWithGoogle } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  collection, query, orderBy, onSnapshot,
  doc, updateDoc, increment, getDoc, setDoc, serverTimestamp
} from 'firebase/firestore';

type Editor = { id: string; name: string; link?: string; votes: number };

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [editors, setEditors] = useState<Editor[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'editors'), orderBy('votes', 'desc'));
    const unsub = onSnapshot(q, snap => {
      const list = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Editor[];
      setEditors(list);
    });
    return () => unsub();
  }, []);

  async function vote(editorId: string) {
    if (!user) return alert('Please sign in to vote.');
    const voteKey = `${user.uid}_${editorId}`;
    const voteDoc = doc(db, 'votes', voteKey);
    const exists = await getDoc(voteDoc);
    if (exists.exists()) return alert('You already voted for this editor.');

    await updateDoc(doc(db, 'editors', editorId), { votes: increment(1) });
    await setDoc(voteDoc, { userId: user.uid, editorId, createdAt: serverTimestamp() });
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-2 text-center">🔥 TikTok Editor Ranking</h1>
      <p className="text-center mb-6">Sign in to vote. Highest votes rank first.</p>

      {!user ? (
        <div className="flex justify-center mb-6">
          <button
            onClick={signInWithGoogle}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold"
          >
            Sign in with Google
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm">Signed in as <b>{user.displayName}</b></p>
          <button onClick={() => signOut(auth)} className="text-sm underline text-red-400">Sign out</button>
        </div>
      )}

      <a href="/submit" className="block text-center bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold mb-6">
        ➕ Submit an Editor
      </a>

      <ul className="space-y-3">
        {editors.map((e, i) => (
          <li key={e.id} className="flex items-center justify-between bg-gray-800 rounded px-4 py-3">
            <div>
              <p className="font-bold">{i + 1}. {e.name}</p>
              <p className="text-sm text-gray-400">Votes: {e.votes}{e.link ? ` • ${e.link}` : ''}</p>
            </div>
            <button onClick={() => vote(e.id)} className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded font-semibold">
              Vote 🔥
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
