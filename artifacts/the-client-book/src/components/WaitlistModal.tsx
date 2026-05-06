import { useState } from "react";
import { useJoinWaitlist } from "@workspace/api-client-react";
import type { WaitlistRequest } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, X } from "lucide-react";

interface WaitlistModalProps {
  open: boolean;
  source: WaitlistRequest["source"];
  onClose: () => void;
}

export function WaitlistModal({ open, source, onClose }: WaitlistModalProps) {
  const [email, setEmail] = useState("");
  const { mutate, isPending, isSuccess, data } = useJoinWaitlist();

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ data: { email, source } });
  };

  const done = isSuccess;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {done ? (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <CheckCircle2 size={48} className="text-[#C2A3A3]" />
            <h2 className="text-2xl font-brand font-medium">You're on the list!</h2>
            <p className="text-muted-foreground">
              {data?.alreadyJoined
                ? "You're already on our waitlist — we'll be in touch soon."
                : "We'll notify you as soon as a spot opens up."}
            </p>
            <Button
              onClick={onClose}
              className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-8 h-11 mt-2"
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-brand font-medium mb-2">Join the waitlist</h2>
            <p className="text-muted-foreground mb-6">
              Be the first to know when The Client Book is available. We'll send you an invite as soon as a spot opens up.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-xl border-border"
              />
              <Button
                type="submit"
                disabled={isPending}
                className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base"
              >
                {isPending ? "Joining..." : "Join Waitlist"}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
