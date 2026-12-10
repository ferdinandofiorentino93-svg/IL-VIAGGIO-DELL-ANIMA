"use client";

import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { deleteMedia, registerMedia } from "@/app/admin/media/actions";
import type { MediaAsset } from "@/lib/media/types";

const MAX_FILE_SIZE = 6 * 1024 * 1024;
const FILE_TYPES: Record<string, { mediaType: "image" | "video"; extension: string }> = {
  "image/jpeg": { mediaType: "image", extension: "jpg" },
  "image/png": { mediaType: "image", extension: "png" },
  "image/webp": { mediaType: "image", extension: "webp" },
  "video/mp4": { mediaType: "video", extension: "mp4" },
  "video/webm": { mediaType: "video", extension: "webm" },
};

type Props = {
  initialAssets: MediaAsset[];
  mode?: "manage" | "pick";
  onSelect?: (asset: MediaAsset) => void;
  onSelectMany?: (assets: MediaAsset[]) => void;
  multiple?: boolean;
  onClose?: () => void;
};

export function MediaLibrary({ initialAssets, mode = "manage", onSelect, onSelectMany, multiple = false, onClose }: Props) {
  const [assets, setAssets] = useState(initialAssets);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const visibleAssets = useMemo(() => assets.filter((asset) => {
    const matchesType = filter === "all" || asset.media_type === filter;
    const matchesName = asset.file_name.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesName;
  }), [assets, filter, query]);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const type = FILE_TYPES[file.type];
    if (!type) {
      setMessage("Formato non supportato. Usa JPG, PNG, WebP, MP4 o WebM.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setMessage("Il file supera il limite di 6 MB. Per i video più grandi usa un link YouTube o Vimeo.");
      return;
    }

    setBusy(true);
    setMessage("Caricamento del file…");
    const id = crypto.randomUUID();
    const path = `uploads/${id}.${type.extension}`;
    const supabase = createClient();

    try {
      const { error: uploadError } = await supabase.storage.from("blog-media").upload(path, file, {
        contentType: file.type,
        upsert: false,
        cacheControl: "3600",
      });
      if (uploadError) throw new Error(uploadError.message);

      const registered = await registerMedia({
        file_path: path,
        file_name: file.name,
        mime_type: file.type,
        media_type: type.mediaType,
        file_size: file.size,
      });

      if (!registered.ok) {
        await supabase.storage.from("blog-media").remove([path]);
        throw new Error(registered.error);
      }

      setAssets((current) => [registered.asset, ...current]);
      setMessage("File aggiunto alla libreria.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Caricamento non riuscito. Riprova.");
    } finally {
      setBusy(false);
    }
  }

  function toggleSelected(assetId: string) {
    setSelectedIds((current) => current.includes(assetId)
      ? current.filter((id) => id !== assetId)
      : [...current, assetId]);
  }

  function insertSelected() {
    const chosen = assets.filter((asset) => selectedIds.includes(asset.id) && asset.media_type === "image");
    if (chosen.length) onSelectMany?.(chosen);
  }

  async function handleDelete(asset: MediaAsset) {
    const confirmed = window.confirm(`Vuoi rimuovere “${asset.file_name}” dalla libreria? L'operazione non si può annullare.`);
    if (!confirmed) return;

    setBusy(true);
    setMessage("");
    const result = await deleteMedia(asset.id);
    if (!result.ok) {
      setMessage(result.error ?? "Non è stato possibile rimuovere il file.");
    } else {
      setAssets((current) => current.filter((item) => item.id !== asset.id));
      setMessage("File rimosso dalla libreria.");
    }
    setBusy(false);
  }

  const isPicker = mode === "pick";

  return (
    <section className={isPicker ? "media-picker" : "media-library"}>
      <header>
        <h2>{isPicker ? "Scegli una foto o un video" : "Libreria multimediale"}</h2>
        <p>Le immagini e i video restano privati finché non vengono inseriti in un articolo pubblicato.</p>
        <label>
          Carica dal dispositivo
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
            onChange={handleUpload}
            disabled={busy}
          />
        </label>
        <p><small>Formati: JPG, PNG, WebP, MP4 e WebM. Massimo 6 MB per file.</small></p>
      </header>

      <div>
        <label htmlFor="media-search">Cerca nella libreria</label>
        <input id="media-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nome del file…" />
        <label htmlFor="media-filter">Tipo</label>
        <select id="media-filter" value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)}>
          <option value="all">Tutti</option>
          <option value="image">Fotografie</option>
          <option value="video">Video</option>
        </select>
      </div>

      {message ? <p role="status">{message}</p> : null}
      {busy ? <p role="status">Operazione in corso…</p> : null}

      {visibleAssets.length ? (
        <ul className="media-grid">
          {visibleAssets.map((asset) => (
            <li key={asset.id}>
              {asset.media_type === "image" ? (
                <img src={`/api/media/${asset.id}`} alt={asset.alt_text || asset.file_name} loading="lazy" />
              ) : (
                <video src={`/api/media/${asset.id}`} controls preload="metadata" />
              )}
              <p><strong>{asset.file_name}</strong></p>
              <p><small>{asset.media_type === "image" ? "Fotografia" : "Video"} · {(asset.file_size / (1024 * 1024)).toFixed(1)} MB</small></p>
              {isPicker && multiple && asset.media_type === "image" ? (
                <label>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(asset.id)}
                    onChange={() => toggleSelected(asset.id)}
                  />
                  Seleziona per la galleria
                </label>
              ) : isPicker && onSelect ? (
                <button type="button" onClick={() => onSelect(asset)}>Inserisci nell'articolo</button>
              ) : (
                <button type="button" onClick={() => handleDelete(asset)} disabled={busy}>Rimuovi dalla libreria</button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>Non ci sono file che corrispondono alla ricerca. Puoi caricare una fotografia o un video dal dispositivo.</p>
      )}

      {isPicker && multiple && onSelectMany ? (
        <p>
          <button type="button" onClick={insertSelected} disabled={!selectedIds.length}>
            Inserisci galleria ({selectedIds.length} fotografie)
          </button>
        </p>
      ) : null}
      {isPicker && onClose ? <button type="button" onClick={onClose}>Chiudi libreria</button> : null}
    </section>
  );
}
