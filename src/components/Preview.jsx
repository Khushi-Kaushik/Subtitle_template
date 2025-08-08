import { useState } from "react";
import { useCart } from "../context/contextcart";
import { Grid, Eye } from "lucide-react";
import TemplateCard from "./CardTemplate";
import PreviewCard from "./PreviewCard";
import EmptyCollection from "./EmptyCollection";

export default function SubtitlePreview() {
  const { purchased, templates, addToCart } = useCart();
  const [showPreview, setShowPreview] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(null);
  const purchasedTemplates = templates.filter(t => purchased.includes(t.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              {showPreview ? "Your Collection" : "Template Gallery"}
            </span>
          </h1>

          {/* Toggle */}
          <div className="inline-flex bg-white rounded-full shadow-md border border-yellow-200 overflow-hidden">
            <button
              onClick={() => setShowPreview(false)}
              className={`flex items-center gap-2 px-6 py-3 transition ${
                !showPreview
                  ? "bg-gradient-to-r from-yellow-400 to-amber-500 text-white"
                  : "text-gray-700 hover:bg-yellow-100"
              }`}
            >
              <Grid className="w-5 h-5" /> Browse Templates
            </button>
            <button
              onClick={() => setShowPreview(true)}
              className={`flex items-center gap-2 px-6 py-3 transition ${
                showPreview
                  ? "bg-gradient-to-r from-yellow-400 to-amber-500 text-white"
                  : "text-gray-700 hover:bg-yellow-100"
              }`}
            >
              <Eye className="w-5 h-5" /> Preview Collection ({purchasedTemplates.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {showPreview ? (
          purchasedTemplates.length === 0 ? (
            <EmptyCollection setShowPreview={setShowPreview} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {purchasedTemplates.map((t, i) => (
                <PreviewCard
                  key={t.id}
                  template={t}
                  index={i}
                  isPlaying={playingVideo === t.id}
                  setPlayingVideo={setPlayingVideo}
                />
              ))}
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map(t => (
              <TemplateCard
                key={t.id}
                template={t}
                isPurchased={purchased.includes(t.id)}
                isFree={t.cost === 0}
                addToCart={addToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
