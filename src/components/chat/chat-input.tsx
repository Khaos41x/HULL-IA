'use client';

import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Plus, ArrowUp } from 'lucide-react';

export default function ChatInput() {
  const handleTextareaInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    target.style.height = 'auto';
    target.style.height = `${target.scrollHeight}px`;
  };

  return (
    <div className="p-4 bg-background border-t">
      <div className="max-w-3xl mx-auto">
        <form className="relative flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="absolute left-1.5 top-1/2 -translate-y-1/2"
              >
                <Plus className="w-5 h-5 text-muted-foreground" />
                <span className="sr-only">Anexar arquivos</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>Fazer upload de arquivo</p>
            </TooltipContent>
          </Tooltip>

          <textarea
            placeholder="Digite sua mensagem..."
            className="w-full resize-none border-input rounded-xl border bg-secondary pl-12 pr-12 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[48px] max-h-48"
            rows={1}
            onInput={handleTextareaInput}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-accent hover:bg-accent/90"
          >
            <ArrowUp className="w-5 h-5 text-accent-foreground" />
            <span className="sr-only">Enviar</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
