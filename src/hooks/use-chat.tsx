'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import {
  collection,
  addDoc,
  doc,
  deleteDoc,
  orderBy,
  query,
  limit,
  serverTimestamp,
  onSnapshot,
  writeBatch,
} from 'firebase/firestore';
import { useCollection, useFirestore } from '@/firebase';
import {
  ContextualAiAssistanceInput,
  contextualAiAssistance,
} from '@/ai/flows/contextual-ai-assistance';
import { useRouter } from 'next/navigation';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Chat {
  id: string;
  title?: string;
  createdAt: any;
}

interface ChatContextType {
  chats: Chat[];
  messages: ChatMessage[];
  currentChatId: string | null;
  isLoading: boolean;
  createChat: () => Promise<string>;
  deleteChat: (chatId: string) => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({
  children,
  userId,
  currentChatId: currentChatIdProp,
}: {
  children: React.ReactNode;
  userId: string;
  currentChatId?: string;
}) => {
  const firestore = useFirestore();
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentChatId, setCurrentChatId] = useState<string | null>(
    currentChatIdProp || null
  );

  const chatsRef = collection(firestore, 'users', userId, 'chats');
  const { data: chats = [], loading: isChatLoading } = useCollection(
    query(chatsRef, orderBy('createdAt', 'desc'))
  ) as { data: Chat[], loading: boolean };
  
  useEffect(() => {
    setCurrentChatId(currentChatIdProp || null);
  }, [currentChatIdProp]);

  useEffect(() => {
    if (!currentChatId || !firestore) {
      setMessages([]);
      return;
    }

    const messagesRef = collection(
      firestore,
      'users',
      userId,
      'chats',
      currentChatId,
      'messages'
    );
    const messagesQuery = query(messagesRef, orderBy('timestamp', 'asc'), limit(50));

    const unsubscribe = onSnapshot(messagesQuery, (snapshot) => {
      const newMessages = snapshot.docs.map(
        (doc) => doc.data() as ChatMessage
      );
      setMessages(newMessages);
    });

    return () => unsubscribe();
  }, [currentChatId, firestore, userId]);

  const createChat = useCallback(async () => {
    if (!firestore) throw new Error('Firestore not available');
    const newChatRef = await addDoc(chatsRef, {
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      userId: userId,
    });
    return newChatRef.id;
  }, [firestore, userId, chatsRef]);

  const deleteChat = useCallback(
    async (chatId: string) => {
      if (!firestore) throw new Error('Firestore not available');
      const chatDocRef = doc(firestore, 'users', userId, 'chats', chatId);
      await deleteDoc(chatDocRef);
    },
    [firestore, userId]
  );

  const sendMessage = useCallback(
    async (content: string) => {
      if (!userId || !firestore) throw new Error('User or Firestore not available');

      let chatId = currentChatId;

      // Create a new chat if one doesn't exist
      if (!chatId) {
        chatId = await createChat();
        router.push(`/chat/${chatId}`);
        setCurrentChatId(chatId);
      }

      const finalChatId = chatId;

      const userMessage: ChatMessage = { role: 'user', content };

      const messagesRef = collection(
        firestore,
        'users',
        userId,
        'chats',
        finalChatId,
        'messages'
      );
      
      const userMessageRef = await addDoc(messagesRef, {
          ...userMessage,
          timestamp: serverTimestamp(),
      });

      setIsLoading(true);

      try {
        const conversationHistory = [...messages, userMessage].map(
          (msg) => ({
            role: msg.role === 'assistant' ? 'ai' : 'user',
            content: msg.content,
          })
        );
        
        const aiInput: ContextualAiAssistanceInput = { conversationHistory };
        const aiResponse = await contextualAiAssistance(aiInput);

        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: aiResponse.advice,
        };

        const batch = writeBatch(firestore);

        const assistantMessageRef = doc(messagesRef);
        batch.set(assistantMessageRef, {
           ...assistantMessage,
           timestamp: serverTimestamp(),
        });
        
        const chatDocRef = doc(firestore, 'users', userId, 'chats', finalChatId);
        
        const chatData: Partial<Chat> = { updatedAt: serverTimestamp() };
        if (messages.length === 0) {
            chatData.title = content.substring(0, 30) + (content.length > 30 ? '...' : '');
        }

        batch.update(chatDocRef, chatData);

        await batch.commit();

      } catch (error) {
        console.error('Error getting AI response:', error);
        // Optionally, add an error message to the chat
      } finally {
        setIsLoading(false);
      }
    },
    [currentChatId, userId, firestore, messages, createChat, router]
  );

  return (
    <ChatContext.Provider
      value={{
        chats,
        messages,
        currentChatId,
        isLoading: isLoading || isChatLoading,
        createChat,
        deleteChat,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
