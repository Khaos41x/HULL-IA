'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useChat } from '@/hooks/use-chat';
import { useUser } from '@/firebase';
import { useEffect, useRef } from 'react';

export default function ChatMessages() {
  const { messages, isLoading, currentChatId } = useChat();
  const user = useUser();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const userInitials =
    user?.displayName
      ?.split(' ')
      .map((n) => n[0])
      .join('') ||
    user?.email?.charAt(0).toUpperCase() ||
    'U';
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const HullAIAvatar = () => (
    <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
      <AvatarFallback>AI</AvatarFallback>
    </Avatar>
  );

  const UserAvatar = () => (
    <Avatar className="w-8 h-8">
      <AvatarImage src={user?.photoURL || undefined} />
      <AvatarFallback>{userInitials}</AvatarFallback>
    </Avatar>
  );

  return (
    <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {!currentChatId && !isLoading && messages.length === 0 && (
          <div className="text-center text-muted-foreground mt-8">
            <p>Selecione um chat ou crie uma nova conversa para começar.</p>
          </div>
        )}
        {messages.map((message, index) => (
          <div key={index}>
            {message.role === 'user' ? (
              <div className="flex items-start gap-3 justify-end">
                <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                  <p className="text-sm whitespace-pre-wrap text-foreground">
                    {message.content}
                  </p>
                </div>
                <UserAvatar />
              </div>
            ) : (
               <div className="flex items-start gap-3">
                <HullAIAvatar />
                <div className="max-w-[80%]">
                  <p className="text-sm whitespace-pre-wrap text-foreground/90">
                    {message.content}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
         {isLoading && (
            <div className="flex items-center justify-center text-sm text-muted-foreground animate-pulse">
              <p>HULL está digitando...</p>
            </div>
          )}
      </div>
    </div>
  );
}
