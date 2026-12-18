import { Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-white/10 px-6 py-6">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 lg:flex-row lg:text-left">

                {/* Copyright */}
                <p>
                    © {new Date().getFullYear()} PasteShare.
                    All rights reserved.
                </p>

                {/* Application Tagline */}
                <p className="flex items-center justify-center gap-2">
                    Built with
                    <Heart
                        size={15}
                        className="fill-violet-400/20 text-violet-400"
                    />
                    for effortless sharing.
                </p>

                {/* Developer Branding */}
                <p className="flex items-center justify-center gap-2 text-slate-400">
                    Designed & Developed by

                    <span className="rounded-md border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 text-xs font-bold tracking-wider text-violet-400">
                        SRT
                    </span>
                </p>

            </div>
        </footer>
    );
}