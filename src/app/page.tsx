import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import HullLogo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Bot, Code, School, Zap } from 'lucide-react';

const featureCards = [
  {
    icon: <School className="w-8 h-8 text-accent" />,
    title: 'Foco Total nos Estudos',
    description: 'Supere a pressão das provas e organize seus estudos com um assistente que entende suas necessidades e cria planos de aprendizado personalizados.',
    imageId: 'school',
  },
  {
    icon: <Zap className="w-8 h-8 text-accent" />,
    title: 'Projetos e Startups',
    description: 'Transforme suas ideias em realidade. Do brainstorming à execução, Hull IA organiza tarefas, define metas e impulsiona a produtividade da sua equipe.',
    imageId: 'startup',
  },
  {
    icon: <Bot className="w-8 h-8 text-accent" />,
    title: 'Organização Pessoal',
    description: 'Simplifique sua vida. Gerencie tarefas, compromissos e metas pessoais em um só lugar, com lembretes inteligentes e insights para otimizar seu dia.',
    imageId: 'personal-life',
  },
  {
    icon: <Code className="w-8 h-8 text-accent" />,
    title: 'Desbloqueio Criativo',
    description: 'Vá além do óbvio. Use a IA para gerar novas perspectivas, refinar conceitos e encontrar soluções inovadoras para seus desafios mais complexos.',
    imageId: 'creativity',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        <path d="M12 3v1" />
        <path d="M12 20v1" />
        <path d="M3 12h1" />
        <path d="M20 12h1" />
        <path d="m4.93 4.93.7.7" />
        <path d="m18.36 18.36.7.7" />
        <path d="m4.93 19.07.7-.7" />
        <path d="m18.36 5.64.7-.7" />
      </svg>
    ),
    title: 'Foco Profundo',
    description: 'Elimine distrações e entre em estado de \'deep work\'. A Hull IA ajuda a gerenciar notificações e priorizar o que realmente importa.',
    imageId: 'focus',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Colaboração Inteligente',
    description: 'Trabalhe em equipe de forma mais eficiente. A IA facilita a comunicação, distribui tarefas e garante que todos estejam na mesma página.',
    imageId: 'collaboration',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/">
            <HullLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            <span className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-primary via-emerald-500 to-accent bg-clip-text text-transparent">
              HULL IA
            </span>
          </nav>
          <Button asChild variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/login">Começe Agora</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative flex items-center justify-center w-full min-h-screen pt-20 text-center bg-background">
          <div className="absolute inset-0 bg-grid-white/[0.05] -z-10"></div>
          <div className="container z-10 px-4 md:px-6">
            <div className="flex flex-col items-center space-y-6">
              <h2 className="text-2xl font-medium tracking-tight text-foreground/80 md:text-3xl">
                Seja Bem-vindo
              </h2>
              <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r from-primary via-emerald-400 to-accent bg-clip-text text-transparent">
                HULL IA
              </h1>
              <p className="max-w-[700px] text-foreground/70 md:text-xl">
                Seu hub de produtividade simples, inteligente e com IA perfeitamente integrada ao seu fluxo de trabalho.
              </p>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/login">
                  Experimente o HULL <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="relative w-full h-32 -mt-16">
          <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-background to-transparent" />
        </div>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 mx-auto md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block px-3 py-1 text-sm rounded-lg bg-secondary text-secondary-foreground">
                  Funcionalidades
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                  Produtividade com Fricção Zero
                </h2>
                <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Descubra como a Hull IA pode transformar seus desafios diários em conquistas, otimizando seu tempo e energia.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 mx-auto mt-12 md:grid-cols-2 lg:grid-cols-3 max-w-7xl">
              {featureCards.map((feature, index) => {
                const image = PlaceHolderImages.find(
                  (img) => img.id === feature.imageId
                );
                return (
                  <Card key={index} className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out transform border-0 shadow-lg bg-card hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
                    <CardHeader className="flex flex-row items-start gap-4 p-6">
                      {feature.icon}
                      <CardTitle className="mt-1 text-xl font-semibold">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow p-6 pt-0">
                      <p className="text-foreground/80">
                        {feature.description}
                      </p>
                    </CardContent>
                    {image && (
                      <div className="aspect-[3/2] w-full mt-auto">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          width={600}
                          height={400}
                          className="object-cover w-full h-full"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 border-t bg-background">
        <div className="container flex items-center justify-between px-4 mx-auto text-sm md:px-6 text-foreground/60">
          <p>© {new Date().getFullYear()} Hull AI. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">
              Termos
            </Link>
            <Link href="#" className="hover:text-foreground">
              Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
