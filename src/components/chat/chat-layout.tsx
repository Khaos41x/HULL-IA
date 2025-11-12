"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import ChatSidebar from "@/components/chat/chat-sidebar";
import ChatHeader from "@/components/chat/chat-header";
import ChatArea from "@/components/chat/chat-area";

export default function ChatLayout() {
  return (
    <SidebarProvider>
      <ChatSidebar />
      <SidebarInset className="flex flex-col h-screen overflow-hidden">
        <ChatHeader />
        <ChatArea />
      </SidebarInset>
    </SidebarProvider>
  );
}
