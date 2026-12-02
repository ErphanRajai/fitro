"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { normalize } from "./gyms/directory-data";

export function Combobox({
  label, name, value, options, placeholder, onChange, appearance = "coach", normalizeOption = normalize,
}: {
  label: string;
  name: string;
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (value: string) => void;
  appearance?: "coach" | "gym";
  normalizeOption?: (value: string) => string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  const [active, setActive] = useState(-1);
  const query = normalizeOption(value);
  const matching = all ? options : options.filter((option) => normalizeOption(option).includes(query));
  const visible = open && matching.length > 0;
  const optionId = (index: number) => `${id}-${index}`;

  function select(choice: string) {
    onChange(choice);
    setOpen(false);
    setActive(-1);
  }

  return (
    <div className={appearance === "coach" ? "coach-field coach-combobox" : "gym-combobox"} onBlur={(event) => {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      setOpen(false);
      setActive(-1);
    }}>
      <label htmlFor={id}>{label}</label>
      <div className={`${appearance}-input`}>
        <input id={id} name={name} type="text" value={value} placeholder={placeholder} maxLength={100} autoComplete="off"
          role="combobox" aria-autocomplete="list" aria-expanded={visible} aria-controls={`${id}-options`}
          aria-activedescendant={visible && matching[active] ? optionId(active) : undefined}
          onChange={(event) => {
            onChange(event.target.value);
            setAll(false);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Escape" && visible) {
              event.preventDefault();
              event.stopPropagation();
              setOpen(false);
              setActive(-1);
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!visible) {
                setAll(true);
                setOpen(true);
                setActive(event.key === "ArrowDown" ? 0 : options.length - 1);
              } else if (matching.length) {
                const next = event.key === "ArrowDown" ? Math.min(active + 1, matching.length - 1) : Math.max(active - 1, 0);
                setActive(next);
                document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
              }
            } else if (event.key === "Enter" && visible && matching[active]) {
              event.preventDefault();
              select(matching[active]);
            }
          }}
        />
        <button type="button" className={`${appearance}-options-toggle orange-glass-chevron`} aria-label={`همهٔ گزینه‌های ${label}`} aria-expanded={visible}
          aria-controls={`${id}-options`} onClick={() => {
            setOpen(!open || !all);
            setAll(true);
            setActive(-1);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              document.getElementById(id)?.focus();
              setOpen(true);
              setAll(true);
              setActive(event.key === "ArrowDown" ? 0 : options.length - 1);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}><ChevronDown size={16} aria-hidden="true" /></button>
      </div>
      <ul className={`${appearance}-options glass-surface`} id={`${id}-options`} role="listbox" aria-label={label} hidden={!visible}>
        {matching.map((choice, index) => (
          <li key={choice} id={optionId(index)} role="option" aria-selected={active === index}
            onMouseDown={(event) => event.preventDefault()} onClick={() => select(choice)}>{choice}</li>
        ))}
      </ul>
    </div>
  );
}
