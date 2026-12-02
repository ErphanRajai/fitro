"use client";

import { Phone } from "lucide-react";
import { useId, useRef, useState } from "react";

export function SupportPhone() {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const [opened, setOpened] = useState(false);
  const expanded = hovered || opened;

  return (
    <div className="fitro-info-phone"
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        if (document.activeElement === link.current) setOpened(true);
        setHovered(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !expanded) return;
        event.preventDefault();
        setOpened(false);
        setHovered(false);
        button.current?.focus();
      }}>
      <button ref={button} type="button" className="fitro-info-phone-button"
        aria-label="تلفن پشتیبانی" aria-expanded={expanded} aria-controls={id}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onClick={() => {
          setOpened((open) => !open);
          setHovered(false);
        }}>
        <Phone size={21} aria-hidden="true" />
        <span>تلفن پشتیبانی</span>
      </button>
      <span id={id} className="fitro-info-phone-number" inert={!expanded} aria-hidden={!expanded}>
        <a ref={link} href="tel:02191096491" dir="ltr">02191096491</a>
      </span>
    </div>
  );
}
