import { FileCode, Trash2 } from "lucide-react";

export default function PasteEditor({ content, setContent }) {
    const lines = content ? content.split("\n").length : 0;

    return (
        <div>
            <div className="mb-4 flex items-center justify-between">
                <label
                    htmlFor="paste-content"
                    className="flex items-center gap-2 font-semibold text-white"
                >
                    <FileCode size={19} className="text-violet-400" />
                    Paste Content
                </label>

                <button
                    type="button"
                    onClick={() => setContent("")}
                    disabled={!content}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 disabled:opacity-40"
                >
                    <Trash2 size={16} />
                    Clear
                </button>
            </div>

            <textarea
                id="paste-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste your text, code, notes or anything here..."
                spellCheck={false}
                required
                className="min-h-72 w-full resize-y rounded-xl border border-slate-700 bg-[#090e1a] p-5 font-mono text-sm leading-7 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-violet-500"
            />

            <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>{lines} lines</span>
                <span>{content.length} characters</span>
            </div>
        </div>
    );
}