"use client";

import * as React from 'react';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, MessageSquare } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';

const chats = [
  { id: '1', name: 'Plano de estudos para FÍSICA' },
  { id: '2', name: 'Brainstorming para startup' },
  { id: '3', name: 'Ideias de viagem de férias' },
  { id: '4', name: 'Revisão de código - App Next.js' },
  { id: '5', name: 'Receitas para a semana' },
];

export default function ChatSidebar() {
  const { open } = useSidebar();
  // Placeholder user data
  const user = { email: 'user@gmail.com', name: 'Usuário Teste' };
  const userInitials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
    : 'U';

  return (
    <Sidebar
      className="border-r"
      collapsible="icon"
      side="left"
      variant="sidebar"
    >
      <SidebarHeader className="p-2 pt-3">
        {open ? (
          <Button
            variant="default"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
          >
            <Link href="/chat">
              <Plus className="mr-2" /> Criar novo chat
            </Link>
          </Button>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                size="icon"
                className="bg-accent text-accent-foreground hover:bg-accent/90 mx-auto"
                asChild
              >
                <Link href="/chat">
                  <Plus />
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Criar novo chat</TooltipContent>
          </Tooltip>
        )}
      </SidebarHeader>

      <SidebarContent className="p-2">
        <div className="flex flex-col gap-2">
          {open && (
            <p className="text-sm font-semibold text-muted-foreground px-2 mt-2">
              Chats recentes
            </p>
          )}
          <SidebarMenu>
            {chats.map((chat) => (
              <SidebarMenuItem key={chat.id}>
                <SidebarMenuButton
                  asChild
                  tooltip={chat.name}
                  isActive={false} // This would be dynamic based on current chat
                >
                  <Link href={`/chat/${chat.id}`}>
                    <MessageSquare />
                    <span>{chat.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <Separator className="my-2" />
        <div className="flex items-center gap-3 p-2">
          <Avatar className="size-8">
            <AvatarImage
              src={`https://api.dicebear.com/8.x/initials/svg?seed=${user.name}`}
              alt={user.name}
            />
            <AvatarFallback>{userInitials}</AvatarFallback>
          </Avatar>
          {open && (
            <div className="flex flex-col overflow-hidden">
              <span className="font-medium truncate text-sm">{user.name}</span>
              <span className="text-xs text-muted-foreground truncate">
                {user.email}
              </span>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
