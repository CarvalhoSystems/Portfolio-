import { useEffect, useState } from "react";
import MaskedHeading from "./components/MaskedHeading";
import { projectsData } from "./data/projects";
import "./index.css";

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="header">
        <div className="interface header-content">
          <a
            href="#inicio"
            className="logo"
            aria-label="Página inicial de Rodrigo Carvalho"
          >
            Carvalho Systems
          </a>

          <nav className="nav" aria-label="Navegação principal">
            <ul>
              <li>
                <a href="#inicio">Início</a>
              </li>
              <li>
                <a href="#especialidades">Especialidades</a>
              </li>
              <li>
                <a href="#sobre">Sobre</a>
              </li>
              <li>
                <a href="#projetos">Projetos</a>
              </li>
              <li>
                <a href="#contato">Contato</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="hero" id="inicio">
        <div className="interface hero-grid">
          <section className="hero-content">
            <span className="tagline">
              <i className="bi bi-stars"></i>
              Portfólio Profissional
            </span>

            <h1 className="titulo-argb-dourado">
              Eu desenvolvo interfaces modernas, responsivas e prontas para o
              mercado.
            </h1>

            <p>
              Sou <span>Rodrigo Carvalho</span>, Desenvolvedor Front-End Júnior
              com foco em HTML, CSS e JavaScript. Atuo também como Analista de
              NOC Pleno na MakeOne, o que me dá uma visão técnica que vai além
              do código. Estou aberto a oportunidades CLT e também desenvolvo
              projetos sob medida para clientes — e-commerces, sistemas de
              gestão e landing pages.
            </p>

            <div className="hero-cta">
              <a href="#projetos" className="btn btn-primary">
                Ver projetos
              </a>
              <a href="#contato" className="btn btn-outline">
                Vamos conversar
              </a>
            </div>

            <div className="hero-metrics">
              <div className="metric-item">
                <div className="metric-icon">
                  <i className="bi bi-code-slash"></i>
                </div>
                <div className="metric-info">
                  <span className="metric-number">10</span>
                  <span className="plus">+</span>
                  <p className="metric-text">projetos publicados</p>
                </div>
              </div>
              <div className="metric-item">
                <div className="metric-icon">
                  <i className="bi bi-rocket-takeoff"></i>
                </div>
                <div className="metric-info">
                  <span className="metric-number">5</span>
                  <span className="plus">+</span>
                  <p className="metric-text">sistemas em produção</p>
                </div>
              </div>
              <div className="metric-item">
                <div className="metric-icon">
                  <i className="bi bi-patch-check"></i>
                </div>
                <div className="metric-info">
                  <span className="metric-number">100</span>
                  <span className="plus">%</span>
                  <p className="metric-text">qualidade e evolução</p>
                </div>
              </div>
            </div>
          </section>

          <section className="hero-image">
            <div className="profile-frame">
              <img
                className="profile-image"
                src="/img/imagemPerfi.jpg"
                alt="Foto de perfil de Rodrigo Carvalho"
              />
            </div>
          </section>
        </div>
      </main>

      <section className="especialidades" id="especialidades">
        <div className="interface">
          <h2 className="titulo">
            MINHAS <span>ESPECIALIDADES</span>
          </h2>

          <div className="cards-grid">
            <article className="especialidade-box">
              <i className="bi bi-code-square especialidade-icon"></i>
              <h3>Desenvolvimento Web</h3>
              <p>
                Sites e sistemas modernos com estrutura limpa, ótima
                responsividade e base sólida para crescer.
              </p>
            </article>

            <article className="especialidade-box">
              <i className="bi bi-shop especialidade-icon"></i>
              <h3>E-commerce</h3>
              <p>
                Projetos voltados para conversão, com experiência de compra
                clara e integração pronta para operação real.
              </p>
            </article>

            <article className="especialidade-box">
              <i className="bi bi-lightning-charge especialidade-icon"></i>
              <h3>Performance & SEO</h3>
              <p>
                Otimização de velocidade, semântica e boas práticas para
                melhorar presença digital e descoberta online.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="sobre" id="sobre">
        <div className="interface sobre-grid">
          <div className="sobre-img">
            <img src="/img/imagemPerfi.jpg" alt="Retrato de Rodrigo Carvalho" />
          </div>

          <div className="sobre-texto">
            <h2 className="titulo">
              MUITO PRAZER, SOU <span>RODRIGO DE CARVALHO</span>
            </h2>
            <p>
              Sou desenvolvedor Front-End com domínio de HTML5, CSS3 e
              JavaScript, focado na criação de interfaces responsivas e
              centradas no usuário. Tenho projetos reais no ar — desde
              e-commerces até sistemas de gestão com PDV e Firebase. Atualmente
              trabalho como Analista de NOC Pleno na MakeOne, monitorando redes
              e sistemas em ambiente de operações críticas. Essa experiência me
              deu uma visão técnica que poucos desenvolvedores têm: entendo
              infraestrutura, penso em performance e sei trabalhar sob pressão.
              Curso Análise e Desenvolvimento de Sistemas na Anhanguera e estou
              em formação contínua em React e TypeScript. Estou disponível para
              duas frentes: → Oportunidades CLT como Desenvolvedor Front-End
              Júnior → Projetos freelance: sites, e-commerces e sistemas para
              pequenas e médias empresas.
            </p>
            <p>
              Estou em evolução constante na área de TI e construo projetos com
              foco em resultado real, qualidade técnica e excelente experiência
              do usuário.
            </p>

            <div className="btn-social">
              <a
                href="https://github.com/CarvalhoSystems"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/rodrigo-carvalho-273a8937a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a
                href="https://www.instagram.com/digo_khaa"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://wa.me/5511999258488"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="projetos" id="projetos">
        <div className="interface">
          <h2 className="titulo">
            PROJETOS EM <span>DESTAQUE</span>
          </h2>

          <div className="projetos-grid">
            {projectsData.map((project) => (
              <article className="projeto-box" key={project.id}>
                <div
                  className="project-thumb"
                  style={{ backgroundImage: `url("${project.image}")` }}
                ></div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="project-stack">{project.stack}</p>
                </div>
                <div className="project-actions">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-demo"
                    >
                      Ver projeto
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn-github ${!project.demoUrl ? "full-width" : ""}`}
                  >
                    {project.githubLabel || "GitHub"}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contato" id="contato">
        <div className="interface contato-box">
          <h2 className="titulo">Vamos trabalhar juntos?</h2>
          <p>
            Se você é um recrutador buscando um desenvolvedor Front-End Júnior
            comprometido e em constante evolução — estou disponível para
            oportunidades CLT em São Paulo, no modelo presencial, híbrido ou
            remoto. Se você tem um negócio e precisa de um site, e-commerce ou
            sistema sob medida — vamos conversar sobre o seu projeto. Me chame
            pelo WhatsApp ou LinkedIn.
          </p>
          <div className="btn-social">
            <a
              href="https://github.com/CarvalhoSystems"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <i className="bi bi-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/rodrigo-carvalho-273a8937a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>
            <a
              href="https://www.instagram.com/carvalhosystems"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram"></i>
            </a>
            <a
              href="https://wa.me/5511999258488"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <i className="bi bi-whatsapp"></i>
            </a>
          </div>
        </div>
      </section>

      {showBackToTop && (
        <a
          id="back-to-top"
          href="#inicio"
          aria-label="Voltar ao início da página"
        >
          <i className="fas fa-chevron-up"></i>
        </a>
      )}

      <footer className="footer">
        <div className="interface">
          <p>
            &copy; 2026 Rodrigo Carvalho • Carvalho Systems • Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
