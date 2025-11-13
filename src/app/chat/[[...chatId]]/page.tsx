'use client';

import ChatLayout from '@/components/chat/chat-layout';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';

export default function ChatPage({ params }: { params: { chatId?: string[] } }) {
  const auth = useAuth();
  const user = useUser();
  const router = useRouter();
  const chatId = params.chatId?.[0];

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [auth, router]);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div className="bg-background relative h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle, hsl(var(--primary)/0.05) 1px, transparent 1px), radial-gradient(circle, hsl(var(--primary)/0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px, 40px 40px',
              backgroundPosition: '0 0, 20px 20px',
              maskImage:
                'radial-gradient(ellipse 50% 50% at 50% 50%, #000 0%, transparent 70%)',
            }}
          />
        </div>
        {/* Decorative Squares */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-primary/10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 150 + 50}px`,
                height: `${Math.random() * 150 + 50}px`,
                transform: `rotate(${Math.random() * 90}deg)`,
                opacity: Math.random() * 0.2 + 0.05,
                filter: `blur(${Math.random() * 10}px)`,
              }}
            />
          ))}
        </div>
      </div>
      <div className="relative z-10 h-full">
        <ChatLayout key={chatId} chatId={chatId} />
      </div>
    </div>
  );
}
