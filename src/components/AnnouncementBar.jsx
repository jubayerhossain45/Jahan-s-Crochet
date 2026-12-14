import { useState } from "react";
import { X } from "lucide-react";
import { storeConfig } from "../config/store";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible || !storeConfig.announcementText) return null;

  return (
    <div className="bg-[#F0EAE0] text-[#352D28] border-b border-[#352D28]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-center relative">
        <p className="text-xs sm:text-[13px] tracking-wide text-center truncate pr-8">
          {storeConfig.announcementText}
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 sm:right-5 p-1.5 text-[#81766C] hover:text-[#352D28] transition-colors rounded focus-visible:outline-2 focus-visible:outline-[#55443A]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
