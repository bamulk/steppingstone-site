import { letters } from "@/lib/content";
import { Stone } from "./Stone";

export function Letters() {
  return (
    <div className="letters">
      {letters.map((l) => (
        <figure key={l.id} className="letter">
          {l.pull && (
            <p className="letter-pull" aria-hidden="true">
              <Stone className="letter-pull-stone" />“{l.pull}”
            </p>
          )}
          <blockquote>
            {l.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </blockquote>
          <figcaption className="letter-from">{l.from}</figcaption>
        </figure>
      ))}
    </div>
  );
}
