import type { SpringPhysics } from "@/lib/motion/springs";

export type PropRow = { name: string; type: string; defaultValue: string; description: string };

export type ComponentMeta = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: "Controls" | "Feedback" | "Overlays" | "Gestures" | "Forms";
  color: string;
  file: string;
  dependencies: string[];
  physics: SpringPhysics;
  props: PropRow[];
  accessibility: string[];
  checklist: string[];
  related: string[];
};

export const components: ComponentMeta[] = [
  {
    slug: "press-button", name: "Press Button", shortName: "PressButton",
    description: "A tactile action button for save, publish, confirm, and destructive workflows.", category: "Controls", color: "accent",
    file: "press-button.tsx", dependencies: ["motion", "@radix-ui/react-slot"], physics: "snappy",
    props: [
      { name: "variant", type: '"solid" | "outline" | "ghost" | "danger"', defaultValue: '"solid"', description: "Visual and semantic tone." },
      { name: "status", type: '"idle" | "loading" | "success" | "error"', defaultValue: '"idle"', description: "Controlled async state." },
      { name: "holdToConfirm", type: "boolean", defaultValue: "false", description: "Require an uninterrupted 800ms hold." },
      { name: "magnetic", type: "boolean", defaultValue: "false", description: "Pull toward a nearby pointer." },
      { name: "physics", type: "SpringPhysics", defaultValue: '"snappy"', description: "Named preset or custom spring." },
    ],
    accessibility: ["Uses a native button by default with Space and Enter support.", "Loading disables the action and exposes aria-busy.", "Hold-to-confirm has the same keyboard path as pointer input."],
    checklist: ["Interrupt a press with another click.", "Move slowly and quickly across the magnetic field.", "Hold, release early, then hold until confirmation.", "Try status changes with reduced motion enabled."], related: ["drop-toast", "bouncy-modal"],
  },
  {
    slug: "drop-toast", name: "Toast", shortName: "Toaster",
    description: "Recoverable feedback for saves, uploads, errors, and background work without blocking the task.", category: "Feedback", color: "orange",
    file: "drop-toast.tsx", dependencies: ["motion"], physics: "bouncy",
    props: [
      { name: "position", type: '"top-center" | "top-right" | "bottom-center" | "bottom-right"', defaultValue: '"top-center"', description: "Viewport anchor." },
      { name: "duration", type: "number", defaultValue: "5000", description: "Timer in milliseconds." },
      { name: "action", type: "{ label, onClick }", defaultValue: "—", description: "Optional recovery action." },
      { name: "dismissible", type: "boolean", defaultValue: "true", description: "Allow close, Escape, and swipe." },
    ],
    accessibility: ["Announces status politely and errors assertively.", "Hover and focus pause the timer.", "Actions, close buttons, and Escape remain keyboard accessible."],
    checklist: ["Interrupt the entrance with a swipe.", "Flick fast, then drag slowly and release before the threshold.", "Hover the stack and verify timers pause.", "Try an Undo action and reduced motion."], related: ["press-button", "swipe-row"],
  },
  {
    slug: "bouncy-modal", name: "Bouncy Modal", shortName: "BouncyModal",
    description: "A focused dialog for invites, confirmations, and short forms that should not lose their place.", category: "Overlays", color: "violet",
    file: "bouncy-modal.tsx", dependencies: ["motion", "@radix-ui/react-dialog"], physics: "bouncy",
    props: [
      { name: "from", type: '"trigger" | "top" | "bottom"', defaultValue: '"trigger"', description: "Entrance origin." },
      { name: "dismissible", type: "boolean", defaultValue: "true", description: "Outside and drag dismissal." },
      { name: "physics", type: "SpringPhysics", defaultValue: '"bouncy"', description: "Entrance and exit spring." },
      { name: "title", type: "string", defaultValue: "required", description: "Accessible dialog title." },
    ],
    accessibility: ["Radix supplies focus trapping, Escape, aria, and scroll locking.", "Dismissible false keeps focus in the form and gives a visible wobble.", "Reduced motion fades without removing semantics or close controls."],
    checklist: ["Open then press Escape mid-entrance.", "Close from the button and click outside.", "Drag down slowly, then flick quickly.", "Open with dismissible false and try outside plus reduced motion."], related: ["snap-sheet", "press-button"],
  },
  {
    slug: "snap-sheet", name: "Snap Sheet", shortName: "SnapSheet",
    description: "A detail surface for mobile and desktop that reveals context without taking users away from the task.", category: "Overlays", color: "blue",
    file: "snap-sheet.tsx", dependencies: ["motion", "@radix-ui/react-dialog"], physics: "natural",
    props: [
      { name: "snapPoints", type: "(string | number)[]", defaultValue: '["30%", "60%", "100%"]', description: "Available heights or widths." },
      { name: "defaultSnap", type: "number | SnapPoint", defaultValue: "1", description: "Initial point." },
      { name: "side", type: '"bottom" | "right"', defaultValue: '"bottom"', description: "Responsive presentation." },
      { name: "physics", type: "SpringPhysics", defaultValue: '"natural"', description: "Snap settle spring." },
    ],
    accessibility: ["Radix handles dialog semantics and focus management.", "Content scrolls independently; the header is the drag handle.", "Escape, backdrop, close button, and drag-down all close."],
    checklist: ["Drag slowly across each snap point.", "Flick up and down to skip a point.", "Scroll content and then drag the header.", "Try side right, keyboard Escape, and reduced motion."], related: ["bouncy-modal", "tag-input"],
  },
  {
    slug: "swipe-row", name: "Swipe Row", shortName: "SwipeRow",
    description: "An inbox-grade list row for archive, delete, pin, and snooze actions on touch or keyboard.", category: "Gestures", color: "green",
    file: "swipe-row.tsx", dependencies: ["motion"], physics: "natural",
    props: [
      { name: "actions", type: "SwipeAction[]", defaultValue: "required", description: "Actions revealed behind the row." },
      { name: "onCommit", type: "() => void", defaultValue: "—", description: "Called after a full destructive swipe." },
      { name: "commitThreshold", type: "number", defaultValue: "0.7", description: "Fraction of action width to commit." },
      { name: "physics", type: "SpringPhysics", defaultValue: '"natural"', description: "Open and close spring." },
    ],
    accessibility: ["A focused row responds to Enter, Space, and Delete.", "Actions are real buttons and are only tabbable when visible.", "Results are announced through a polite live region."],
    checklist: ["Open with a slow drag and release early.", "Flick quickly to reveal and commit.", "Use the action menu and keyboard Delete.", "Interrupt the row while it is settling."], related: ["drop-toast", "snap-sheet"],
  },
  {
    slug: "tag-input", name: "Tag Input", shortName: "TagInput",
    description: "A form-ready recipient, label, and filter field with validation, suggestions, paste, and reorder.", category: "Forms", color: "yellow",
    file: "tag-input.tsx", dependencies: ["motion"], physics: "playful",
    props: [
      { name: "value", type: "string[]", defaultValue: "—", description: "Controlled tag values." },
      { name: "maxTags", type: "number", defaultValue: "Infinity", description: "Maximum number of tags." },
      { name: "validateTag", type: "(tag) => boolean | string", defaultValue: "—", description: "Validation callback." },
      { name: "suggestions", type: "string[]", defaultValue: "[]", description: "Optional filtered suggestions." },
    ],
    accessibility: ["Uses a labelled native input and list semantics for chips.", "Enter, comma, Backspace, paste, and remove buttons work without drag.", "Validation errors use an alert region and aria-invalid."],
    checklist: ["Add with Enter, comma, and a comma-separated paste.", "Drag slowly and quickly to reorder.", "Remove the last tag with Backspace.", "Try duplicate, max-count, invalid, and reduced-motion states."], related: ["snap-sheet", "press-button"],
  },
];

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug);
}
