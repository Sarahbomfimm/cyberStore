import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ShoppingCart, CreditCard, QrCode, Smartphone, Laptop, Headphones, Watch, X, Check, CheckCircle, Copy, Menu, Star, MapPin, Clock, MessageCircle, Facebook, Instagram, Twitter, Search, ChevronDown, Tablet } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- MOCK DATA ---
const PRODUCTS = [
  { id: 1, name: 'CyberPhone X1', price: 4999.90, category: 'Smartphone', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80', description: 'Processador Quântico, Câmera 200MP' },
  { id: 2, name: 'UltraBook Pro', price: 8500.00, category: 'Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80', description: 'Tela OLED 4K, 64GB RAM' },
  { id: 3, name: 'BassMaster 3000', price: 899.90, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', description: 'Cancelamento de Ruído Ativo' },
  { id: 4, name: 'SmartVision Watch', price: 1200.00, category: 'Wearable', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', description: 'Monitoramento de Saúde 24/7' },
  { id: 5, name: 'VR Headset Neo', price: 3499.00, category: 'Gaming', image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80', description: 'Imersão Total 8K' },
  { id: 6, name: 'Drone SkyEye', price: 2899.50, category: 'Drone', image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80', description: 'Autonomia de 1 hora, 4K' },
  { id: 7, name: 'TabUltra S', price: 3200.00, category: 'Tablet', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80', description: 'Tela Liquid Retina, Caneta Touch' },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// --- COMPONENTS ---

const Navbar = ({ cartCount, onOpenCart, onSearchToggle, isSearchOpen, onCategorySelect, onShowAll }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-cyber-dark/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={onShowAll}>
            <div className="w-10 h-10 bg-gradient-to-tr from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center shadow-lg shadow-cyber-primary/20">
              <span className="font-display font-bold text-xl text-white">C</span>
            </div>
            <span className="font-display text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              CYBERSTORE
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
            {/* Dropdown de Produtos */}
            <div className="relative group">
              <button 
                className="flex items-center gap-1 hover:text-cyber-primary transition-colors py-2"
                onMouseEnter={() => setIsProductDropdownOpen(true)}
                onClick={() => setIsProductDropdownOpen(!isProductDropdownOpen)}
              >
                Produtos <ChevronDown size={16} />
              </button>
              
              {/* Dropdown Content */}
              <div 
                className={`absolute top-full left-0 w-48 bg-cyber-light border border-white/10 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 transform origin-top-left ${isProductDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                onMouseLeave={() => setIsProductDropdownOpen(false)}
              >
                <div className="py-2">
                  <button onClick={() => { onShowAll(); setIsProductDropdownOpen(false); }} className="block w-full text-left px-4 py-2 hover:bg-white/5 hover:text-cyber-primary transition-colors">Ver Todos</button>
                  {CATEGORIES.map(category => (
                    <button 
                      key={category}
                      onClick={() => { onCategorySelect(category); setIsProductDropdownOpen(false); }}
                      className="block w-full text-left px-4 py-2 hover:bg-white/5 hover:text-cyber-primary transition-colors"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <a href="#products" onClick={onShowAll} className="hover:text-cyber-primary transition-colors">Lançamentos</a>
            <a href="#contact" className="hover:text-cyber-primary transition-colors">Fale Conosco</a>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onSearchToggle}
              className={`p-2 hover:text-cyber-primary transition-colors ${isSearchOpen ? 'text-cyber-primary' : 'text-gray-300'}`}
            >
              <Search size={24} />
            </button>

            <button 
              onClick={onOpenCart}
              className="relative p-2 text-gray-300 hover:text-white transition-colors group"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyber-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-cyber-accent/40 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button 
              className="md:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cyber-light border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Categorias</p>
                {CATEGORIES.map(category => (
                  <button 
                    key={category}
                    onClick={() => { onCategorySelect(category); setIsMobileMenuOpen(false); }}
                    className="block w-full text-left py-2 text-gray-300 hover:text-cyber-primary"
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="h-px bg-white/10"></div>
              <a href="#products" onClick={() => { onShowAll(); setIsMobileMenuOpen(false); }} className="block py-2 text-gray-300 hover:text-cyber-primary font-medium">Lançamentos</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-gray-300 hover:text-cyber-primary font-medium">Fale Conosco</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProductCard = ({ product, onAddToCart }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative bg-cyber-light rounded-2xl overflow-hidden border border-white/5 hover:border-cyber-primary/50 transition-all duration-300 shadow-2xl hover:shadow-cyber-primary/20"
  >
    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-800 xl:aspect-w-7 xl:aspect-h-8">
      <img
        src={product.image}
        alt={product.name}
        className="h-64 w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark to-transparent opacity-60"></div>
    </div>
    <div className="p-6 relative">
      <span className="text-cyber-primary text-xs font-bold uppercase tracking-wider mb-2 block">{product.category}</span>
      <h3 className="text-xl font-bold text-white mb-1 font-display">{product.name}</h3>
      <p className="text-gray-400 text-sm mb-4">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-white">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        <button
          onClick={() => onAddToCart(product)}
          className="bg-white/10 hover:bg-cyber-primary hover:text-black text-white p-3 rounded-xl transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
        >
          <ShoppingCart size={18} />
          <span className="font-semibold">Add</span>
        </button>
      </div>
    </div>
  </motion.div>
);

const PaymentModal = ({ isOpen, onClose, total, onConfirmPayment }) => {
  const [method, setMethod] = useState('credit');
  const [pixCode, setPixCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setCardData({ number: '', name: '', expiry: '', cvv: '' });
      setErrors({});
      if (method === 'pix') {
      // Simula geração de código PIX
      const randomCode = `00020126330014BR.GOV.BCB.PIX0114+5511999999999520400005303986540${Math.random().toString(36).substring(7)}5802BR5913CYBERSTORE6008SAOPAULO62070503***6304${Math.floor(Math.random()*10000)}`;
      setPixCode(randomCode);
      }
    }
  }, [isOpen, method]);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCardChange = (field, value) => {
    let newVal = value;
    if (field === 'number') newVal = value.replace(/\D/g, '').slice(0, 16);
    if (field === 'expiry') {
      newVal = value.replace(/\D/g, '').slice(0, 4);
      if (newVal.length >= 2) newVal = newVal.slice(0, 2) + '/' + newVal.slice(2);
    }
    if (field === 'cvv') newVal = value.replace(/\D/g, '').slice(0, 3);
    
    setCardData(prev => ({ ...prev, [field]: newVal }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const handleValidateAndPay = () => {
    if (method === 'pix') return onConfirmPayment();

    const newErrors = {};
    const num = cardData.number;

    // Validação Luhn e Tamanho
    if (num.length !== 16) {
      newErrors.number = 'O número deve ter 16 dígitos.';
    } else {
      let sum = 0, shouldDouble = false;
      for (let i = num.length - 1; i >= 0; i--) {
        let digit = parseInt(num.charAt(i));
        if (shouldDouble && (digit *= 2) > 9) digit -= 9;
        sum += digit;
        shouldDouble = !shouldDouble;
      }
      if (sum % 10 !== 0) newErrors.number = 'Número de cartão inválido.';
    }

    if (!cardData.name.trim()) newErrors.name = 'Nome obrigatório.';
    if (cardData.expiry.length < 5) newErrors.expiry = 'Inválido.';
    if (cardData.cvv.length < 3) newErrors.cvv = 'Inválido.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onConfirmPayment();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-cyber-light w-full max-w-lg rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden z-10"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-primary via-cyber-secondary to-cyber-primary animate-gradient-x"></div>
        
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-display font-bold text-white">Checkout</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X /></button>
          </div>

          <div className="flex gap-4 mb-8 p-1 bg-black/20 rounded-xl">
            {['credit', 'debit', 'pix'].map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                  method === m 
                    ? 'bg-cyber-primary text-black shadow-lg shadow-cyber-primary/25' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {m === 'credit' && 'Crédito'}
                {m === 'debit' && 'Débito'}
                {m === 'pix' && 'PIX'}
              </button>
            ))}
          </div>

          <div className="min-h-[250px]">
            {method === 'pix' ? (
              <div className="flex flex-col items-center animate-in fade-in">
                <div className="bg-white p-4 rounded-xl mb-4 shadow-lg shadow-white/5">
                  {/* QR Code Placeholder usando API pública */}
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${pixCode}&color=000000&bgcolor=ffffff`} 
                    alt="QR Code Pix" 
                    className="w-48 h-48 mix-blend-multiply"
                  />
                </div>
                <p className="text-gray-400 text-sm mb-2 text-center">Escaneie o QR Code ou use o Copia e Cola</p>
                <div className="w-full relative">
                  <input 
                    readOnly 
                    value={pixCode} 
                    className="w-full bg-black/30 border border-white/10 rounded-lg py-3 px-4 text-xs text-gray-300 font-mono"
                  />
                  <button 
                    onClick={handleCopyPix}
                    className="absolute right-2 top-2 p-1 text-cyber-primary hover:text-white transition-colors"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in">
                <div className="relative">
                  <label className="text-xs text-gray-400 ml-1">Número do Cartão</label>
                  <input 
                    type="text" 
                    placeholder="0000 0000 0000 0000" 
                    value={cardData.number}
                    onChange={(e) => handleCardChange('number', e.target.value)}
                    className={`w-full bg-black/20 border ${errors.number ? 'border-red-500' : 'border-white/10'} rounded-xl p-4 text-white focus:border-cyber-primary focus:outline-none transition-colors`} 
                  />
                  <CreditCard className="absolute right-4 top-8 text-gray-500" size={20} />
                  {errors.number && <p className="text-red-500 text-xs ml-1 mt-1">{errors.number}</p>}
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 ml-1">Validade</label>
                    <input 
                      type="text" 
                      placeholder="MM/AA" 
                      value={cardData.expiry}
                      onChange={(e) => handleCardChange('expiry', e.target.value)}
                      className={`w-full bg-black/20 border ${errors.expiry ? 'border-red-500' : 'border-white/10'} rounded-xl p-4 text-white focus:border-cyber-primary focus:outline-none transition-colors`} 
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 ml-1">CVV</label>
                    <input 
                      type="text" 
                      placeholder="123" 
                      value={cardData.cvv}
                      onChange={(e) => handleCardChange('cvv', e.target.value)}
                      className={`w-full bg-black/20 border ${errors.cvv ? 'border-red-500' : 'border-white/10'} rounded-xl p-4 text-white focus:border-cyber-primary focus:outline-none transition-colors`} 
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-400 ml-1">Nome no Cartão</label>
                  <input 
                    type="text" 
                    placeholder="SEU NOME" 
                    value={cardData.name}
                    onChange={(e) => setCardData({...cardData, name: e.target.value})}
                    className={`w-full bg-black/20 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-xl p-4 text-white focus:border-cyber-primary focus:outline-none transition-colors`} 
                  />
                  {errors.name && <p className="text-red-500 text-xs ml-1 mt-1">{errors.name}</p>}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400">Total a pagar</span>
              <span className="text-3xl font-bold text-white">R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <button 
              onClick={handleValidateAndPay}
              className="w-full bg-gradient-to-r from-cyber-primary to-cyber-secondary p-4 rounded-xl font-bold text-white text-lg shadow-lg shadow-cyber-primary/20 hover:shadow-cyber-primary/40 transform hover:-translate-y-1 transition-all"
            >
              Confirmar Pagamento
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const SuccessModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="bg-cyber-light w-full max-w-md rounded-3xl border border-cyber-primary/30 shadow-[0_0_50px_rgba(6,182,212,0.3)] relative overflow-hidden z-20 text-center p-8"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
        
        <div className="flex justify-center mb-6">
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 10 }}
            className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.4)]"
          >
            <CheckCircle size={60} className="text-green-400" />
          </motion.div>
        </div>

        <h2 className="text-3xl font-display font-bold text-white mb-2">Pagamento Aprovado!</h2>
        <p className="text-gray-400 mb-8">Seu pedido foi processado com sucesso. Enviamos os detalhes e a nota fiscal para o seu e-mail.</p>

        <button 
          onClick={onClose}
          className="w-full bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-cyber-primary transition-colors shadow-lg shadow-white/10"
        >
          Continuar Comprando
        </button>
      </motion.div>
    </div>
  );
};

const Footer = () => (
  <footer id="contact" className="bg-black/40 border-t border-white/5 pt-16 pb-8 mt-20 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Sobre */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
              <span className="font-display font-bold text-white">C</span>
            </div>
            <span className="font-display text-xl font-bold text-white">CYBERSTORE</span>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Líder em inovação tecnológica e produtos de alta performance. 
            Nossa missão é trazer o futuro até você, hoje.
          </p>
        </div>

        {/* Localização e Horário */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 font-display">Informações</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="text-cyber-primary shrink-0" size={20} />
              <span>Maceió - Alagoas<br/>Brasil</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="text-cyber-primary shrink-0" size={20} />
              <span>Seg - Sex: 09:00 - 20:00<br/>Sáb: 10:00 - 16:00</span>
            </li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 font-display">Fale Conosco</h3>
          <a 
            href="https://wa.me/5582999999999" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-bold transition-all mb-6 group"
          >
            <MessageCircle className="group-hover:animate-bounce" />
            WhatsApp Atendimento
          </a>
          <div className="flex gap-4 justify-center md:justify-start">
            <a href="https://www.instagram.com/yourpage.tech?igsh=MXc4amE2Nzk5Mmltcg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-cyber-primary hover:text-black transition-colors"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-cyber-primary hover:text-black transition-colors"><Facebook size={20} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-cyber-primary hover:text-black transition-colors"><Twitter size={20} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} <span className="text-cyber-primary font-bold">YourPage</span>. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);

// --- APP ---

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Hero Mouse Effect
  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const heroSpringX = useSpring(heroMouseX, { stiffness: 200, damping: 20 });
  const heroSpringY = useSpring(heroMouseY, { stiffness: 200, damping: 20 });

  const handleHeroMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    heroMouseX.set(clientX - left);
    heroMouseY.set(clientY - top);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Limpa busca ao selecionar categoria
    setIsSearchOpen(false);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  };

  const handleShowAll = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handlePaymentSuccess = () => {
    setIsPaymentOpen(false);
    setIsCartOpen(false);
    setCart([]);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#8b5cf6', '#ffffff']
    });
    setIsSuccessOpen(true);
  };

  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 selection:bg-cyber-primary selection:text-black">
      <style>{`
        html { scroll-behavior: smooth; }
      `}</style>
      <Navbar 
        cartCount={cart.reduce((a,b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onSearchToggle={() => setIsSearchOpen(!isSearchOpen)}
        isSearchOpen={isSearchOpen}
        onCategorySelect={handleCategorySelect}
        onShowAll={handleShowAll}
      />

      {/* Search Bar Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setIsSearchOpen(false)} />
            <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 w-full bg-cyber-light/95 backdrop-blur-xl border-b border-cyber-primary/20 z-40 py-4 px-4 shadow-2xl"
          >
            <div className="max-w-3xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-cyber-primary" size={20} />
              <input 
                type="text" 
                placeholder="Buscar produtos..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setIsSearchOpen(false);
                    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                autoFocus
                className="w-full bg-black/20 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:border-cyber-primary focus:outline-none focus:ring-1 focus:ring-cyber-primary/50 transition-all"
              />
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section 
        className="relative pt-80 pb-64 px-4 overflow-hidden group"
        onMouseMove={handleHeroMouseMove}
      >
        {/* Background Ambient Light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-cyber-primary/10 blur-[120px] rounded-full pointer-events-none transition-opacity duration-700 group-hover:opacity-50"></div>
        
        {/* Interactive Mouse Follower */}
        <motion.div 
          className="absolute w-[600px] h-[600px] bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 blur-[100px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ left: heroSpringX, top: heroSpringY, x: '-50%', y: '-50%' }}
        />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tight"
          >
            O FUTURO É <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary">AGORA</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Experimente a próxima geração de eletrônicos. Tecnologia de ponta, design incomparável e inovação em cada detalhe.
          </motion.p>
          <motion.button 
            onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-cyber-primary transition-colors shadow-xl shadow-white/10"
          >
            Explorar Coleção
          </motion.button>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-12">
          <div className="flex flex-col gap-1">
            <h2 className="text-3xl font-display font-bold text-white">
              {selectedCategory === 'All' ? 'Destaques' : selectedCategory}
            </h2>
            {searchQuery && <p className="text-cyber-primary text-sm">Buscando por: "{searchQuery}"</p>}
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-cyber-primary/50 to-transparent ml-8"></div>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Nenhum produto encontrado para sua busca.</p>
            <button onClick={handleShowAll} className="mt-4 text-cyber-primary hover:underline">Ver todos os produtos</button>
          </div>
        )}
      </section>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-cyber-light border-l border-white/10 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-xl font-display font-bold text-white">Seu Carrinho</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-500 mt-20">
                    <ShoppingCart size={48} className="mx-auto mb-4 opacity-50" />
                    <p>Seu carrinho está vazio.</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 bg-black/20 p-4 rounded-xl border border-white/5">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h3 className="font-bold text-white">{item.name}</h3>
                        <p className="text-gray-400 text-sm">Qtd: {item.quantity}</p>
                        <p className="text-cyber-primary font-bold mt-1">R$ {(item.price * item.quantity).toLocaleString('pt-BR')}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500 self-start">
                        <X size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 bg-black/20 border-t border-white/10">
                <div className="flex justify-between items-center mb-6 text-xl font-bold">
                  <span>Total</span>
                  <span className="text-cyber-primary">R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                <button 
                  onClick={() => setIsPaymentOpen(true)}
                  disabled={cart.length === 0}
                  className="w-full bg-cyber-primary text-black py-4 rounded-xl font-bold text-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Finalizar Compra
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        total={total}
        onConfirmPayment={handlePaymentSuccess}
      />
      
      <SuccessModal 
        isOpen={isSuccessOpen} 
        onClose={() => setIsSuccessOpen(false)} 
      />

      <Footer />
    </div>
  );
}

export default App;
