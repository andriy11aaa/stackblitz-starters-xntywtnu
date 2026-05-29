export default function RSImpresionWeb() {
  const whatsapp = "https://wa.me/51987935690?text=Hola,%20quiero%20cotizar%20un%20trabajo";

  return (
    <div className="min-h-screen bg-white text-black font-sans scroll-smooth">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-orange-500">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-orange-500">RS</h1>
            <p className="text-xs text-zinc-300">IMPRESIÓN PROFESIONAL</p>
          </div>

          <nav className="hidden md:flex gap-8 text-white font-semibold">
            <a href="#inicio" className="hover:text-orange-400 transition">Inicio</a>
            <a href="#servicios" className="hover:text-orange-400 transition">Servicios</a>
            <a href="#galeria" className="hover:text-orange-400 transition">Galería</a>
            <a href="#faq" className="hover:text-orange-400 transition">Preguntas</a>
            <a href="#contacto" className="hover:text-orange-400 transition">Contacto</a>
          </nav>

          <a
            href={whatsapp}
            target="_blank"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl transition"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden bg-gradient-to-r from-black via-zinc-900 to-orange-600 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_2px,transparent_2px)] bg-[size:40px_40px]"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="bg-orange-500 px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              PUBLICIDAD QUE IMPACTA
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
              HACEMOS QUE
              <span className="text-orange-400"> TU NEGOCIO </span>
              DESTAQUE
            </h1>

            <p className="mt-6 text-lg md:text-xl text-zinc-200 max-w-xl leading-relaxed">
              Especialistas en banners, viniles, gigantografías, roll screen, luminosos y publicidad visual con acabados profesionales.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsapp}
                target="_blank"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transition hover:scale-105"
              >
                COTIZA YA
              </a>

              <a
                href="#servicios"
                className="bg-white text-black px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transition"
              >
                Ver Servicios
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                <h3 className="text-3xl font-extrabold text-orange-400">+500</h3>
                <p className="text-sm text-zinc-300">Trabajos realizados</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                <h3 className="text-3xl font-extrabold text-orange-400">100%</h3>
                <p className="text-sm text-zinc-300">Calidad garantizada</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                <h3 className="text-3xl font-extrabold text-orange-400">24/7</h3>
                <p className="text-sm text-zinc-300">Atención rápida</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1200&auto=format&fit=crop"
              alt="Publicidad"
              className="rounded-[40px] shadow-2xl border-4 border-orange-500"
            />

            <div className="absolute -bottom-6 -left-6 bg-orange-500 p-6 rounded-3xl shadow-2xl">
              <p className="font-bold text-xl">📍 Morropón</p>
              <p className="text-sm">Frente al grifo Mucching</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-24 px-6 bg-zinc-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold">Nuestros Servicios</h2>
          <p className="mt-4 text-zinc-600 text-lg">
            Todo lo que tu negocio necesita para verse profesional.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              ["🖨️", "Banners y Gigantografías"],
              ["🎨", "Viniles y Ploteos"],
              ["💡", "Letreros Luminosos"],
              ["📢", "Roll Screen"],
              ["🏪", "Publicidad para Negocios"],
              ["🚧", "Señalizaciones"],
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] p-8 shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <div className="text-5xl">{item[0]}</div>
                <h3 className="mt-5 text-2xl font-bold">{item[1]}</h3>
                <p className="mt-4 text-zinc-600 leading-relaxed">
                  Trabajos personalizados con materiales de calidad y diseños modernos.
                </p>

                <a
                  href={whatsapp}
                  target="_blank"
                  className="mt-6 inline-block bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
                >
                  Consultar
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold">Nuestros Trabajos</h2>
          <p className="mt-4 text-zinc-400 text-lg">
            Diseños e impresiones que hacen crecer negocios.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {[
              "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
            ].map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Trabajo"
                className="rounded-[30px] shadow-2xl hover:scale-105 transition duration-300 h-80 w-full object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-zinc-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <h2 className="text-5xl font-extrabold">Preguntas Frecuentes</h2>
            <p className="mt-4 text-zinc-600 text-lg">
              Resolvemos las dudas más comunes de nuestros clientes.
            </p>
          </div>

          <div className="mt-14 space-y-6">
            {[
              "¿Cómo puedo cotizar un trabajo?",
              "¿Realizan diseños personalizados?",
              "¿Qué tiempo demora la entrega?",
              "¿Trabajan publicidad para negocios?",
            ].map((q, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg"
              >
                <h3 className="text-2xl font-bold">{q}</h3>
                <p className="mt-3 text-zinc-600 leading-relaxed">
                  Puedes escribirnos directamente por WhatsApp y te responderemos rápidamente con toda la información.
                </p>

                <a
                  href={whatsapp}
                  target="_blank"
                  className="mt-5 inline-block text-orange-600 font-bold"
                >
                  Ir a WhatsApp →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 px-6 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-extrabold leading-tight">
              ¿Listo para hacer crecer tu negocio?
            </h2>

            <p className="mt-6 text-lg text-white/90 leading-relaxed">
              Escríbenos ahora mismo y recibe atención personalizada para tu publicidad.
            </p>

            <div className="mt-10 space-y-5 text-xl font-semibold">
              <p>📞 987 935 690</p>
              <p>📍 Entrada de Morropón</p>
              <p>⛽ Frente al grifo Mucching</p>
            </div>
          </div>

          <div className="bg-white text-black rounded-[40px] p-10 shadow-2xl">
            <h3 className="text-3xl font-extrabold">Contáctanos</h3>
            <p className="mt-3 text-zinc-600">
              Haz clic y comunícate directamente por WhatsApp.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={whatsapp}
                target="_blank"
                className="block w-full text-center bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-bold text-lg transition"
              >
                Abrir WhatsApp
              </a>

              <a
                href="https://web.facebook.com/profile.php?id=61589792433468&locale=es_LA"
                target="_blank"
                className="block w-full text-center bg-black hover:bg-zinc-900 text-white py-4 rounded-2xl font-bold text-lg transition"
              >
                Ver Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BOTON FLOTANTE */}
      <a
        href={whatsapp}
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-50 transition hover:scale-110"
      >
        💬
      </a>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10 text-center">
        <h3 className="text-3xl font-extrabold text-orange-500">RS</h3>
        <p className="mt-3 text-zinc-400">
          Más que imprimir, hacemos destacar tu negocio.
        </p>

        <div className="mt-6 flex justify-center gap-6 text-zinc-300">
          <a href="#inicio" className="hover:text-orange-400">Inicio</a>
          <a href="#servicios" className="hover:text-orange-400">Servicios</a>
          <a href="#contacto" className="hover:text-orange-400">Contacto</a>
        </div>
      </footer>
    </div>
  );
}
