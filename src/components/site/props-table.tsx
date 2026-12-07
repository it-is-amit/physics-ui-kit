import type { PropRow } from "@/registry/components";

export function PropsTable({ props }: { props: PropRow[] }) {
  return (
    <div className="overflow-x-auto rounded-[20px] border-2 border-ink/15">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead className="bg-ink/5 text-xs uppercase tracking-[0.14em] text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-bold">
              Prop
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Type
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Default
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              What it does
            </th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name} className="border-t border-ink/10 align-top">
              <th scope="row" className="px-4 py-4 font-mono text-xs text-accent">
                {prop.name}
              </th>
              <td className="px-4 py-4 font-mono text-xs text-muted">{prop.type}</td>
              <td className="px-4 py-4 font-mono text-xs text-muted">{prop.defaultValue}</td>
              <td className="px-4 py-4 text-muted">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
