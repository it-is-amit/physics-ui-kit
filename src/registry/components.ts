import type { PhysicsConfig } from "@/lib/physics/config";

export type PropRow = {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
};

export type ComponentMeta = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: "Motion" | "Matter";
  color: string;
  file: string;
  dependencies: string[];
  physics: Partial<PhysicsConfig>;
  props: PropRow[];
  accessibility: string[];
  related: string[];
};

export const components: ComponentMeta[] = [
  {
    slug: "elastic-button",
    name: "Elastic Button",
    shortName: "Button",
    description: "A button with a soft press, a springy release, and an optional magnetic pull.",
    category: "Motion",
    color: "bg-peach",
    file: "elastic-button.tsx",
    dependencies: ["motion"],
    physics: { bounce: 0.65 },
    props: [
      {
        name: "variant",
        type: '"solid" | "outline" | "ghost"',
        defaultValue: '"solid"',
        description: "Visual treatment.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Touch target and padding.",
      },
      {
        name: "magnetic",
        type: "boolean",
        defaultValue: "false",
        description: "Pull toward a nearby pointer.",
      },
      { name: "stiffness", type: "number", defaultValue: "420", description: "Spring stiffness." },
      { name: "damping", type: "number", defaultValue: "24", description: "Spring damping." },
    ],
    accessibility: [
      "Uses a native button element and keeps the disabled state still.",
      "Reduced motion removes the spring without removing the action.",
      "Focus rings remain visible against both themes.",
    ],
    related: ["bouncy-modal", "draggable-card-stack"],
  },
  {
    slug: "gravity-toast",
    name: "Gravity Toast",
    shortName: "Toast",
    description:
      "Notifications that fall into a small stack, collide, and politely get out of the way.",
    category: "Matter",
    color: "bg-lime",
    file: "gravity-toast.tsx",
    dependencies: ["matter-js"],
    physics: { gravity: 1.05, bounce: 0.22, friction: 0.38 },
    props: [
      {
        name: "title",
        type: "string",
        defaultValue: "required",
        description: "Short notification title.",
      },
      {
        name: "description",
        type: "string",
        defaultValue: "—",
        description: "Optional supporting copy.",
      },
      {
        name: "tone",
        type: '"info" | "success" | "error"',
        defaultValue: '"info"',
        description: "Visual and live-region urgency.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "4200",
        description: "Time visible in milliseconds.",
      },
    ],
    accessibility: [
      "Uses polite status announcements, with assertive error announcements.",
      "Dismiss buttons are real buttons with labels.",
      "The stage is pointer-transparent so it cannot steal page scrolling.",
    ],
    related: ["falling-tags", "bouncy-modal"],
  },
  {
    slug: "draggable-card-stack",
    name: "Draggable Card Stack",
    shortName: "Card Stack",
    description: "A top card you can drag, fling, keep, dismiss, or steer with arrow keys.",
    category: "Motion",
    color: "bg-lilac",
    file: "draggable-card-stack.tsx",
    dependencies: ["motion"],
    physics: { bounce: 0.5 },
    props: [
      {
        name: "items",
        type: "{ id: string; content: ReactNode }[]",
        defaultValue: "required",
        description: "Cards, ordered top-first.",
      },
      {
        name: "onSwipe",
        type: "(id, direction) => void",
        defaultValue: "—",
        description: "Called after a card leaves.",
      },
      {
        name: "threshold",
        type: "number",
        defaultValue: "120",
        description: "Distance threshold in pixels.",
      },
      {
        name: "physics",
        type: "{ stiffness, damping }",
        defaultValue: "—",
        description: "Return spring settings.",
      },
    ],
    accessibility: [
      "The stack is a focusable region with ArrowLeft and ArrowRight alternatives.",
      "Dismiss, Keep, and Undo buttons work without a pointer.",
      "Touch dragging is limited to the card, not the page.",
    ],
    related: ["elastic-button", "bouncy-modal"],
  },
  {
    slug: "falling-tags",
    name: "Falling Tags",
    shortName: "Tags",
    description: "Pill-shaped labels that tumble into a box, pile up, and remain draggable.",
    category: "Matter",
    color: "bg-sky",
    file: "falling-tags.tsx",
    dependencies: ["matter-js"],
    physics: { gravity: 1, bounce: 0.5, friction: 0.1 },
    props: [
      {
        name: "items",
        type: "string[] | FallingTag[]",
        defaultValue: "required",
        description: "Labels, optionally with colors.",
      },
      {
        name: "height",
        type: "number",
        defaultValue: "280",
        description: "Stage height in pixels.",
      },
      {
        name: "onTagClick",
        type: "(label) => void",
        defaultValue: "—",
        description: "Called when a tag is tapped.",
      },
      {
        name: "physics",
        type: "Partial<PhysicsConfig>",
        defaultValue: "—",
        description: "Gravity and collision settings.",
      },
    ],
    accessibility: [
      "Tag labels stay as real text inside buttons.",
      "Each tag is keyboard focusable and clickable.",
      "Reduced motion renders a normal wrapping chip list.",
    ],
    related: ["gravity-toast", "draggable-card-stack"],
  },
  {
    slug: "bouncy-modal",
    name: "Bouncy Modal",
    shortName: "Modal",
    description:
      "An accessible Radix dialog that opens with weight and can be pulled down to close.",
    category: "Motion",
    color: "bg-peach",
    file: "bouncy-modal.tsx",
    dependencies: ["motion", "@radix-ui/react-dialog"],
    physics: { bounce: 0.7 },
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "required",
        description: "Controlled open state.",
      },
      {
        name: "onOpenChange",
        type: "(open) => void",
        defaultValue: "required",
        description: "Controlled state callback.",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "required",
        description: "Accessible dialog title.",
      },
      {
        name: "description",
        type: "string",
        defaultValue: "—",
        description: "Optional accessible description.",
      },
      {
        name: "physics",
        type: "{ stiffness, damping, dismissThreshold }",
        defaultValue: "—",
        description: "Spring and drag settings.",
      },
    ],
    accessibility: [
      "Radix supplies focus trapping, Escape handling, and dialog semantics.",
      "The close control has an explicit accessible name.",
      "Reduced motion keeps the dialog static and fully functional.",
    ],
    related: ["elastic-button", "gravity-toast"],
  },
];

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug);
}
