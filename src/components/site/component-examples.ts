import type { ComponentMeta } from "@/registry/components";

const snippets: Record<string, string> = {
  "press-button": `<PressButton physics="snappy" magnetic>\n  Save changes\n</PressButton>`,
  "drop-toast": `toast.success("Message archived", {\n  action: { label: "Undo", onClick: undo },\n})`,
  "bouncy-modal": `<BouncyModal open={open} onOpenChange={setOpen}\n  title="Compose message" physics="bouncy">\n  <ComposeForm />\n</BouncyModal>`,
  "snap-sheet": `<SnapSheet open={open} onOpenChange={setOpen}\n  snapPoints={["30%", "60%", "100%"]}>\n  <MessageDetails />\n</SnapSheet>`,
  "swipe-row": `<SwipeRow actions={actions} onCommit={archive}>\n  <MessagePreview />\n</SwipeRow>`,
  "tag-input": `<TagInput value={recipients} onChange={setRecipients}\n  suggestions={contacts} maxTags={8} />`,
};

export function componentExample(component: ComponentMeta) {
  return snippets[component.slug] ?? "";
}
