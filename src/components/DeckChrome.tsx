import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2 } from "lucide-react";

interface Props {
  onPrev: () => void;
  onNext: () => void;
  onGrid: () => void;
  onFullscreen: () => void;
}

export default function DeckChrome({ onPrev, onNext, onGrid, onFullscreen }: Props) {
  return (
    <div className="chrome" role="toolbar" aria-label="Deck controls">
      <button onClick={onPrev} aria-label="Previous"><ChevronLeft size={18} /></button>
      <button onClick={onNext} aria-label="Next"><ChevronRight size={18} /></button>
      <span className="sep" />
      <button onClick={onGrid} aria-label="Navigator grid"><LayoutGrid size={16} /> Grid</button>
      <button onClick={onFullscreen} aria-label="Fullscreen"><Maximize2 size={16} /></button>
    </div>
  );
}
