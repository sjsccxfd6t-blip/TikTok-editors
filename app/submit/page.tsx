'use client';

import { useEffect, useState } from 'react';
import { auth, db } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function SubmitPage() {
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return () => unsub();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return alert('Please sign in on the home page first.');
    if (!name.trim()) return alert('Please enter a name.');

    await addDoc(collection(db, 'editors'), {
      name: name.trim(),
      link: link.trim(),
      votes: 0,
      ownerId: user.uid,
      createdAt: serverTimestamp()
    });
    router.push('/');
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-6">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-gray-800 p-6 rounded-lg space-y-4">
        <h1 className="text-2xl font-bold">Submit a TikTok Editor</h1>
        <input
          className="w-full rounded px-3 py-2 bg-gray-700 outline-none"
          placeholder="Editor name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full rounded px-3 py-2 bg-gray-700 outline-none"
          placeholder="TikTok link (optional)"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
        <button className="w-full bg-green-600 hover:bg-green-700 rounded px-3 py-2 font-semibold">
          Save
        </button>
        {!user && <p className="text-xs text-gray-400">Tip: go to the Home page and sign in first.</p>}
      </form>
    </main>
  );
}
