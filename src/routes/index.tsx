import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import img2 from "@/assets/rei-do-ferro-2.webp";
import img3 from "@/assets/rei-do-ferro-3.webp";
import img4 from "@/assets/rei-do-ferro-4.webp";
import img5 from "@/assets/rei-do-ferro-5.webp";
import logo from "@/assets/rei-do-ferro-logo.png";
import correr3 from "@/assets/obra-portao-correr-3.webp";
import correr4 from "@/assets/obra-portao-correr-4.webp";
import correr5 from "@/assets/obra-portao-correr-5.webp";
import correr6 from "@/assets/obra-portao-correr-6.webp";
import correr1 from "@/assets/obra-portao-correr-1.webp";
import correr2 from "@/assets/obra-portao-correr-2.webp";
import basc1 from "@/assets/obra-basculante-1.webp";
import basc2 from "@/assets/obra-basculante-2.webp";
import basc3 from "@/assets/obra-basculante-3.webp";
import bascSocial from "@/assets/obra-basculante-social.webp";
import enrolar1 from "@/assets/obra-porta-enrolar-1.webp";
import enrolar2 from "@/assets/obra-porta-enrolar-2.webp";
import enrolar3 from "@/assets/obra-porta-enrolar-3.webp";
import enrolar4 from "@/assets/obra-porta-enrolar-4.webp";

const SITE = "https://serralheriareidoferro.com.br";
const TITLE = "Rei do Ferro | Serralheria em Sinop - MT";
const DESCRIPTION =
  "Rei do Ferro: fabricação e instalação de portões, portas de enrolar, estruturas metálicas e serviços de serralheria em Sinop e região.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:site_name", content: "Rei do Ferro" },
      { property: "og:title", content: TITLE },
      {
        property: "og:description",
        content:
          "Fabricação e instalação de portões, portas de enrolar e estruturas metálicas em Sinop e região.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: `${SITE}/assets/og-image-1200x630.webp` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Portão de correr e social instalado pelo Rei do Ferro" },
      { name: "twitter:image", content: `${SITE}/assets/og-image-1200x630.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "keywords",
        content:
          "serralheria em Sinop, portão de correr Sinop, portão basculante Sinop, porta de enrolar Sinop, estruturas metálicas Sinop, serralheria MT",
      },
    ],
    links: [{ rel: "canonical", href: SITE + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Rei do Ferro",
          description: DESCRIPTION,
          url: SITE + "/",
          image: `${SITE}/assets/og-image-1200x630.webp`,
          logo: `${SITE}/assets/logo.png`,
          telephone: "+55 66 98406-6283",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua dos Manacás, 2743B - Setor Industrial Sul",
            addressLocality: "Sinop",
            addressRegion: "MT",
            postalCode: "78557-452",
            addressCountry: "BR",
          },
          areaServed: "Sinop e região - MT",
          sameAs: [
            "https://www.instagram.com/reidoferrosinop/",
            "https://www.facebook.com/reidoferrosinop/",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const PHONE = "5566984066283";
const wa = (msg = "Olá! Vim pelo site e gostaria de um orçamento") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
const d = (v: string) => ({ "--d": v }) as CSSProperties;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Lines({ lines }: { lines: string[] }) {
  return (
    <h2 className="rt">
      {lines.map((l) => (
        <span className="l" key={l}>
          <i>{l}</i>
        </span>
      ))}
    </h2>
  );
}

function QuoteBtn({ msg }: { msg: string }) {
  return (
    <a className="btn wl" href={wa(msg)} {...ext}>
      Solicitar orçamento <span>→</span>
    </a>
  );
}

const REVIEWS = [
  {
    author: "Rodrigo da Silva Coelho",
    profile: "https://www.google.com/maps/contrib/112537562081289364423/reviews",
    date: "2026-06-05",
    label: "05/06/2026",
    text: "Excelente atendimento e serviço de qualidade. A Serralheria Rei do Ferro Sinop demonstrou profissionalismo, capricho e responsabilidade no trabalho realizado. O acabamento ficou muito bom, com atenção aos detalhes e cumprimento do que foi combinado.\n\nRecomendo para quem procura uma serralheria séria, com bom atendimento e compromisso em entregar um serviço bem feito.",
  },
  {
    author: "Gislaine Menezes xavier",
    profile: "https://www.google.com/maps/contrib/104566648497783568628/reviews",
    date: "2026-08-14",
    label: "14/08/2026",
    text: "Gostei do atendimento, tiram as dúvidas dão suporte são super flexíveis, a qualidade e o preço são os melhores da região.",
  },
  {
    author: "Adriana Angela",
    profile: "https://www.google.com/maps/contrib/102658752839880227219/reviews",
    date: "2026-06-08",
    label: "08/06/2026",
    text: "Entregaram no prazo .\nAmei , super satisfeita, maravilhoso meu portão .",
  },
];

function Depoimentos() {
  const n = REVIEWS.length;
  const [i, setI] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [tick, setTick] = useState(0);
  const touchX = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width:860px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!mobile || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(t);
  }, [mobile, n, tick]);

  const go = (v: number) => {
    setI(((v % n) + n) % n);
    setTick((t) => t + 1);
  };

  return (
    <section id="depoimentos" className="dq">
      <div className="w">
        <Lines lines={["Quem confia", "no Rei do Ferro."]} />
        <div
          className="pg"
          style={{ "--dq": mobile ? i : 0 } as CSSProperties}
          onTouchStart={(e) => {
            touchX.current = e.touches[0]?.clientX ?? 0;
          }}
          onTouchEnd={(e) => {
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
            if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          }}
        >
          {REVIEWS.map((review, idx) => (
            <figure key={review.author} inert={mobile && idx !== i}>
              <blockquote>{review.text}</blockquote>
              <figcaption>
                <a href={review.profile} {...ext}>
                  {review.author}
                </a>
                <span>
                  Google · <time dateTime={review.date}>{review.label}</time>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {mobile && (
          <div className="dd">
            {REVIEWS.map((r, idx) => (
              <button
                key={r.author}
                type="button"
                aria-label={`Ver avaliação de ${r.author}`}
                aria-current={idx === i}
                className={idx === i ? "on" : undefined}
                onClick={() => go(idx)}
              />
            ))}
          </div>
        )}
        <div className="bt">
          <a
            className="btn o"
            href="https://maps.google.com/?cid=4804078686727773041"
            {...ext}
          >
            Ver todas as avaliações no Google <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Staggered line reveals
    document
      .querySelectorAll<HTMLElement>(".rt .l")
      .forEach((el, i) => el.style.setProperty("--d", `${(i % 4) * 0.12}s`));

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".r,.m,.rt,.pr").forEach((el) => io.observe(el));


    // Custom cursor
    const cu = document.getElementById("cu");
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const move = (e: MouseEvent) => {
      if (cu) cu.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    };
    const hoverEls = Array.from(document.querySelectorAll("a,button,.pt,.cd,.m"));
    const enter = () => cu?.classList.add("h");
    const leave = () => cu?.classList.remove("h");
    if (fine) {
      window.addEventListener("mousemove", move);
      hoverEls.forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    } else if (cu) {
      cu.style.display = "none";
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      window.removeEventListener("mousemove", move);
      hoverEls.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header id="h" className={scrolled ? "on" : undefined}>
        <div className="w">
          <a href="#inicio" className="logo">
            <img
              src={logo}
              alt="Rei do Ferro"
              width={283}
              height={240}
              style={{ height: 60, width: "auto" }}
            />
          </a>
          <nav>
            <a href="#inicio">INÍCIO</a>
            <a href="#empresa">A EMPRESA</a>
            <a href="#servicos">SERVIÇOS</a>
            <a href="#projetos">PROJETOS</a>
            <a href="#diferenciais">DIFERENCIAIS</a>
            <a href="#depoimentos">AVALIAÇÕES</a>
            <a href="#contato">CONTATO</a>
          </nav>
          <a href={wa()} {...ext} className="btn wl">
            Solicitar orçamento
          </a>
          <button
            className="hb"
            id="hb"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <i style={{ transform: menuOpen ? "translateY(6px) rotate(45deg)" : undefined }} />
            <i style={{ transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : undefined }} />
          </button>
        </div>
      </header>

      <div className={menuOpen ? "mm on" : "mm"} id="mm">
        {[
          ["#inicio", "Início"],
          ["#empresa", "A empresa"],
          ["#servicos", "Serviços"],
          ["#projetos", "Projetos"],
          ["#diferenciais", "Diferenciais"],
          ["#portoes", "Portões"],
          ["#portas-de-enrolar", "Portas de enrolar"],
          ["#estruturas-metalicas", "Estruturas metálicas"],
          ["#serralheria-em-geral", "Serralheria"],
          ["#depoimentos", "Avaliações"],
          ["#contato", "Contato"],
        ].map(([href, label]) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </div>

      <section className="hero" id="inicio">
        <img
          src={img4}
          alt="Portão de ferro e madeira, serralheria em Sinop"
          width={1120}
          height={1400}
          loading="eager"
          fetchPriority="high"
        />
        <div className="w">
          <span className="k a" style={d(".3s")}>
            SERRALHERIA • SINOP E REGIÃO
          </span>
          <h1>
            <span className="l a" style={d(".5s")}>
              Força, precisão
            </span>
            <span className="l a" style={d(".65s")}>
              e acabamento
            </span>
            <span className="l a" style={d(".8s")}>
              em cada projeto.
            </span>
          </h1>
          <p className="a" style={d("1s")}>
            Fabricação e instalação de portões, portas de enrolar, estruturas metálicas e soluções
            em serralheria sob medida para Sinop e toda a região.
          </p>
          <div className="bt a" style={d("1.2s")}>
            <a className="btn wl" href={wa()} {...ext}>
              Solicitar orçamento <span>→</span>
            </a>
            <a className="btn o" href="#servicos">
              Ver nossos serviços
            </a>
            <a className="btn o wl" href={wa()} {...ext}>
              Falar pelo WhatsApp
            </a>
          </div>
        </div>
        <div className="hf a" style={d("1.5s")}>
          <div className="w">
            <span>SINOP • MT</span>
            <span>ATENDIMENTO REGIONAL</span>
          </div>
        </div>
      </section>

      <section id="empresa">
        <div className="w g2">
          <div>
            <div className="gl r" />
            <Lines lines={["Metal que", "protege.", "Projetos que", "valorizam."]} />
            <p className="s r">
              O Rei do Ferro fabrica e instala portões, portas de enrolar, estruturas metálicas e
              peças de serralheria em Sinop e toda a região, com ferro e aço de primeira linha,
              pintura eletrostática e garantia de 12 meses.
            </p>
            <p className="s r">
              Do portão residencial às estruturas metálicas e portas de enrolar, cada projeto é
              desenvolvido pensando em resistência, funcionalidade e acabamento.
            </p>
          </div>
          <div className="m ab">
            <img
              src={correr2}
              loading="lazy"
              alt="Portão de correr com recorte decorativo"
              width={1400}
              height={1050}
            />
          </div>
        </div>
      </section>

      <section id="servicos" style={{ background: "var(--b2)" }}>
        <div className="w">
          <div className="sh">
            <span className="k">Serviços</span>
            <Lines lines={["Nossas", "soluções"]} />
            <p className="s r">
              Soluções em ferro e aço para projetos residenciais, comerciais e industriais.
            </p>
          </div>
          <div className="sg">
            <a href="#portoes" className="cd r">
              <img src={correr6} loading="lazy" alt="Portão de correr preto" width={1050} height={1400} />
              <div>
                <em>01</em>
                <h3>Portões</h3>
                <p>Fabricação e instalação de portões sob medida.</p>
                <small>Correr · Basculantes · Social embutido</small>
                <span className="ar">→</span>
              </div>
            </a>
            <a href="#portas-de-enrolar" className="cd r" style={d(".1s")}>
              <img
                src={enrolar4}
                loading="lazy"
                alt="Porta de enrolar em galpão comercial"
                width={960}
                height={1280}
              />
              <div>
                <em>02</em>
                <h3>Portas de enrolar</h3>
                <p>Soluções manuais e automáticas para diferentes necessidades.</p>
                <small>Manuais · Automáticas</small>
                <span className="ar">→</span>
              </div>
            </a>
            <a href="#estruturas-metalicas" className="cd r" style={d(".2s")}>
              <img src={correr5} loading="lazy" alt="Portão e gradil metálico" width={1400} height={1050} />
              <div>
                <em>03</em>
                <h3>Estruturas metálicas</h3>
                <p>Fabricação de estruturas metálicas desenvolvidas para cada projeto.</p>
                <span className="ar">→</span>
              </div>
            </a>
            <a href="#serralheria-em-geral" className="cd r" style={d(".3s")}>
              <img src={img5} loading="lazy" alt="Fachada com brises metálicos" width={1400} height={1400} />
              <div>
                <em>04</em>
                <h3>Serralheria em geral</h3>
                <p>Soluções personalizadas em serralheria para diferentes aplicações.</p>
                <span className="ar">→</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section id="portoes" className="gt">
        <div className="w">
          <span className="k">Portões em Sinop</span>
          <Lines lines={["Seu portão.", "Do seu jeito."]} />
          <p className="s r">
            Fabricamos portões sob medida para diferentes necessidades, combinando segurança,
            funcionalidade e acabamento.
          </p>
          <div className="gr">
            <div className="gp">
              <div className="m">
                <img src={correr1} loading="lazy" alt="Portão de correr" width={1050} height={1400} />
              </div>
              <h3 className="r">Portão de correr</h3>
              <p className="r">Praticidade no dia a dia, feito sob medida para o seu espaço.</p>
              <QuoteBtn msg="Olá! Gostaria de um orçamento de portão de correr." />
            </div>
            <div className="gp">
              <div className="m">
                <img src={basc1} loading="lazy" alt="Portão basculante" width={1400} height={1050} />
              </div>
              <h3 className="r">Portão basculante</h3>
              <p className="r">Segurança e acabamento para garagens residenciais e comerciais.</p>
              <QuoteBtn msg="Olá! Gostaria de um orçamento de portão basculante." />
            </div>
            <div className="gp">
              <div className="m">
                <img
                  src={bascSocial}
                  loading="lazy"
                  alt="Basculante com social embutido"
                  width={1050}
                  height={1400}
                />
              </div>
              <h3 className="r">Basculante com social embutido</h3>
              <p className="r">Portão da garagem e acesso social integrados em um só projeto.</p>
              <QuoteBtn msg="Olá! Gostaria de um orçamento de basculante com social embutido." />
            </div>
          </div>
        </div>
      </section>

      <section id="portas-de-enrolar" className="gt" style={{ background: "var(--b2)" }}>
        <div className="w">
          <span className="k">Portas de enrolar em Sinop</span>
          <Lines lines={["Portas de enrolar", "em Sinop"]} />
          <p className="s r">
            Fabricação, instalação e manutenção de portas de enrolar para comércios, galpões,
            garagens e indústrias.
          </p>
          <div className="gr g2c">
            <div className="gp">
              <div className="m">
                <img src={enrolar2} loading="lazy" alt="Porta de enrolar manual" width={768} height={1024} />
              </div>
              <h3 className="r">Porta de enrolar manual</h3>
              <p className="r">Simples, resistente e econômica.</p>
              <QuoteBtn msg="Olá! Gostaria de um orçamento de porta de enrolar manual." />
            </div>
            <div className="gp">
              <div className="m">
                <img src={enrolar1} loading="lazy" alt="Porta de enrolar automática" width={768} height={1024} />
              </div>
              <h3 className="r">Porta de enrolar automática</h3>
              <p className="r">Com motor, acionada por controle remoto.</p>
              <QuoteBtn msg="Olá! Gostaria de um orçamento de porta de enrolar automática." />
            </div>
          </div>
        </div>
      </section>

      <section id="estruturas-metalicas">
        <div className="w g2">
          <div>
            <span className="k">Estruturas metálicas em Sinop</span>
            <Lines lines={["Estruturas metálicas", "sob medida em Sinop"]} />
            <p className="s r">
              Coberturas, galpões, mezaninos, escadas e estruturas para uso residencial, comercial e
              industrial.
            </p>
            <h3 className="r ls-t">Aplicações</h3>
            <ul className="ls r">
              <li>Coberturas e garagens</li>
              <li>Galpões e barracões</li>
              <li>Mezaninos</li>
              <li>Escadas metálicas</li>
              <li>Suportes e estruturas especiais</li>
            </ul>
            <QuoteBtn msg="Olá! Gostaria de um orçamento de estrutura metálica." />
          </div>
          <div className="m ab">
            <img src={img3} loading="lazy" alt="Gradil ornamental em ferro" width={899} height={505} />
          </div>
        </div>
      </section>

      <section id="serralheria-em-geral" style={{ background: "var(--b2)" }}>
        <div className="w g2">
          <div>
            <span className="k">Serralheria em Sinop</span>
            <Lines lines={["Serralheria em geral", "em Sinop"]} />
            <p className="s r">
              Guarda-corpos, gradis, grades de proteção, fachadas com brises, corrimãos e peças
              personalizadas.
            </p>
            <h3 className="r ls-t">O que fazemos</h3>
            <ul className="ls r">
              <li>Guarda-corpo</li>
              <li>Gradil ornamental</li>
              <li>Grades de janela e proteção</li>
              <li>Fachada com brises</li>
              <li>Corrimãos e escadas</li>
            </ul>
            <QuoteBtn msg="Olá! Gostaria de um orçamento de serralheria." />
          </div>
          <div className="m ab">
            <img src={img2} loading="lazy" alt="Guarda-corpo em ferro" width={446} height={792} />
          </div>
        </div>
      </section>

      <section id="projetos">
        <div className="w">
          <span className="k">Galeria</span>
          <Lines lines={["Projetos", "realizados"]} />
          <p className="s r">Conheça alguns dos trabalhos realizados pelo Rei do Ferro.</p>
          <div className="pg">
            {[
              { src: correr3, alt: "Portão de correr preto em chapa", cat: "PORTÕES", t: "Portão de correr", dl: "0s", width: 1050, height: 1400 },
              { src: basc2, alt: "Portão basculante preto", cat: "PORTÕES", t: "Basculante", dl: ".1s", width: 1050, height: 1400 },
              { src: enrolar3, alt: "Porta de enrolar em loja", cat: "PORTAS DE ENROLAR", t: "Porta de enrolar comercial", dl: ".2s", width: 768, height: 1024 },
              { src: basc3, alt: "Portão com social", cat: "PORTÕES", t: "Portão com social", dl: ".1s", width: 1152, height: 864 },
            ].map((p) => (
              <div className="pt r" style={d(p.dl)} key={p.src}>
                <img
                  src={p.src}
                  loading="lazy"
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                />
                <div>
                  <em>{p.cat}</em>
                  <h3>{p.t}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="diferenciais" style={{ background: "var(--b2)" }}>
        <div className="w">
          <Lines lines={["Por que escolher", "o Rei do Ferro?"]} />
          <div className="fg f6">
            {([
              ["Material de qualidade e pintura durável", "Ferro e aço de primeira linha, com tratamento anticorrosivo e pintura eletrostática.", "0s"],
              ["Garantia", "12 meses em fabricação e instalação.", ".1s"],
              ["Prazo de entrega", "A partir de 7 dias úteis, conforme o projeto.", ".2s"],
              ["Automação e motorização", "Instalação de motores e controle remoto para portões e portas de enrolar.", "0s"],
              ["Visita técnica gratuita", "Vamos até o local, medimos e orientamos a melhor solução.", ".1s"],
              ["Orçamento rápido", "Resposta em até 24 horas pelo WhatsApp.", ".2s"],
            ] as const).map(([t, p, dl]) => (
              <div className="r" style={d(dl)} key={t}>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <Lines lines={["Do primeiro contato", "à instalação."]} />
          <div className="pr r">
            {[
              ["01", "Contato", "Você apresenta sua necessidade."],
              ["02", "Avaliação", "Entendemos o espaço e o projeto."],
              ["03", "Orçamento", "Apresentamos a solução adequada."],
              ["04", "Fabricação", "O projeto entra em produção."],
              ["05", "Instalação", "Realizamos a instalação e finalização."],
            ].map(([n, t, p]) => (
              <div key={n}>
                <b>{n}</b>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Depoimentos />

      <section className="ca">
        <div className="w g2">
          <div>
            <span className="k">Área de atendimento</span>
            <Lines lines={["De Sinop para", "toda a região."]} />
            <p className="s r">Atendemos clientes em Sinop - MT e região.</p>
          </div>
          <div className="r">
            <div className="ad">
              <strong>SINOP — MT</strong>
              Rua dos Manacás, 2743B
              <br />
              Setor Industrial Sul
              <br />
              Sinop - MT · CEP 78557-452
            </div>
            <a
              className="btn"
              {...ext}
              href="https://www.google.com/maps/search/?api=1&query=Rua+dos+Manac%C3%A1s+2743B+Setor+Industrial+Sul+Sinop+MT"
            >
              Como chegar <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="cta">
        <img
          src={correr4}
          loading="lazy"
          alt="Portão de correr e social em residência"
          width={1050}
          height={1400}
        />
        <div className="w">
          <Lines lines={["Seu projeto", "começa aqui."]} />
          <p className="s r" style={{ margin: "24px auto" }}>
            Fale com o Rei do Ferro e solicite seu orçamento.
          </p>
          <div className="bt">
            <a className="btn wl" href={wa()} {...ext}>
              Solicitar orçamento <span>→</span>
            </a>
            <a className="btn o wl" href={wa()} {...ext}>
              WhatsApp (66) 98406-6283
            </a>
          </div>
        </div>
      </section>

      <footer id="contato">
        <div className="w">
          <div>
            <div>
              <a href="#inicio" className="logo">
                <img
                  src={logo}
                  alt="Rei do Ferro"
                  width={283}
                  height={240}
                  loading="lazy"
                  style={{ height: 96, width: "auto" }}
                />
              </a>
              <p style={{ maxWidth: 320, marginTop: 14 }}>
                Soluções em serralheria, portões, portas de enrolar e estruturas metálicas para
                Sinop e região.
              </p>
              <p style={{ marginTop: 14 }}>
                Rua dos Manacás, 2743B · Setor Industrial Sul
                <br />
                Sinop - MT · CEP 78557-452
              </p>
            </div>
            <nav>
              <a href="#inicio">Início</a>
              <a href="#empresa">Empresa</a>
              <a href="#servicos">Serviços</a>
              <a href="#portoes">Portões</a>
              <a href="#portas-de-enrolar">Portas de enrolar</a>
              <a href="#estruturas-metalicas">Estruturas metálicas</a>
              <a href="#serralheria-em-geral">Serralheria</a>
              <a href="#projetos">Projetos</a>
              <a href="#contato">Contato</a>
            </nav>
            <nav>
              <a {...ext} href="https://www.instagram.com/reidoferrosinop/">
                Instagram
              </a>
              <a {...ext} href="https://www.facebook.com/reidoferrosinop/?locale=pt_BR">
                Facebook
              </a>
              <a className="wl" href={wa()} {...ext}>
                WhatsApp
              </a>
            </nav>
          </div>
          <div className="cp">© 2026 REI DO FERRO. TODOS OS DIREITOS RESERVADOS.</div>
        </div>
      </footer>

      <a className="wl wa" href={wa()} {...ext} aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2 0 .4-.1.6l-.4.5c-.2.2-.3.3-.1.6.6 1 1.4 1.8 2.4 2.3.3.2.5.1.7-.1l.7-.9c.2-.2.4-.2.6-.1l2 1c.3.1.5.2.5.4 0 .2 0 .8-.2 1.4z" />
        </svg>
        <span>FALE CONOSCO</span>
      </a>

      <div className="cu" id="cu" />
    </>
  );
}
