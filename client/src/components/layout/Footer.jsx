import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="bg-ink text-slate-400 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="text-white font-extrabold text-2xl mb-3 flex items-center gap-1">
            ShopInn<span className="w-2 h-2 rounded-full bg-brand inline-block ml-0.5"></span>
          </div>
          <p className="text-lg leading-relaxed text-slate-500">
  India's favourite online shopping destination. Millions of products, guaranteed quality.
  <br /> Follow Us On
</p>

<div className="flex gap-2 mt-4">
  {[
    { icon: <FaFacebookF />, link: "https://facebook.com", color: "hover:bg-blue-600" },
   { icon: <FaTwitter />, link: "https://x.com", color: "hover:bg-blue-400" },
    { icon: <FaInstagram />, link: "https://instagram.com", color: "hover:bg-pink-500" },
    { icon: <FaYoutube />, link: "https://youtube.com", color: "hover:bg-red-600" },
  ].map((item, i) => (
    <a
      key={i}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-white text-xl cursor-pointer transition-colors ${item.color}`}
    >
      {item.icon}
    </a>
  ))}
</div>
        </div>

        <div>
          <h4 className="text-slate-200 font-bold text-xl uppercase tracking-widest mb-4">Company</h4>
          {['About Us', 'Careers', 'Press', 'Blog', 'Investors'].map(l => (
            <div key={l} className="text-lg mb-2.5 cursor-pointer hover:text-white transition-colors">{l}</div>
          ))}
        </div>

        <div>
          <h4 className="text-slate-200 font-bold text-xl uppercase tracking-widest mb-4">Sell With Us</h4>
          {['Sell on ShopInn', 'Affiliate Program', 'Advertise', 'ShopInn Business', 'ShopInn Prime'].map(l => (
            <div key={l} className="text-lg mb-2.5 cursor-pointer hover:text-white transition-colors">{l}</div>
          ))}
        </div>

        <div>
          <h4 className="text-slate-200 font-bold text-xl uppercase tracking-widest mb-4">Help</h4>
          {['Your Account', 'Track Orders', 'Returns', 'Customer Service', 'Help Center'].map(l => (
            <Link key={l} to="/" className="block text-lg mb-2.5 hover:text-white transition-colors">{l}</Link>
          ))}
        </div>
      </div>

     

      <div className="border-t border-slate-800 py-4 text-center text-2xl text-slate-600">
        © {new Date().getFullYear()} ShopInn Technologies Pvt. Ltd. · Privacy Policy · Terms of Use
      </div>
    </footer>
  );
}
