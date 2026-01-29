import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { User, LogOut, Settings, LogIn, UserPlus } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function Header() {
  const { language, toggleLanguage, t } = useLanguage()
  const location = useLocation()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef(null)
  
  const isActive = (path) => location.pathname === path
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])
  
  // Mock user state - in real app, this would come from auth context
  const [isLoggedIn] = useState(false) // Set to true to see logged-in state
  
  return (
    <header className="bg-retro-black text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold hover:text-retro-red transition-colors">
            RetroHelp
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`hover:text-retro-red transition-colors ${isActive('/') ? 'text-retro-red' : ''}`}
            >
              {t('home')}
            </Link>
            <Link 
              to="/find-clinic" 
              className={`hover:text-retro-red transition-colors ${isActive('/find-clinic') ? 'text-retro-red' : ''}`}
            >
              {t('findClinic')}
            </Link>
            <Link 
              to="/library" 
              className={`hover:text-retro-red transition-colors ${isActive('/library') ? 'text-retro-red' : ''}`}
            >
              {t('library')}
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 bg-retro-grey hover:bg-retro-red transition-colors rounded-md text-sm font-medium"
            >
              {language === 'EN' ? 'EN/Myanmar' : 'Myanmar/EN'}
            </button>
            
            {/* Profile Icon with Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="p-2 rounded-full hover:bg-retro-grey transition-colors flex items-center justify-center"
                aria-label={t('profile')}
              >
                <User className="w-6 h-6" />
              </button>
              
              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-retro-grey rounded-lg shadow-xl z-50">
                  {isLoggedIn ? (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center space-x-2 px-4 py-3 text-retro-black hover:bg-gray-100 transition-colors border-b border-retro-grey"
                      >
                        <User className="w-5 h-5" />
                        <span>{t('myProfile')}</span>
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center space-x-2 px-4 py-3 text-retro-black hover:bg-gray-100 transition-colors border-b border-retro-grey"
                      >
                        <Settings className="w-5 h-5" />
                        <span>{t('settings')}</span>
                      </Link>
                      <button
                        onClick={() => {
                          setIsProfileOpen(false)
                          alert(language === 'EN' ? 'Logged out successfully' : 'အောင်မြင်စွာ ထွက်လိုက်ပါပြီ')
                        }}
                        className="w-full flex items-center space-x-2 px-4 py-3 text-retro-red hover:bg-gray-100 transition-colors"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>{t('logout')}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center space-x-2 px-4 py-3 text-retro-black hover:bg-gray-100 transition-colors border-b border-retro-grey"
                      >
                        <LogIn className="w-5 h-5" />
                        <span>{t('login')}</span>
                      </Link>
                      <Link
                        to="/signup"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center space-x-2 px-4 py-3 text-retro-black hover:bg-gray-100 transition-colors"
                      >
                        <UserPlus className="w-5 h-5" />
                        <span>{t('signUp')}</span>
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Mobile Navigation */}
        <nav className="md:hidden mt-4 flex flex-wrap gap-3 items-center">
          <Link 
            to="/" 
            className={`text-sm hover:text-retro-red transition-colors ${isActive('/') ? 'text-retro-red' : ''}`}
          >
            {t('home')}
          </Link>
          <Link 
            to="/find-clinic" 
            className={`text-sm hover:text-retro-red transition-colors ${isActive('/find-clinic') ? 'text-retro-red' : ''}`}
          >
            {t('findClinic')}
          </Link>
          <Link 
            to="/library" 
            className={`text-sm hover:text-retro-red transition-colors ${isActive('/library') ? 'text-retro-red' : ''}`}
          >
            {t('library')}
          </Link>
        </nav>
      </div>
    </header>
  )
}
