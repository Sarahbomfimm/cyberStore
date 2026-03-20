import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ShoppingCart, CreditCard, Smartphone, Laptop, Headphones, Watch, X, Check, CheckCircle, Copy, Menu, Star, MapPin, Clock, MessageCircle, Facebook, Instagram, Twitter, Search, ChevronDown, Tablet, Heart, Filter, Info, Trash2, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- MOCK DATA ---
const PRODUCTS = [
  { id: 1, name: 'CyberPhone X1', price: 4999.90, originalPrice: 6200.00, category: 'Smartphone', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80', description: 'Processador Quântico, Câmera 200MP' },
  { id: 2, name: 'UltraBook Pro', price: 8500.00, originalPrice: 9999.00, category: 'Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80', description: 'Tela OLED 4K, 64GB RAM' },
  { id: 3, name: 'BassMaster 3000', price: 899.90, originalPrice: 1200.00, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', description: 'Cancelamento de Ruído Ativo' },
  { id: 4, name: 'SmartVision Watch', price: 1200.00, originalPrice: 1599.00, category: 'Wearable', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', description: 'Monitoramento de Saúde 24/7' },
  { id: 5, name: 'VR Headset Neo', price: 3499.00, originalPrice: 4100.00, category: 'Gaming', image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80', description: 'Imersão Total 8K' },
  { id: 6, name: 'Drone SkyEye', price: 2899.50, originalPrice: 3500.00, category: 'Drone', image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80', description: 'Autonomia de 1 hora, 4K' },
  { id: 7, name: 'TabUltra S', price: 3200.00, originalPrice: 3899.00, category: 'Tablet', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80', description: 'Tela Liquid Retina, Caneta Touch' },
];

// Simulando mais imagens para a galeria
const PRODUCTS_WITH_GALLERY = PRODUCTS.map(p => ({
  ...p,
  images: [p.image, p.image, p.image] // Repetindo para simular galeria
}));

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// --- COMPONENTS ---

const Toast = ({ message, type, onClose }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border border-white/10 backdrop-blur-md ${
      type === 'success' ? 'bg-green-500/20 text-green-200' : 'bg-blue-500/20 text-blue-200'
    }`}
  >
    {type === 'success' ? <CheckCircle size={18} /> : <Info size={18} />}
    <span className="text-sm font-medium">{message}</span>
    <button onClick={onClose} className="hover:text-white transition-colors"><X size={14} /></button>
  </motion.div>
);

const Navbar = ({ cartCount, onOpenCart, onSearchToggle, isSearchOpen, onCategorySelect, onShowAll, wishlistCount, onOpenWishlist }) => {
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
              onClick={onOpenWishlist}
              className="relative p-2 text-gray-300 hover:text-red-500 transition-colors group"
            >
              <Heart size={24} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-red-500/40">
                  {wishlistCount}
                </span>
              )}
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

const ProductCard = ({ product, onAddToCart, onBuyNow, onToggleWishlist, isWishlisted, onOpenDetails }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative bg-cyber-light rounded-2xl overflow-hidden border border-white/5 hover:border-cyber-primary/50 transition-all duration-300 shadow-2xl hover:shadow-cyber-primary/20 flex flex-col"
  >
    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-800 xl:aspect-w-7 xl:aspect-h-8 relative cursor-pointer" onClick={() => onOpenDetails(product)}>
      <img
        src={product.image}
        alt={product.name}
        className="h-64 w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark to-transparent opacity-60"></div>
      
      <button 
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
        className="absolute top-3 right-3 p-2 bg-black/40 rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
      >
        <Heart size={20} className={isWishlisted ? "fill-red-500 text-red-500" : "text-white"} />
      </button>
    </div>
    <div className="p-6 relative flex flex-col flex-1">
      <span className="text-cyber-primary text-xs font-bold uppercase tracking-wider mb-2 block">{product.category}</span>
      <h3 className="text-xl font-bold text-white mb-1 font-display cursor-pointer hover:text-cyber-primary transition-colors" onClick={() => onOpenDetails(product)}>{product.name}</h3>
      <p className="text-gray-400 text-sm mb-4">{product.description}</p>
      
      <div className="mt-auto pt-4 border-t border-white/5">
        <div className="flex flex-col mb-4">
            <span className="text-gray-500 text-sm line-through">R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            <span className="text-3xl font-bold text-cyber-primary">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            <span className="text-xs text-green-400 font-medium mt-1">10% OFF no PIX</span>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="flex-1 bg-white/5 hover:bg-white/20 text-white py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 group"
          >
            <ShoppingCart size={18} className="group-hover:scale-110 transition-transform"/>
            <span className="font-semibold text-sm">Add</span>
          </button>
          
          <button
            onClick={(e) => { e.stopPropagation(); onBuyNow(product); }}
            className="flex-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-black py-3 rounded-xl hover:shadow-lg hover:shadow-cyber-primary/40 transition-all duration-300 flex items-center justify-center gap-2 font-bold transform hover:-translate-y-1"
          >
            <CreditCard size={18} />
            <span className="text-sm">Comprar</span>
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

const ProductDetailsModal = ({ product, isOpen, onClose, onAddToCart }) => {
  const [activeImage, setActiveImage] = useState(0);

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-cyber-light w-full max-w-4xl rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh]"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white z-20 bg-black/20 p-2 rounded-full"><X /></button>
        
        {/* Gallery Section */}
        <div className="w-full md:w-1/2 bg-black/30 p-6 flex flex-col">
          <div className="flex-1 rounded-2xl overflow-hidden mb-4 relative aspect-square">
            <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 ${activeImage === idx ? 'border-cyber-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
          <button onClick={onClose} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors self-start group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
            <span className="font-medium">Voltar</span>
          </button>
          <span className="text-cyber-primary text-sm font-bold uppercase tracking-wider mb-2">{product.category}</span>
          <h2 className="text-3xl font-display font-bold text-white mb-4">{product.name}</h2>
          
          <p className="text-gray-300 leading-relaxed mb-6">
            {product.description}. Desenvolvido com materiais de última geração para proporcionar durabilidade e desempenho extremo. Ideal para usuários exigentes que buscam o que há de melhor no mercado tecnológico.
          </p>

          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-gray-400 text-sm mb-1">Preço à vista</p>
                <span className="text-4xl font-bold text-white">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
            <button 
              onClick={() => { onAddToCart(product); onClose(); }}
              className="w-full bg-cyber-primary text-black py-4 rounded-xl font-bold text-lg hover:bg-white transition-colors shadow-lg shadow-cyber-primary/20 flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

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
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toasts, setToasts] = useState([]);
  const [sortOption, setSortOption] = useState('relevance');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Hero Mouse Effect
  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const heroSpringX = useSpring(heroMouseX, { stiffness: 200, damping: 20 });
  const heroSpringY = useSpring(heroMouseY, { stiffness: 200, damping: 20 });

  // Persistence Effects
  useEffect(() => {
    const savedCart = localStorage.getItem('cyberCart');
    const savedWishlist = localStorage.getItem('cyberWishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    localStorage.setItem('cyberCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('cyberWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast System
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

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

  const toggleWishlist = (product) => {
    if (wishlist.find(p => p.id === product.id)) {
      setWishlist(prev => prev.filter(p => p.id !== product.id));
      addToast('Removido dos favoritos', 'info');
    } else {
      setWishlist(prev => [...prev, product]);
      addToast('Adicionado aos favoritos!', 'success');
    }
  };

  const filteredProducts = PRODUCTS_WITH_GALLERY.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price;
    if (sortOption === 'price-desc') return b.price - a.price;
    if (sortOption === 'name') return a.name.localeCompare(b.name);
    return 0; // relevance (original order)
  });

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    addToast(`Adicionado ao carrinho: ${product.name}`);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    setIsCartOpen(true);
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
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Toasts Container */}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <div key={toast.id} className="pointer-events-auto">
              <Toast {...toast} onClose={() => setToasts(p => p.filter(t => t.id !== toast.id))} />
            </div>
          ))}
        </AnimatePresence>
      </div>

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
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex flex-col gap-1 w-full md:w-auto">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-display font-bold text-white">
                {selectedCategory === 'All' ? 'Destaques' : selectedCategory}
              </h2>
              {(searchQuery || selectedCategory !== 'All') && (
                <button 
                  onClick={handleShowAll}
                  className="group flex items-center gap-1 text-sm text-gray-400 hover:text-cyber-primary transition-colors px-3 py-1 rounded-full hover:bg-white/5 border border-transparent hover:border-cyber-primary/30"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                  <span>Voltar ao início</span>
                </button>
              )}
            </div>
            {searchQuery && <p className="text-cyber-primary text-sm">Buscando por: "{searchQuery}"</p>}
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto justify-between">
            <div className="h-px flex-1 bg-gradient-to-r from-cyber-primary/50 to-transparent md:w-64 md:flex-none"></div>
            
            {/* Sort Dropdown */}
            <div className="relative group shrink-0">
              <button className="flex items-center gap-2 bg-black/30 border border-white/10 px-4 py-2 rounded-lg text-sm hover:border-cyber-primary transition-colors">
                <Filter size={16} />
                <span className="hidden sm:inline">Ordenar</span>
                <ChevronDown size={14} />
              </button>
              <div className="absolute right-0 top-full pt-2 w-48 hidden group-hover:block z-20">
                <div className="bg-cyber-light border border-white/10 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <button onClick={() => setSortOption('relevance')} className={`block w-full text-left px-4 py-3 text-sm hover:bg-white/5 ${sortOption === 'relevance' ? 'text-cyber-primary' : 'text-gray-300'}`}>Relevância</button>
                  <button onClick={() => setSortOption('price-asc')} className={`block w-full text-left px-4 py-3 text-sm hover:bg-white/5 ${sortOption === 'price-asc' ? 'text-cyber-primary' : 'text-gray-300'}`}>Menor Preço</button>
                  <button onClick={() => setSortOption('price-desc')} className={`block w-full text-left px-4 py-3 text-sm hover:bg-white/5 ${sortOption === 'price-desc' ? 'text-cyber-primary' : 'text-gray-300'}`}>Maior Preço</button>
                  <button onClick={() => setSortOption('name')} className={`block w-full text-left px-4 py-3 text-sm hover:bg-white/5 ${sortOption === 'name' ? 'text-cyber-primary' : 'text-gray-300'}`}>Nome (A-Z)</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
                onBuyNow={handleBuyNow}
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.some(p => p.id === product.id)}
                onOpenDetails={setSelectedProduct}
              />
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

      {/* Wishlist Sidebar */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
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
                <h2 className="text-xl font-display font-bold text-white">Favoritos</h2>
                <button onClick={() => setIsWishlistOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {wishlist.length === 0 ? (
                  <div className="text-center text-gray-500 mt-20">
                    <Heart size={48} className="mx-auto mb-4 opacity-50" />
                    <p>Sua lista de desejos está vazia.</p>
                  </div>
                ) : (
                  wishlist.map(item => (
                    <div key={item.id} className="flex gap-4 bg-black/20 p-4 rounded-xl border border-white/5">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h3 className="font-bold text-white">{item.name}</h3>
                        <p className="text-cyber-primary font-bold mt-1">R$ {item.price.toLocaleString('pt-BR')}</p>
                        <button 
                          onClick={() => { addToCart(item); setIsWishlistOpen(false); }}
                          className="mt-2 text-xs bg-white/10 hover:bg-cyber-primary hover:text-black px-3 py-1 rounded-lg transition-colors"
                        >
                          Mover p/ Carrinho
                        </button>
                      </div>
                      <button onClick={() => toggleWishlist(item)} className="text-gray-500 hover:text-red-500 self-start">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <ProductDetailsModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={addToCart}
      />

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
