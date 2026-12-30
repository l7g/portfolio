import type { Entry } from "@/content/profile";

type Props = { items: Entry[] };

export function Timeline({ items }: Props) {
  return (
    <ol className="space-y-6 print:space-y-3">
      {items.map((item) => (
        <li key={item.title} className="grid gap-x-4 sm:grid-cols-[10rem_1fr]">
          <p className="font-bold whitespace-nowrap">{item.when}</p>
          <div className="min-w-0 space-y-2 print:space-y-0">
            <h3 className="font-bold">{item.title}</h3>
            <p>{item.text}</p>
            {item.link && (
              <a href={item.link.href} className="font-bold underline">
                {item.link.label}
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
