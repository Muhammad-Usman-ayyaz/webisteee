import { Fragment } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Words (exact match, punctuation included) drawn with the gradient. */
  highlight?: string[];
  delay?: number;
  id?: string;
};

/**
 * Server-rendered heading whose words are animated by MotionLayer. The full sentence stays
 * in the DOM as normal text, so it is read correctly by screen readers and search engines.
 */
export default function SplitHeading({ text, as: Tag = "h2", className = "", highlight = [], delay, id }: Props) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className} data-split data-delay={delay}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-word">
            <span className={highlight.includes(w) ? "text-gradient" : undefined}>{w}</span>
          </span>
          {/* The space must sit outside the inline-block, or it collapses. */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
