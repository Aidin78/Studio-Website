type RollTextProps = {
  text: string
  className?: string
}

/**
 * Letters roll up and are replaced by a copy from below when the closest
 * `.roll-trigger` ancestor is hovered or focused.
 */
export function RollText({ text, className = "" }: RollTextProps) {
  const chars = Array.from(text)
  const line = (clone: boolean) => (
    <span className={`roll__line ${clone ? "roll__line--clone" : ""}`} aria-hidden="true">
      {chars.map((char, index) => (
        <span key={index} className="roll__char" style={{ "--i": index } as React.CSSProperties}>
          {char === " " ? " " : char}
        </span>
      ))}
    </span>
  )

  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{text}</span>
      {line(false)}
      {line(true)}
    </span>
  )
}
