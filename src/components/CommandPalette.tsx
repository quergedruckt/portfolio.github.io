"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type PaletteItem = { label: string; href: string; hint?: string };

export type PaletteLabels = { search: string; dialog: string; placeholder: string; input: string; empty: string };

export function CommandPalette({ items, labels }: { items: PaletteItem[]; labels: PaletteLabels }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  const results = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        dialogRef.current?.showModal();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="search-button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
      >
        <span className="muted">{labels.search}</span>
        <kbd>⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="palette"
        aria-label={labels.dialog}
        onClose={() => setQuery("")}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            dialogRef.current?.querySelector<HTMLAnchorElement>("a")?.click();
          }}
        >
          <input
            className="palette__input"
            type="search"
            placeholder={labels.placeholder}
            aria-label={labels.input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />
        </form>
        {results.length > 0 ? (
          <ul className="palette__list">
            {results.map((item) => (
              <li key={item.href + item.label}>
                <Link href={item.href} onClick={close}>
                  <span>{item.label}</span>
                  {item.hint ? <span className="muted">{item.hint}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="palette__empty">{labels.empty}</p>
        )}
      </dialog>
    </>
  );
}
