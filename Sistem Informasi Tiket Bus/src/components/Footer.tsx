import { Bus, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Bus className="w-8 h-8 text-indigo-400" />
              <h3 className="text-xl">Info Bus</h3>
            </div>
            <p className="text-gray-400">
              Platform informasi jadwal dan harga tiket bus untuk memudahkan perjalanan Anda ke seluruh Indonesia.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl mb-4">Kontak</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-400" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-400" />
                <span>budigirls@infobus.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-indigo-400" />
                <span>Bandung, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div>
            <h3 className="text-xl mb-4">Informasi</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Bantuan
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Info Bus. Semua hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
