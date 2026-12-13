interface UserMessageProps {
  children: React.ReactNode
}

export function UserMessage({ children }: UserMessageProps) {
  return (
    <div className="border border-border-color bg-[#1c2d47] rounded-lg text-secondary p-3 self-end">
      {children}
    </div>
  );
}