"use client";

import { Node } from "@tiptap/core";
import { NodeViewContent, NodeViewWrapper, ReactNodeViewRenderer } from "@tiptap/react";

function ImageGalleryView() {
  return (
    <NodeViewWrapper className="image-gallery-node">
      <div contentEditable={false}>
        <strong>Galleria fotografica</strong>
        <p>Puoi selezionare una fotografia per spostarla o rimuoverla.</p>
      </div>
      <NodeViewContent className="image-gallery-content" />
    </NodeViewWrapper>
  );
}

export const ImageGallery = Node.create({
  name: "imageGallery",
  group: "block",
  content: "image+",
  isolating: true,
  draggable: true,
  parseHTML() {
    return [{ tag: "div[data-image-gallery]" }];
  },
  renderHTML() {
    return ["div", { "data-image-gallery": "true" }, 0];
  },
  addNodeView() {
    return ReactNodeViewRenderer(ImageGalleryView);
  },
});
