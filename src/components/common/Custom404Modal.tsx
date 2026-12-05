import React from "react";
import { Compass, ArrowRight, RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";

interface Custom404ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReturnHome: () => void;
}

export const Custom404Modal: React.FC<Custom404ModalProps> = ({
  open,
  onOpenChange,
  onReturnHome,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-8 bg-[#EFEAE0] text-[#22201C] border border-[#16261C]/20 shadow-2xl rounded-3xl text-center">
        <DialogHeader className="items-center">
          {/* Leaf-shaped 404 SVG Illustration */}
          <div className="mx-auto size-24 arch-window bg-[#16261C] flex items-center justify-center border-2 border-[#A9803E] shadow-inner mb-4">
            <svg
              className="size-12 text-[#A9803E] animate-pulse"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" opacity="0.2" />
              <path d="M7 17C14 15 17 8 17 3C12 3 5 6 7 17Z" />
              <path d="M7 17L12 12" />
            </svg>
          </div>

          <span className="font-mono text-xs uppercase tracking-widest text-[#A9803E]">
            ERROR 404 · ROOT NOT FOUND
          </span>
          <DialogTitle className="font-serif text-3xl text-[#16261C] mt-1">
            This plant wandered off.
          </DialogTitle>
          <DialogDescription className="text-sm text-[#22201C]/80 mt-2 max-w-xs mx-auto leading-relaxed">
            The page or botanical specimen you were seeking seems to have been transplanted to another wing of the haveli.
          </DialogDescription>
        </DialogHeader>

        {/* Leaf-shaped Skeleton Loader preview */}
        <div className="my-6 rounded-2xl bg-[#E4DDCE]/60 p-4 border border-[#16261C]/10 text-left space-y-2">
          <div className="text-[11px] text-[#A9803E] font-mono">AUTONOMIC CALIBRATION:</div>
          <div className="h-4 w-3/4 bg-[#16261C]/10 rounded-full animate-pulse" />
          <div className="h-3 w-1/2 bg-[#16261C]/10 rounded-full animate-pulse" />
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => {
              onOpenChange(false);
              onReturnHome();
            }}
            className="w-full rounded-lg bg-[#16261C] py-3 text-xs font-semibold text-[#EFEAE0] hover:bg-[#A9803E] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <RotateCcw className="size-4" />
            <span>Return to Sanctuary Home</span>
          </button>

          <button
            onClick={() => onOpenChange(false)}
            className="w-full rounded-lg border border-[#16261C]/20 py-2.5 text-xs text-[#22201C]/80 hover:bg-[#E4DDCE]"
          >
            Dismiss
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
