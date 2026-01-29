import { Link } from 'react-router-dom'
import { Phone, Mail, AlertCircle } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  
  return (
    <footer className="bg-retro-black text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-retro-grey hover:text-retro-red transition-colors">{t('home')}</Link></li>
              <li><Link to="/find-clinic" className="text-retro-grey hover:text-retro-red transition-colors">{t('findClinic')}</Link></li>
              <li><Link to="/library" className="text-retro-grey hover:text-retro-red transition-colors">{t('library')}</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t('contactSupport')}</h3>
            <div className="space-y-3">
              <a href="mailto:support@retrohelp.org" className="flex items-center text-retro-grey hover:text-retro-red transition-colors">
                <Mail className="w-5 h-5 mr-2" />
                support@retrohelp.org
              </a>
            </div>
          </div>

          {/* Emergency Box */}
          <div>
            <div className="bg-retro-red rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-3">
                <AlertCircle className="w-6 h-6 mr-2" />
                <h3 className="text-xl font-bold">{t('emergency')}</h3>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  <span className="text-2xl font-bold">199</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  <span className="text-2xl font-bold">192</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-retro-grey pt-6 text-center text-retro-grey">
          <p>&copy; 2024 RetroHelp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
