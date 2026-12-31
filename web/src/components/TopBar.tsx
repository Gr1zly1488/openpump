import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";
import { BRAND } from "../lib/brand";
import { useCoins, useConfig, useStats } from "../lib/api";
import { sol, short } from "../lib/format";
import Avatar from "./Avatar";

export default function TopBar() {
  const { data: cfg } = useConfig();
  const { data: stats } = useStats();
  const { publicKey } = useWallet();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const { data: results } = useCoins("trending", q, 8);
  const nav = useNavigate();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        ref.current?.focus();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/80 border-b border-white/10">
      <div className="max-w-[1480px] mx-auto px-3 sm:px-5 h-14 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/logo.png"
            alt="PUSH IT"
            className="h-8 w-auto object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <span className="font-head font-extrabold tracking-tight text-[17px] hidden sm:block text-white">
            {BRAND.name}
          </span>
        </Link>

        <div className="relative flex-1 max-w-[520px] mx-auto">
          <input
            ref={ref}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Search coins, tickers..."
            className="w-full rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#A3FF12]"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => nav("/create")}
            className="group inline-flex items-center gap-2 rounded-full bg-[#A3FF12] hover:bg-[#8ee600] text-black font-black uppercase tracking-wider px-4 py-2 text-sm transition-all shadow-[0_0_20px_rgba(163,255,18,0.4)]"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 -rotate-45" fill="currentColor">
              <path d="M12 2c3.2 2.1 5 6 5 11l-3 3h-4l-3-3c0-5 1.8-8.9 5-11zm0 5.2a2 2 0 100 4 2 2 0 000-4zM7.2 16.2L4 21l5.2-2.7M16.8 16.2L20 21l-5.2-2.7" />
            </svg>
            Launch
          </button>
          <WalletMultiButton
            style={{
              background: "#111",
              color: "#A3FF12",
              borderRadius: "9999px",
              fontWeight: 800,
              height: "36px",
              lineHeight: "36px",
              padding: "0 14px",
              fontSize: "13px",
              border: "1px solid rgba(163,255,18,0.4)",
            }}
          />
        </div>
      </div>
    </header>
  );
}
