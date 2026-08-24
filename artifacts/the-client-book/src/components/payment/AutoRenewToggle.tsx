import { Switch } from "@/components/ui/switch";

interface AutoRenewToggleProps {
  /** Whether auto-renew is currently enabled. */
  checked: boolean;
  onChange: (value: boolean) => void;
  /** Short text describing the next charge, e.g. "every month" / "every year". */
  intervalLabel: string;
  disabled?: boolean;
}

/**
 * Opt-in control for automatic renewal, shown on the plan review step before
 * payment. When ON, the backend saves the card and the renewal cron charges the
 * latest price at the end of each period; when OFF, the subscription is paid
 * once and expires at period end.
 */
export function AutoRenewToggle({
  checked,
  onChange,
  intervalLabel,
  disabled,
}: AutoRenewToggleProps) {
  return (
    <div className="flex items-start justify-between gap-[16px] rounded-[14px] border border-[#e8e3e3] bg-[#faf9f8] px-[16px] py-[14px] mb-[20px]">
      <div className="flex flex-col">
        <span className="text-[13px] font-semibold text-[#4a4a4a]">
          Automatic renewal
        </span>
        <span className="text-[12px] text-[#9e9e9e] mt-[2px]">
          {checked
            ? `Your plan renews automatically ${intervalLabel} at the latest price. Turn off anytime.`
            : `Your plan won't renew — access ends when the period finishes.`}
        </span>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
        aria-label="Toggle automatic renewal"
        className="mt-[2px] shrink-0 data-[state=checked]:bg-[#c2a3a3]"
      />
    </div>
  );
}
