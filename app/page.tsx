"use client";

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Shield, Zap, Globe, 
  Cpu, Layout, BarChart, ChevronRight,
  Menu, X, Check, Building2, MapPin,
  Play, ArrowUpRight, Terminal, Activity,
  Filter, PlayCircle, Image as ImageIcon
} from 'lucide-react';

// --- CUSTOM CSS FOR ANIMATIONS ---
const customStyles = `
  @keyframes marquee {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee {
    display: flex;
    width: 200%;
    animation: marquee 30s linear infinite;
  }
  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .video-overlay::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
    opacity: 0.6;
    transition: opacity 0.3s ease;
  }
  .group:hover .video-overlay::after {
    opacity: 0.4;
  }
`;

// --- DADOS ---
const parceiros = ["Acme Corp", "Global Industries", "TechFlow", "Nexus", "Quantum", "Stark Systems", "CyberDyne", "Wayne Enterprises", "Umbrella Corp"];

const marketplace = [
  { id: 1, categoria: "Operações", nome: "Operation OS", desc: "Gestão unificada de RH, finanças e logística.", preco: "€499", icon: <Building2 strokeWidth={1} size={32} /> },
  { id: 2, categoria: "Receita", nome: "Revenue Engine", desc: "CRM preditivo com análise de funil em tempo real.", preco: "€299", icon: <BarChart strokeWidth={1} size={32} /> },
  { id: 3, categoria: "Segurança", nome: "Shield Protocol", desc: "Proteção Zero-Trust e monitorização de ameaças.", preco: "€899", icon: <Shield strokeWidth={1} size={32} /> },
  { id: 4, categoria: "Inteligência", nome: "Neural Core", desc: "APIs de IA generativa para automação de processos.", preco: "€599", icon: <Cpu strokeWidth={1} size={32} /> },
  { id: 5, categoria: "Infraestrutura", nome: "Edge Gateway", desc: "Roteamento global de baixa latência para aplicações web.", preco: "€199", icon: <Globe strokeWidth={1} size={32} /> },
  { id: 6, categoria: "Operações", nome: "Flow Builder", desc: "Motor de automação no-code para fluxos de trabalho.", preco: "€149", icon: <Layout strokeWidth={1} size={32} /> }
];

const roadmap = [
  { q: "Q2 2026", titulo: "Integração Quântica", desc: "Criptografia resistente a computação quântica para o Shield Protocol.", status: "Em Desenvolvimento" },
  { q: "Q3 2026", titulo: "Data Centers Europa Edge", desc: "Abertura de 5 novos nós de processamento em Frankfurt e Lisboa.", status: "Planeado" },
  { q: "Q4 2026", titulo: "Neural Core 3.0", desc: "Suporte a modelos multimodais (vídeo e áudio em tempo real).", status: "Planeado" },
  { q: "Q1 2027", titulo: "Operation OS Universal", desc: "Compliance automática para 120+ jurisdições fiscais globais.", status: "Exploração" }
];

const team = [
  { nome: "Sofia Almeida", cargo: "Chief Executive Officer", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=500" },
  { nome: "Tiago Mendes", cargo: "Chief Technology Officer", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=500" },
  { nome: "Inês Costa", cargo: "Head of Product Design", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400&h=500" },
  { nome: "Lucas Silva", cargo: "Lead Systems Engineer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500" }
];

const eventos = [
  { data: "Out 2026", nome: "Web Summit", local: "Lisboa, Portugal", status: "Confirmado" },
  { data: "Set 2026", nome: "SaaStr Annual", local: "São Francisco, EUA", status: "Confirmado" },
  { data: "Mai 2026", nome: "TechCrunch Disrupt", local: "Londres, Reino Unido", status: "Concluído" }
];

const galeria = [
  { tipo: "video", titulo: "A visão por trás do Neural Core", duration: "12:40", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800&h=600", colSpan: "md:col-span-2", rowSpan: "md:row-span-2" },
  { tipo: "foto", titulo: "Escritório de Lisboa", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600&h=400", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { tipo: "foto", titulo: "Sessão de Arquitetura", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600&h=400", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { tipo: "video", titulo: "Entrevista: Escalar Sistemas", duration: "08:15", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800&h=400", colSpan: "md:col-span-2", rowSpan: "md:row-span-1" }
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filtroAtivo, setFiltroAtivo] = useState("Todos");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categoriasMarketplace = ["Todos", ...Array.from(new Set(marketplace.map(i => i.categoria)))];
  const itensFiltrados = filtroAtivo === "Todos" ? marketplace : marketplace.filter(i => i.categoria === filtroAtivo);

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-zinc-900 selection:text-white scroll-smooth">
      <style>{customStyles}</style>

      {/* --- NAVBAR --- */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-zinc-200 py-4' : 'bg-white py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            <div className="text-xl font-medium tracking-tight flex items-center gap-2 cursor-pointer">
              <div className="w-6 h-6 bg-zinc-900 rounded-md"></div>
              Sistemas<span className="text-zinc-400">™</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
              <a href="#marketplace" className="hover:text-zinc-900 transition-colors">Marketplace</a>
              <a href="#roadmap" className="hover:text-zinc-900 transition-colors">Roadmap</a>
              <a href="#media" className="hover:text-zinc-900 transition-colors">Cultura</a>
              <a href="#empresa" className="hover:text-zinc-900 transition-colors">A Equipa</a>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <span className="text-sm font-medium cursor-pointer hover:text-zinc-500 transition-colors">Aceder à Consola</span>
              <button className="bg-zinc-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all active:scale-95">
                Contactar Vendas
              </button>
            </div>

            <button className="md:hidden text-zinc-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- MENU MOBILE --- */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-6 text-2xl font-medium tracking-tight">
            <a href="#marketplace" onClick={() => setIsMenuOpen(false)}>Marketplace</a>
            <a href="#roadmap" onClick={() => setIsMenuOpen(false)}>Roadmap</a>
            <a href="#media" onClick={() => setIsMenuOpen(false)}>Cultura</a>
            <a href="#empresa" onClick={() => setIsMenuOpen(false)}>A Equipa</a>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <section className="pt-48 pb-24 px-6 lg:px-12 max-w-7xl mx-auto relative overflow-hidden">
        <div className="max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 mb-10 text-xs font-medium text-zinc-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900"></span>
            </span>
            Arquitetura Global v4.0 Disponível
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-[100px] font-medium tracking-tighter text-zinc-900 leading-[0.95] mb-10">
            A fundação <br className="hidden md:block" />
            invisível do <br className="hidden md:block" />
            seu negócio.
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 font-light leading-relaxed mb-12 max-w-2xl">
            Desenhamos software empresarial (SaaS) com precisão cirúrgica. Ferramentas elegantes, robustas e concebidas para escalar operações globais sem fricção.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#marketplace" className="group flex items-center justify-center gap-3 bg-zinc-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-zinc-800 transition-all">
              Explorar Marketplace <ArrowRight size={20} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="group flex items-center justify-center gap-3 bg-white border border-zinc-200 text-zinc-900 px-8 py-4 rounded-full text-lg font-medium hover:bg-zinc-50 transition-all">
              <Terminal size={20} strokeWidth={1.5} className="text-zinc-400 group-hover:text-zinc-900 transition-colors" /> Ler Documentação
            </button>
          </div>
        </div>
      </section>

      {/* --- PARCEIROS (SCROLL ANIMADO MINIMALISTA) --- */}
      <section className="py-12 border-y border-zinc-100 bg-zinc-50/50 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
        
        <div className="animate-marquee flex gap-16 items-center">
          {[...parceiros, ...parceiros, ...parceiros].map((p, i) => (
            <span key={i} className="text-2xl font-semibold text-zinc-300 tracking-tight whitespace-nowrap hover:text-zinc-400 transition-colors cursor-default">
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* --- O QUE É SAAS? (Com interatividade sutil) --- */}
      <section id="o-que-e" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tighter mb-8 sticky top-32">
              Software como <br/>Serviço (SaaS). <br/>A nova norma.
            </h2>
          </div>
          <div>
            <p className="text-2xl text-zinc-500 font-light leading-relaxed mb-16">
              A aquisição tradicional de software e a manutenção de servidores físicos tornaram-se obsoletos. O modelo SaaS entrega poder de computação contínuo através da nuvem.
            </p>
            <div className="space-y-12">
              {[
                { title: "Zero Infraestrutura", desc: "A nossa rede global de servidores assume todo o processamento. O seu foco mantém-se no seu modelo de negócio, não em gerir cabos e discos." },
                { title: "Atualizações Contínuas", desc: "Código novo é distribuído diariamente. A sua plataforma nunca envelhece e está sempre protegida contra as ameaças mais recentes." },
                { title: "Escala Elástica", desc: "Passe de 100 para 1.000.000 de utilizadores numa tarde. A nossa arquitetura expande-se automaticamente para acomodar os seus picos de tráfego." }
              ].map((item, i) => (
                <div key={i} className="group border-l-2 border-zinc-100 pl-8 hover:border-zinc-900 transition-colors duration-500">
                  <h4 className="text-xl font-medium text-zinc-900 mb-3 group-hover:translate-x-2 transition-transform duration-500">{item.title}</h4>
                  <p className="text-zinc-500 font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- MARKETPLACE (Novo & Interativo) --- */}
      <section id="marketplace" className="py-32 px-6 lg:px-12 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-medium tracking-tighter mb-6">Marketplace de <br/>Aplicações.</h2>
              <p className="text-zinc-500 font-light max-w-xl">Combine os nossos módulos nativos para construir o ecossistema perfeito para as operações da sua empresa.</p>
            </div>
            
            {/* Filtros */}
            <div className="flex flex-wrap gap-2">
              <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 bg-white mr-2">
                <Filter size={16} className="text-zinc-400" />
              </div>
              {categoriasMarketplace.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFiltroAtivo(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    filtroAtivo === cat ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grelha de Produtos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itensFiltrados.map((item) => (
              <div key={item.id} className="group bg-white p-8 rounded-[2rem] border border-zinc-200/60 hover:border-zinc-400 hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500 flex flex-col h-full cursor-pointer relative overflow-hidden">
                <div className="flex justify-between items-start mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-900 group-hover:scale-110 group-hover:bg-zinc-900 group-hover:text-white transition-all duration-500">
                    {item.icon}
                  </div>
                  <ArrowUpRight size={24} className="text-zinc-300 group-hover:text-zinc-900 transition-colors" strokeWidth={1.5} />
                </div>
                
                <div className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">{item.categoria}</div>
                <h3 className="text-2xl font-medium tracking-tight mb-3">{item.nome}</h3>
                <p className="text-zinc-500 leading-relaxed font-light mb-8 flex-grow">{item.desc}</p>
                
                <div className="pt-6 border-t border-zinc-100 flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-2xl font-medium text-zinc-900">{item.preco}</span>
                    <span className="text-sm text-zinc-400">/mês</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-900 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    Deploy
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ROADMAP (Linha do Tempo Minimalista) --- */}
      <section id="roadmap" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-medium tracking-tighter mb-6 sticky top-32">O futuro da <br/>nossa arquitetura.</h2>
            <p className="text-zinc-500 font-light mb-8">
              A transparência é um pilar central. Veja em que estamos a trabalhar e o que pode esperar da nossa engenharia nos próximos trimestres.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-zinc-900 font-medium hover:gap-4 transition-all">
              Sugerir Funcionalidade <ArrowRight size={16} />
            </a>
          </div>

          <div className="lg:col-span-2 relative">
            <div className="absolute left-[7px] top-4 bottom-4 w-px bg-zinc-200"></div>
            <div className="flex flex-col gap-12">
              {roadmap.map((item, index) => (
                <div key={index} className="relative pl-12 group cursor-default">
                  <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-white ${item.status === 'Em Desenvolvimento' ? 'bg-zinc-900' : 'bg-zinc-300 group-hover:bg-zinc-400 transition-colors'}`}></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-2">
                    <span className="text-lg font-medium text-zinc-900">{item.q}</span>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full w-max ${item.status === 'Em Desenvolvimento' ? 'bg-zinc-100 text-zinc-900 border border-zinc-200' : 'bg-transparent text-zinc-400 border border-zinc-200'}`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium tracking-tight text-zinc-800 mb-3 group-hover:text-zinc-900 transition-colors">{item.titulo}</h3>
                  <p className="text-zinc-500 font-light leading-relaxed max-w-xl">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- MEDIA GALLERY (Cultura / Fotos e Vídeos) --- */}
      <section id="media" className="py-32 px-6 lg:px-12 bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-medium tracking-tighter mb-4 text-white">A vida nos Sistemas™</h2>
              <p className="text-zinc-400 font-light max-w-xl">Por trás de milhares de linhas de código, existe uma cultura de excelência, design obsessivo e colaboração radical.</p>
            </div>
            <button className="text-white border border-zinc-700 px-6 py-3 rounded-full text-sm font-medium hover:bg-white hover:text-zinc-950 transition-colors w-max">
              Ver Manifesto em Vídeo
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
            {galeria.map((item, i) => (
              <div key={i} className={`group relative rounded-3xl overflow-hidden bg-zinc-900 ${item.colSpan} ${item.rowSpan} cursor-pointer`}>
                <img 
                  src={item.img} 
                  alt={item.titulo} 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />
                
                {/* Video Overlay / Image Overlay */}
                <div className={`absolute inset-0 ${item.tipo === 'video' ? 'video-overlay' : 'bg-black/20 group-hover:bg-transparent transition-colors duration-500'}`}></div>

                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                  <div className="flex justify-end">
                    {item.tipo === 'video' ? (
                      <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-medium text-white flex items-center gap-2 border border-white/10">
                        <PlayCircle size={14} /> {item.duration}
                      </div>
                    ) : (
                      <div className="bg-black/50 backdrop-blur-md w-8 h-8 rounded-full flex items-center justify-center text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                         <ImageIcon size={14} />
                      </div>
                    )}
                  </div>
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-medium tracking-tight text-white mb-2">{item.titulo}</h3>
                    {item.tipo === 'video' && (
                      <div className="flex items-center gap-2 text-sm text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                         <Play size={14} className="fill-white" /> Reproduzir Curta
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- EMPRESA & TIME (Refinado) --- */}
      <section id="empresa" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tighter mb-6">Pessoas reais. <br/>Mentes singulares.</h2>
          <p className="text-xl text-zinc-500 font-light">
            O melhor software do mundo é construído por grupos coesos de especialistas, e não por exércitos corporativos. Conheça a equipa executiva baseada na Europa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {team.map((membro, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[3/4] mb-6 overflow-hidden rounded-[2rem] bg-zinc-100 relative">
                <img 
                  src={membro.img} 
                  alt={membro.nome} 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-zinc-900/10 rounded-[2rem] transition-colors pointer-events-none"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-medium tracking-tight mb-1">{membro.nome}</h4>
                  <p className="text-sm text-zinc-500 font-medium">{membro.cargo}</p>
                </div>
                <ArrowUpRight size={20} className="text-zinc-300 group-hover:text-zinc-900 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-zinc-950 text-white py-24 px-6 lg:px-12 border-t-[16px] border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-1">
              <div className="text-2xl font-medium tracking-tight mb-6 flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded-md"></div>
                Sistemas<span className="text-zinc-600">™</span>
              </div>
              <p className="text-zinc-500 text-sm font-light leading-relaxed mb-8">
                A construir o padrão ouro em software como serviço. Design minimalista, engenharia implacável.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium text-zinc-400 mb-6 text-sm tracking-wide uppercase">Plataforma</h4>
              <ul className="space-y-4 text-sm text-zinc-300 font-light">
                <li><a href="#marketplace" className="hover:text-white transition-colors">Marketplace</a></li>
                <li><a href="#roadmap" className="hover:text-white transition-colors">Roadmap de Produto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentação da API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preços & Escala</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-zinc-400 mb-6 text-sm tracking-wide uppercase">Empresa</h4>
              <ul className="space-y-4 text-sm text-zinc-300 font-light">
                <li><a href="#empresa" className="hover:text-white transition-colors">Liderança</a></li>
                <li><a href="#media" className="hover:text-white transition-colors">Cultura & Media</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog de Engenharia</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-zinc-400 mb-6 text-sm tracking-wide uppercase">Atualizações</h4>
              <p className="text-sm text-zinc-500 font-light mb-4">Inscreva-se para receber notas de lançamento técnicas.</p>
              <div className="flex">
                <input type="email" placeholder="Email corporativo" className="bg-zinc-900 border-y border-l border-zinc-800 px-4 py-2.5 rounded-l-lg focus:outline-none focus:border-zinc-600 w-full text-sm font-light" />
                <button className="bg-white text-zinc-950 px-4 py-2.5 rounded-r-lg text-sm font-medium hover:bg-zinc-200 transition-colors">
                  Assinar
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-600 font-light gap-4">
            <p>© 2026 Sistemas SaaS Inc. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <span className="hover:text-zinc-300 cursor-pointer transition-colors">Privacidade</span>
              <span className="hover:text-zinc-300 cursor-pointer transition-colors">Termos</span>
              <span className="hover:text-zinc-300 cursor-pointer transition-colors">LinkedIn</span>
              <span className="hover:text-zinc-300 cursor-pointer transition-colors">X (Twitter)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
