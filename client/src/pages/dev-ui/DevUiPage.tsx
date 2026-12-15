import { useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { JohnnyQuote } from '../../shared/components/johnny/JohnnyQuote';
import { Badge } from '../../shared/components/ui/Badge';
import { Button } from '../../shared/components/ui/Button';
import { Dialog } from '../../shared/components/ui/Dialog';
import { EmptyState } from '../../shared/components/ui/EmptyState';
import { ErrorState } from '../../shared/components/ui/ErrorState';
import { Input } from '../../shared/components/ui/Input';
import { PasswordInput } from '../../shared/components/ui/PasswordInput';
import { Select } from '../../shared/components/ui/Select';
import { Sheet } from '../../shared/components/ui/Sheet';
import { Skeleton } from '../../shared/components/ui/Skeleton';
import { Spinner } from '../../shared/components/ui/Spinner';
import { Tabs } from '../../shared/components/ui/Tabs';
import { Textarea } from '../../shared/components/ui/Textarea';
import { JOHNNY_LINES, type JohnnyContext } from '../../shared/data/johnny-lines';
import type { Surface } from '../../shared/interfaces/surface.interface';
import { cn } from '../../shared/lib/cn';
import { COLOR_TOKENS } from './design-tokens.data';

const CATEGORY_OPTIONS = [
  { value: 'GUITARRA', label: 'Guitarra' },
  { value: 'CONTRABAIXO', label: 'Contrabaixo' },
  { value: 'VIOLAO', label: 'Violão' },
];

const JOHNNY_CONTEXTS = Object.keys(JOHNNY_LINES) as JohnnyContext[];

interface ShowcaseSectionProps {
  title: string;
  children: ReactNode;
}

const ShowcaseSection = ({ title, children }: ShowcaseSectionProps) => (
  <section className="border-t border-line py-10">
    <h2 className="pb-6 font-display text-3xl font-bold tracking-tight">{title}</h2>
    {children}
  </section>
);

interface SurfacePanelProps {
  surface: Surface;
  children: ReactNode;
}

const SurfacePanel = ({ surface, children }: SurfacePanelProps) => (
  <div
    className={cn(
      'flex flex-col gap-5 rounded-control p-6',
      surface === 'dark' ? 'bg-ink text-bone' : 'border border-line bg-paper text-ink',
    )}
  >
    <p className="text-xs font-semibold tracking-widest uppercase opacity-70">
      Fundo {surface === 'dark' ? 'escuro' : 'claro'}
    </p>
    {children}
  </div>
);

interface ControlsShowcaseProps {
  surface: Surface;
}

const ControlsShowcase = ({ surface }: ControlsShowcaseProps) => (
  <SurfacePanel surface={surface}>
    <div className="flex flex-wrap gap-3">
      <Button surface={surface}>Comprar</Button>
      <Button surface={surface} variant="secondary">
        Ver detalhes
      </Button>
      <Button surface={surface} variant="ghost">
        Cancelar
      </Button>
      <Button surface={surface} variant="danger">
        Excluir
      </Button>
      <Button surface={surface} isLoading>
        Salvando
      </Button>
    </div>
    <div className="flex flex-wrap gap-2">
      <Badge surface={surface}>Neutro</Badge>
      <Badge surface={surface} tone="brand">
        Escolha do Johnny
      </Badge>
      <Badge surface={surface} tone="success">
        Pago
      </Badge>
      <Badge surface={surface} tone="warning">
        Últimas 3
      </Badge>
      <Badge surface={surface} tone="danger">
        Esgotado
      </Badge>
    </div>
    <Input
      id={`email-${surface}`}
      label="E-mail"
      placeholder="voce@exemplo.com"
      surface={surface}
    />
    <Input
      id={`cep-${surface}`}
      label="CEP"
      defaultValue="0131"
      error="O CEP precisa ter 8 dígitos"
      surface={surface}
    />
    <PasswordInput
      id={`password-${surface}`}
      label="Senha"
      hint="Pelo menos 6 caracteres"
      surface={surface}
    />
    <Select
      id={`category-${surface}`}
      label="Categoria"
      placeholder="Escolha uma categoria"
      options={CATEGORY_OPTIONS}
      surface={surface}
    />
    <Textarea id={`legend-${surface}`} label="Lenda do instrumento" surface={surface} />
    <div className="flex items-center gap-4">
      <Spinner />
      <Skeleton surface={surface} className="h-10 w-40" />
      <Skeleton surface={surface} className="size-10 rounded-full" />
    </div>
  </SurfacePanel>
);

/** Development-only catalog of the design system (/dev/ui). */
const DevUiPage = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 text-ink">
      <header className="pb-6">
        <p className="font-mono text-sm text-smoke">/dev/ui · só em desenvolvimento</p>
        <h1 className="font-display text-display-xl">
          Silver<span className="text-ember-deep">Hand</span>
        </h1>
        <p className="max-w-prose text-lg text-smoke">
          Design system “Chrome &amp; Bourbon”: tokens, tipografia, componentes e a voz do Johnny.
        </p>
      </header>

      <ShowcaseSection title="Cores">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COLOR_TOKENS.map((token) => (
            <li key={token.name} className="overflow-hidden rounded-control border border-line">
              <div className="h-20" style={{ backgroundColor: token.hex }} />
              <div className="p-3 text-sm">
                <p className="font-semibold">{token.name}</p>
                <p className="font-mono text-smoke">{token.hex}</p>
                <p className="text-smoke">{token.usage}</p>
              </div>
            </li>
          ))}
        </ul>
      </ShowcaseSection>

      <ShowcaseSection title="Tipografia">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm text-smoke">Títulos · Space Grotesk</p>
            <p className="font-display text-display">Guitarras que contam história</p>
          </div>
          <div>
            <p className="text-sm text-smoke">Texto · Figtree</p>
            <p className="max-w-prose text-lg">
              Corpo em mogno, braço em maple e captadores single-coil. Frete grátis a partir de R$
              3.000 e 10% de desconto no Pix.
            </p>
          </div>
          <div>
            <p className="text-sm text-smoke">
              Voz do Johnny · JetBrains Mono em azul relic, sempre no painel escuro
            </p>
            <JohnnyQuote line="Carrinho vazio. Nem uma palhetinha? Decepcionante." />
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Controles">
        <div className="grid gap-6 lg:grid-cols-2">
          <ControlsShowcase surface="light" />
          <ControlsShowcase surface="dark" />
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Dialog, Sheet e Tabs">
        <div className="flex flex-wrap gap-3 pb-8">
          <Button variant="secondary" onClick={() => setIsDialogOpen(true)}>
            Abrir dialog
          </Button>
          <Button variant="secondary" onClick={() => setIsSheetOpen(true)}>
            Abrir sheet
          </Button>
        </div>
        <Tabs
          label="Seções do perfil"
          tabs={[
            { id: 'orders', label: 'Pedidos', content: <p>Seus pedidos aparecem aqui.</p> },
            { id: 'data', label: 'Dados', content: <p>Nome, e-mail e telefone.</p> },
            { id: 'security', label: 'Segurança', content: <p>Troca de senha.</p> },
          ]}
        />
        <Dialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          title="Cancelar pedido?"
          description="Os itens voltam para o estoque."
        >
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>
              Voltar
            </Button>
            <Button variant="danger" onClick={() => setIsDialogOpen(false)}>
              Cancelar pedido
            </Button>
          </div>
        </Dialog>
        <Sheet isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)} title="Meu carrinho">
          <EmptyState
            title="Carrinho vazio"
            johnnyLine={JOHNNY_LINES.emptyCart[0]}
            action={<Button onClick={() => setIsSheetOpen(false)}>Ver guitarras</Button>}
          />
        </Sheet>
      </ShowcaseSection>

      <ShowcaseSection title="Estados">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-control border border-line">
            <EmptyState
              title="Nada encontrado"
              description="Nenhum instrumento combina com os filtros."
              johnnyLine={JOHNNY_LINES.noResults[0]}
              action={<Button variant="secondary">Limpar filtros</Button>}
            />
          </div>
          <div className="rounded-control bg-ink">
            <ErrorState
              surface="dark"
              johnnyLine={JOHNNY_LINES.serverError[1]}
              onRetry={() => {}}
            />
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Voz do Johnny">
        <p className="pb-6 text-smoke">
          Uma fala por contexto é escolhida a cada visita.{' '}
          <Link to="/dev/ui/auth" className="font-semibold text-ember-deep underline">
            Ver o AuthLayout
          </Link>
        </p>
        <dl className="grid gap-6 md:grid-cols-2">
          {JOHNNY_CONTEXTS.map((context) => (
            <div key={context} className="rounded-control bg-ink p-5">
              <dt className="pb-3 font-mono text-xs tracking-widest text-chrome uppercase">
                {context}
              </dt>
              <dd>
                <ul className="flex flex-col gap-2 font-mono text-sm text-relic">
                  {JOHNNY_LINES[context].map((line) => (
                    <li key={line}>“{line}”</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </ShowcaseSection>
    </main>
  );
};

export default DevUiPage;
