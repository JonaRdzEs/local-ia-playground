export interface SidebarLink {
  name: string;
  path: string;
  icon?: React.ReactElement;
}

export interface ChatMessage {
  role: string; //"user" | "assistant",
  content: string;
}