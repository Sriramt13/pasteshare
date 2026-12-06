import { Clipboard, Code2 } from "lucide-react";

export default function Navbar() {
    return (
        <header className="border-b border-white/10">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                <a href="/" className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-600 p-2.5">
                        <Clipboard size={22} className="text-white" />
                    </div>

                    <span className="text-xl font-bold text-white">
                        Paste<span className="text-violet-400">Share</span>
                    </span>
                </a>

                <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Code2 size={18} />
                    <span>Simple Text Sharing</span>
                </div>
            </nav>
        </header>
    );
}