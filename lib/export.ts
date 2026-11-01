"use client";

// Need to Check This

import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { UserMedia, UserList, UserListMedia } from "@/types/user";

function iso(ts: any): string | null {
  return ts && typeof ts.toDate === "function"
    ? ts.toDate().toISOString()
    : null;
}

export async function fetchExportData(uid: string) {
  const mediaSnap = await getDocs(collection(db, "users", uid, "media"));
  const media = mediaSnap.docs.map((d) => {
    const m = d.data() as UserMedia;
    return {
      ...m,
      id: d.id,
      watchedAt: iso(m.watchedAt),
      ratedAt: iso(m.ratedAt),
    };
  });

  const listsSnap = await getDocs(
    query(collection(db, "users", uid, "lists"), orderBy("updatedAt", "desc")),
  );
  const lists = await Promise.all(
    listsSnap.docs.map(async (listDoc) => {
      const l = listDoc.data() as UserList;
      const itemsSnap = await getDocs(
        query(
          collection(db, "users", uid, "lists", listDoc.id, "media"),
          orderBy("addedAt", "desc"),
        ),
      );
      return {
        id: listDoc.id,
        name: l.name,
        description: l.description ?? "",
        createdAt: iso(l.createdAt),
        updatedAt: iso(l.updatedAt),
        media: itemsSnap.docs.map((d) => {
          const item = d.data() as UserListMedia;
          return { ...item, id: d.id, addedAt: iso(item.addedAt) };
        }),
      };
    }),
  );

  return { exportedAt: new Date().toISOString(), media, lists };
}

function triggerDownload(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function exportAsJSON(uid: string) {
  const data = await fetchExportData(uid);
  triggerDownload(
    `movie-tracker-${data.exportedAt.slice(0, 10)}.json`,
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
}

// ---------------- Obsidian vault export ----------------

function sanitizeFilename(name: string | undefined | null) {
  const safe = (name ?? "").trim();
  return (
    safe
      .replace(/[\\/:*?"<>|#^[\]]/g, "")
      .trim()
      .slice(0, 150) || "untitled"
  );
}

function yaml(fields: Record<string, unknown>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => {
      if (Array.isArray(v))
        return `${k}: [${v.map((x) => `"${x}"`).join(", ")}]`;
      if (typeof v === "string") return `${k}: "${v.replace(/"/g, '\\"')}"`;
      return `${k}: ${v}`;
    });
  return `---\n${lines.join("\n")}\n---\n`;
}

function movieToMarkdown(m: any) {
  const title = m.title || `Untitled (${m.mediaType}-${m.tmdbId})`;
  const fm = yaml({
    title,
    type: m.mediaType,
    tmdb_id: m.tmdbId,
    watched: m.watched,
    watched_date: m.watchedAt?.slice(0, 10),
    rating: m.rating,
    emoji: m.emoji,
    tags: ["movie-tracker", m.mediaType, m.watched ? "watched" : "to-watch"],
  });
  const poster = m.posterPath
    ? `![poster](https://image.tmdb.org/t/p/w342${m.posterPath})\n\n`
    : "";
  return `${fm}\n${poster}${m.notes ?? ""}\n`;
}

export async function exportObsidianVault(uid: string) {
  const { default: JSZip } = await import("jszip");
  const data = await fetchExportData(uid);
  const zip = new JSZip();
  const movies = zip.folder("Movie Tracker/Movies")!;
  const lists = zip.folder("Movie Tracker/Lists")!;

  const used = new Set<string>();
  const nameFor = (title: string | undefined | null) => {
    let base = sanitizeFilename(title),
      name = base,
      i = 2;
    while (used.has(name)) name = `${base} (${i++})`;
    used.add(name);
    return name;
  };

  for (const m of data.media) {
    const title = m.title || `Untitled (${m.mediaType}-${m.tmdbId})`;
    movies.file(`${nameFor(title)}.md`, movieToMarkdown(m));
  }

  for (const list of data.lists) {
    const links = list.media
      .map(
        (item: any) =>
          `- [[Movie Tracker/Movies/${sanitizeFilename(item.title)}|${item.title}]]`,
      )
      .join("\n");
    const fm = yaml({
      tags: ["movie-tracker", "list"],
      created: list.createdAt?.slice(0, 10),
    });
    lists.file(
      `${sanitizeFilename(list.name)}.md`,
      `${fm}\n# ${list.name}\n\n${list.description}\n\n${links}\n`,
    );
  }

  triggerDownload(
    `movie-tracker-obsidian-${data.exportedAt.slice(0, 10)}.zip`,
    await zip.generateAsync({ type: "blob" }),
  );
}
