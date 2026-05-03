const navItems = [
  { label: "Experiencia", href: "#experiencia" },
  { label: "Caja", href: "#caja" },
  { label: "QR", href: "#qr" },
  { label: "Cómo funciona", href: "#teaser" },
  { label: "Reservar", href: "#waitlist" },
];

const assets = {
  hero: "/assets/somm_hero_real_wine_scene.png",
  box: "/assets/somm_box_real_products_scene.png",
  qr: "/assets/somm_qr_tasting_scene.png",
  start: "/assets/somm_video_start_frame.png",
  end: "/assets/somm_video_end_frame.png",
  teaser: "/assets/somm_select_teaser_preview_from_azure_frames_5s.mp4",
};

const valueProps = [
  ["Selección experta", "Vinos elegidos con criterio", "Cada mes recibes una botella seleccionada por estilo, temporada y potencial de maridaje."],
  ["Maridaje incluido", "Sabores del sur en tu mesa", "La caja incluye un producto gourmet para acompañar la botella y elevar la experiencia."],
  ["Cata guiada", "Aprende mientras disfrutas", "Escaneas el QR y sigues una cata breve con temperatura ideal, notas y recomendación de servicio."],
  ["Club privado", "Acceso a experiencias", "Los primeros socios tendrán prioridad para catas presenciales, lanzamientos y ediciones especiales."],
];

const qrSteps = [
  "Recibe tu caja mensual",
  "Sirve la botella a temperatura ideal",
  "Escanea la cata guiada",
  "Prueba el maridaje gourmet",
  "Guarda tus favoritos y repite",
];

const platformItems = [
  "Recibe una botella seleccionada por sommelier todos los meses",
  "Incluye maridaje gourmet regional de la Araucanía",
  "Cata guiada por QR: video corto, ficha y notas sensoriales",
  "Cancela o pausa cuando quieras después del primer mes",
  "Invitaciones preferentes a catas privadas en Temuco",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#D7A14A]/25 bg-[#F4E8D2]/5 px-4 py-2 font-display text-xs uppercase tracking-[0.28em] text-[#D7A14A]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#D7A14A]" />
      {children}
    </div>
  );
}

function PhotoCard({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  return (
    <div className={`gold-ring relative overflow-hidden rounded-[2.2rem] border border-[#F4E8D2]/12 bg-[#120B09] shadow-2xl shadow-black/40 ${className}`}>
      <img src={src} alt={label} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120B09]/76 via-transparent to-transparent" />
      <div className="absolute bottom-5 left-5 rounded-full border border-[#F4E8D2]/16 bg-[#120B09]/70 px-4 py-2 font-display text-[10px] uppercase tracking-[0.24em] text-[#F4E8D2] backdrop-blur-xl">{label}</div>
    </div>
  );
}

function MiniQR() {
  return (
    <div className="qr-grid grid h-28 w-28 place-items-center rounded-2xl border border-[#120B09]/12 bg-[#F4E8D2] p-4 shadow-xl">
      <div className="grid h-full w-full grid-cols-5 grid-rows-5 gap-1">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className={`${[0,1,3,5,6,8,10,12,14,16,18,19,21,22,24].includes(i) ? "bg-[#120B09]" : "bg-transparent"} rounded-[2px]`} />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden">
      <div className="noise" />
      <div className="pointer-events-none fixed left-0 top-0 z-50 h-1 w-full bg-gradient-to-r from-[#5B1724] via-[#D7A14A] to-[#7B8A64]" />

      <nav className="fixed left-1/2 top-5 z-40 w-[min(1120px,calc(100%-24px))] -translate-x-1/2 rounded-full border border-[#F4E8D2]/12 bg-[#120B09]/78 px-5 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-5">
          <a href="#top" className="group flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full border border-[#D7A14A]/40 bg-[#F4E8D2]/8 font-serif text-xl font-bold text-[#D7A14A] transition group-hover:rotate-6">S</div>
            <div>
              <div className="font-serif text-xl font-semibold leading-none text-[#F4E8D2]">Somm Select</div>
              <div className="font-display text-[9px] uppercase tracking-[0.25em] text-[#C8753A]">Temuco · Chile</div>
            </div>
          </a>
          <div className="hidden items-center md:flex">
            {navItems.map((item, index) => (
              <div className="flex items-center" key={item.href}>
                {index > 0 ? <span className="mx-3 text-[#D7A14A]/45">•</span> : null}
                <a className="font-display text-xs uppercase tracking-[0.18em] text-[#F4E8D2]/72 transition hover:text-[#D7A14A]" href={item.href}>{item.label}</a>
              </div>
            ))}
          </div>
          <a href="#waitlist" className="hidden rounded-full bg-[#F4E8D2] px-5 py-3 font-display text-xs uppercase tracking-[0.18em] text-[#120B09] transition hover:bg-[#D7A14A] sm:inline-flex">Reservar</a>
        </div>
      </nav>

      <section id="top" className="relative min-h-screen px-5 pb-20 pt-36 sm:px-8 lg:px-10">
        <div className="absolute inset-0 -z-10 opacity-30">
          <img src={assets.hero} alt="Mesa de cata Somm Select" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120B09] via-[#120B09]/90 to-[#120B09]/55" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_.92fr]">
          <div>
            <div className="mb-8 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#D7A14A]/25 bg-[#F4E8D2]/8 px-4 py-2 text-sm text-[#E7D3AF] backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#7B8A64]" />
              Temuco · Primera caja mensual disponible · 50 cupos de lanzamiento
            </div>
            <h1 className="max-w-5xl font-serif text-[clamp(3.35rem,10vw,10.2rem)] font-bold leading-[0.82] tracking-[-0.07em] text-[#F4E8D2]">
              Tu club de vino y <span className="wine-gradient-text">maridaje</span> en casa.
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-9 text-[#E7D3AF]/84">
              Una caja mensual con botella seleccionada, producto gourmet y cata guiada por QR. Reserva tu primera entrega por $39.990 y transforma una noche cualquiera en una experiencia de sommelier.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#waitlist" className="rounded-full bg-[#D7A14A] px-8 py-4 text-center font-display text-sm uppercase tracking-[0.22em] text-[#120B09] shadow-[0_18px_60px_rgba(215,161,74,.22)] transition hover:-translate-y-0.5 hover:bg-[#F4E8D2]">Reservar mi caja</a>
              <a href="#teaser" className="rounded-full border border-[#F4E8D2]/22 px-8 py-4 text-center font-display text-sm uppercase tracking-[0.22em] text-[#F4E8D2] transition hover:border-[#D7A14A] hover:text-[#D7A14A]">Ver experiencia</a>
            </div>
            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
              {[["$39.990", "primera caja"], ["En casa", "cata guiada"], ["50", "cupos lanzamiento"]].map(([big, small]) => (
                <div className="rounded-3xl border border-[#F4E8D2]/12 bg-[#F4E8D2]/6 p-5 backdrop-blur" key={big}>
                  <div className="font-serif text-3xl font-bold text-[#D7A14A]">{big}</div>
                  <div className="mt-1 font-display text-[10px] uppercase tracking-[0.2em] text-[#E7D3AF]/65">{small}</div>
                </div>
              ))}
            </div>
          </div>
          <PhotoCard src={assets.box} label="Caja mensual · Somm Select" className="aspect-[4/5]" />
        </div>
      </section>

      <section id="experiencia" className="px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Por qué reservar</SectionLabel>
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <h2 className="font-serif text-6xl font-bold leading-[0.9] tracking-[-0.04em] text-[#F4E8D2] md:text-8xl">Recibe vino, maridaje y cata guiada en una sola caja.</h2>
            <p className="max-w-2xl text-lg leading-8 text-[#E7D3AF]/78">Pensado para regalar, compartir o disfrutar en casa: nosotros elegimos la botella, sumamos el maridaje y te guiamos paso a paso para que tomes mejor sin complicarte.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {valueProps.map(([eyebrow, title, text]) => (
              <article className="glass group rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D7A14A]/35" key={title}>
                <div className="mb-9 font-display text-xs uppercase tracking-[0.28em] text-[#C8753A]">{eyebrow}</div>
                <h3 className="font-serif text-3xl font-bold leading-none text-[#F4E8D2]">{title}</h3>
                <p className="mt-5 text-sm leading-7 text-[#E7D3AF]/72">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="caja" className="px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_.9fr] lg:items-stretch">
          <PhotoCard src={assets.box} label="Vinos + gourmet reales" className="min-h-[560px]" />
          <aside className="rounded-[2.5rem] border border-[#D7A14A]/18 bg-[#F4E8D2] p-8 text-[#120B09] shadow-2xl shadow-black/30 md:p-12">
            <SectionLabel>Tu primera caja</SectionLabel>
            <h2 className="font-serif text-6xl font-bold leading-[0.88] tracking-[-0.04em] text-[#120B09] md:text-8xl">Todo lo necesario para una cata en casa.</h2>
            <div className="mt-10 grid gap-5">
              {[["01", "Botella del mes", "Seleccionada para disfrutar ahora, con estilo y temperatura recomendada."], ["02", "Maridaje gourmet", "Producto regional elegido para acompañar la botella sin tener que improvisar."], ["03", "Cata guiada", "Video corto, notas sensoriales y recomendaciones para servir como corresponde."]].map(([num, title, text]) => (
                <div className="rounded-3xl border border-[#120B09]/12 bg-[#120B09]/[0.04] p-6" key={num}>
                  <div className="font-display text-xs uppercase tracking-[0.3em] text-[#7A1F2E]">{num}</div>
                  <h3 className="mt-5 font-serif text-3xl font-bold leading-none">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#120B09]/68">{text}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section id="qr" className="px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <SectionLabel>Cata guiada incluida</SectionLabel>
            <h2 className="font-serif text-6xl font-bold leading-[0.9] tracking-[-0.04em] text-[#F4E8D2] md:text-8xl">Escanea el QR y disfruta como si tuvieras un sommelier en la mesa.</h2>
            <p className="mt-7 text-lg leading-8 text-[#E7D3AF]/76">Cada entrega incluye una guía digital simple: qué estás tomando, cómo servirlo, qué aromas buscar y por qué ese maridaje funciona.</p>
            <div className="mt-8 flex items-center gap-5 rounded-[2rem] border border-[#F4E8D2]/12 bg-[#F4E8D2]/6 p-5">
              <MiniQR />
              <div>
                <div className="font-display text-xs uppercase tracking-[0.28em] text-[#D7A14A]">Cata incluida</div>
                <p className="mt-2 text-sm leading-7 text-[#E7D3AF]/72">Sin clases eternas ni tecnicismos. Escaneas, miras la guía y disfrutas la botella con más intención.</p>
              </div>
            </div>
          </div>
          <PhotoCard src={assets.qr} label="Escanear · aprender · maridar" className="aspect-square" />
        </div>
      </section>

      <section id="teaser" className="px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[3rem] border border-[#D7A14A]/18 bg-[#0d0706]/75 p-7 shadow-2xl shadow-black/35 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <SectionLabel>Por qué reservar</SectionLabel>
              <h2 className="font-serif text-6xl font-bold leading-[0.9] tracking-[-0.04em] text-[#F4E8D2] md:text-8xl">Una experiencia lista para abrir y compartir.</h2>
              <p className="mt-7 text-lg leading-8 text-[#E7D3AF]/72">La caja llega lista: botella, maridaje y guía. Perfecta para una cita, regalo, junta con amigos o una noche especial sin salir.</p>
              <div className="mt-8 rounded-[2rem] border border-[#7B8A64]/35 bg-[#7B8A64]/12 p-5 text-sm leading-7 text-[#E7D3AF]/78">Cupos de lanzamiento limitados a Temuco. Reserva ahora y asegura prioridad para la primera entrega.</div>
            </div>
            <div className="grid gap-4 md:grid-cols-[.78fr_1fr_.78fr] md:items-center">
              <PhotoCard src={assets.start} label="Caja lista" className="aspect-[9/16] rounded-[1.8rem]" />
              <div className="gold-ring relative overflow-hidden rounded-[2rem] border border-[#D7A14A]/20 bg-black shadow-2xl shadow-black/45">
                <video className="aspect-[9/16] h-full w-full object-cover" src={assets.teaser} autoPlay muted loop playsInline preload="metadata" poster={assets.start} />
                <div className="absolute left-4 top-4 rounded-full border border-[#F4E8D2]/18 bg-[#120B09]/72 px-3 py-2 font-display text-[10px] uppercase tracking-[0.24em] text-[#F4E8D2] backdrop-blur-xl">Cómo llega</div>
              </div>
              <PhotoCard src={assets.end} label="Lista para servir" className="aspect-[9/16] rounded-[1.8rem]" />
            </div>
          </div>
        </div>
      </section>

      <section id="plan" className="px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Oferta de lanzamiento</SectionLabel>
          <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div className="glass rounded-[2.5rem] p-8 md:p-10">
              <div className="font-display text-xs uppercase tracking-[0.3em] text-[#C8753A]">Precio lanzamiento</div>
              <div className="mt-6 font-serif text-7xl font-bold tracking-[-0.06em] text-[#F4E8D2]">$39.990</div>
              <p className="mt-2 text-[#E7D3AF]/70">Primera caja mensual · IVA incluido · entrega urbana en Temuco.</p>
              <div className="my-8 h-px bg-[#F4E8D2]/12" />
              {[["Primera caja", "$39.990"], ["Botella + gourmet", "Incluido"], ["Cata QR incluida", "Incluida"], ["Cupos disponibles", "50"]].map(([label, value]) => (
                <div className="mb-4 flex items-center justify-between gap-6" key={label}>
                  <span className="text-sm text-[#E7D3AF]/68">{label}</span>
                  <span className="font-display text-sm uppercase tracking-[0.16em] text-[#F4E8D2]">{value}</span>
                </div>
              ))}
            </div>
            <div className="grid gap-4 content-start">
              {platformItems.map((item) => (
                <div className="flex items-start gap-4 rounded-3xl border border-[#F4E8D2]/10 bg-[#F4E8D2]/5 p-5" key={item}>
                  <span className="mt-1 h-3 w-3 rounded-full bg-[#D7A14A] shadow-[0_0_24px_rgba(215,161,74,.7)]" />
                  <span className="text-lg text-[#F4E8D2]/86">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="waitlist" className="px-5 pb-24 pt-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[3rem] border border-[#D7A14A]/25 bg-[#F4E8D2] p-8 text-[#120B09] md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <div className="font-display text-xs uppercase tracking-[0.3em] text-[#7A1F2E]">Reserva de lanzamiento</div>
              <h2 className="mt-5 font-serif text-6xl font-bold leading-[0.86] tracking-[-0.05em] md:text-8xl">Asegura tu caja de lanzamiento.</h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#120B09]/68">Estamos tomando reservas para la primera entrega en Temuco. Déjanos tus datos y te escribimos por WhatsApp para confirmar disponibilidad, dirección y pago.</p>
            </div>
            <form className="rounded-[2rem] bg-[#120B09] p-6 text-[#F4E8D2]" action="https://wa.me/5695011118239" method="get">
              <div className="font-serif text-4xl font-bold">Quiero mi caja</div>
              <p className="mt-3 text-sm leading-6 text-[#E7D3AF]/65">Completa tus datos. Si quedan cupos, te contactamos para cerrar tu primera caja.</p>
              <div className="mt-6 space-y-3">
                <input className="w-full rounded-2xl border border-[#F4E8D2]/12 bg-[#F4E8D2]/8 px-4 py-4 text-sm outline-none placeholder:text-[#E7D3AF]/45" placeholder="Nombre" name="name" required />
                <input className="w-full rounded-2xl border border-[#F4E8D2]/12 bg-[#F4E8D2]/8 px-4 py-4 text-sm outline-none placeholder:text-[#E7D3AF]/45" placeholder="Email" name="email" type="email" required />
                <input className="w-full rounded-2xl border border-[#F4E8D2]/12 bg-[#F4E8D2]/8 px-4 py-4 text-sm outline-none placeholder:text-[#E7D3AF]/45" placeholder="WhatsApp" name="phone" required />
              </div>
              <button className="mt-6 w-full rounded-full bg-[#D7A14A] px-6 py-4 text-center font-display text-sm uppercase tracking-[0.22em] text-[#120B09] transition hover:bg-[#F4E8D2]">Reservar primera caja</button>
              <p className="mt-4 text-xs leading-6 text-[#E7D3AF]/55">Reserva no vinculante. Te contactamos para confirmar stock, fecha de entrega y medio de pago.</p>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#F4E8D2]/10 px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-[#E7D3AF]/58 md:flex-row md:items-center">
          <div><span className="font-serif text-xl font-bold text-[#F4E8D2]">Somm Select</span> · Club de vino y maridaje en casa · Temuco, Chile</div>
          <div className="flex flex-wrap gap-4 font-display uppercase tracking-[0.18em]">
            <a href="#" className="hover:text-[#D7A14A]">Instagram</a>
            <a href="#" className="hover:text-[#D7A14A]">TikTok</a>
            <a href="#" className="hover:text-[#D7A14A]">YouTube</a>
            <a href="#" className="hover:text-[#D7A14A]">Facebook</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
