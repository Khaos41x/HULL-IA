'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Plus, ArrowUp } from 'lucide-react';
import { useChat } from '@/hooks/use-chat';
import { useToast } from '@/hooks/use-toast';

export default function ChatInput() {
  const { sendMessage } = useChat();
  const [inputValue, setInputValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const handleTextareaInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    setInputValue(target.value);
    target.style.height = 'auto';
    target.style.height = `${target.scrollHeight}px`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    try {
      await sendMessage(inputValue.trim());
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.focus();
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        variant: 'destructive',
        title: 'Erro ao enviar mensagem',
        description: 'Não foi possível enviar sua mensagem. Tente novamente.',
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };


  return (
    <div className="p-4 bg-card/50 backdrop-blur-sm border-t">
      <div className="max-w-3xl mx-auto">
        <form className="relative flex items-center" onSubmit={handleSubmit}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="absolute left-1.5 top-1/2 -translate-y-1/2"
                disabled
              >
                <Plus className="w-5 h-5 text-muted-foreground" />
                <span className="sr-only">Anexar arquivos</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>Fazer upload de arquivo (em breve)</p>
            </TooltipContent>
          </Tooltip>

          <textarea
            ref={textareaRef}
            placeholder="Digite sua mensagem..."
            className="w-full resize-none border-input rounded-xl border bg-secondary pl-12 pr-12 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[48px] max-h-48"
            rows={1}
            value={inputValue}
            onInput={handleTextareaInput}
            onKeyDown={handleKeyDown}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-accent hover:bg-accent/90"
            disabled={!inputValue.trim()}
          >
            <ArrowUp className="w-5 h-5 text-accent-foreground" />
            <span className="sr-only">Enviar</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
