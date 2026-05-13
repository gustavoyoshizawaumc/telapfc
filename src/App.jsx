import React, { useState, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Link,
} from "react-router-dom";
import { authService } from "./services/authService";
import {
  User,
  LogOut,
  ChevronDown,
  Heart,
  MessageCircle,
  PlusCircle,
  Settings,
  LayoutDashboard,
  LogIn,
  UserPlus,
  MapPin,
  Star,
} from "lucide-react";

// Mocks para teste (Substitua pelos seus dados reais do /data/mocks se preferir)
import { mockFurniture, mockBooks } from "./data/mocks";

const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const CATEGORIES_BAR = [
  { icon: "🏠", label: "Imóveis" },
  { icon: "🛋️", label: "Móveis" },
  { icon: "📱", label: "Eletrônicos" },
  { icon: "👗", label: "Roupas" },
  { icon: "🚲", label: "Esportes" },
  { icon: "📚", label: "Livros" },
  { icon: "🧒", label: "Infantil" },
  { icon: "🍳", label: "Cozinha" },
  { icon: "🎮", label: "Games" },
  { icon: "🌱", label: "Jardinagem" },
  { icon: "🐾", label: "Pets" },
  { icon: "🔧", label: "Ferramentas" },
];

// --- SUB-COMPONENTES ---

const Logo = () => (
  <span className="font-bold text-[20px] leading-none select-none tracking-tight font-plus-jakarta-sans">
    <span className="text-blue-600">Re</span>
    <span className="text-orange-500">Use</span>
    <span className="text-slate-900">Hub</span>
  </span>
);

const NavActionIcon = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-0.5 text-slate-600 px-2 py-1 rounded-lg hover:bg-slate-50 hover:text-blue-600 transition-colors cursor-pointer min-w-[56px]"
  >
    {icon}
    <span className="font-normal text-slate-500 tracking-tighter text-[11px] hidden sm:block">
      {label}
    </span>
  </button>
);

export const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setUser(authService.getUser());
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setIsDropdownOpen(false);
    navigate("/login");
  };

  const getAvatarUrl = (url) => {
    if (!url) return DEFAULT_AVATAR;
    if (url.startsWith("http")) return url;
    return `http://localhost:8080${url.startsWith("/") ? url : `/${url}`}`;
  };

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex-shrink-0">
          <Logo />
        </Link>

        <div className="hidden md:flex flex-1 max-w-[400px] items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden h-10 focus-within:border-blue-600 focus-within:bg-white transition-all">
          <input
            type="text"
            placeholder="Buscar item..."
            className="flex-1 bg-transparent px-4 text-[14px] text-slate-700 outline-none"
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 h-full transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 ml-auto">
          {user ? (
            <>
              <NavActionIcon
                onClick={() => navigate("/favorites")}
                icon={<Heart size={19} />}
                label="Favoritos"
              />
              <NavActionIcon
                onClick={() => navigate("/chat")}
                icon={<MessageCircle size={19} />}
                label="Chat"
              />
            </>
          ) : (
            <>
              <NavActionIcon
                onClick={() => navigate("/login")}
                icon={<LogIn size={19} />}
                label="Entrar"
              />
              <NavActionIcon
                onClick={() => navigate("/register")}
                icon={<UserPlus size={19} />}
                label="Criar conta"
              />
            </>
          )}

          {user && (
            <div className="relative ml-2" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-blue-600">
                  <img
                    src={getAvatarUrl(user.avatarUrl)}
                    alt={user.name}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.src = DEFAULT_AVATAR)}
                  />
                </div>
                <span className="text-sm font-bold text-slate-700 hidden lg:block">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 origin-top-right">
                  <div className="px-4 py-3 border-b border-slate-50 mb-1">
                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest text-left">
                      Sua Conta
                    </p>
                    <p className="text-sm font-bold text-slate-900 truncate text-left">
                      {user.name}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm font-semibold"
                  >
                    <User size={18} /> Meu Perfil
                  </button>
                  <button
                    onClick={() => {
                      navigate("/my-listings");
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors text-sm font-semibold"
                  >
                    <LayoutDashboard size={18} /> Meus Anúncios
                  </button>
                  <div className="h-px bg-slate-50 my-1" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 transition-colors text-sm font-bold"
                  >
                    <LogOut size={18} /> Sair
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() =>
              user ? navigate("/create-listing") : navigate("/login")
            }
            className="ml-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-[13px] font-extrabold flex items-center gap-2 shadow-lg shadow-orange-100 transition-all active:scale-95"
          >
            <PlusCircle size={18} />{" "}
            <span className="hidden sm:inline">Anunciar</span>
          </button>
        </div>
      </div>

      <div className="border-t border-slate-50 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between overflow-x-auto scrollbar-hide py-1.5">
          {CATEGORIES_BAR.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(i)}
              className={`flex flex-col items-center gap-1 px-4 border-b-2 transition-all flex-shrink-0 pb-1 ${activeCategory === i ? "border-blue-600 text-blue-600 font-bold" : "border-transparent text-slate-400 font-bold hover:text-blue-600"}`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-[16px] ${activeCategory === i ? "bg-blue-50" : "bg-slate-50"}`}
              >
                {cat.icon}
              </div>
              <span className="text-[10px] tracking-wide">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export const HeroBanner = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      id: 1,
      desktopImage: "https://via.placeholder.com/1200x380?text=Banner+1",
      mobileImage: "https://via.placeholder.com/600x220?text=Banner+1",
      link: "#",
      alt: "Banner 1",
    },
    {
      id: 2,
      desktopImage: "https://via.placeholder.com/1200x380?text=Banner+2",
      mobileImage: "https://via.placeholder.com/600x220?text=Banner+2",
      link: "#",
      alt: "Banner 2",
    },
  ];

  useEffect(() => {
    const interval = setInterval(
      () =>
        setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1)),
      6000,
    );
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="max-w-[1200px] mx-auto px-4 py-4">
      <div className="group relative w-full h-[220px] sm:h-[380px] rounded-[20px] sm:rounded-[32px] overflow-hidden shadow-xl bg-slate-100">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
            <a href={slide.link} className="block w-full h-full">
              <picture>
                <source media="(max-width: 640px)" srcSet={slide.mobileImage} />
                <img
                  src={slide.desktopImage}
                  alt={slide.alt}
                  className="w-full h-full object-cover select-none"
                />
              </picture>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export const ProductSection = ({ title, products = [] }) => {
  return (
    <section className="max-w-[1200px] mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8 border-l-4 border-orange-500 pl-4 text-left">
        <h2 className="text-[18px] font-bold text-slate-800 m-0">{title}</h2>
        <button className="text-blue-600 font-bold text-sm hover:underline">
          Ver todos →
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer flex flex-col text-left"
          >
            <div className="relative aspect-square w-full">
              <img
                src={product.url_imagem_capa}
                alt={product.titulo}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-slate-300 hover:text-red-500">
                <Heart size={14} />
              </button>
            </div>
            <div className="px-4 pb-5 flex-1 flex flex-col">
              <h3 className="font-normal text-slate-800 text-[13px] leading-tight line-clamp-2 pt-2">
                {product.titulo}
              </h3>
              <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                <MapPin size={10} /> {product.endereco?.cidade},{" "}
                {product.endereco?.estado}
              </p>
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50">
                <span className="text-[10px] font-bold text-slate-600">
                  {product.usuario?.nome.split(" ")[0]}
                </span>
                <div className="flex items-center gap-0.5 bg-orange-50 px-1.5 py-0.5 rounded-md">
                  <Star size={10} className="text-orange-400 fill-orange-400" />
                  <span className="text-[11px] font-bold text-orange-500">
                    {product.usuario?.nota_reputacao.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Footer = () => (
  <footer className="bg-[#0f172a] text-slate-400 py-8 border-t border-slate-800/50">
    <div className="max-w-[1200px] mx-auto px-4 text-center text-xs">
      <p>
        &copy; {new Date().getFullYear()} ReUseHub. Todos os direitos
        reservados.
      </p>
    </div>
  </footer>
);

// --- COMPONENTE PRINCIPAL ---

const HomePage = () => (
  <>
    <Header />
    <main className="bg-white min-h-screen">
      <HeroBanner />
      <ProductSection
        title="Mais procurados em Móveis"
        products={mockFurniture || []}
      />
      <ProductSection title="Livros e Educação" products={mockBooks || []} />
    </main>
    <Footer />
  </>
);

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Adicione outras rotas aqui */}
      </Routes>
    </Router>
  );
}
