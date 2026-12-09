"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
import { toggleArena, useArena } from "./arena-state";

export function SaveEvent({ slug, title, compact = false }: { slug: string; title?: string; compact?: boolean }) {
  const saved = useArena().includes(slug);
  const [unavailable, setUnavailable] = useState(false);
  return <div>
    <button type="button" className="rf-button" aria-pressed={saved}
      aria-label={compact ? `Remove ${title} from My Arena` : undefined}
      onClick={() => setUnavailable(!toggleArena(slug))}>
      <Bookmark aria-hidden="true" size={17} fill={saved ? "currentColor" : "none"} />
      {compact ? "Remove" : saved ? "Saved to My Arena" : "Save to My Arena"}
    </button>
    {unavailable && <p role="alert">Browser storage is unavailable.</p>}
  </div>;
}
