
import React, { useState, useEffect, useRef } from 'react';
import { 
  Check, 
  ArrowRight, 
  Star,
  ShieldCheck,
  ChevronDown,
  Clock,
  Zap,
  Lock,
  Download,
  FileText,
  Printer,
  ChevronLeft,
  ChevronRight,
  Shield,
  Heart,
  Palette,
  Cloud,
  Sun,
  Gift,
  Puzzle,
  Gamepad2,
  BookOpen,
  Quote,
  User
} from 'lucide-react';

// --- Data ---
const CAROUSEL_1 = [
  "https://i.ibb.co/h5cmvwg/1000141289.png",
  "https://i.ibb.co/HLnd6gNX/1000141290.png",
  "https://i.ibb.co/RKGn5tW/1000141294.png",
  "https://i.ibb.co/qQP2KZ1/1000141306.png"
];

const TESTIMONIALS = [
  {
    name: "Ana Paula R.",
    role: "Catequista há 5 anos",
    text: "Gente, esse material é surreal! Eu perdia horas no Pinterest buscando o que fazer. Agora meus encontros são os mais esperados da paróquia. As crianças amam os desenhos fofinhos!",
    city: "São Paulo - SP",
    avatar: "https://iili.io/ftqH97R.jpg"
  },
  {
    name: "Maria Luísa S.",
    role: "Coordenadora de Catequese",
    text: "Comprei para as catequistas da minha comunidade e foi a melhor escolha. Os Mandamentos em Quadrinhos facilitaram muito a explicação. É didático e lindo ao mesmo tempo.",
    city: "Curitiba - PR",
    avatar: "https://iili.io/ftq9ydv.jpg"
  },
  {
    name: "Luciana M.",
    role: "Catequista de Primeira Eucaristia",
    text: "O brilho nos olhos dos pequenos quando entrego as atividades é impagável. O estilo Bobbie Goods católico é uma genialidade. Recomendo de olhos fechados!",
    city: "Belo Horizonte - MG",
    avatar: "https://iili.io/ftq9mrJ.jpg"
  }
];

// Helper to track Facebook Events safely
const trackFBEvent = (eventName: string, params?: object) => {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', eventName, params);
  }
};

// --- Sub-Components ---

const WavyDividerTop: React.FC<{ color: string }> = ({ color }) => (
  <div className="w-full overflow-hidden leading-[0] rotate-180">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px]" style={{ fill: color }}>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V120H1200V0H0V56.44Z"></path>
    </svg>
  </div>
);

const WavyDividerBottom: React.FC<{ color: string }> = ({ color }) => (
  <div className="w-full overflow-hidden leading-[0]">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px]" style={{ fill: color }}>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0H0V56.44Z"></path>
    </svg>
  </div>
);

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 12, seconds: 45 });
  useEffect(() => {
    // Corrected variable name from 'timer' to 'interval' to ensure it's defined in cleanup
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 12, seconds: 45 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-pink-600 font-black text-xs bg-pink-50 px-5 py-2.5 rounded-full border-2 border-pink-100 uppercase tracking-tight">
      <Clock size={16} />
      <span>Oferta por tempo limitado: {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
    </div>
  );
};

const StickyCTA: React.FC<{ onClick: (e: any) => void }> = ({ onClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 800);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 z-[100] glass-effect border-t-2 border-pink-100 max-w-[480px] mx-auto animate-fade-in rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
      <button 
        onClick={onClick}
        className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-black py-4.5 rounded-[24px] shadow-xl animate-cta flex items-center justify-center gap-2 text-lg"
      >
        <Heart size={20} fill="currentColor" />
        QUERO MEU PDF AGORA
      </button>
    </div>
  );
};

const Carousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const next = () => setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <div className="relative group">
      <div className="relative overflow-hidden rounded-[32px] shadow-2xl bg-white border-8 border-pink-100 aspect-[3/4] flex items-center justify-center">
        <div className="flex transition-transform duration-700 cubic-bezier(0.4, 0, 0.2, 1) h-full w-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {images.map((img, idx) => (
            <div key={idx} className="w-full h-full flex-shrink-0 flex items-center justify-center p-4 bg-white">
              <img 
                src={img} 
                alt={`Amostra de Desenho ${idx + 1}`} 
                className="max-w-full max-h-full object-contain drop-shadow-lg"
                loading="lazy"
                decoding="async"
                width="400"
                height="533"
              />
            </div>
          ))}
        </div>
        
        <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-pink-500/90 text-white shadow-lg flex items-center justify-center hover:bg-pink-600 transition-colors"><ChevronLeft size={24}/></button>
        <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-pink-500/90 text-white shadow-lg flex items-center justify-center hover:bg-pink-600 transition-colors"><ChevronRight size={24}/></button>
        
        <div className="absolute top-6 right-6 pdf-badge shadow-xl">PDF FOFINHO</div>
      </div>
      <div className="flex justify-center gap-2.5 mt-4">
        {images.map((_, idx) => (
          <div key={idx} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-pink-500 w-6' : 'bg-pink-200'}`} />
        ))}
      </div>
    </div>
  );
};

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3">
      <button onClick={() => setOpen(!open)} className={`w-full p-5 rounded-2xl flex justify-between items-center text-left transition-all ${open ? 'bg-pink-50 ring-2 ring-pink-100' : 'bg-white'}`}>
        <span className="font-extrabold text-gray-800 text-sm leading-tight">{q}</span>
        <div className={`p-1 rounded-full bg-pink-100 text-pink-500 transition-transform ${open ? 'rotate-180' : ''}`}>
           <ChevronDown size={18} />
        </div>
      </button>
      {open && <div className="p-5 text-gray-600 text-[13px] leading-relaxed animate-fade-in">{a}</div>}
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [vagas, setVagas] = useState(14);
  const offerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setVagas(prev => (prev > 2 ? prev - 1 : prev)), 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToOffer = (e: React.MouseEvent) => {
    e.preventDefault();
    trackFBEvent('InitiateCheckout', { content_name: 'Scroll to Offer' });
    if (offerRef.current) {
      offerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCheckoutClick = () => {
    trackFBEvent('Purchase', { 
      content_name: 'Pack Catequese Digital Kids',
      value: 19.90,
      currency: 'BRL'
    });
  };

  return (
    <div className="min-h-screen flex justify-center selection:bg-pink-100">
      <div className="max-w-[480px] w-full bg-white shadow-2xl relative overflow-x-hidden pb-10">
        
        {/* Urgent Header */}
        <div className="bg-gradient-to-r from-pink-500 to-pink-400 text-white py-2 px-4 text-[10px] font-black text-center flex justify-center items-center gap-2 uppercase tracking-wider">
          <Sun size={12} fill="white" className="animate-pulse" />
          Apenas {vagas} vagas com o bônus "Bobbie Goods" exclusivo!
        </div>

        {/* Hero Section */}
        <section className="p-6 pt-10 space-y-6 text-center bg-gradient-to-b from-sky-50 to-white relative">
          <div className="flex justify-center items-center gap-2 text-pink-500 font-black text-[11px] uppercase tracking-widest bg-white/50 w-fit mx-auto px-4 py-1.5 rounded-full border border-pink-50">
            <Heart size={14} fill="currentColor" />
            A Melhor Escolha para sua Catequese
            <Heart size={14} fill="currentColor" />
          </div>
          
          <h1 className="text-3xl font-black text-gray-900 leading-[1.1] px-2">
            Transforme sua Catequese: Tenha o Material mais <span className="text-pink-500 underline decoration-yellow-400 decoration-4">Lúdico e Apaixonante</span> do Brasil! ✨
          </h1>
          
          <p className="text-gray-600 text-[15px] leading-relaxed px-4 font-bold italic">
            Diga adeus ao cansaço de preparar aulas do zero. Encante seus pequenos com atividades fofas em PDF e veja o brilho nos olhos de cada criança! 🎨📖
          </p>

          <div className="relative pt-4">
            <div className="absolute -top-1 -left-1 z-10 bg-yellow-400 text-gray-900 text-[11px] font-black px-4 py-2 rounded-[18px] rotate-[-5deg] shadow-lg flex items-center gap-1 border-2 border-white">
              <Cloud size={14} fill="white" /> 100% DIGITAL EM PDF
            </div>
            <img 
              src="https://i.ibb.co/Xx9tT55J/1000141193.png" 
              alt="Capa do Pack Kids - Atividades de Catequese" 
              className="rounded-[40px] shadow-2xl border-[10px] border-white drop-shadow-2xl"
              // @ts-ignore
              fetchpriority="high"
              loading="eager"
              width="440"
              height="440"
            />
          </div>

          <div className="flex flex-col items-center gap-5 pt-4">
            <CountdownTimer />
            <button 
              onClick={scrollToOffer}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white text-xl font-black py-5 rounded-[30px] shadow-2xl shadow-pink-100 animate-cta flex flex-col items-center border-b-4 border-pink-800/20"
            >
              <span className="flex items-center gap-2 uppercase tracking-tight">QUERO MEU PDF AGORA <ArrowRight size={22} /></span>
              <span className="text-[10px] opacity-90 font-bold uppercase mt-1 tracking-widest">Acesso Vitalício e Imediato</span>
            </button>
            <div className="flex items-center gap-6 text-[10px] font-black text-gray-400 uppercase tracking-tighter">
              <span className="flex items-center gap-1.5"><Printer size={14} className="text-pink-300" /> Imprima e Encante</span>
              <span className="flex items-center gap-1.5"><Lock size={14} className="text-pink-300" /> Compra 100% Segura</span>
            </div>
          </div>
        </section>

        <WavyDividerBottom color="#f0f9ff" />

        {/* Highlight Section */}
        <section className="bg-pink-50 p-8 space-y-6 relative">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-white text-pink-500 rounded-[22px] flex items-center justify-center shrink-0 shadow-lg rotate-3 border-2 border-pink-100">
              <Download size={28} />
            </div>
            <div>
              <h3 className="font-black text-gray-900 leading-tight text-lg uppercase">Receba Agora:</h3>
              <p className="text-[11px] text-pink-400 font-bold uppercase tracking-widest">Download Instantâneo no E-mail</p>
            </div>
          </div>
          
          <div className="grid gap-4">
             {[
               { t: "PDF de Alta Resolução", d: "Desenhos nítidos e fáceis de colorir", i: <Palette size={20} /> },
               { t: "Formato A4 Prontinho", d: "É só baixar e mandar para a impressora", i: <Printer size={20} /> },
               { t: "Pagamento Único", d: "Sem mensalidades. O material é seu para sempre!", i: <Lock size={20} /> }
             ].map((item, i) => (
               <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-pink-100">
                 <div className="text-pink-400">{item.i}</div>
                 <div>
                   <h4 className="font-black text-sm text-gray-800">{item.t}</h4>
                   <p className="text-[11px] text-gray-500 font-medium">{item.d}</p>
                 </div>
               </div>
             ))}
          </div>
        </section>

        <WavyDividerTop color="#f0f9ff" />

        {/* Carousel Section */}
        <section className="p-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-black text-gray-900 leading-tight">Espie a Fofura do <span className="text-pink-500 underline decoration-yellow-300 decoration-4">Nosso Material</span></h2>
            <p className="text-sm text-gray-500 font-bold">O estilo Bobbie Goods que as crianças e as catequistas amam!</p>
          </div>
          
          <Carousel images={CAROUSEL_1} />
          
          <div className="bg-sky-50 p-6 rounded-[35px] text-gray-800 border-4 border-white shadow-xl relative overflow-hidden">
            <div className="absolute top-[-10px] right-[-10px] opacity-10"><Sun size={100} fill="currentColor" /></div>
            <div className="flex items-center gap-3 mb-3">
              <Star size={24} fill="#fbbf24" className="text-yellow-400" />
              <h4 className="font-black text-base">Qualidade que Apaixona</h4>
            </div>
            <p className="text-[13px] font-bold leading-relaxed text-gray-600 relative z-10">
              Cada traço foi pensado para prender a attention das crianças. Evangelizar nunca foi tão divertido e visualmente encantador. Seus alunos não vão querer parar de colorir!
            </p>
          </div>
        </section>

        {/* Grid Benefits */}
        <section className="p-8 space-y-8 bg-sky-50 relative">
          <h2 className="text-2xl font-black text-center text-gray-900 pt-10">O que vem no seu Pack:</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { t: "Mandamentos HQ", d: "Histórias em Quadrinhos", i: "📜", c: "bg-orange-50" },
              { t: "7 Sacramentos", d: "Aulas Criativas", i: "⛪", c: "bg-blue-50" },
              { t: "Batismo", d: "Iniciação Cristã", i: "💧", c: "bg-sky-50" },
              { t: "Confissão", d: "Penitência Lúdica", i: "🤍", c: "bg-pink-50" },
              { t: "Eucaristia", d: "1ª Comunhão", i: "🍞", c: "bg-yellow-50" },
              { t: "Crisma", d: "Confirmação", i: "🔥", c: "bg-red-50" },
              { t: "Perseverança", d: "Caminhando com Jesus", i: "👣", c: "bg-green-50" },
              { t: "Bíblia Ilustrada", d: "Contos em PDF", i: "📖", c: "bg-indigo-50" },
              { t: "Dinâmicas Kids", d: "Alegria no Encontro", i: "🎈", c: "bg-pink-100" },
              { t: "Bobbie Goods", d: "Desenhos Exclusivos", i: "🎨", c: "bg-purple-50" },
              { t: "Jogos & Quiz", d: "Fixação Divertida", i: "🧩", c: "bg-orange-100" },
              { t: "Santos & Anjos", d: "Nossos Amigos", i: "😇", c: "bg-blue-100" }
            ].map((item, i) => (
              <div key={i} className={`${item.c} border-4 border-white p-5 rounded-[30px] shadow-sm hover:scale-105 transition-transform duration-300 text-center flex flex-col items-center justify-center`}>
                <div className="text-4xl mb-2 drop-shadow-sm">{item.i}</div>
                <h4 className="text-[13px] font-black text-gray-800 leading-tight">{item.t}</h4>
                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-tight mt-1">{item.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="p-8 space-y-8 bg-white relative overflow-hidden">
          <div className="text-center space-y-3 relative z-10">
             <div className="flex justify-center gap-1">
               {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#fbbf24" className="text-yellow-400" />)}
             </div>
             <h2 className="text-2xl font-black text-gray-900 leading-tight">O que as <span className="text-pink-500">Catequistas</span> estão dizendo?</h2>
          </div>

          <div className="space-y-6 relative z-10">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-pink-50/50 p-6 rounded-[35px] border-2 border-white shadow-xl relative">
                <div className="absolute top-[-15px] left-8 bg-pink-500 text-white p-2 rounded-full shadow-lg">
                  <Quote size={16} fill="white" />
                </div>
                <p className="text-[13px] text-gray-600 font-bold leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-pink-200 shadow-sm overflow-hidden">
                      <img 
                        src={t.avatar} 
                        alt={t.name} 
                        className="w-full h-full object-cover" 
                        loading="lazy" 
                        decoding="async"
                        width="48"
                        height="48"
                      />
                   </div>
                   <div>
                      <h4 className="text-[13px] font-black text-gray-800">{t.name}</h4>
                      <p className="text-[10px] text-pink-400 font-black uppercase tracking-widest">{t.role}</p>
                      <p className="text-[9px] text-gray-400 font-bold">{t.city}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-4">
             <div className="bg-sky-50 px-6 py-3 rounded-full border-2 border-sky-100 flex items-center gap-3 shadow-sm">
                <ShieldCheck size={20} className="text-sky-400" />
                <span className="text-[11px] font-black text-sky-500 uppercase tracking-widest">Feedback Real e Verificado</span>
             </div>
          </div>
        </section>

        {/* Bonus Section */}
        <section className="p-8 pt-16 space-y-8 bg-gradient-to-b from-yellow-50 to-white relative">
          <div className="text-center space-y-2">
             <div className="inline-block bg-pink-500 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg animate-pulse mb-2">PRESENTES EXCLUSIVOS 🎁</div>
             <h2 className="text-2xl font-black text-gray-900">Seus Bônus Especiais</h2>
             <p className="text-[13px] text-gray-500 font-bold">Levando hoje, você ganha tudo isso de graça!</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-[35px] shadow-xl border-4 border-yellow-100 relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><BookOpen size={60} /></div>
               <div className="flex items-start gap-4">
                  <div className="text-3xl">🍎</div>
                  <div>
                    <h4 className="font-black text-gray-800 text-base">Histórias Bíblicas Kids</h4>
                    <p className="text-[12px] text-gray-500 font-bold leading-tight mt-1">
                      PDFs ilustrados: Adão e Eva, Moisés e a Arca de Noé. Perfeitos para prender a atenção!
                    </p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-[35px] shadow-xl border-4 border-pink-100 relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><Puzzle size={60} /></div>
               <div className="flex items-start gap-4">
                  <div className="text-3xl">🧩</div>
                  <div>
                    <h4 className="font-black text-gray-800 text-base">Mimos & Lembrancinhas</h4>
                    <p className="text-[12px] text-gray-500 font-bold leading-tight mt-1">
                      Quebra-cabeças montáveis e lembrancinhas fofas para as crianças levarem para casa.
                    </p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-[35px] shadow-xl border-4 border-sky-100 relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><Gamepad2 size={60} /></div>
               <div className="flex items-start gap-4">
                  <div className="text-3xl">🌿</div>
                  <div>
                    <h4 className="font-black text-gray-800 text-base">Especial Corpus Christi</h4>
                    <p className="text-[12px] text-gray-500 font-bold leading-tight mt-1">
                      Dinâmicas exclusivas e atividades temáticas para celebrar esta data tão especial.
                    </p>
                  </div>
               </div>
            </div>

            <div className="bg-pink-50 p-4 rounded-3xl text-center border-2 border-dashed border-pink-200">
               <span className="text-[11px] font-black text-pink-500 uppercase tracking-widest">+ MUITAS OUTRAS SURPRESAS NO SEU E-MAIL!</span>
            </div>
          </div>
        </section>

        {/* Pricing Card (The Heart of the Offer) */}
        <section ref={offerRef} className="p-8 mt-4 space-y-10 pb-16 scroll-mt-10">
          <div className="text-center space-y-3">
            <div className="inline-block bg-yellow-400 text-gray-900 text-[11px] font-black px-6 py-1.5 rounded-full uppercase tracking-widest shadow-md">Oportunidade de Hoje 🎁</div>
            <h2 className="text-3xl font-black text-gray-900">Leve o Pack Completo</h2>
          </div>

          <div className="bg-white rounded-[45px] shadow-[0_20px_60px_-15px_rgba(236,72,153,0.3)] relative overflow-hidden border-[6px] border-pink-100">
            {/* Playful Header */}
            <div className="bg-gradient-to-r from-pink-500 to-pink-400 p-6 text-center text-white">
                <h3 className="font-black text-lg uppercase tracking-tight">Super Combo Catequese Kids</h3>
                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Tudo o que você viu e muito mais!</p>
            </div>
            
            <div className="p-8">
              <div className="flex flex-col items-center mb-8 text-center">
                <div className="flex items-center gap-3 mb-1">
                   <span className="text-gray-400 line-through text-sm font-bold">R$ 97,00</span>
                   <span className="bg-green-100 text-green-600 text-[11px] font-black px-3 py-1 rounded-full border-2 border-green-50">ECONOMIZE 80%</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-black text-pink-500 uppercase mb-[-4px] tracking-widest">Por apenas</span>
                  <div className="flex items-center">
                    <span className="text-2xl font-black text-pink-600 mt-2 mr-1">R$</span>
                    <span className="text-7xl font-black text-pink-600 tracking-tighter drop-shadow-sm">19,90</span>
                  </div>
                </div>
                <p className="text-[12px] font-black text-gray-400 mt-3 uppercase tracking-tighter">Acesso Vitalício • PDF Prontinho</p>
              </div>

              <div className="space-y-4 mb-10 border-y border-pink-50 py-8 px-2">
                {[
                  "Pack Completo: Batismo à Crisma",
                  "Bônus: Histórias Bíblicas Kids (Adão e Moisés)",
                  "Bônus: Lembrancinhas e Quebra-cabeças",
                  "Especial Corpus Christi e Dinâmicas",
                  "Desenhos Bobbie Goods Exclusivos"
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center shrink-0">
                      <Check size={14} className="text-pink-500" strokeWidth={4} />
                    </div>
                    <span className="text-[13px] font-black text-gray-800 leading-tight">{t}</span>
                  </div>
                ))}
              </div>

              <a 
                href="https://pay.lowify.com.br/checkout?product_id=jlUfor"
                onClick={handleCheckoutClick}
                className="block w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-black py-6 rounded-[30px] shadow-2xl shadow-pink-200 animate-cta text-center text-xl uppercase tracking-tight border-b-8 border-pink-800/10"
              >
                QUERO ENCANTAR MINHA TURMA
              </a>
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="p-10 space-y-8 bg-sky-50 rounded-[50px] mx-4 mb-10 border-4 border-white shadow-lg">
          <div className="text-center space-y-4">
            <div className="flex justify-center"><ShieldCheck size={56} className="text-pink-500 animate-pulse" /></div>
            <h3 className="font-black text-xl">Garantia Sorriso no Rosto</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-bold px-4">
              Use o material com seus pequenos. Se você não ver o brilho nos olhos deles ou se não amar o PDF, devolvemos seu dinheiro em até 7 dias. Simples assim!
            </p>
          </div>
          
          <div className="pt-8 border-t-2 border-white">
            <h2 className="text-xs font-black mb-6 text-center uppercase tracking-[0.2em] text-pink-300">Dúvidas das Catequistas</h2>
            <div className="space-y-2">
              <FAQItem q="O material chega pelo correio?" a="Não, ele é digital em PDF! Você recebe no e-mail, baixa e pode imprimir quantas vezes quiser para toda a sua turma." />
              <FAQItem q="Consigo imprimir colorido e preto/branco?" a="Com certeza! Os desenhos Bobbie Goods ficam lindos em preto e branco para as crianças colorirem." />
              <FAQItem q="É pago mensalmente?" a="Não! Você paga apenas R$ 19,90 uma única vez e o acesso é vitalício. O material é seu para sempre!" />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="p-10 text-center bg-white pb-32">
          <div className="mb-6 flex justify-center gap-4 text-pink-200">
            <Heart size={20} fill="currentColor" />
            <Star size={20} fill="currentColor" />
            <Sun size={20} fill="currentColor" />
          </div>
          <p className="text-[10px] text-gray-400 font-black leading-relaxed uppercase tracking-widest px-8">
            © 2024 CATEQUESE KIDS - FEITO COM AMOR PARA OS PEQUENOS DE DEUS<br/>
            ARQUIVOS DIGITAIS EM PDF PRONTOS PARA IMPRIMIR
          </p>
        </footer>

        <StickyCTA onClick={scrollToOffer} />
      </div>
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
        .cubic-bezier { transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
      `}</style>
    </div>
  );
};

export default App;
