import { Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-white/10 px-6 py-6">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
                <p>
                    © {new Date().getFullYear()} PasteShare.
                    All rights reserved.
                </p>

                <p className="flex items-center gap-2">
                    Built with
                    <Heart size={15} className="text-violet-400" />
                    for effortless sharing.
                </p>
            </div>
        </footer>
    );
}