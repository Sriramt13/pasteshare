import {
    CheckCircle2,
    Copy,
    ExternalLink,
    Plus,
} from "lucide-react";

import toast from "react-hot-toast";

export default function ShareResult({ result, onReset }) {
    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(result.url);
            toast.success("Link copied to clipboard!");
        } catch {
            toast.error("Unable to copy. Please copy manually.");
        }
    };

    return (
        <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
            <div className="mb-4 flex items-center gap-3">
                <CheckCircle2
                    size={25}
                    className="text-emerald-400"
                />

                <div>
                    <h2 className="font-semibold text-emerald-400">
                        Paste created successfully!
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        Your shareable link is ready.
                    </p>
                </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    type="text"
                    aria-label="Shareable paste URL"
                    value={result.url}
                    readOnly
                    onFocus={(e) => e.target.select()}
                    className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-300 outline-none"
                />

                <button
                    type="button"
                    onClick={copyLink}
                    className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
                >
                    <Copy size={17} />
                    Copy
                </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:border-violet-500"
                >
                    <ExternalLink size={16} />
                    Open Paste
                </a>

                <button
                    type="button"
                    onClick={onReset}
                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:border-violet-500"
                >
                    <Plus size={16} />
                    New Paste
                </button>
            </div>
        </div>
    );
}