import { motion } from 'framer-motion'
import { 
  HiMail, 
  HiPhone, 
  HiLocationMarker, 
  HiGlobe, 
  HiChevronUp
} from 'react-icons/hi'
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  const footerLinks = {
    "Vehicles": ["Nexa S", "Nexa X", "Nexa 3", "Future Models"],
    "Energy": ["Solar Roof", "Powerwall", "Solar Panels", "Commercial"],
    "Charging": ["Supercharger", "Destination", "Home Charging", "Find Charger"],
    "Discover": ["Demo Drive", "Insurance", "Financing", "Support"],
    "Company": ["About", "Careers", "Investor Relations", "Press"]
  }

  return (
    <footer className="bg-black pt-16 pb-8">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <span className="text-3xl font-bold">
                <span className="text-white">NEXA</span>
                <span className="text-nexa-accent">DRIVE</span>
              </span>
              <p className="text-gray-400 mt-4 max-w-md">
                Accelerating the world's transition to sustainable energy with electric vehicles and clean energy solutions.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <HiLocationMarker className="w-5 h-5 text-nexa-accent" />
                <span className="text-gray-400">India Karnataka</span>
              </div>
              <div className="flex items-center gap-3">
                <HiPhone className="w-5 h-5 text-nexa-accent" />
                <span className="text-gray-400">9110447935</span>
              </div>
              <div className="flex items-center gap-3">
                <HiMail className="w-5 h-5 text-nexa-accent" />
                <span className="text-gray-400">harish@nexadrive.com</span>
              </div>
            </div>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-bold text-lg mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} NexaDrive. Harish Achar 
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/" className="text-gray-400 hover:text-white transition-colors">
              <FaFacebook className="w-6 h-6" />
            </a>
            <a href="https://twitter.com/" className="text-gray-400 hover:text-white transition-colors">
              <FaTwitter className="w-6 h-6" />
            </a>
            <a href="https://www.instagram.com/_harishachar_/" className="text-gray-400 hover:text-white transition-colors">
              <FaInstagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaYoutube className="w-6 h-6" />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Privacy & Legal
            </a>
            <a href="https://www.instagram.com/_harishachar_/" className="text-gray-400 hover:text-white transition-colors">
              Contact
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Careers
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Get Newsletter
            </a>
          </div>
        </div>

        {/* Scroll to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-nexa-accent p-3 rounded-full shadow-lg hover:bg-red-700 transition-all z-40"
          aria-label="Scroll to top"
        >
          <HiChevronUp className="w-6 h-6" />
        </button>
      </div>
    </footer>
  )
}

export default Footer