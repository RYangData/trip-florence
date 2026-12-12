import { Fragment } from "react";

/* Personal values (booking references, seats, street addresses) are replaced
   in the source data by a run of bullets. This renders each run as a small
   dashed chip that says "hidden for privacy" to screen readers, so it reads
   as deliberate. The real values are not in the project's deployed files. */
export function Masked({ children }: { children: string }) {
  return (
    <>
      {children.split(/(•{3,})/).map((part, i) =>
        /^•{3,}$/.test(part) ? (
          <span
            key={i}
            className="masked"
            role="img"
            aria-label="hidden for privacy"
            title="Hidden for privacy"
          >
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
