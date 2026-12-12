type StudioLogoProps = {
  tone?: "ink" | "paper"
  className?: string
  draw?: boolean
}

export function StudioLogo({
  tone = "ink",
  className = "",
  draw = false,
}: StudioLogoProps) {
  const ink = tone === "paper" ? "#f7f7f5" : "#181818"
  const accent = "#40C3C5"

  return (
    <svg
      viewBox="240 190 1695 365"
      role="img"
      aria-label="Aidin Studio"
      className={`${draw ? "logo-draw" : ""} ${className}`}
    >
      <g
        fill="none"
        stroke={ink}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="40"
      >
        <path d="M286 510 L465 237 Q467 233 471 241 L615 465 Q642 508 711 508 H775 C841 508 879 480 879 438 C879 350 625 380 625 297 C625 255 666 233 712 233 H874" />
        <path d="M351 414 H583" />
        <path d="M965 234 V461 Q965 512 1015 512 Q1042 512 1054 498 M908 325 H1041" />
        <path d="M1101 330 V415 C1101 479 1131 512 1188 512 C1245 512 1275 479 1275 415 V330" />
        <ellipse cx="1436" cy="421" rx="102" ry="92" />
        <path d="M1540 232 V510 M1622 330 V510" />
        <ellipse cx="1790" cy="421" rx="103" ry="92" />
      </g>
      <circle className="logo-dot" cx="1622" cy="246" r="29" fill={ink} />
      <g
        fill="none"
        stroke={accent}
        strokeWidth="18"
        strokeLinejoin="round"
      >
        <path d="M466 280 Q467 279 468 282 L536 388 H397 Z" />
        <ellipse cx="1436" cy="421" rx="73" ry="63" />
        <ellipse cx="1790" cy="421" rx="74" ry="63" />
      </g>
    </svg>
  )
}
