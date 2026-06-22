import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "lms-demo-sessions";

// This is a stand-in for the real backend. Right now it reads and writes
// a JSON array in localStorage so the demo actually works end to end —
// add a video in /admin, see it appear on the browse page immediately.
//
// When this becomes the real app, every function below maps to exactly
// one Supabase call:
//   loadItems()   -> supabase.from('sessions').select()
//   addVideo()    -> supabase.from('sessions').insert({...})
//   addLive()     -> supabase.from('sessions').insert({...})
//   removeItem()  -> supabase.from('sessions').delete().eq('id', id)
// The components using this hook don't need to change at all when that
// swap happens — only the inside of this file does.

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useSessionStore() {
  const [items, setItems] = useState(loadItems);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addVideo = useCallback((title, youtubeVideoId) => {
    setItems((prev) => [
      { id: crypto.randomUUID(), type: "video", title, youtubeVideoId, createdAt: Date.now() },
      ...prev,
    ]);
  }, []);

  const addLive = useCallback((title, zoomJoinUrl) => {
    setItems((prev) => [
      { id: crypto.randomUUID(), type: "live", title, zoomJoinUrl, createdAt: Date.now() },
      ...prev,
    ]);
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const getItem = useCallback((id) => items.find((item) => item.id === id), [items]);

  return { items, addVideo, addLive, removeItem, getItem };
}
