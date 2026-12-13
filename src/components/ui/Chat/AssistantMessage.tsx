interface AssistantMessageProps {
  children: React.ReactNode
}

export function AssistantMessage({ children }: AssistantMessageProps) {
  return (
    <div className="text-secondary p-3 self-start">
      {children}
    </div>
  );
}