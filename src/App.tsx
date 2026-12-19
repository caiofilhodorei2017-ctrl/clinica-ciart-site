import { useEffect, useState } from "react"
import { ArrowDown, ArrowLeft, ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react"
import { specialties, specialtyGroups, type Specialty } from "./specialties"

const whatsapp = "https://wa.me/5561992861575?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20na%20Cl%C3%ADnica%20Ciart."
const route = "https://www.google.com/maps/dir/?api=1&destination=-15.8369513,-47.8681407"

const groupImages: Record<string, string> = {
  "Saúde e função": "/assets/especialidade-saude-funcao.webp",
  "Estética e reabilitação": "/assets/especialidade-reabilitacao.webp",
  "Ortodontia": "/assets/especialidade-ortodontia.webp",
  "Estética facial": "/assets/especialidade-estetica-facial.webp",
}

const card = (src: string, alt: string) => ({ src, alt })
const rowImages = [
  [
    card("/assets/veneers-ciart.png", "Lâminas de porcelana em composição editorial"),
    card("/assets/clinic-ciart.png", "Ambiente odontológico contemporâneo em tons claros"),
    card("/assets/smile-ciart.png", "Sorriso natural em fotografia editorial"),
    card("/assets/hero-ciart.png", "Composição em porcelana inspirada em odontologia"),
  ],
  [
    card("/assets/aligner-ciart.png", "Alinhador transparente e espelho odontológico"),
    card("/assets/logo-ciart.png", "Logo Clínica Ciart — Odontologia Especializada"),
    card("/assets/clinic-ciart.png", "Consultório odontológico elegante e acolhedor"),
    card("/assets/veneers-ciart.png", "Detalhes de porcelana odontológica"),
  ],
  [
    card("/assets/smile-ciart.png", "Sorriso natural e saudável"),
    card("/assets/clinic-ciart.png", "Cadeira odontológica em ambiente de luz natural"),
    card("/assets/aligner-ciart.png", "Alinhador transparente em composição de precisão"),
    card("/assets/veneers-ciart.png", "Porcelanas odontológicas sob luz natural"),
  ],
]

function DentalPhotoHero() {
  return (
    <div className="photo-hero" role="region" aria-label="Clínica Ciart — odontologia especializada">
      <div className="photo-rows" aria-hidden="true">
        {rowImages.map((row, index) => (
          <div className={`photo-row row-${index + 1}`} key={index}>
            <div className="photo-track">
              {[...row, ...row, ...row].map((image, imageIndex) => (
                <div className={`photo-card ${image.src.includes("logo-ciart") ? "logo-photo-card" : ""}`} key={`${image.src}-${imageIndex}`}>
                  <img src={image.src} alt="" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="photo-hero-content">
        <h1>Cuidado que transforma<br />o seu sorriso.</h1>
        <p>Odontologia especializada com atenção, clareza e respeito à sua história — no Lago Sul.</p>
        <a className="hero-button" href={whatsapp} target="_blank" rel="noreferrer">Agendar pelo WhatsApp</a>
      </div>
    </div>
  )
}

function Header({ detail = false }: { detail?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("menu-open", open)
    return () => document.body.classList.remove("menu-open")
  }, [open])

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="brand" href={detail ? "/" : "#inicio"} aria-label="Clínica Ciart — início">
        <img src="/assets/logo-ciart.png" alt="Clínica Ciart" />
      </a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Fechar menu" : "Abrir menu"}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="site-nav" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Navegação principal">
        <a href={detail ? "/#essencia" : "#essencia"} onClick={() => setOpen(false)}>A clínica</a>
        <a href={detail ? "/#especialidades" : "#especialidades"} onClick={() => setOpen(false)}>Especialidades</a>
        <a href={detail ? "/#localizacao" : "#localizacao"} onClick={() => setOpen(false)}>Localização</a>
        <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Agendar consulta</a>
      </nav>
    </header>
  )
}

function SpecialtiesSection() {
  return (
    <section className="specialties section-pad" id="especialidades">
      <div className="specialties-intro">
        <div className="section-kicker"><span>02</span><p>Especialidades</p></div>
        <h2>Cuidado completo,<br /><em>em cada detalhe.</em></h2>
        <p>Conheça as áreas de atuação da nossa equipe e encontre o cuidado mais próximo do que você procura.</p>
      </div>

      <div className="specialty-groups">
        {specialtyGroups.map((group) => (
          <div className="specialty-group" key={group}>
            <img className="specialty-group-image" src={groupImages[group]} alt="" aria-hidden="true" />
            <h3>{group}</h3>
            <div className="specialty-links">
              {specialties.filter((item) => item.category === group).map((item) => (
                <a className="specialty-link" href={`/especialidades/${item.slug}`} key={item.slug}>
                  <span>{item.title}</span>
                  <small>{item.professional}</small>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function SpecialtyPage({ specialty }: { specialty: Specialty }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${specialty.title} | Clínica Ciart`
    return () => { document.title = "Clínica Ciart | Odontologia Especializada" }
  }, [specialty])

  const related = specialties
    .filter((item) => item.category === specialty.category && item.slug !== specialty.slug)
    .slice(0, 3)

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header detail />
      <main id="conteudo" className="specialty-page">
        <section className="specialty-hero">
          <div className="specialty-hero-copy">
            <a className="back-link" href="/#especialidades"><ArrowLeft size={16} /> Todas as especialidades</a>
            <p className="eyebrow">{specialty.category}</p>
            <h1>{specialty.title}</h1>
            <p className="specialty-lead">{specialty.intro}</p>
            <div className="specialty-professional">
              <span>Profissional</span>
              <strong>{specialty.professional}</strong>
            </div>
            <a className="hero-button" href={`${whatsapp}%20Tenho%20interesse%20em%20${encodeURIComponent(specialty.title)}.`} target="_blank" rel="noreferrer">Agendar avaliação</a>
          </div>
          <div className="specialty-hero-image">
            <img src={specialty.image} alt={`Clínica Ciart — ${specialty.title}`} />
            <span>Ciart · cuidado especializado</span>
          </div>
        </section>

        <section className="specialty-about section-pad">
          <div className="section-kicker"><span>01</span><p>Sobre o cuidado</p></div>
          <div className="specialty-about-grid">
            <h2>Conhecimento e atenção<br />em um plano <em>só seu.</em></h2>
            <p>{specialty.description}</p>
          </div>
        </section>

        <section className="specialty-support section-pad">
          <div>
            <p className="eyebrow">Quando procurar</p>
            <h2>Como podemos<br />ajudar.</h2>
          </div>
          <ul>
            {specialty.helps.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="specialty-journey section-pad">
          <div className="section-kicker light"><span>02</span><p>Sua experiência</p></div>
          <h2>Clareza em cada etapa.</h2>
          <div className="journey-grid">
            {specialty.journey.map(([title, text], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="specialty-note">A indicação de qualquer tratamento depende de avaliação clínica individual.</p>
        </section>

        <section className="related-specialties section-pad">
          <p className="eyebrow">Explore também</p>
          <h2>Outros cuidados<br />desta área.</h2>
          <div className="related-grid">
            {related.map((item) => (
              <a href={`/especialidades/${item.slug}`} key={item.slug}>
                <span>{item.title}</span>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </section>

        <section className="specialty-cta">
          <img src="/assets/logo-ciart.png" alt="Clínica Ciart" />
          <p className="eyebrow">Seu cuidado começa com uma conversa</p>
          <h2>Agende sua avaliação.</h2>
          <a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Falar com a equipe</a>
        </section>
      </main>
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Agendar avaliação pelo WhatsApp">Agendar avaliação <ArrowUpRight size={15} /></a>
    </>
  )
}

function App() {
  const specialtySlug = window.location.pathname.match(/^\/especialidades\/([^/]+)\/?$/)?.[1]
  const specialty = specialties.find((item) => item.slug === specialtySlug)

  if (specialty) return <SpecialtyPage specialty={specialty} />

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />

      <main id="conteudo">
        <section id="inicio" className="hero-marquee" aria-label="Clínica Ciart">
          <DentalPhotoHero />
          <div className="hero-eyebrow">Clínica Ciart · Odontologia Especializada</div>
          <a href="#essencia" className="hero-scroll" aria-label="Conhecer a clínica"><ArrowDown size={18} /></a>
        </section>

        <section className="manifesto section-pad" id="essencia">
          <div className="section-kicker"><span>01</span><p>Nossa essência</p></div>
          <div className="manifesto-grid">
            <h2>Sofisticação é fazer<br />o essencial <em>muito bem.</em></h2>
            <div className="body-copy">
              <p>Uma experiência odontológica excepcional começa antes do atendimento: na escuta, na explicação cuidadosa e na tranquilidade de saber que cada escolha tem um propósito.</p>
              <p>Ciart é o encontro entre conhecimento, sensibilidade e um cuidado genuinamente próximo.</p>
            </div>
          </div>
        </section>

        <SpecialtiesSection />

        <section className="invitation">
          <span className="star">✦</span>
          <p className="eyebrow">Seu sorriso, com tempo e intenção</p>
          <h2>Uma nova forma de viver<br />o cuidado odontológico.</h2>
          <a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Falar com a equipe <ArrowUpRight size={16} /></a>
        </section>

        <section className="location" id="localizacao">
          <div className="location-info">
            <div>
              <div className="section-kicker light"><span>03</span><p>Localização</p></div>
              <h2>Estamos no<br /><em>Lago Sul.</em></h2>
            </div>

            <div className="location-details">
              <div>
                <span className="location-icon"><MapPin size={20} /></span>
                <div><small>Endereço</small><p>SHIS QI 11<br />Lago Sul, Brasília — DF<br />CEP 71625-205</p></div>
              </div>
              <div>
                <span className="location-icon"><Phone size={20} /></span>
                <div><small>Contato</small><a href="tel:+5561992861575">(61) 99286-1575</a></div>
              </div>
            </div>

            <a className="button button-light" href={route} target="_blank" rel="noreferrer">Chegar na Clínica Ciart <ArrowUpRight size={16} /></a>

            <footer>
              <div className="footer-brand"><img src="/assets/logo-ciart.png" alt="Clínica Ciart" /></div>
              <p>© {new Date().getFullYear()} Clínica Ciart.</p>
            </footer>
          </div>

          <div className="map-wrap">
            <iframe title="Mapa da Clínica Ciart" src="https://www.google.com/maps?q=-15.8369513,-47.8681407&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <a className="map-card" href={route} target="_blank" rel="noreferrer" aria-label="Abrir rota para a Clínica Ciart no Google Maps">
              <MapPin size={23} />
              <strong>Abrir rota</strong>
              <span>Google Maps</span>
            </a>
          </div>
        </section>
      </main>

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Agendar avaliação pelo WhatsApp">Agendar avaliação <ArrowUpRight size={15} /></a>
    </>
  )
}

export default App
