import { Logo } from "@/components/icons";

interface TopbarProps {
  className?: string;
  rightComponent?: React.ReactElement;
}

export function Topbar({ className = "", rightComponent }: TopbarProps) {
  return (
    <header className={`w-full border-b border-b-border-color py-4 px-2 h-19 ${className}`}>
      <div className="flex justify-start items-center gap-2">
        <div className="bg-elevated-surface flex justify-center items-center w-12 h-12 rounded-lg text-primary">
          <Logo stroke="currentColor" />
        </div>
        <div className="grow flex flex-col gap-1">
          <span className="text-secondary font-bold">LocalLab</span>
          <span className="uppercase text-gray text-xs">Local IA workspace</span>
        </div>
        {rightComponent}
      </div>
    </header>
  );
}