import { Check } from "lucide-react";

type CheckItemProps = {
  text: string;
};

export function CheckItem({ text }: CheckItemProps) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--blue-600)] text-white"
        aria-hidden="true"
      >
        <Check className="h-3 w-3 stroke-[3]" />
      </span>
      <span className="text-[13px] leading-[1.4] font-medium text-[var(--ink)]">{text}</span>
    </li>
  );
}
