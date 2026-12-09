"use client";

import { AnimatePresence, Reorder, motion, type Transition } from "motion/react";
import { X } from "lucide-react";
import { useId, useMemo, useRef, useState, type ClipboardEvent, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { resolveSpring, type SpringPhysics } from "@/lib/motion/springs";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type TagValidation = (tag: string) => boolean | string;

export type TagInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> & {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  maxTags?: number;
  validateTag?: TagValidation;
  suggestions?: string[];
  physics?: SpringPhysics;
  onInvalid?: (message: string) => void;
};

/** A controlled or uncontrolled form chip field with paste, validation, and spring reorder. */
export function TagInput({
  value,
  defaultValue = [],
  onChange,
  maxTags = Infinity,
  validateTag,
  suggestions = [],
  physics = "playful",
  onInvalid,
  placeholder = "Add a tag…",
  className,
  disabled,
  ...inputProps
}: TagInputProps) {
  const reducedMotion = useReducedMotion();
  const [internalTags, setInternalTags] = useState(defaultValue);
  const [inputValue, setInputValue] = useState("");
  const [invalidMessage, setInvalidMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const tags = value ?? internalTags;
  const spring = resolveSpring(physics, "playful");
  const visibleSuggestions = useMemo(
    () => suggestions.filter((suggestion) => !tags.includes(suggestion) && suggestion.toLowerCase().includes(inputValue.toLowerCase())).slice(0, 5),
    [inputValue, suggestions, tags],
  );

  function update(next: string[]) {
    if (value === undefined) setInternalTags(next);
    onChange?.(next);
  }

  function invalid(message: string) {
    setInvalidMessage(message);
    setAnnouncement(message);
    onInvalid?.(message);
  }

  function add(raw: string) {
    const tag = raw.trim();
    if (!tag) return;
    if (tags.length >= maxTags) return invalid(`You can add up to ${maxTags} tags.`);
    if (tags.some((current) => current.toLowerCase() === tag.toLowerCase())) return invalid("That tag is already here.");
    const result = validateTag?.(tag);
    if (result !== undefined && result !== true) return invalid(typeof result === "string" ? result : "That tag is not valid.");
    setInvalidMessage("");
    setAnnouncement(`${tag} added`);
    update([...tags, tag]);
    setInputValue("");
  }

  function remove(index: number) {
    const removed = tags[index];
    update(tags.filter((_tag, tagIndex) => tagIndex !== index));
    setInvalidMessage("");
    setAnnouncement(removed ? `${removed} removed` : "Tag removed");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add(inputValue);
    }
    if (event.key === "Backspace" && inputValue === "" && tags.length > 0) remove(tags.length - 1);
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text");
    if (!pasted.includes(",")) return;
    event.preventDefault();
    pasted.split(/[\n,]/).forEach(add);
  }

  const transition: Transition = reducedMotion
    ? { duration: 0.01 }
    : {
        type: "spring",
        stiffness: spring.stiffness,
        damping: spring.damping,
        mass: spring.mass,
        restDelta: spring.restDelta,
        restSpeed: spring.restSpeed,
      };

  return (
    <div className={cn("tag-input", disabled && "tag-input--disabled", className)}>
      <Reorder.Group
        axis="x"
        values={tags}
        onReorder={(next) => { update(next); setAnnouncement("Tag order updated"); }}
        as="div"
        className="tag-input__list"
        role="list"
        aria-label="Selected tags"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {tags.map((tag, index) => (
            <Reorder.Item
              key={`${tag}-${index}`}
              value={tag}
              as="span"
              layout="position"
              dragListener={!reducedMotion}
              transition={transition}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -24, scaleX: 0.82, scaleY: 1.16, rotate: -4 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scaleX: 1, scaleY: 1, rotate: 0 }}
              whileDrag={reducedMotion ? undefined : { scaleX: 1.06, scaleY: 0.9, rotate: 2, zIndex: 2 }}
              className="tag-input__tag"
              role="listitem"
            >
              <span>{tag}</span>
              <button type="button" aria-label={`Remove ${tag}`} onClick={() => remove(index)} disabled={disabled} className="tag-input__remove">
                <X aria-hidden="true" size={13} />
              </button>
            </Reorder.Item>
          ))}
        </AnimatePresence>
        <input
          ref={inputRef}
          {...inputProps}
          value={inputValue}
          disabled={disabled || tags.length >= maxTags}
          placeholder={tags.length >= maxTags ? "Maximum reached" : placeholder}
          onChange={(event) => {
            setInputValue(event.target.value);
            if (invalidMessage) setInvalidMessage("");
          }}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          className="tag-input__field"
          aria-invalid={Boolean(invalidMessage)}
          aria-describedby={invalidMessage ? errorId : undefined}
        />
      </Reorder.Group>
      <span className="sr-only" aria-live="polite">{announcement}</span>
      {visibleSuggestions.length > 0 && inputValue ? (
        <div className="tag-input__suggestions" role="listbox" aria-label="Tag suggestions">
          {visibleSuggestions.map((suggestion) => (
            <button key={suggestion} type="button" role="option" aria-selected="false" onClick={() => { add(suggestion); inputRef.current?.focus(); }}>
              {suggestion}
            </button>
          ))}
        </div>
      ) : null}
      <div className="tag-input__meta">
        {invalidMessage ? <motion.p id={errorId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tag-input__error" role="alert">{invalidMessage}</motion.p> : <span>Press Enter or comma to add · Backspace removes</span>}
        {Number.isFinite(maxTags) ? <span>{tags.length}/{maxTags}</span> : null}
      </div>
    </div>
  );
}
