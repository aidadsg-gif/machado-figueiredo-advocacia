// Direção visual: Herança Contemporânea — editorial neo-clássica, vinho profundo #76001F, dourado contido, marfim acolhedor e composição assimétrica.
// Esta página usa a logo oficial e as fotografias fornecidas pelo escritório, sem alterar suas cores ou proporções.
import { useState } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  ChevronDown,
  Clock3,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const logo = "/images/logo-mf.jpg";
const portraitPair = "/images/hero-equipe.jpg";
const aboutAmandaPortrait = "/images/amanda-escritorio.jpg";
const aboutMarianaPortrait = "/images/mariana-escritorio.jpg";
const machadoPortrait = "/images/amanda-equipe.jpg";
const figueiredoPortrait = "/images/mariana-equipe.jpg";
const paperImage = "/images/hero-equipe.jpg";
const detailImage = "/images/hero-equipe.jpg";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Rua+Nilza+Gurgel+580%2C+Mesquita%2C+Rio+de+Janeiro";
const instagramUrl = "https://www.instagram.com/machadoefigueiredoadv/";
const whatsappUrl = "https://wa.me/5521970261253?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20o%20escrit%C3%B3rio%20Machado%20e%20Figueiredo.";

const areas = [
  { number: "01", title: "Previdenciário", text: "Orientação para benefícios, planejamento e decisões relacionadas à proteção previdenciária." },
  { number: "02", title: "Imobiliário", text: "Análise e segurança jurídica em negócios, contratos e relações envolvendo imóveis." },
  { number: "03", title: "Criminal", text: "Atuação responsável e estratégica na defesa de direitos e garantias individuais." },
  { number: "04", title: "Civil", text: "Soluções jurídicas para relações, responsabilidades, contratos e patrimônio." },
  { number: "05", title: "Consumidor", text: "Defesa de direitos e orientação diante de conflitos nas relações de consumo." },
  { number: "06", title: "Administrativo", text: "Acompanhamento jurídico em questões que envolvem a Administração Pública." },
  { number: "07", title: "Extrajudicial", text: "Caminhos preventivos e negociais para resolver questões com mais agilidade e clareza." },
  { number: "08", title: "Família", text: "Atendimento cuidadoso para decisões que envolvem vínculos, patrimônio e novos capítulos." },
];

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`section-label ${light ? "section-label--light" : ""}`}><span />{children}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand-lockup" href="#inicio" aria-label="Machado e Figueiredo Advocacia — início">
          <img src={logo} alt="Logo Machado e Figueiredo Advocacia" />
          <span>Machado e Figueiredo<br /><em>Advocacia</em></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Navegação principal">
          <a href="#escritorio" onClick={closeMenu}>O escritório</a>
          <a href="#atuacao" onClick={closeMenu}>Áreas de atuação</a>
          <a href="#equipe" onClick={closeMenu}>Equipe</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
          <a className="nav-instagram" href={instagramUrl} target="_blank" rel="noreferrer" onClick={closeMenu}><Instagram size={15} /> Instagram</a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <SectionLabel light>Machado &amp; Figueiredo · Advocacia</SectionLabel>
            <h1>Direito claro para decisões <i>mais seguras.</i></h1>
            <p className="hero-lead">Atendimento humanizado e soluções personalizadas para cada momento que pede orientação, presença e estratégia.</p>
            <div className="hero-actions">
              <a className="button button--gold" href={whatsappUrl} target="_blank" rel="noreferrer">Fale com o escritório <ArrowUpRight size={17} /></a>
              <a className="text-link text-link--light" href="#escritorio">Conheça nossa abordagem <span>↓</span></a>
            </div>
            <div className="hero-proof"><span className="proof-line" /><strong>+8</strong><span>anos de<br />experiência jurídica</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-arch" />
            <img src={portraitPair} alt="Advogadas do escritório Machado e Figueiredo" />
            <div className="hero-caption"><span>MF</span><span>Mesquita · RJ</span></div>
          </div>
          <div className="hero-side-note">Ética <span>·</span> Compromisso <span>·</span> Transparência</div>
        </section>

        <section className="principles" aria-label="Princípios do escritório">
          <div className="principles-intro"><SectionLabel>Nosso jeito de atuar</SectionLabel><p>A técnica jurídica só faz sentido quando vem acompanhada de escuta, clareza e responsabilidade.</p></div>
          <div className="principle"><ShieldCheck size={25} /><div><strong>Atendimento humanizado</strong><span>Você é ouvido antes de qualquer decisão.</span></div></div>
          <div className="principle"><Scale size={25} /><div><strong>Compromisso ético</strong><span>Estratégia com transparência em cada etapa.</span></div></div>
          <div className="principle"><Clock3 size={25} /><div><strong>Experiência prática</strong><span>Mais de 8 anos dedicados ao Direito.</span></div></div>
        </section>

        <section className="about section" id="escritorio">
          <div className="about-photo about-photo--pair"><div className="about-person-photo"><img src={aboutAmandaPortrait} alt="Amanda Machado" /><span>Amanda Machado</span></div><div className="about-person-photo about-person-photo--second"><img src={aboutMarianaPortrait} alt="Mariana Figueiredo" /><span>Mariana Figueiredo</span></div><div className="photo-stamp">clareza<br /><b>em cada<br />etapa</b></div></div>
          <div className="about-copy"><SectionLabel>O escritório</SectionLabel><h2>Uma advocacia que começa pela <i>escuta.</i></h2><p>Machado e Figueiredo Advocacia nasceu da convicção de que cada história merece ser compreendida com atenção e tratada com seriedade.</p><p>Nosso trabalho une conhecimento técnico, proximidade e uma comunicação sem complicações. Assim, você entende as possibilidades e participa das escolhas que envolvem o seu caso.</p><a className="text-link" href="#contato">Conversar com a nossa equipe <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="areas section" id="atuacao">
          <div className="areas-heading"><SectionLabel>Como podemos ajudar</SectionLabel><h2>Atuação com visão<br /><i>estratégica.</i></h2><p>Orientação jurídica para pessoas e negócios que valorizam decisões bem fundamentadas.</p></div>
          <div className="areas-list">{areas.map((area) => <article className="area-item" key={area.number}><span className="area-number">{area.number}</span><div><h3>{area.title}</h3><p>{area.text}</p></div><ArrowUpRight className="area-arrow" size={21} /></article>)}</div>
        </section>

        <section className="quote-band"><div className="quote-ornament">“</div><blockquote>O próximo passo fica mais leve quando você entende o caminho.</blockquote><div className="quote-rule" /></section>

        <section className="team section" id="equipe">
          <div className="team-heading"><SectionLabel>Quem está ao seu lado</SectionLabel><h2>Duas trajetórias.<br /><i>Um só cuidado.</i></h2><p>Mariana Figueiredo e Amanda Machado atuam lado a lado, com repertório, presença e um olhar atento para o que realmente importa.</p></div>
          <div className="team-grid"><article className="person-card"><div className="person-image"><img src={machadoPortrait} alt="Amanda Machado" /><span>01</span></div><div className="person-info"><h3>Amanda Machado</h3><p>Delegada de Prerrogativas<br />OAB/Nova Iguaçu</p></div></article><article className="person-card person-card--offset"><div className="person-image"><img src={figueiredoPortrait} alt="Mariana Figueiredo" /><span>02</span></div><div className="person-info"><h3>Mariana Figueiredo</h3><p>Delegada de Prerrogativas<br />OAB/Nova Iguaçu</p></div></article></div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-image"><img src={paperImage} alt="Detalhe de documentos em vinho e dourado" /><div className="contact-image-caption">Atendimento<br /><i>com propósito.</i></div></div>
          <div className="contact-content"><SectionLabel light>Vamos conversar</SectionLabel><h2>Conte o que<br /><i>aconteceu.</i></h2><p>A gente começa pelo essencial. Envie uma mensagem e nossa equipe retornará para entender como podemos orientar você.</p>
            {formSent ? <div className="form-success"><Sparkles size={23} /><strong>Mensagem preparada.</strong><span>Agora é só enviar pelo seu aplicativo de e-mail. Em breve, nossa equipe falará com você.</span><button type="button" onClick={() => setFormSent(false)}>Preencher novamente</button></div> : <form className="contact-form" onSubmit={submitForm}><label>Seu nome<input required name="name" placeholder="Como podemos chamar você?" /></label><label>Como podemos ajudar?<textarea required name="message" rows={3} placeholder="Conte brevemente o que você precisa."></textarea></label><button className="button button--gold" type="submit">Enviar mensagem <ArrowUpRight size={17} /></button></form>}
          </div>
        </section>

        <section className="location section"><div className="location-copy"><SectionLabel>Onde estamos</SectionLabel><h2>Presença próxima,<br /><i>onde você precisa.</i></h2><a className="address-link" href={mapsUrl} target="_blank" rel="noreferrer"><MapPin size={20} /><span>Rua Nilza Gurgel, 580<br />Mesquita · Rio de Janeiro<br /><small>Ver no Google Maps <ExternalLink size={12} /></small></span></a><a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={18} /> Acompanhe no Instagram <ArrowUpRight size={15} /></a><a className="instagram-link whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="whatsapp-mark">◔</span> Fale pelo WhatsApp <ArrowUpRight size={15} /></a></div><div className="location-art"><img src={detailImage} alt="Detalhe editorial em vinho e dourado" /><div className="location-card"><span>Horário de atendimento</span><strong>Segunda a sexta</strong><b>09h — 17h</b></div></div></section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><img src={logo} alt="Machado e Figueiredo Advocacia" /><span>Machado e Figueiredo<br /><em>Advocacia</em></span></div><div className="footer-note">Justiça com ética,<br /><i>compromisso e transparência.</i></div><div className="footer-links"><a href="#inicio">Voltar ao início ↑</a><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Machado e Figueiredo Advocacia</span><span>Mesquita · RJ</span></div></footer>
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com o escritório pelo WhatsApp"><MessageCircle size={22} strokeWidth={1.8} /><span>Fale conosco</span></a>
    </div>
  );
}
