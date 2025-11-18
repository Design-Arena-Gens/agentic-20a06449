"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type VideoNiche = "facts" | "motivation" | "stories" | "productivity" | "mystery" | "science";

interface GeneratedVideo {
  script: string;
  title: string;
  hooks: string[];
  description: string;
  tags: string[];
  thumbnail: string;
}

export default function Home() {
  const [niche, setNiche] = useState<VideoNiche>("facts");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [video, setVideo] = useState<GeneratedVideo | null>(null);

  const niches = [
    { id: "facts", name: "🧠 Mind-Blowing Facts", emoji: "🧠" },
    { id: "motivation", name: "💪 Motivation", emoji: "💪" },
    { id: "stories", name: "📚 Stories", emoji: "📚" },
    { id: "productivity", name: "⚡ Productivity", emoji: "⚡" },
    { id: "mystery", name: "🔍 Mystery", emoji: "🔍" },
    { id: "science", name: "🔬 Science", emoji: "🔬" },
  ];

  const generateVideo = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche, topic }),
      });
      const data = await response.json();
      setVideo(data);
    } catch (error) {
      console.error("Error generating video:", error);
      alert("Failed to generate video. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold mb-4 gradient-text">
            🎬 Viral Video Generator
          </h1>
          <p className="text-xl text-gray-300">
            Create viral faceless YouTube videos with AI in seconds
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
          >
            <h2 className="text-2xl font-bold mb-6">Create Your Video</h2>

            {/* Niche Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">
                Select Niche
              </label>
              <div className="grid grid-cols-2 gap-3">
                {niches.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => setNiche(n.id as VideoNiche)}
                    className={`p-4 rounded-xl text-left transition-all ${
                      niche === n.id
                        ? "bg-purple-600 glow scale-105"
                        : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-2xl mb-1">{n.emoji}</div>
                    <div className="text-sm font-medium">
                      {n.name.replace(/^[^\s]+ /, "")}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">
                Topic (Optional)
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The universe, Ancient civilizations..."
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-purple-500 transition"
              />
              <p className="text-xs text-gray-400 mt-2">
                Leave blank for AI to choose trending topics
              </p>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateVideo}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-bold text-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed glow"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 mr-3"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Generating Your Viral Video...
                </span>
              ) : (
                "🚀 Generate Viral Video"
              )}
            </button>
          </motion.div>

          {/* Preview Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
          >
            <h2 className="text-2xl font-bold mb-6">Preview</h2>

            {!video && !loading && (
              <div className="flex items-center justify-center h-64 border-2 border-dashed border-white/20 rounded-xl">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎥</div>
                  <p className="text-gray-400">
                    Your video content will appear here
                  </p>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="text-6xl mb-4 animate-pulse">⚡</div>
                  <p className="text-gray-400">Creating viral magic...</p>
                </div>
              </div>
            )}

            {video && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">
                    Title
                  </h3>
                  <p className="text-lg font-bold">{video.title}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">
                    Hook Ideas
                  </h3>
                  <div className="space-y-2">
                    {video.hooks.map((hook, i) => (
                      <div
                        key={i}
                        className="bg-white/5 p-3 rounded-lg text-sm"
                      >
                        {hook}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">
                    Script
                  </h3>
                  <div className="bg-white/5 p-4 rounded-lg text-sm max-h-64 overflow-y-auto">
                    {video.script}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-600/30 rounded-full text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 bg-green-600 rounded-xl font-bold hover:bg-green-700 transition mt-4">
                  📥 Download Full Package
                </button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mt-12"
        >
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold mb-2">Viral-Ready Scripts</h3>
            <p className="text-sm text-gray-400">
              AI-generated scripts optimized for retention and engagement
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="font-bold mb-2">Auto Visuals</h3>
            <p className="text-sm text-gray-400">
              Dynamic backgrounds and text animations that hook viewers
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="text-4xl mb-3">📈</div>
            <h3 className="font-bold mb-2">SEO Optimized</h3>
            <p className="text-sm text-gray-400">
              Titles, descriptions, and tags designed to rank and get views
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
