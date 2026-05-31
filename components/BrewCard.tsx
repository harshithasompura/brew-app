import Image from "next/image";
import Link from "next/link";
import { Brew } from "@/types/brew";

interface BrewCardProps {
  brew: Brew;
  index: number;
}

export default function BrewCard({ brew, index }: BrewCardProps) {
  return (
    <Link href={`/brew/${encodeURIComponent(brew.name)}`} className="brew-card-link">
      <div className="brew-card">
        <div className="brew-card__image-wrap">
          <Image
            src={brew.image}
            alt={brew.name}
            fill
            className="object-cover"
            sizes="240px"
            priority={index === 0}
          />
          <span className="brew-card__badge">{brew.roast.toUpperCase()}</span>
        </div>

        <div className="brew-card__caption">
          <div className="brew-card__name">{brew.name}</div>
          <div className="brew-card__origin">{brew.origin}</div>
        </div>
      </div>
    </Link>
  );
}
