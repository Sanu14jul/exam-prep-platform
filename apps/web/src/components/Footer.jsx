import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="font-bold text-xl text-foreground">ExamEase India</span>
            </div>
            <p className="text-sm leading-relaxed">
              Your trusted partner for competitive exam preparation. Professional image resizing and comprehensive current affairs coverage.
            </p>
          </div>
          
          <div>
            <span className="font-semibold text-foreground block mb-4">Quick Links</span>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors duration-200">Home</Link></li>
              <li><Link to="/features" className="hover:text-primary transition-colors duration-200">Features</Link></li>
              <li><Link to="/pricing" className="hover:text-primary transition-colors duration-200">Pricing</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors duration-200">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors duration-200">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <span className="font-semibold text-foreground block mb-4">Resources</span>
            <ul className="space-y-2 text-sm">
              <li><Link to="/image-resizer" className="hover:text-primary transition-colors duration-200">Image Resizer</Link></li>
              <li><Link to="/magazines" className="hover:text-primary transition-colors duration-200">Magazines</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors duration-200">Dashboard</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors duration-200">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors duration-200">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div>
            <span className="font-semibold text-foreground block mb-4">Contact Us</span>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>support@exameaseindia.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>New Delhi, India</span>
              </li>
            </ul>
            
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 ExamEase India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;