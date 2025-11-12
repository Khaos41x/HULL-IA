'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function ChatMessages() {
  const messages = [
    {
      role: 'user',
      content:
        'Preciso de ajuda para montar um plano de estudos para física quântica. Tenho 2 meses até a prova.',
    },
    {
      role: 'ai',
      content:
        'Claro! Vamos estruturar um plano de estudos de 8 semanas para física quântica. \n\n**Semanas 1-2: Fundamentos**\n- Mecânica Clássica e Ondas\n- Matemática Essencial (Cálculo, Álgebra Linear)\n\n**Semanas 3-4: Introdução à Quântica**\n- Postulados da Mecânica Quântica\n- Equação de Schrödinger\n\n... (plano continua)',
    },
    { role: 'user', content: 'Ótimo, parece um bom começo.' },
    { role: 'ai', typing: true },
  ];

  const HullAIAvatar = () => (
    <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
      <AvatarFallback>AI</AvatarFallback>
    </Avatar>
  );

  const UserAvatar = () => (
    <Avatar className="w-8 h-8">
      <AvatarFallback>U</AvatarFallback>
    </Avatar>
  );

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {messages.map((message, index) => (
          <div key={index}>
            {message.role === 'user' ? (
              <div className="flex items-start gap-3 justify-end">
                <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                  <p className="text-sm whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
                <UserAvatar />
              </div>
            ) : message.typing ? (
              <div className="flex items-center justify-center text-sm text-muted-foreground animate-pulse">
                <p>HULL está digitando...</p>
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
      </div>
    </div>
  );
}
