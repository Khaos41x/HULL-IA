import ChatMessages from '@/components/chat/chat-messages';
import ChatInput from '@/components/chat/chat-input';

export default function ChatArea() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <ChatMessages />
      <ChatInput />
    </div>
  );
}
