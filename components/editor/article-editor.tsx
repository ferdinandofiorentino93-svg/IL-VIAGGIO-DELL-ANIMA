"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import StarterKit from "@tiptap/starter-kit";
import { EditorContent, useEditor } from "@tiptap/react";
import type { JSONContent } from "@tiptap/core";
import { MediaLibrary } from "@/components/media/media-library";
import type { MediaAsset } from "@/lib/media/types";
import { safeVideoUrl } from "@/lib/content/article-json";
import { saveArticleContent } from "@/app/admin/articoli/actions";
import { VideoEmbed } from "./video-embed";
import { ImageGallery } from "./image-gallery";

type Props = {
  articleId?: string;
  initialContent: JSONContent;
  assets: MediaAsset[];
};

function createImageExtension() {
  return Image.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        mediaId: {
          default: null,
          parseHTML: (element) => element.getAttribute("data-media-id"),
          renderHTML: (attributes) => attributes.mediaId ? { "data-media-id": attributes.mediaId } : {},
        },
      };
    },
  }).configure({ inline: false, allowBase64: false });
}

export function ArticleEditor({ articleId, initialContent, assets }: Props) {
  const [serialized, setSerialized] = useState(JSON.stringify(initialContent));
  const [saveState, setSaveState] = useState(articleId ? "Tutte le modifiche salvate" : "Il testo verrà salvato quando crei l'articolo");
  const [showMedia, setShowMedia] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      createImageExtension(),
      Placeholder.configure({ placeholder: "Comincia a scrivere il tuo articolo…" }),
      VideoEmbed,
      ImageGallery,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        "aria-label": "Testo dell'articolo",
        class: "article-editor-surface",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      const next = currentEditor.getJSON();
      const nextValue = JSON.stringify(next);
      setSerialized(nextValue);

      if (!articleId) {
        setSaveState("Salva l'articolo per conservarlo come bozza");
        return;
      }

      if (timer.current) clearTimeout(timer.current);
      setSaveState("Modifiche da salvare…");
      timer.current = setTimeout(async () => {
        setSaveState("Salvataggio…");
        const result = await saveArticleContent(articleId, nextValue);
        setSaveState(result.ok ? "Tutte le modifiche salvate" : (result.error ?? "Salvataggio non riuscito"));
      }, 1000);
    },
  });

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function insertMedia(asset: MediaAsset) {
    if (!editor) return;

    if (asset.media_type === "image") {
      const alt = window.prompt("Descrivi brevemente la fotografia. Questa descrizione aiuta chi non può vedere l'immagine.", asset.alt_text ?? "") ?? "";
      editor.chain().focus().setImage({
        src: `/api/media/${asset.id}`,
        alt: alt.trim(),
        title: asset.caption ?? "",
        mediaId: asset.id,
      } as never).run();
    } else {
      editor.chain().focus().insertContent({
        type: "videoEmbed",
        attrs: { url: `/api/media/${asset.id}` },
      }).run();
    }

    setShowMedia(false);
  }

  function insertGallery(selected: MediaAsset[]) {
    if (!editor || !selected.length) return;
    const imageNodes = selected
      .filter((asset) => asset.media_type === "image")
      .map((asset) => ({
        type: "image",
        attrs: {
          src: `/api/media/${asset.id}`,
          alt: asset.alt_text ?? asset.file_name,
          title: asset.caption ?? "",
          mediaId: asset.id,
        },
      }));

    if (imageNodes.length === 1) {
      editor.chain().focus().insertContent(imageNodes[0]).run();
    } else if (imageNodes.length > 1) {
      editor.chain().focus().insertContent({
        type: "imageGallery",
        content: imageNodes,
      }).run();
    }
    setShowMedia(false);
  }

  function insertExternalVideo() {
    if (!editor) return;
    const safeUrl = safeVideoUrl(videoUrl.trim());
    if (!safeUrl) {
      setSaveState("Inserisci un link HTTPS valido di YouTube o Vimeo");
      return;
    }
    editor.chain().focus().insertContent({
      type: "videoEmbed",
      attrs: { url: safeUrl },
    }).run();
    setVideoUrl("");
    setShowVideo(false);
  }

  function addLink() {
    if (!editor) return;
    const value = window.prompt("Incolla il collegamento da inserire:");
    if (!value) return;
    try {
      const url = new URL(value);
      if (!["https:", "http:", "mailto:"].includes(url.protocol)) throw new Error("Protocollo non consentito");
      editor.chain().focus().extendMarkRange("link").setLink({ href: url.toString() }).run();
    } catch {
      setSaveState("Il collegamento non è valido. Usa un indirizzo web completo.");
    }
  }

  return (
    <section className="article-editor">
      <div className="editor-status" role="status" aria-live="polite">{saveState}</div>
      <div className="editor-toolbar" aria-label="Strumenti di scrittura">
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("bold")} onClick={() => editor?.chain().focus().toggleBold().run()}>Grassetto</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("italic")} onClick={() => editor?.chain().focus().toggleItalic().run()}>Corsivo</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("underline")} onClick={() => editor?.chain().focus().toggleUnderline().run()}>Sottolineato</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("heading", { level: 2 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>Titolo sezione</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("heading", { level: 3 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}>Sottotitolo</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("bulletList")} onClick={() => editor?.chain().focus().toggleBulletList().run()}>Elenco puntato</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("orderedList")} onClick={() => editor?.chain().focus().toggleOrderedList().run()}>Elenco numerato</button>
        <button type="button" disabled={!editor} aria-pressed={editor?.isActive("blockquote")} onClick={() => editor?.chain().focus().toggleBlockquote().run()}>Citazione</button>
        <button type="button" disabled={!editor} onClick={addLink}>Collegamento</button>
        <button type="button" disabled={!editor} onClick={() => editor?.chain().focus().setHorizontalRule().run()}>Separatore</button>
        <button type="button" disabled={!editor || !editor.can().undo()} onClick={() => editor?.chain().focus().undo().run()}>Annulla</button>
        <button type="button" disabled={!editor || !editor.can().redo()} onClick={() => editor?.chain().focus().redo().run()}>Ripeti</button>
      </div>

      <p>
        <button type="button" disabled={!editor} onClick={() => setShowMedia(true)}>Aggiungi fotografia o video</button>
        {" "}
        <button type="button" disabled={!editor} onClick={() => setShowVideo((current) => !current)}>Inserisci video YouTube o Vimeo</button>
      </p>

      {showVideo ? (
        <div className="video-insert-form">
          <label htmlFor="external-video-url">Indirizzo del video</label>
          <input id="external-video-url" type="url" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="https://youtu.be/… oppure https://vimeo.com/…" />
          <button type="button" onClick={insertExternalVideo}>Inserisci nel testo</button>
          <button type="button" onClick={() => setShowVideo(false)}>Annulla</button>
        </div>
      ) : null}

      <EditorContent editor={editor} />
      <input type="hidden" name="content_json" value={serialized} />

      {showMedia ? (
        <div className="media-dialog-backdrop">
          <div className="media-dialog" role="dialog" aria-modal="true" aria-label="Scegli un contenuto multimediale">
            <MediaLibrary
              initialAssets={assets}
              mode="pick"
              multiple
              onSelect={insertMedia}
              onSelectMany={insertGallery}
              onClose={() => setShowMedia(false)}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
