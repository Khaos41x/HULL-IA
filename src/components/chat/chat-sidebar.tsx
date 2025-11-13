'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, MessageSquare, Trash2, LogOut } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useChat } from '@/hooks/use-chat';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function ChatSidebar() {
  const { open } = useSidebar();
  const auth = useAuth();
  const user = useUser();
  const router = useRouter();
  const { chats, createChat, deleteChat, currentChatId, isLoading: isChatLoading } = useChat();

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/login');
    }
  };

  const handleCreateChat = async () => {
    const newChatId = await createChat();
    router.push(`/chat/${newChatId}`);
  };
  
  const handleDeleteChat = async (chatId: string) => {
    await deleteChat(chatId);
    if (chatId === currentChatId) {
      router.push('/chat');
    }
  };


  const userInitials =
    user?.displayName
      ?.split(' ')
      .map((n) => n[0])
      .join('') ||
    user?.email?.charAt(0).toUpperCase() ||
    'U';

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
            onClick={handleCreateChat}
          >
            <Plus className="mr-2" /> Criar novo chat
          </Button>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                size="icon"
                className="bg-accent text-accent-foreground hover:bg-accent/90 mx-auto"
                onClick={handleCreateChat}
              >
                <Plus />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Criar novo chat</TooltipContent>
          </Tooltip>
        )}
      </SidebarHeader>

      <SidebarContent className="p-2">
        <div className="flex flex-col gap-2">
          {open && chats.length > 0 && (
            <p className="text-sm font-semibold text-muted-foreground px-2 mt-2">
              Chats recentes
            </p>
          )}
          {isChatLoading ? (
             <div className="space-y-2 px-2">
               <SidebarMenuSkeleton showIcon />
               <SidebarMenuSkeleton showIcon />
               <SidebarMenuSkeleton showIcon />
             </div>
          ) : (
            <SidebarMenu>
              {chats.map((chat) => (
                <SidebarMenuItem key={chat.id}>
                  <SidebarMenuButton
                    asChild
                    tooltip={chat.title || 'Novo Chat'}
                    isActive={chat.id === currentChatId}
                    className="relative"
                  >
                    <Link href={`/chat/${chat.id}`}>
                      <MessageSquare />
                      <span>{chat.title || 'Novo Chat'}</span>
                    </Link>
                  </SidebarMenuButton>
                  <AlertDialog>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 opacity-0 group-hover/menu-item:opacity-100"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </AlertDialogTrigger>
                      </TooltipTrigger>
                      <TooltipContent side="right">Excluir chat</TooltipContent>
                    </Tooltip>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Deseja excluir esta conversa?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta ação não pode ser desfeita. Isso excluirá permanentemente o chat e todas as suas mensagens.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteChat(chat.id)}>
                          Excluir
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          )}
        </div>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <Separator className="my-2" />
        {user && (
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-3">
              <Avatar className="size-8">
                <AvatarImage src={user.photoURL || undefined} alt={user.displayName || ''} />
                <AvatarFallback>{userInitials}</AvatarFallback>
              </Avatar>
              {open && (
                <div className="flex flex-col overflow-hidden">
                  <span className="font-medium truncate text-sm">
                    {user.displayName}
                  </span>
                  <span className="text-xs text-muted-foreground truncate">
                    {user.email}
                  </span>
                </div>
              )}
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Sair</TooltipContent>
            </Tooltip>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
