import React, { useState, useEffect } from "react";
import { Milk, ShoppingBag, Instagram, MessageCircle, CheckCircle, MapPin, ArrowRight, Star, Store, ExternalLink, Quote, Music2 } from "lucide-react";

export default function MilkLandingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedSize, setSelectedSize] = useState('1L');
  const UTM = (source: string) => `?utm_source=landing&utm_medium=button&utm_campaign=${source}`;
  const shopeeLink = `https://shopee.co.id/sususegarmalang${UTM('shopee')}`;
  const tokopediaLink = `https://tokopedia.com/sususegarmalang${UTM('tokopedia')}`;
  const waLink = `https://wa.me/62812345678?text=Halo%20SusuSegar!%20Saya%20ingin%20pesan%20susu%201L%20(utm_source=landing)`;

  const testimonials = [
    {
      name: "Sari Rahmawati",
      role: "Ibu Rumah Tangga",
      stars: 5,
      text: "Susunya beneran fresh! Anak-anak saya suka banget karena rasanya gurih alami, beda sama yang di supermarket.",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces"
    },
    {
      name: "Andika Pratama",
      role: "Pemilik Coffee Shop",
      stars: 5,
      text: "Buat campuran Latte, susu ini juaranya. Foam-nya dapet banget dan nggak ngerusak rasa kopi.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces"
    },
    {
      name: "Maya Kartika",
      role: "Pecinta Hidup Sehat",
      stars: 4,
      text: "Baru kali ini nemu susu murni yang nggak bau prengus. Benar-benar bersih pengolahannya.",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const scrollToShop = () => {
    document.getElementById('shop-now')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    /* Root container harus w-full dan overflow-x-hidden agar tidak ada scroll samping */
    <div className="w-full overflow-x-hidden bg-[#FDFBF7] text-[#4A3F35] font-sans selection:bg-blue-100 min-h-screen pb-28">
      
      {/* NAVIGATION */}
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 md:py-6 max-w-7xl mx-auto sticky top-0 bg-[#FDFBF7]/80 backdrop-blur-md z-[100]">
        <div className="flex items-center gap-2">
          <div className="bg-[#E7F0DC] p-2 rounded-xl">
            <Milk className="h-5 w-5 md:h-6 md:w-6 text-[#597445]" />
          </div>
          <span className="font-bold text-lg md:text-xl tracking-tight">SusuSegar.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <a href="#keunggulan" className="hover:text-[#597445] transition-colors">Keunggulan</a>
          <a href="#testimoni" className="hover:text-[#597445] transition-colors">Testimoni</a>
          <a href="#shop-now" className="hover:text-[#597445] transition-colors">Pesan</a>
        </div>
        <button onClick={scrollToShop} className="bg-[#4A3F35] text-white px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-black transition-all">
          Pesan Sekarang
        </button>
      </nav>

      {/* HERO SECTION - FIXED OVERFLOW */}
      <section className="relative overflow-hidden pt-12 md:pt-24 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <div className="absolute top-0 right-0 -z-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#D1E9F6] rounded-full blur-[80px] md:blur-[120px] opacity-30 translate-x-1/4 -translate-y-1/2" />
          <div className="relative z-10">
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#E1F0DA] text-[#597445] text-[10px] md:text-xs font-bold uppercase tracking-wider mb-8 shadow-sm">
              🥛 Fresh from Malang Highlands
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] mb-8 tracking-tight">
              Kemurnian Alam <br className="hidden md:block" /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#729762] to-[#597445]">
                Dalam Tiap Tetes.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto px-4 leading-relaxed">
              Nikmati susu sapi murni yang diperah setiap pagi dari peternakan lokal Malang. 
              Tanpa pengawet, tanpa tambahan air.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 px-4">
              <button onClick={scrollToShop} className="group flex items-center justify-center gap-3 bg-[#4A3F35] text-white px-10 py-4.5 rounded-2xl hover:shadow-xl hover:-translate-y-0.5 transition-all w-full sm:w-auto font-bold">
                <ShoppingBag className="h-5 w-5" />
                <span>Beli Sekarang</span>
              </button>
              <a href="https://wa.me/62812345678" target="_blank" className="flex items-center justify-center gap-3 bg-white border border-gray-200 px-10 py-4.5 rounded-2xl hover:bg-gray-50 transition-all w-full sm:w-auto font-bold shadow-sm">
                <MessageCircle className="h-5 w-5 text-green-500" />
                <span>Chat Admin</span>
              </a>
            </div>
            {/* Trust badges */}
            <div className="flex justify-center gap-4 mt-6">
              <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-xl text-sm font-medium">
                <CheckCircle className="h-4 w-4 text-green-600" /> Halal & Aman
              </div>
              <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-xl text-sm font-medium">
                <Star className="h-4 w-4 text-yellow-400" /> 4.9 (1.2k+)
              </div>
              <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-xl text-sm font-medium">
                <MapPin className="h-4 w-4 text-blue-500" /> Same-day (Malang)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN SECTION */}
      <section id="keunggulan" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6"><MapPin className="text-blue-500" /></div>
            <h3 className="text-xl font-bold mb-3">Lokal Malang</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">Mendukung peternak lokal di dataran tinggi Malang untuk kualitas susu terbaik.</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2.5rem] border border-gray-100 shadow-sm md:-translate-y-8 transition-transform">
            <div className="bg-green-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6"><Milk className="text-green-600" /></div>
            <h3 className="text-xl font-bold mb-3">Fresh Daily</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">Susu diperah pukul 05:00 pagi dan siap diantar sebelum jam makan siang.</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="bg-orange-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6"><Star className="text-orange-400" /></div>
            <h3 className="text-xl font-bold mb-3">Kualitas Premium</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">Melewati proses filtrasi ketat namun tetap menjaga rasa asli yang gurih.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section id="testimoni" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-[#E7F0DC]/30 rounded-[2.5rem] md:rounded-[3rem] py-12 md:py-20 px-6 md:px-8 relative overflow-hidden">
          <Quote className="absolute top-6 left-6 h-16 w-16 text-[#597445]/10" />
          <div className="max-w-4xl mx-auto relative min-h-[400px] md:min-h-[250px]">
            {testimonials.map((item, index) => (
              <div key={index} className={`absolute inset-0 transition-all duration-700 flex flex-col items-center text-center ${index === activeTab ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"}`}>
                <div className="flex gap-1 mb-6">
                  {[...Array(item.stars)].map((_, i) => (<Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-yellow-400 text-yellow-400" />))}
                </div>
                <p className="text-lg md:text-2xl font-medium italic text-gray-700 mb-8 leading-relaxed px-4">"{item.text}"</p>
                <div className="flex items-center gap-4 text-left">
                  <img src={item.img} alt={item.name} loading="lazy" className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-sm" />
                  <div>
                    <h4 className="font-bold text-base md:text-lg">{item.name}</h4>
                    <p className="text-xs md:text-sm text-gray-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTab(i)} className={`h-1.5 md:h-2 rounded-full transition-all ${i === activeTab ? "w-8 bg-[#597445]" : "w-2 bg-gray-300"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM PEMBELIAN */}
      <section id="shop-now" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold">Pesan Sekarang</h2></div>
        <div className="max-w-3xl mx-auto text-center text-sm text-gray-600 mb-8">Pengiriman: estimasi 2-6 jam di area Malang. Gratis ongkir untuk pembelian di atas Rp 100.000.</div>
        {/* PRODUCT & PRICING */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-lg mb-2">Susu Murni {selectedSize}</h4>
            <p className="text-sm text-gray-500 mb-4">Kemasan botol kaca, segar setiap hari.</p>
            <div className="flex items-baseline gap-3 mb-4">
              <div className="text-2xl font-extrabold">{selectedSize === '1L' ? 'Rp 22.000' : 'Rp 12.000'}</div>
              <div className="text-sm text-gray-400">/botol</div>
            </div>
            <div className="flex gap-2 mb-4">
              <button onClick={() => setSelectedSize('1L')} className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${selectedSize === '1L' ? 'bg-[#597445] text-white' : 'border border-gray-200'}`}>1L</button>
              <button onClick={() => setSelectedSize('500ml')} className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${selectedSize === '500ml' ? 'bg-[#597445] text-white' : 'border border-gray-200'}`}>500ml</button>
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label={`Pesan Susu ${selectedSize} via WhatsApp`} className="block bg-[#4A3F35] text-white text-center py-2 rounded-xl font-bold">Langganan / Beli</a>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm md:col-span-2">
            <h4 className="font-bold text-lg mb-2">Paket Hemat ({selectedSize})</h4>
            <p className="text-sm text-gray-500 mb-4">Pilih paket 7 hari, 14 hari atau 30 hari untuk langganan otomatis.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedSize === '1L' ? (
                <>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">7 hari<br/><span className="font-bold">Rp 140.000</span></div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">14 hari<br/><span className="font-bold">Rp 270.000</span></div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">30 hari<br/><span className="font-bold">Rp 540.000</span></div>
                </>
              ) : (
                <>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">7 hari<br/><span className="font-bold">Rp 75.000</span></div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">14 hari<br/><span className="font-bold">Rp 140.000</span></div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">30 hari<br/><span className="font-bold">Rp 270.000</span></div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href={shopeeLink} target="_blank" rel="noopener noreferrer" aria-label="Buka Shopee - SusuSegar" className="group bg-white p-8 rounded-[2rem] border border-gray-100 hover:border-[#EE4D2D] transition-all shadow-sm">
            <div className="mb-6"><ShoppingBag className="h-8 w-8 text-[#EE4D2D]" /></div>
            <h3 className="text-xl font-bold mb-2">Shopee</h3>
            <p className="text-sm text-gray-500 mb-6">Nikmati gratis ongkir dan koin cashback melalui toko resmi kami.</p>
            <span className="font-bold text-[#EE4D2D] flex items-center gap-2 text-sm">Cek Shopee <ExternalLink className="h-4 w-4" /></span>
          </a>
          <a href={tokopediaLink} target="_blank" rel="noopener noreferrer" aria-label="Buka Tokopedia - SusuSegar" className="group bg-white p-8 rounded-[2rem] border border-gray-100 hover:border-[#03AC0E] transition-all shadow-sm">
            <div className="mb-6"><Store className="h-8 w-8 text-[#03AC0E]" /></div>
            <h3 className="text-xl font-bold mb-2">Tokopedia</h3>
            <p className="text-sm text-gray-500 mb-6">Layanan pengiriman instan & sameday tersedia melalui Tokopedia.</p>
            <span className="font-bold text-[#03AC0E] flex items-center gap-2 text-sm">Cek Tokopedia <ExternalLink className="h-4 w-4" /></span>
          </a>
          <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Pesan via WhatsApp - SusuSegar" className="group bg-white p-8 rounded-[2rem] border border-gray-100 hover:border-[#0EA5E9] transition-all shadow-sm">
            <div className="mb-6"><MessageCircle className="h-8 w-8 text-[#0EA5E9]" /></div>
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-sm text-gray-500 mb-6">Ingin berlangganan harian? Konsultasi langsung via admin WhatsApp.</p>
            <span className="font-bold text-[#0EA5E9] flex items-center gap-2 text-sm">Pesan Manual <ExternalLink className="h-4 w-4" /></span>
          </a>
        </div>
      </section>

      {/* STICKY BUY BAR - Desktop only */}
      <div className="hidden md:fixed md:bottom-4 md:left-0 md:right-0 md:z-50 md:flex md:justify-center md:px-4">
        <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl border border-gray-100 flex items-center justify-between p-3 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-[#FDFBF7] flex items-center justify-center border border-gray-100">
              <Milk className="h-6 w-6 text-[#597445]" />
            </div>
            <div>
              <div className="font-bold">Susu Murni {selectedSize}</div>
              <div className="text-sm text-gray-500">{selectedSize === '1L' ? 'Rp 22.000' : 'Rp 12.000'} • Botol</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Beli via WhatsApp" className="bg-[#4A3F35] text-white px-4 py-2 rounded-lg font-bold">Chat & Pesan</a>
          </div>
        </div>
      </div>

      {/* CTA SOCIAL */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24 overflow-hidden">
        <div className="bg-[#4A3F35] rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 text-center text-white relative shadow-2xl overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <h2 className="text-2xl md:text-5xl font-bold mb-6 tracking-tight">Sudah Minum Susu Hari Ini?</h2>
          <p className="text-gray-300 mb-10 max-w-xl mx-auto text-sm md:text-lg leading-relaxed">
            Ikuti perjalanan kami dari peternakan hingga ke meja makan Anda. Update stok harian ada di sini!
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4">
            <a href="#" className="flex items-center justify-center gap-2 bg-white text-[#4A3F35] px-6 py-3.5 rounded-2xl font-bold hover:bg-gray-100 hover:-translate-y-1 transition-all shadow-lg text-sm md:text-base">
              <Instagram className="h-5 w-5 text-pink-600" /> @sususegarmalang
            </a>
            <a href="#" className="flex items-center justify-center gap-2 bg-white text-[#4A3F35] px-6 py-3.5 rounded-2xl font-bold hover:bg-gray-100 hover:-translate-y-1 transition-all shadow-lg text-sm md:text-base">
              <Music2 className="h-5 w-5 text-black" /> TikTok Kami
            </a>
            <button onClick={scrollToShop} className="flex items-center justify-center gap-2 bg-transparent border border-white/30 px-6 py-3.5 rounded-2xl font-bold hover:bg-white/10 transition-all text-sm md:text-base">
              Katalog Produk <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-100 text-center flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 font-bold"><Milk className="h-5 w-5 text-[#597445]" /> SusuSegar</div>
        <p className="text-sm text-gray-400">© 2026 Susu Segar Malang. All rights reserved.</p>
      </footer>
    </div>
  );
}