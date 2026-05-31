"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Brew } from "@/types/brew";
import { getBrewByName } from "@/lib/api";

export default function BrewDetailPage() {
  const { name } = useParams();
  const router = useRouter();
  const [brew, setBrew] = useState<Brew | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBrew() {
      try {
        const decoded = decodeURIComponent(name as string);
        const data = await getBrewByName(decoded);
        setBrew(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchBrew();
  }, [name]);

  if (loading) {
    return (
      <main className="detail-main">
        <p className="loading-text">☕ BREWING...</p>
      </main>
    );
  }

  if (!brew) {
    return (
      <main className="detail-main">
        <p className="empty-text">BREW NOT FOUND.</p>
      </main>
    );
  }

  return (
    <main className="detail-main">
      <button type="button" className="detail-back" onClick={() => router.back()}>
        ← BACK
      </button>

      <div className="detail-card">
        <div className="detail-card__image-wrap">
          <Image
            src={brew.image}
            alt={brew.name}
            fill
            className="object-cover"
            sizes="440px"
          />
          <span className="detail-card__badge">{brew.roast.toUpperCase()}</span>
        </div>

        <div className="detail-card__caption">
          <div className="detail-card__name">{brew.name}</div>
          <div className="detail-card__origin">{brew.origin}</div>
        </div>
      </div>

      <div className="detail-info">
        <p className="detail-info__section-label">░ TASTING NOTES</p>

        <div className="detail-info__tags">
          {brew.taste_profile.map((taste) => (
            <span key={taste} className="detail-info__tag">
              {taste.toUpperCase()}
            </span>
          ))}
        </div>

        <p className="detail-info__divider">░░░░░░░░░░░░░░░░░░░░░░░░</p>

        <div>
          {[
            { label: "ORIGIN", value: brew.origin },
            { label: "ROAST", value: brew.roast },
          ].map(({ label, value }) => (
            <div key={label} className="detail-info__row">
              <span className="detail-info__row-label">{label}</span>
              <span className="detail-info__row-value">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
