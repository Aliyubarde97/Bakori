// src/components/Footer.js
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faYoutube, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import logo from '../../assets/logo.jpeg'

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Projects', href: '#projects' },
    { name: 'News', href: '#news' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const socialLinks = [
    { icon: faFacebookF, href: 'https://facebook.com/yourgov', label: 'Facebook' },
    { icon: faTwitter, href: 'https://twitter.com/yourgov', label: 'Twitter' },
    { icon: faYoutube, href: 'https://youtube.com/yourgov', label: 'YouTube' },
    { icon: faLinkedinIn, href: 'https://linkedin.com/company/yourgov', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gradient-to-r from-green-500 to-green-700 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-left">

        {/* Column 1: Government Logo & Mission */}
        <div className="flex flex-col items-center md:items-start">
          {/* Ensure your logo path points to a version that looks good on green */}
          <img src={logo} alt="Government Logo" className="h-14 mb-4" />
          <p className="text-sm leading-relaxed max-w-xs text-green-100">
            Dedicated to serving the public, fostering growth, and ensuring the well-being of our community.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-green-200 transition-colors duration-200 text-base text-green-100">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Information */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-center justify-center md:justify-start text-green-100">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-3 text-white" />
              <address className="not-italic text-base">Bakori Local Government
Near Bakori police station along Funtua Road, 
Bakori, Katsina State
</address>
            </li>
            <li className="flex items-center justify-center md:justify-start text-green-100">
              <FontAwesomeIcon icon={faPhone} className="mr-3 text-white" />
              <a href="tel:+11234567890" className="hover:text-green-200 transition-colors duration-200 text-base">(123) 456-7890</a>
            </li>
            <li className="flex items-center justify-center md:justify-start text-green-100">
              <FontAwesomeIcon icon={faEnvelope} className="mr-3 text-white" />
              <a href="mailto:info@yourgov.gov" className="hover:text-green-200 transition-colors duration-200 text-base">info@yourgov.gov</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Follow Us & Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-6 mb-8">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-2xl text-white hover:text-green-200 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={link.icon} />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Footer Section: Legal Links & Copyright */}
      <div className="border-t border-green-600 mt-12 pt-8 text-sm text-green-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p>&copy; {currentYear} Your Government. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;