import Image from "next/image";
import Link from "next/link";
import { Brew } from "@/types/brew";

interface BrewListItemProps {
  brew: Brew;
  index: number;
}

export default function BrewListItem({ brew, index }: BrewListItemProps) {
  return (
    <Link href={`/brew/${encodeURIComponent(brew.name)}`} className="brew-list-link">
      <div className="brew-list-item">
        <span className="brew-list-item__num">{String(index + 1).padStart(2, "0")}</span>

        <div className="brew-list-item__thumb">
          <Image
            src={brew.image}
            alt={brew.name}
            fill
            className="object-cover"
            sizes="64px"
            priority={index === 0}
          />
        </div>

        <div className="brew-list-item__body">
          <span className="brew-list-item__name">{brew.name}</span>
          <span className="brew-list-item__origin">{brew.origin.toUpperCase()}</span>
        </div>

        <div className="brew-list-item__tags">
          {brew.taste_profile.slice(0, 2).map((t) => (
            <span key={t} className="brew-list-item__tag">{t.toUpperCase()}</span>
          ))}
        </div>

        <span className="brew-list-item__badge">{brew.roast.toUpperCase()}</span>
        <span className="brew-list-item__arrow">→</span>
      </div>
    </Link>
  );
}
