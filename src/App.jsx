import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, MapPin, Phone, Mail, Scissors, Sparkles, Instagram, Facebook, Video, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// --- CONFIGURACIÓN RÁPIDA ---
const BRAND = {
  name: "Peluquería Aura",
  phone: "+34 600 000 000",
  email: "hola@peluqueriaaura.com",
  address: "Calle del Peinado 12, 30001 Murcia",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9975.243364010507!2d-1.133!3d37.986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd63821f7a0c9c7b%3A0x7f8e!2sMurcia!5e0!3m2!1ses!2ses!4v1710000000000",
  openingHours: [
    { day: "Lunes", hours: "10:00 – 14:00 / 16:00 – 20:00" },
    { day: "Martes", hours: "10:00 – 14:00 / 16:00 – 20:00" },
    { day: "Miércoles", hours: "10:00 – 14:00 / 16:00 – 20:00" },
    { day: "Jueves", hours: "10:00 – 14:00 / 16:00 – 20:00" },
    { day: "Viernes", hours: "10:00 – 20:00" },
    { day: "Sábado", hours: "10:00 – 14:00" },
    { day: "Domingo", hours: "Cerrado" },
  ],
};

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1512690459411-b9245aed614b?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1600&auto=format&fit=crop",
];

const SERVICES = [
  { title: "Corte & Peinado", desc: "Estilo a medida con asesoría de visagismo.", icon: Scissors },
  { title: "Color & Balayage", desc: "Técnicas de color de tendencia con acabado natural.", icon: Sparkles },
  { title: "Brushing & Waves", desc: "Texturas brillantes y ondas que duran.", icon: Sparkles },
  { title: "Barbería Deluxe", desc: "Afeitado clásico y arreglos premium.", icon: Scissors },
  { title: "Tratamientos", desc: "Hidratación, keratina y cauterizaciones.", icon: Sparkles },
  { title: "Recogidos & Eventos", desc: "Looks impecables para días especiales.", icon: Sparkles },
];

// Utilidad simple de router para / y /cita (también soporta #/cita)
function usePath() {
  const [path, setPath] = useState(
    typeof window !== "undefined"
      ? (window.location.hash?.replace('#','/') || window.location.pathname || "/")
      : "/"
  );
  useEffect(() => {
    const handler = () => setPath(window.location.hash?.replace('#','/') || window.location.pathname || "/");
    window.addEventListener("popstate", handler);
    window.addEventListener("hashchange", handler);
    return () => {
      window.removeEventListener("popstate", handler);
      window.removeEventListener("hashchange", handler);
    };
  }, []);
  const navigate = (to) => {
    // funcionará con servidores estáticos usando hash
    if (to === "/") {
      window.history.pushState({}, "", "/");
      window.location.hash = "";
    } else {
      // empuja hash y pathname para soportar ambos entornos
      window.history.pushState({}, "", to);
      window.location.hash = to;
    }
    // dispara evento
    const ev = new Event('popstate');
    window.dispatchEvent(ev);
  };
  return { path, navigate };
}

export default function PeluqueriaSPA() {
  const { path, navigate } = usePath();
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <SiteHeader onCita={() => navigate("/cita")} />
      <main className="pt-16">{/* espacio bajo header fijo */}
        <AnimatePresence mode="wait">
          {path.endsWith("/cita") ? (
            <motion.div key="cita" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <CitaView onBack={() => navigate("/")} />
            </motion.div>
          ) : (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomeView onCita={() => navigate("/cita")} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function SiteHeader({ onCita }) {
  const [shadow, setShadow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShadow(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-shadow bg-white/70 backdrop-blur ${shadow ? "shadow" : ""}`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="font-bold tracking-wide text-lg">{BRAND.name}</div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#servicios" className="hover:opacity-70">Servicios</a>
          <a href="#ubicacion" className="hover:opacity-70">Ubicación</a>
          <a href="#horarios" className="hover:opacity-70">Horarios</a>
        </nav>
        <Button onClick={onCita} className="rounded-2xl px-5">Pedir cita</Button>
      </div>
    </header>
  );
}

function HomeView({ onCita }) {
  return (
    <>
      <HeroCarousel onCita={onCita} />

      {/* Servicios */}
      <section id="servicios" className="max-w-6xl mx-auto px-4 py-16">
        <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6">Servicios</motion.h2>
        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-neutral-600 mb-10 max-w-2xl">Técnicas actuales, materiales premium y un servicio pensado para que salgas brillando. Reserva tu look.</motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card className="rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <s.icon className="w-6 h-6"/>{s.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-neutral-600">{s.desc}</p>
                  <div className="mt-4">
                    <Button variant="outline" className="rounded-xl" onClick={onCita}>Reservar</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ubicación & Horarios */}
      <section id="ubicacion" className="bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold">Dónde estamos</h3>
            <p className="text-neutral-600 flex items-start gap-2"><MapPin className="w-5 h-5 mt-0.5"/> {BRAND.address}</p>
            <div className="aspect-video w-full overflow-hidden rounded-2xl shadow">
              <iframe
                title="Mapa"
                src={BRAND.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a className="inline-flex items-center gap-2 text-sm hover:underline" href={`tel:${BRAND.phone}`}><Phone className="w-4 h-4"/>{BRAND.phone}</a>
              <a className="inline-flex items-center gap-2 text-sm hover:underline" href={`mailto:${BRAND.email}`}><Mail className="w-4 h-4"/>{BRAND.email}</a>
            </div>
          </div>

          <div id="horarios" className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold">Horarios</h3>
            <ul className="divide-y rounded-2xl overflow-hidden border">
              {BRAND.openingHours.map((r) => (
                <li key={r.day} className="flex items-center justify-between px-4 py-3 bg-white">
                  <span className="font-medium">{r.day}</span>
                  <span className="text-neutral-600 flex items-center gap-2"><Clock className="w-4 h-4"/>{r.hours}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2"><Button className="rounded-2xl" onClick={onCita}>Pedir cita</Button></div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <Card className="rounded-3xl overflow-hidden">
          <CardContent className="p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">¿List@ para un cambio?</h3>
              <p className="text-neutral-600">El toque que necesitabas: reserva en segundos tu cita con nuestro equipo.</p>
            </div>
            <div className="flex gap-3 md:justify-end">
              <Button className="rounded-2xl" onClick={onCita}><CalendarIcon className="w-4 h-4 mr-2"/>Pedir cita</Button>
              <Button variant="outline" className="rounded-2xl" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Ver fotos</Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

function HeroCarousel({ onCita }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setIndex((i) => (i + 1) % HERO_IMAGES.length), 4000);
    return () => clearInterval(timerRef.current);
  }, []);

  const goto = (dir) => setIndex((i) => (i + dir + HERO_IMAGES.length) % HERO_IMAGES.length);

  return (
    <section className="relative">
      <div className="relative h-[68vh] md:h-[80vh] overflow-hidden">
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={index}
            src={HERO_IMAGES[index]}
            alt="Estilo de peluquería"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4, scale: 1.02 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

        {/* Texto y CTA encima del carrusel */}
        <div className="relative z-10 h-full max-w-6xl mx-auto px-4 flex items-end pb-12">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold drop-shadow mb-3">Tu mejor versión</h1>
            <p className="max-w-xl text-white/90 mb-6">Tendencia, técnica y cuidado real del cabello. Vive la experiencia {BRAND.name}.</p>
            <div className="flex gap-3">
              <Button size="lg" className="rounded-2xl" onClick={onCita}><CalendarIcon className="w-5 h-5 mr-2"/>Pedir cita</Button>
              <Button size="lg" variant="outline" className="rounded-2xl text-white border-white/80 hover:bg-white/10" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
                Ver servicios <ArrowRight className="w-5 h-5 ml-2"/>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Controles */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3">
          <button aria-label="Anterior" onClick={() => goto(-1)} className="p-2 rounded-full bg-white/70 hover:bg-white shadow">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button aria-label="Siguiente" onClick={() => goto(1)} className="p-2 rounded-full bg-white/70 hover:bg-white shadow">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicadores */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2">
          {HERO_IMAGES.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2 bg-white/70"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- /cita ---
function CitaView({ onBack }) {
  const today = useMemo(() => new Date(), []);
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const base = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);

  const days = useMemo(() => buildMonthDays(base), [base]);
  const timeSlots = useMemo(() => buildTimeSlots(selectedDate), [selectedDate]);

  const submit = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return alert("Elige día y hora disponible.");
    if (!form.name || !form.email || !form.phone) return alert("Completa tus datos.");
    // Aquí integrar con backend / API / Google Calendar / n8n
    alert(`¡Listo ${form.name}!\nTu cita: ${formatDate(selectedDate)} a las ${selectedTime}.\nTe hemos enviado confirmación a ${form.email}.`);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Reserva tu cita</h2>
          <p className="text-neutral-600">Elige día y hora disponibles. Confirmamos al instante.</p>
        </div>
        <Button variant="outline" className="rounded-2xl" onClick={onBack}>Volver</Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Calendario */}
        <Card className="rounded-3xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <button onClick={() => setMonthOffset((m) => m - 1)} className="p-2 rounded-xl hover:bg-neutral-100"><ChevronLeft className="w-5 h-5"/></button>
              <span className="text-lg font-semibold">{base.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}</span>
              <button onClick={() => setMonthOffset((m) => m + 1)} className="p-2 rounded-xl hover:bg-neutral-100"><ChevronRight className="w-5 h-5"/></button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2 text-neutral-600">
              {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
                <div key={d} className="py-1">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {days.map((d, i) => (
                <button
                  key={i}
                  disabled={!d || d.date < stripTime(new Date()) || !d.available}
                  onClick={() => setSelectedDate(d.date)}
                  className={`aspect-square rounded-xl text-sm flex items-center justify-center border transition
                    ${!d ? "invisible" : d.date.toDateString() === selectedDate?.toDateString() ? "bg-black text-white border-black" : d.available ? "bg-white hover:bg-neutral-50 border-neutral-200" : "bg-neutral-100 text-neutral-400 border-neutral-200"}`}
                >
                  {d?.date?.getDate?.()}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Horas + Formulario */}
        <div className="space-y-6">
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Horas disponibles {selectedDate ? `— ${formatDate(selectedDate)}` : ""}</CardTitle>
            </CardHeader>
            <CardContent>
              {!selectedDate && <p className="text-neutral-600">Selecciona primero un día del calendario.</p>}
              {selectedDate && (
                <div className="flex flex-wrap gap-2">
                  {timeSlots.length ? timeSlots.map((t) => (
                    <button key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`px-3 py-2 rounded-xl border text-sm transition ${t===selectedTime?"bg-black text-white border-black":"bg-white hover:bg-neutral-50 border-neutral-200"}`}>{t}</button>
                  )) : <p className="text-neutral-600">No hay huecos este día. Prueba otro.</p>}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Tus datos</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-1">Nombre</label>
                  <input required type="text" className="w-full rounded-xl border px-3 py-2" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Correo electrónico</label>
                  <input required type="email" className="w-full rounded-xl border px-3 py-2" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Teléfono</label>
                  <input required type="tel" className="w-full rounded-xl border px-3 py-2" value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} />
                </div>
                <div className="sm:col-span-2 flex items-center justify-between mt-2">
                  <p className="text-xs text-neutral-500">Al reservar aceptas nuestra <a href="#privacidad" className="underline">política de privacidad</a>.</p>
                  <Button type="submit" className="rounded-2xl"><CalendarIcon className="w-4 h-4 mr-2"/>Confirmar reserva</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-bold text-lg">{BRAND.name}</div>
          <p className="text-neutral-600 mt-2">Belleza honesta, resultados reales.
          </p>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">Legal</div>
          <ul className="space-y-2">
            <li><a id="privacidad" href="#" className="hover:underline">Política de privacidad</a></li>
            <li><a href="#" className="hover:underline">Aviso legal</a></li>
            <li><a href="#" className="hover:underline">Cookies</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">Síguenos</div>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="p-2 rounded-xl border hover:bg-neutral-50"><Instagram className="w-4 h-4"/></a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-xl border hover:bg-neutral-50"><Facebook className="w-4 h-4"/></a>
            <a href="#" aria-label="TikTok" className="p-2 rounded-xl border hover:bg-neutral-50">
              <Video className="w-4 h-4"/>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-neutral-500">© {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.</div>
    </footer>
  );
}

// --- helpers calendario ---
function buildMonthDays(baseDate) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startOffset = (first.getDay() + 6) % 7; // L=0 ... D=6
  const days = [];
  for (let i = 0; i < startOffset; i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) {
    const date = new Date(year, month, d);
    // Disponibilidad de demo: L-S con huecos, evita domingos
    const isSunday = date.getDay() === 0;
    const available = !isSunday; 
    days.push({ date, available });
  }
  return days;
}
function stripTime(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function formatDate(d) { return d.toLocaleDateString('es-ES', { weekday: 'long', day: '2-digit', month: 'long' }); }
function buildTimeSlots(selectedDate) {
  if (!selectedDate) return [];
  const weekday = selectedDate.getDay(); // 0=Domingo
  if (weekday === 0) return []; // sin domingos
  const slots = [];
  const ranges = [ [10, 14], [16, 20] ]; // franjas ejemplo
  for (const [start, end] of ranges) {
    for (let h = start; h < end; h++) {
      for (const m of [0, 30]) {
        slots.push(`${String(h).padStart(2,'0')}:${m===0?'00':'30'}`);
      }
    }
  }
  // Demo: bloquea algunos huecos aleatorios para parecer realista
  return slots.filter((_, i) => (i % 5 !== 0));
}
