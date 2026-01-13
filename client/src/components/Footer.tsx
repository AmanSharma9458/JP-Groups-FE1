import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white border-t-4 border-secondary">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white">Kingsbridge University</h3>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Empowering the next generation of leaders through rigorous academics and a supportive community since 1895.
            </p>
            <div className="flex space-x-4 pt-2">
              <SocialIcon icon={Facebook} />
              <SocialIcon icon={Twitter} />
              <SocialIcon icon={Instagram} />
              <SocialIcon icon={Linkedin} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-secondary font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/academics" className="hover:text-secondary transition-colors">Academic Programs</Link></li>
              <li><Link href="/admissions" className="hover:text-secondary transition-colors">Admissions</Link></li>
              <li><Link href="/faculty" className="hover:text-secondary transition-colors">Faculty Directory</Link></li>
              <li><Link href="/campus-life" className="hover:text-secondary transition-colors">Campus Life</Link></li>
              <li><Link href="/news" className="hover:text-secondary transition-colors">News & Events</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-secondary font-bold mb-6 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-secondary transition-colors">Library</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Student Portal</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Alumni Network</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Career Services</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-secondary font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>123 University Ave<br />Cambridge, MA 02138</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>admissions@kingsbridge.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Kingsbridge University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all duration-300">
      <Icon className="h-4 w-4" />
    </a>
  );
}
