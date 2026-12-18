import { Clipboard, Code2 } from "lucide-react";

export default function Navbar() {
    return (
        <header className="border-b border-white/10">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

                {/* Brand Logo */}
                <a href="/" className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-600 p-2.5 shadow-lg shadow-violet-600/20">
                        <Clipboard size={22} className="text-white" />
                    </div>

                    {/* Brand Name and SRT Branding */}
                    <div className="flex flex-col">
                        <span className="text-xl font-bold leading-tight text-white">
                            Paste<span className="text-violet-400">Share</span>
                        </span>

                        <span className="mt-1 text-[9px] font-medium tracking-[0.18em] text-slate-400">
                            POWERED BY{" "}
                            <span className="font-bold text-violet-400">
                                SRT
                            </span>
                        </span>
                    </div>
                </a>

                {/* Navbar Tagline */}
                <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
                    <Code2 size={18} />
                    <span>Simple Text Sharing</span>
                </div>

            </nav>
        </header>
    );
}