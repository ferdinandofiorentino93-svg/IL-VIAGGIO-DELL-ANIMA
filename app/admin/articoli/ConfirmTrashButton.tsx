"use client";

export function ConfirmTrashButton() {
  return (
    <button
      type="submit"
      onClick={(event) => {
        const confirmed = window.confirm("Vuoi spostare questo articolo nel cestino? Potrai recuperarlo in seguito.");
        if (!confirmed) event.preventDefault();
      }}
    >
      Sposta nel cestino
    </button>
  );
}
