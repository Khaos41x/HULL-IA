'use client';

import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import ChatSidebar from '@/components/chat/chat-sidebar';
import ChatHeader from '@/components/chat/chat-header';
import ChatArea from '@/components/chat/chat-area';
import { ChatProvider } from '@/hooks/use-chat';
import { useUser } from '@/firebase';

export default function ChatLayout({ chatId }: { chatId?: string }) {
  const user = useUser();

  if (!user) {
    return null; // or a loading indicator
  }

  return (
    <ChatProvider userId={user.uid} currentChatId={chatId}>
      <SidebarProvider>
        <ChatSidebar />
        <SidebarInset className="flex flex-col h-screen overflow-hidden bg-transparent">
          <ChatHeader />
          <ChatArea />
        </SidebarInset>
      </SidebarProvider>
    </ChatProvider>
  );
}
