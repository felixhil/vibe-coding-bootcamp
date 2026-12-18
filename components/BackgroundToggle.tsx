"use client";

import { useEffect, useState } from "react";

const COLORS = ["#FFFFFF", "#FEF3C7", "#DBEAFE", "#DCFCE7", "#FCE7F3", "#EDE9FE"];

export default function BackgroundToggle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    document.body.style.background = COLORS[index];
  }, [index]);

  return (
    <button
      type="button"
      onClick={() => setIndex((i) => (i + 1) % COLORS.length)}
      className="mt-10 rounded-full bg-[#E8503E] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#d4402f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8503E] focus-visible:ring-offset-2"
    >
      Hintergrundfarbe wechseln
    </button>
  );
}
