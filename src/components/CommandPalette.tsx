"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type PaletteItem = { label: string; href: string; hint?: string };

export function CommandPalette({ items }: { items: PaletteItem[] }) {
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
        <span className="muted">Search</span>
        <kbd>⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="palette"
        aria-label="Search or jump to"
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
            placeholder="Search or jump to…"
            aria-label="Search"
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
          <p className="palette__empty">No results.</p>
        )}
      </dialog>
    </>
  );
}
