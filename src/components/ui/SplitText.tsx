/** Découpe un texte en lettres animables. À placer dans un parent `aria-hidden`, avec une version lisible à côté. */
export function Letters({ text, className }: { text: string; className: string }) {
  return Array.from(text).map((char, i) =>
    char === " " || char === " " ? (
      <span key={i}>&nbsp;</span>
    ) : (
      <span key={i} className={`${className} inline-block`}>
        {char}
      </span>
    ),
  );
}

/** Garde les mots entiers et anime leurs lettres. */
export function WordLetters({ text, className }: { text: string; className: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        <Letters text={word} className={className} />
      </span>
    </span>
  ));
}

/** Ligne masquée : le contenu remonte derrière son bord. */
export function MaskLine({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[.1em] -mb-[.1em]">
      <span data-line className={`block ${className}`}>
        {children}
      </span>
    </span>
  );
}
