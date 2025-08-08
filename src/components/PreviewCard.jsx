import { Play, Pause, Volume2, Edit3, Download, Share2 } from 'lucide-react';
import { getTemplateStyle } from '../data/template';

export default function PreviewCard({ template, index, isPlaying, setPlayingVideo }) {
  const templateStyle = getTemplateStyle(template.styleClass);

  return (
    <div className="group bg-white rounded-md shadow-lg overflow-hidden border border-yellow-200 hover:border-yellow-400 transition-all">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${templateStyle.color}`}></div>
          <h3 className="text-white font-bold text-sm">{template.name}</h3>
          <span className="bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full text-xs font-bold">#{index + 1}</span>
        </div>
        <button onClick={() => setPlayingVideo(isPlaying ? null : template.id)} className="p-1.5 bg-yellow-500 hover:bg-yellow-400 rounded-full">
          {isPlaying ? <Pause className="w-3 h-3 text-white" /> : <Play className="w-3 h-3 text-white" />}
        </button>
        <Volume2 className="w-3 h-3 text-gray-400" />
      </div>

      {/* Video / Preview */}
      <div className="relative h-28 bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
        {/* Show preview always */}
        <div className={`absolute bottom-4 left-0 right-0 flex justify-center px-4 transition-transform duration-300 ${isPlaying ? 'scale-110 animate-pulse' : ''}`}>
          <div className={templateStyle.style}>
            {template.preview}
          </div>
        </div>

        {/* Extra pulse bar only when playing */}
        {isPlaying && (
          <div className="absolute top-3 left-3 w-12 h-2 bg-white/30 rounded animate-pulse"></div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-gray-50 px-4 py-3 flex items-center justify-between">
        <p className="text-xs text-gray-600">{templateStyle.description}</p>
        <div className="flex items-center gap-1">
          <button className="p-1.5 bg-yellow-100 rounded-md"><Edit3 className="w-3 h-3 text-yellow-600" /></button>
          <button className="p-1.5 bg-yellow-100 rounded-md"><Download className="w-3 h-3 text-yellow-600" /></button>
          <button className="p-1.5 bg-yellow-100 rounded-md"><Share2 className="w-3 h-3 text-yellow-600" /></button>
        </div>
      </div>
    </div>
  );
}
