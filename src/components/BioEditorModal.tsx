import React, { useState } from 'react';
import { BioData } from '../types/portfolio';
import { X, Check, RotateCcw } from 'lucide-react';
import { initialBioData } from '../data/portfolioData';

interface BioEditorModalProps {
  isOpen: boolean;
  currentBio: BioData;
  onSave: (bio: BioData) => void;
  onClose: () => void;
}

export const BioEditorModal: React.FC<BioEditorModalProps> = ({
  isOpen,
  currentBio,
  onSave,
  onClose,
}) => {
  const [formData, setFormData] = useState<BioData>(currentBio);
  const [disciplinesInput, setDisciplinesInput] = useState<string>(
    currentBio.disciplines.join(', ')
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: BioData = {
      ...formData,
      disciplines: disciplinesInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onSave(updated);
    onClose();
  };

  const handleReset = () => {
    setFormData(initialBioData);
    setDisciplinesInput(initialBioData.disciplines.join(', '));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-[#0E1118] border border-white/15 rounded-sm z-10 p-6 sm:p-8 text-white shadow-2xl max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Edit Artist Information
            </h2>
            <p className="text-xs text-white/50 tracking-tight mt-0.5">
              Paste your exact description and customize your landing page.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-xs text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Artist Name */}
          <div>
            <label className="block text-white/50 uppercase text-[10px] tracking-wider mb-1">
              Your Name / Moniker
            </label>
            <input
              type="text"
              value={formData.artistName}
              onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
              className="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-xs text-sm text-white focus:outline-none focus:border-white/50"
              required
            />
          </div>

          {/* Role Title */}
          <div>
            <label className="block text-white/50 uppercase text-[10px] tracking-wider mb-1">
              Title / Discipline Subtitle
            </label>
            <input
              type="text"
              value={formData.roleTitle}
              onChange={(e) => setFormData({ ...formData, roleTitle: e.target.value })}
              className="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-xs text-xs text-white focus:outline-none focus:border-white/50"
              required
            />
          </div>

          {/* Primary Bio Paragraph */}
          <div>
            <label className="block text-sky-400 uppercase text-[10px] tracking-wider mb-1 font-medium">
              Brief Description of You (Paste your description here)
            </label>
            <textarea
              rows={4}
              value={formData.bioParagraph}
              onChange={(e) => setFormData({ ...formData, bioParagraph: e.target.value })}
              className="w-full px-3 py-2.5 bg-black/60 border border-white/20 rounded-xs text-sm text-white leading-relaxed focus:outline-none focus:border-sky-400"
              placeholder="Paste your description here..."
              required
            />
          </div>

          {/* Secondary Statement */}
          <div>
            <label className="block text-white/50 uppercase text-[10px] tracking-wider mb-1">
              Secondary Statement / Current Focus (Optional)
            </label>
            <textarea
              rows={2}
              value={formData.secondaryText}
              onChange={(e) => setFormData({ ...formData, secondaryText: e.target.value })}
              className="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-xs text-xs text-white leading-relaxed focus:outline-none focus:border-white/50"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-white/50 uppercase text-[10px] tracking-wider mb-1">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-xs text-xs text-white focus:outline-none focus:border-white/50"
            />
          </div>

          {/* Disciplines */}
          <div>
            <label className="block text-white/50 uppercase text-[10px] tracking-wider mb-1">
              Disciplines (Comma separated)
            </label>
            <input
              type="text"
              value={disciplinesInput}
              onChange={(e) => setDisciplinesInput(e.target.value)}
              className="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-xs text-xs text-white focus:outline-none focus:border-white/50"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="text-white/40 hover:text-white flex items-center gap-1 cursor-pointer text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to default</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-white/60 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-white text-black font-semibold rounded-xs hover:bg-white/90 flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
