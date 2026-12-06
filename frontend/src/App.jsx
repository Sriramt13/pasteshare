import { useState } from "react";

import {
  Link2,
  LoaderCircle,
  Zap,
  Clock,
  ShieldCheck,
} from "lucide-react";

import toast, { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import PasteEditor from "./components/PasteEditor";
import PasteSettings from "./components/PasteSettings";
import ShareResult from "./components/ShareResult";
import Footer from "./components/Footer";

import { createPaste } from "./services/pasteService";

export default function App() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCreatePaste = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!content.trim()) {
      toast.error("Please enter some content");
      return;
    }

    if (
      maxViews !== "" &&
      (!Number.isInteger(Number(maxViews)) ||
        Number(maxViews) < 1 ||
        Number(maxViews) > 2147483647)
    ) {
      toast.error("Enter a valid maximum view count");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      // Prepare request body
      const pasteData = {
        content,
      };

      // Include expiration only if selected
      if (ttl !== "") {
        pasteData.ttl_seconds = Number(ttl);
      }

      // Include view limit only if entered
      if (maxViews !== "") {
        pasteData.max_views = Number(maxViews);
      }

      // Call backend API
      const response = await createPaste(pasteData);

      setResult(response);

      toast.success("Paste created successfully!");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setContent("");
    setTtl("");
    setMaxViews("");
    setResult(null);
  };

  const features = [
    {
      icon: Zap,
      title: "Instant Sharing",
      description: "Generate a shareable link in seconds.",
    },
    {
      icon: Clock,
      title: "Auto Expiration",
      description: "Control when your content expires.",
    },
    {
      icon: ShieldCheck,
      title: "Safe Rendering",
      description: "Content is displayed as plain text.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#080c16] text-white">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#172033",
            color: "#ffffff",
            border: "1px solid #334155",
          },
        }}
      />

      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5">
        {/* Hero section */}
        <section className="py-14 text-center sm:py-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-300">
            <Zap size={14} />
            Simple. Fast. No sign-up.
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Paste. Share.
            <span className="text-violet-400"> Done.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-400">
            Share text, code and notes instantly with anyone.
            Create a paste, generate a link and control
            when it expires.
          </p>
        </section>

        {/* Create paste form */}
        <section className="rounded-2xl border border-slate-800 bg-[#111827] p-5 shadow-2xl sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-semibold">
              Create a new paste
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Enter your content and customize sharing settings.
            </p>
          </div>

          <form
            onSubmit={handleCreatePaste}
            className="space-y-7"
          >
            <PasteEditor
              content={content}
              setContent={setContent}
            />

            <div className="border-t border-slate-800" />

            <PasteSettings
              ttl={ttl}
              setTtl={setTtl}
              maxViews={maxViews}
              setMaxViews={setMaxViews}
            />

            <button
              type="submit"
              disabled={loading || !content.trim()}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                  Creating Paste...
                </>
              ) : (
                <>
                  <Link2 size={20} />
                  Create Paste
                </>
              )}
            </button>
          </form>

          {result && (
            <ShareResult
              result={result}
              onReset={handleReset}
            />
          )}
        </section>

        {/* Features */}
        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <Icon
                  size={25}
                  className="mb-4 text-violet-400"
                />

                <h3 className="font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
}