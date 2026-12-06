import { Clock, Eye } from "lucide-react";

export default function PasteSettings({
    ttl,
    setTtl,
    maxViews,
    setMaxViews,
}) {
    const inputClass =
        "w-full rounded-lg border border-slate-700 bg-[#090e1a] px-4 py-3 text-sm text-slate-200 outline-none focus:border-violet-500";

    return (
        <div className="grid gap-5 sm:grid-cols-2">
            <div>
                <label
                    htmlFor="expiration"
                    className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                    <Clock size={17} className="text-violet-400" />
                    Expiration Time
                </label>

                <select
                    id="expiration"
                    value={ttl}
                    onChange={(e) => setTtl(e.target.value)}
                    className={inputClass}
                >
                    <option value="">Never expire</option>
                    <option value="60">1 minute</option>
                    <option value="300">5 minutes</option>
                    <option value="600">10 minutes</option>
                    <option value="3600">1 hour</option>
                    <option value="86400">1 day</option>
                    <option value="604800">7 days</option>
                    <option value="2592000">30 days</option>
                </select>

                <p className="mt-2 text-xs text-slate-500">
                    Paste becomes unavailable after this time.
                </p>
            </div>

            <div>
                <label
                    htmlFor="max-views"
                    className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                    <Eye size={17} className="text-violet-400" />
                    Maximum Views
                </label>

                <input
                    id="max-views"
                    type="number"
                    min="1"
                    max="2147483647"
                    step="1"
                    value={maxViews}
                    onChange={(e) => setMaxViews(e.target.value)}
                    placeholder="Unlimited"
                    className={inputClass}
                />

                <p className="mt-2 text-xs text-slate-500">
                    Leave empty to allow unlimited views.
                </p>
            </div>
        </div>
    );
}