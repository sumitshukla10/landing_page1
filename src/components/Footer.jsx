import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';
import { ADMIN_INFO, NAV_LINKS } from '../utils/constants';

const Footer = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { icon: FaLinkedin, href: ADMIN_INFO.linkedin, label: 'LinkedIn' },
    { icon: FaInstagram, href: ADMIN_INFO.instagram, label: 'Instagram' },
    { icon: FaYoutube, href: ADMIN_INFO.youtube, label: 'YouTube' }
  ];

  const contactInfo = [
    { icon: HiMail, value: ADMIN_INFO.email, href: `mailto:${ADMIN_INFO.email}` },
    { icon: HiPhone, value: `+1 (${ADMIN_INFO.phone.slice(0,3)}) ${ADMIN_INFO.phone.slice(3,6)}-${ADMIN_INFO.phone.slice(6)}`, href: `tel:+1${ADMIN_INFO.phone}` },
    { icon: HiLocationMarker, value: ADMIN_INFO.location, href: '#' }
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-xl sm:text-2xl font-bold text-primary-400 mb-4"
            >
              {ADMIN_INFO.name}
            </motion.h3>
            <p className="text-sm sm:text-base text-gray-400 mb-6 leading-relaxed">
              Empowering professionals through expert soft skills training and coaching programs.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-base sm:text-lg font-semibold mb-4 lg:mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link, index) => (
                <motion.li key={index}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    whileHover={{ x: 5 }}
                    className="text-sm sm:text-base text-gray-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.label}
                  </motion.button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="sm:col-span-2"
          >
            <h4 className="text-base sm:text-lg font-semibold mb-4 lg:mb-6">Contact Information</h4>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  whileHover={{ x: 5 }}
                  className="flex items-center text-sm sm:text-base text-gray-400 hover:text-primary-400 transition-colors duration-200"
                >
                  <info.icon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                  <span>{info.value}</span>
                </motion.a>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 lg:mt-8 p-3 sm:p-4 bg-gray-800 rounded-lg"
            >
              <p className="text-sm text-gray-400">
                <strong className="text-primary-400">Available Hours:</strong><br />
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 2:00 PM
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-gray-800 mt-8 lg:mt-12 pt-6 lg:pt-8 text-center"
        >
          <p className="text-xs sm:text-sm text-gray-400">
            © 2025 {ADMIN_INFO.name}. All rights reserved. | Transforming careers through effective communication.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;