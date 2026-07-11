"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type View = "home" | "buscar" | "perfil" | "anuncios" | "mensagens";
type AuthMode = "login" | "signup";

type Listing = {
  title: string;
  price: string;
  location: string;
  image: string;
  type: string;
  badges: string[];
  campus: string;
  gender: string;
  amenities: string[];
};

type IconName =
  | "home"
  | "search"
  | "user"
  | "grid"
  | "message"
  | "map"
  | "wifi"
  | "car"
  | "sofa"
  | "check"
  | "pencil"
  | "pause"
  | "plus"
  | "send"
  | "info"
  | "cap";

const navItems: { id: View; label: string; icon: IconName }[] = [
  { id: "home", label: "Início", icon: "home" },
  { id: "buscar", label: "Buscar", icon: "search" },
  { id: "perfil", label: "Meu Perfil", icon: "user" },
  { id: "anuncios", label: "Meus Anúncios", icon: "grid" },
  { id: "mensagens", label: "Mensagens", icon: "message" },
];

const FORM_URL = "https://forms.gle/CDmzEjrPXpXh3HwS6";

const featured: Listing[] = [
  {
    title: "Quarto individual no Santa Mônica",
    price: "R$ 850/mês",
    location: "Santa Mônica, 6 min do Campus Santa Mônica",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900&q=75",
    type: "Quarto individual",
    badges: ["Wi-Fi", "Mobiliado", "Perto do campus"],
    campus: "Santa Mônica",
    gender: "Mista",
    amenities: ["Internet", "Mobília"],
  },
  {
    title: "Apartamento mobiliado perto do Umuarama",
    price: "R$ 1.450/mês",
    location: "Umuarama, 8 min do campus",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=75",
    type: "Apartamento inteiro",
    badges: ["2 quartos", "Garagem", "Condomínio incluso"],
    campus: "Umuarama",
    gender: "Mista",
    amenities: ["Garagem", "Mobília"],
  },
  {
    title: "Vaga compartilhada no Saraiva",
    price: "R$ 520/mês",
    location: "Saraiva, acesso fácil ao Campus Glória",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=75",
    type: "Quarto compartilhado",
    badges: ["Casa feminina", "Internet", "Cozinha equipada"],
    campus: "Glória",
    gender: "Apenas mulheres",
    amenities: ["Internet"],
  },
];

const searchResults: Listing[] = [
  ...featured,
  {
    title: "República feminina no Santa Mônica",
    price: "R$ 700/mês",
    location: "Santa Mônica, Uberlândia",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=75",
    type: "República",
    badges: ["Área de estudo", "Lavanderia", "Contrato flexível"],
    campus: "Santa Mônica",
    gender: "Apenas mulheres",
    amenities: ["Internet", "Mobília"],
  },
  {
    title: "Studio individual no Centro",
    price: "R$ 1.200/mês",
    location: "Centro, Uberlândia",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=75",
    type: "Studio",
    badges: ["Banheiro privativo", "Entrada independente", "Mobiliado"],
    campus: "Umuarama",
    gender: "Apenas homens",
    amenities: ["Mobília"],
  },
  {
    title: "Quarto em república mista no Tibery",
    price: "R$ 600/mês",
    location: "Tibery, Uberlândia",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=75",
    type: "República",
    badges: ["Pet friendly", "Cozinha ampla", "Próximo ao ônibus"],
    campus: "Santa Mônica",
    gender: "Mista",
    amenities: ["Internet"],
  },
];

const campusOptions = ["Santa Mônica", "Umuarama", "Glória"];
const typeOptions = [
  "Quarto individual",
  "Quarto compartilhado",
  "Apartamento inteiro",
  "República",
];
const amenityOptions = ["Internet", "Garagem", "Mobília"];
const genderOptions = ["Mista", "Apenas mulheres", "Apenas homens"];

const myListings = [
  {
    title: "Quarto individual - República Santa Mônica",
    price: "R$ 850",
    status: "Ativo",
    views: 124,
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500&q=70",
  },
  {
    title: "Vaga compartilhada Bairro Saraiva",
    price: "R$ 520",
    status: "Ativo",
    views: 87,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=70",
  },
  {
    title: "Apartamento mobiliado Umuarama",
    price: "R$ 1.450",
    status: "Pausado",
    views: 56,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&q=70",
  },
];

const contacts = [
  {
    name: "Mariana Souza",
    last: "Oi! A vaga ainda está disponível?",
    time: "10:42",
    unread: 2,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&fit=crop",
  },
  {
    name: "João Pedro Lima",
    last: "Posso visitar amanhã?",
    time: "09:15",
    unread: 0,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&fit=crop",
  },
  {
    name: "Beatriz Almeida",
    last: "Obrigada pelas fotos!",
    time: "Ontem",
    unread: 0,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&fit=crop",
  },
  {
    name: "Rafael Mendes",
    last: "Aceita pets?",
    time: "Ontem",
    unread: 1,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80&fit=crop",
  },
  {
    name: "Larissa Castro",
    last: "Combinado, até sábado.",
    time: "Seg",
    unread: 0,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&fit=crop",
  },
];

const conversation = [
  { from: "them", text: "Oi! Vi seu anúncio do quarto em Santa Mônica." },
  { from: "me", text: "Olá, Mariana! Sim, a vaga está disponível." },
  { from: "them", text: "Que ótimo! Posso agendar uma visita essa semana?" },
  { from: "me", text: "Claro! Quinta às 18h funciona para você?" },
  { from: "them", text: "Perfeito! Obrigada." },
];

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50 text-slate-950">
      <Topbar
        onOpenAuth={setAuthMode}
        onOpenInfo={() => setShowInfoModal(true)}
      />
      <MobileNav view={view} onNavigate={setView} />

      <div className="flex min-h-0 flex-1">
        <Sidebar view={view} onNavigate={setView} />

        <main className="min-w-0 flex-1 overflow-y-auto">
          {view === "home" && <HomeView onSearch={() => setView("buscar")} />}
          {view === "buscar" && <BuscarView />}
          {view === "perfil" && <PerfilView />}
          {view === "anuncios" && <AnunciosView />}
          {view === "mensagens" && <MensagensView />}
        </main>
      </div>

      {authMode && (
        <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
      )}
      {showInfoModal && <InfoModal onClose={() => setShowInfoModal(false)} />}
    </div>
  );
}

function Sidebar({
  view,
  onNavigate,
}: {
  view: View;
  onNavigate: (view: View) => void;
}) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
      <nav className="flex-1 space-y-1 p-3 pt-6">
        {navItems.map((item) => (
          <NavButton
            key={item.id}
            active={view === item.id}
            icon={item.icon}
            label={item.label}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>
      <div className="border-t border-slate-200 p-4">
        <p className="text-xs text-slate-500">© 2026 UdiRooms</p>
      </div>
    </aside>
  );
}

function Topbar({
  onOpenAuth,
  onOpenInfo,
}: {
  onOpenAuth: (mode: AuthMode) => void;
  onOpenInfo: () => void;
}) {
  return (
    <header className="flex h-24 items-center justify-between overflow-hidden border-b border-slate-200 bg-white px-2 md:px-4">
      <div className="flex items-center gap-2">
        <Brand compact />
        <button
          type="button"
          aria-label="Informações para testar o MVP"
          onClick={onOpenInfo}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#121152] transition-colors hover:border-[#121152] hover:bg-slate-50"
        >
          <Icon name="info" className="h-4 w-4" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={() => onOpenAuth("login")}>
          Entrar
        </Button>
        <Button onClick={() => onOpenAuth("signup")}>Cadastrar</Button>
      </div>
    </header>
  );
}

function MobileNav({
  view,
  onNavigate,
}: {
  view: View;
  onNavigate: (view: View) => void;
}) {
  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-2 py-1 md:hidden">
      {navItems.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onNavigate(item.id)}
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors ${
            view === item.id
              ? "bg-[#121152] text-white"
              : "text-slate-500 hover:bg-slate-100"
          }`}
        >
          <Icon name={item.icon} className="h-3.5 w-3.5" />
          {item.label}
        </button>
      ))}
    </nav>
  );
}

function AuthModal({
  mode,
  onClose,
}: {
  mode: AuthMode;
  onClose: () => void;
}) {
  const isSignup = mode === "signup";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#121152]">
              UdiRooms
            </p>
            <h2 id="auth-modal-title" className="mt-2 text-2xl font-bold">
              {isSignup ? "Criar conta" : "Entrar"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isSignup
                ? "Cadastre-se para simular o acesso ao perfil."
                : "Acesse para simular sua área de estudante."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Fechar modal"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            x
          </button>
        </div>

        <form
          className="space-y-4"
          onSubmit={(event) => event.preventDefault()}
        >
          {isSignup && (
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Nome
              <input
                type="text"
                className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#121152]"
                placeholder="Seu nome"
              />
            </label>
          )}

          <label className="grid gap-2 text-sm font-medium text-slate-700">
            E-mail
            <input
              type="email"
              className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#121152]"
              placeholder="seuemail@ufu.br"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Senha
            <input
              type="password"
              className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#121152]"
              placeholder="Digite sua senha"
            />
          </label>

          {isSignup && (
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Vínculo com a UFU
              <select className="h-11 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#121152]">
                <option>Estudante</option>
                <option>Anunciante</option>
                <option>Servidor</option>
              </select>
            </label>
          )}

          <a
            href={FORM_URL}
            className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[#121152] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0b0a3a]"
          >
            {isSignup ? "Cadastrar" : "Entrar"}
          </a>
        </form>
      </div>
    </div>
  );
}

function InfoModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#121152]">
              Teste do MVP
            </p>
            <h2 id="info-modal-title" className="mt-2 text-2xl font-bold">
              Como avaliar o UdiRooms
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fechar modal"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            x
          </button>
        </div>

        <div className="space-y-4 text-sm leading-6 text-slate-600">
          <p>
            Este é um protótipo navegável do UdiRooms para validar se
            estudantes entendem a proposta, conseguem buscar moradia e se
            teriam interesse em usar ou publicar anúncios.
          </p>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="font-semibold text-slate-900">Durante o teste:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Use a busca e os filtros como se estivesse procurando vaga.</li>
              <li>Abra as telas de perfil, anúncios e mensagens.</li>
              <li>Observe se os preços, bairros e comodidades parecem reais.</li>
            </ul>
          </div>
          <p>
            Os anúncios são simulados, mas usam bairros, campi, valores e tipos
            de moradia próximos do contexto UFU/Uberlândia para deixar a
            avaliação mais realista.
          </p>
        </div>

        <a
          href={FORM_URL}
          className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md bg-[#121152] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0b0a3a]"
        >
          Enviar feedback
        </a>
      </div>
    </div>
  );
}

function HomeView({ onSearch }: { onSearch: () => void }) {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#121152] to-[#24236d] px-6 py-16 text-white md:px-12 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <Badge tone="light">Plataforma de moradia para estudantes UFU</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            Encontre sua moradia ideal perto da UFU
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90 md:text-lg">
            Repúblicas, quartos e apartamentos em Uberlândia, conectando
            estudantes que vêm de fora com lares confiáveis e bem localizados.
          </p>
          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-xl bg-white p-2 shadow-lg sm:flex-row">
            <label className="flex flex-1 items-center gap-2 px-3">
              <Icon name="search" className="h-4 w-4 text-slate-400" />
              <input
                placeholder="Busque por bairro, campus ou tipo de vaga..."
                className="h-10 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </label>
            <Button onClick={onSearch}>Buscar agora</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Anúncios em destaque</h2>
            <p className="text-sm text-slate-500">
              Selecionados para estudantes da UFU
            </p>
          </div>
          <Button variant="ghost" onClick={onSearch}>
            Ver todos
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((listing) => (
            <ListingCard key={listing.title} listing={listing} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-16 md:grid-cols-3 md:px-12">
        {[
          {
            title: "100% revisados",
            description: "Anúncios mockados com informações essenciais.",
          },
          {
            title: "Perto dos 3 campi",
            description: "Santa Mônica, Umuarama e Glória no centro da busca.",
          },
          {
            title: "Sem taxas escondidas",
            description: "Simule o contato direto com o anunciante.",
          },
        ].map((item) => (
          <Card key={item.title}>
            <CardContent>
              <Icon name="check" className="mb-2 h-5 w-5 text-[#121152]" />
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-500">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}

function parsePrice(price: string) {
  return Number(price.replace(/[^\d]/g, ""));
}

function toggleOption(currentOptions: string[], option: string) {
  return currentOptions.includes(option)
    ? currentOptions.filter((currentOption) => currentOption !== option)
    : [...currentOptions, option];
}

function BuscarView() {
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(1200);
  const [selectedCampuses, setSelectedCampuses] = useState<string[]>([
    "Santa Mônica",
  ]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);

  const filteredResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return searchResults.filter((listing) => {
      const listingPrice = parsePrice(listing.price);
      const searchableContent = [
        listing.title,
        listing.location,
        listing.type,
        listing.campus,
        listing.gender,
        ...listing.badges,
        ...listing.amenities,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        !normalizedQuery || searchableContent.includes(normalizedQuery);
      const matchesCampus =
        selectedCampuses.length === 0 ||
        selectedCampuses.includes(listing.campus);
      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(listing.type);
      const matchesPrice = listingPrice <= maxPrice;
      const matchesAmenities =
        selectedAmenities.length === 0 ||
        selectedAmenities.every((amenity) =>
          listing.amenities.includes(amenity),
        );
      const matchesGender =
        selectedGenders.length === 0 ||
        selectedGenders.includes(listing.gender);

      return (
        matchesQuery &&
        matchesCampus &&
        matchesType &&
        matchesPrice &&
        matchesAmenities &&
        matchesGender
      );
    });
  }, [
    maxPrice,
    query,
    selectedAmenities,
    selectedCampuses,
    selectedGenders,
    selectedTypes,
  ]);

  const clearFilters = () => {
    setQuery("");
    setMaxPrice(1200);
    setSelectedCampuses([]);
    setSelectedTypes([]);
    setSelectedAmenities([]);
    setSelectedGenders([]);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-6 md:p-8 lg:flex-row">
      <aside className="shrink-0 lg:w-72">
        <Card>
          <CardContent className="space-y-6">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Busca</span>
              <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3">
                <Icon name="search" className="h-4 w-4 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="bairro, campus ou vaga"
                  className="h-10 w-full bg-transparent text-sm outline-none"
                />
              </div>
            </label>
            <FilterGroup
              title="Campus"
              options={campusOptions}
              selectedOptions={selectedCampuses}
              onToggle={(option) =>
                setSelectedCampuses((current) => toggleOption(current, option))
              }
            />
            <Separator />
            <FilterGroup
              title="Tipo de vaga"
              options={typeOptions}
              selectedOptions={selectedTypes}
              onToggle={(option) =>
                setSelectedTypes((current) => toggleOption(current, option))
              }
            />
            <Separator />
            <div>
              <h3 className="mb-3 font-semibold">Preço máximo</h3>
              <input
                type="range"
                min={500}
                max={3000}
                step={50}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="w-full accent-[#121152]"
              />
              <p className="mt-2 text-sm text-slate-500">
                Até R$ {maxPrice.toLocaleString("pt-BR")}/mês
              </p>
            </div>
            <Separator />
            <FilterGroup
              title="Comodidades"
              options={amenityOptions}
              selectedOptions={selectedAmenities}
              onToggle={(option) =>
                setSelectedAmenities((current) =>
                  toggleOption(current, option),
                )
              }
              icons={["wifi", "car", "sofa"]}
            />
            <Separator />
            <FilterGroup
              title="Gênero da casa"
              options={genderOptions}
              selectedOptions={selectedGenders}
              onToggle={(option) =>
                setSelectedGenders((current) => toggleOption(current, option))
              }
            />
            <Button className="w-full" onClick={clearFilters}>
              Limpar filtros
            </Button>
          </CardContent>
        </Card>
      </aside>

      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {filteredResults.length} imóveis encontrados
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredResults.length > 0 ? (
            filteredResults.map((listing) => (
              <ListingCard key={listing.title} listing={listing} />
            ))
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 sm:col-span-2 xl:col-span-3">
              Nenhum imóvel encontrado com esses filtros.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PerfilView() {
  return (
    <div className="mx-auto w-full max-w-4xl p-6 md:p-8">
      <Card>
        <div className="p-8">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <Avatar name="CS" src="https://i.pravatar.cc/240?img=47" />
            <div className="flex-1 space-y-2 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <h2 className="text-2xl font-bold">Camila Santos Oliveira</h2>
                <Badge>Aluno UFU Verificado</Badge>
              </div>
              <p className="text-slate-500">Engenharia Civil - 4º período</p>
              <p className="text-sm text-slate-500">
                Natural de Patos de Minas - MG
              </p>
              <p className="pt-2 text-sm leading-6">
                Estudante calma, organizada e responsável. Procurando uma vaga
                tranquila próxima ao campus Santa Mônica para os próximos
                semestres.
              </p>
            </div>
          </div>

          <Separator className="my-8" />

          <div>
            <h3 className="mb-3 font-semibold">Estilo de vida</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Organizada",
                "Não fumante",
                "Estuda à noite",
                "Sem pets",
                "Quieta",
                "Cozinha em casa",
                "Acorda cedo",
              ].map((item) => (
                <Badge key={item} tone="muted">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Anúncios favoritos", value: "12" },
              { label: "Visitas agendadas", value: "3" },
              { label: "Conversas ativas", value: "5" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg bg-slate-100 p-4 text-center"
              >
                <p className="text-2xl font-bold text-[#121152]">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-2">
            <Button variant="outline" className="flex-1">
              Editar perfil
            </Button>
            <Button className="flex-1">Compartilhar</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function AnunciosView() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Meus Anúncios</h2>
          <p className="text-sm text-slate-500">Gerencie suas vagas oferecidas</p>
        </div>
        <a
          href={FORM_URL}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#121152] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0b0a3a]"
        >
          <Icon name="plus" className="h-4 w-4" />
          Criar novo anúncio
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Anúncios ativos", value: "2" },
          { label: "Visualizações totais", value: "267" },
          { label: "Mensagens recebidas", value: "18" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-[#121152]">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <div className="divide-y divide-slate-200">
          {myListings.map((listing) => (
            <div
              key={listing.title}
              className="flex flex-col gap-4 p-4 md:flex-row md:items-center"
            >
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-md bg-slate-100">
                <Image
                  src={listing.image}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{listing.title}</p>
                <div className="mt-1 flex items-center gap-3 text-sm text-slate-500">
                  <span className="font-semibold text-[#121152]">
                    {listing.price}/mês
                  </span>
                  <span>-</span>
                  <span>{listing.views} visualizações</span>
                </div>
                <Badge
                  tone={listing.status === "Ativo" ? "default" : "muted"}
                  className="mt-2"
                >
                  {listing.status}
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Icon name="pencil" className="h-3.5 w-3.5" />
                  Editar
                </Button>
                <Button variant="outline">
                  <Icon name="pause" className="h-3.5 w-3.5" />
                  Pausar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function MensagensView() {
  const [activeContact, setActiveContact] = useState(0);
  const currentContact = contacts[activeContact];

  return (
    <div className="h-full p-4 md:p-6">
      <Card className="h-full overflow-hidden">
        <div className="grid h-full grid-cols-1 md:grid-cols-[320px_1fr]">
          <div className="flex min-h-0 flex-col border-r border-slate-200">
            <div className="border-b border-slate-200 p-4">
              <input
                placeholder="Buscar conversas..."
                className="h-10 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#121152]"
              />
            </div>
            <div className="flex-1 overflow-y-auto">
              {contacts.map((contact, index) => (
                <button
                  key={contact.name}
                  type="button"
                  onClick={() => setActiveContact(index)}
                  className={`flex w-full items-center gap-3 border-b border-slate-100 p-3 text-left transition-colors hover:bg-slate-50 ${
                    activeContact === index ? "bg-slate-100" : ""
                  }`}
                >
                  <SmallAvatar name={contact.name} src={contact.avatar} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-medium">
                        {contact.name}
                      </p>
                      <span className="shrink-0 text-xs text-slate-500">
                        {contact.time}
                      </span>
                    </div>
                    <p className="truncate text-xs text-slate-500">
                      {contact.last}
                    </p>
                  </div>
                  {contact.unread > 0 && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#121152] text-xs text-white">
                      {contact.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-col">
            <div className="flex items-center gap-3 border-b border-slate-200 p-4">
              <SmallAvatar
                name={currentContact.name}
                src={currentContact.avatar}
              />
              <div>
                <p className="text-sm font-semibold">{currentContact.name}</p>
                <p className="text-xs text-[#121152]">online</p>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto bg-slate-100/70 p-4">
              {conversation.map((message, index) => (
                <div
                  key={`${message.text}-${index}`}
                  className={`flex ${
                    message.from === "me" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                      message.from === "me"
                        ? "rounded-br-sm bg-[#121152] text-white"
                        : "rounded-bl-sm border border-slate-200 bg-white"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
              <input
                placeholder="Digite uma mensagem..."
                className="h-10 flex-1 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#121152]"
              />
              <a
                href={FORM_URL}
                aria-label="Enviar mensagem"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#121152] text-white transition-colors hover:bg-[#0b0a3a]"
              >
                <Icon name="send" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white">
          {listing.type}
        </div>
      </div>
      <CardContent className="space-y-3">
        <p className="min-h-12 font-semibold">{listing.title}</p>
        <div className="flex items-center gap-1 text-sm text-slate-500">
          <Icon name="map" className="h-3.5 w-3.5" />
          {listing.location}
        </div>
        <div className="flex flex-wrap gap-2">
          {listing.badges.slice(0, 2).map((badge) => (
            <Badge key={badge} tone="muted">
              {badge}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 pt-2">
          <span className="text-lg font-bold text-[#121152]">
            {listing.price}
          </span>
          <Button variant="outline">Ver detalhes</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function FilterGroup({
  title,
  options,
  selectedOptions,
  onToggle,
  icons,
}: {
  title: string;
  options: string[];
  selectedOptions: string[];
  onToggle: (option: string) => void;
  icons?: IconName[];
}) {
  return (
    <div>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <div className="space-y-2">
        {options.map((option, index) => (
          <label key={option} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={selectedOptions.includes(option)}
              onChange={() => onToggle(option)}
              className="h-4 w-4 rounded border-slate-300 accent-[#121152]"
            />
            <span className="flex items-center gap-1.5">
              {icons?.[index] && (
                <Icon name={icons[index]} className="h-3.5 w-3.5" />
              )}
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center">
      <div
        className={`relative shrink-0 overflow-hidden bg-white ${
          compact ? "h-24 w-56 sm:w-60 md:w-64" : "h-48 w-72"
        }`}
      >
        <Image
          src="/Logo-cropped.png"
          alt="UdiRooms"
          fill
          sizes={compact ? "(min-width: 768px) 360px, 260px" : "288px"}
          className="object-contain object-left"
          priority
        />
      </div>
    </div>
  );
}

function NavButton({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: IconName;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
        active
          ? "bg-[#121152] text-white"
          : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      <Icon name={icon} className="h-4 w-4" />
      {label}
    </button>
  );
}

function Button({
  children,
  onClick,
  variant = "default",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "outline" | "ghost";
  className?: string;
}) {
  const variants = {
    default: "bg-[#121152] text-white hover:bg-[#0b0a3a]",
    outline:
      "border border-slate-200 bg-white text-slate-700 hover:border-[#121152] hover:text-[#121152]",
    ghost: "text-slate-700 hover:bg-slate-100",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-slate-200 bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function CardContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

function Badge({
  children,
  tone = "default",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "default" | "muted" | "light";
  className?: string;
}) {
  const tones = {
    default: "bg-[#121152] text-white",
    muted: "bg-slate-100 text-slate-700",
    light: "border border-white/20 bg-white/15 text-white",
  };

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

function Separator({ className = "" }: { className?: string }) {
  return <div className={`h-px bg-slate-200 ${className}`} />;
}

function Avatar({ name, src }: { name: string; src: string }) {
  return (
    <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-[#121152]/10 bg-slate-100">
      <Image src={src} alt={name} fill sizes="128px" className="object-cover" />
    </div>
  );
}

function SmallAvatar({ name, src }: { name: string; src: string }) {
  return (
    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-100">
      <Image
        src={src}
        alt={name}
        fill
        sizes="40px"
        className="object-cover"
      />
    </div>
  );
}

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
    message: (
      <path d="M4 5h16v11H8l-4 4z" />
    ),
    map: (
      <>
        <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    wifi: (
      <>
        <path d="M5 10a11 11 0 0 1 14 0" />
        <path d="M8 13a6.5 6.5 0 0 1 8 0" />
        <path d="M11 16a2 2 0 0 1 2 0" />
        <path d="M12 19h.01" />
      </>
    ),
    car: (
      <>
        <path d="M5 12 7 7h10l2 5" />
        <path d="M5 12h14v6H5z" />
        <circle cx="8" cy="18" r="1" />
        <circle cx="16" cy="18" r="1" />
      </>
    ),
    sofa: (
      <>
        <path d="M6 11V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
        <path d="M4 12h16v6H4z" />
        <path d="M6 18v2M18 18v2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    pencil: (
      <>
        <path d="M4 20h4L19 9l-4-4L4 16z" />
        <path d="m13 7 4 4" />
      </>
    ),
    pause: (
      <>
        <path d="M8 5v14" />
        <path d="M16 5v14" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    send: (
      <>
        <path d="M22 2 11 13" />
        <path d="m22 2-7 20-4-9-9-4z" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </>
    ),
    cap: (
      <>
        <path d="m3 8 9-4 9 4-9 4z" />
        <path d="M7 10v5c2.5 2 7.5 2 10 0v-5" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
