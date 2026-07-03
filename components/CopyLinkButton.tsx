"use client";

import { useState } from "react";

export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-indigo-600 bg-white px-6 py-4 text-base font-bold text-indigo-600 transition-all duration-200 hover:scale-105 hover:bg-indigo-50 active:scale-95"
    >
      {copied ? "링크가 복사되었어요! ✅" : "결과 링크 복사하기 🔗"}
    </button>
  );
}
