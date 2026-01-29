import { useState } from 'react'
import { Shield, Users, Bot, MessageCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import GetSupportModal from '../components/GetSupportModal'

export default function Home() {
  const { t, language } = useLanguage()
  const navigate = useNavigate()
  const [wellnessInput, setWellnessInput] = useState('')
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false)

  const handleCreatePlan = () => {
    if (wellnessInput.trim()) {
      alert(language === 'EN' 
        ? `Wellness plan created for: "${wellnessInput}"`
        : `ကောင်းမွန်သော ဘဝ စီမံကိန်း ဖန်တီးထားသည်: "${wellnessInput}"`)
      setWellnessInput('')
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-retro-grey to-white py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-retro-black mb-6 leading-tight">
            {t('heroTitle')}
          </h1>
          <p className="text-lg md:text-xl text-retro-grey mb-8 max-w-2xl mx-auto">
            {t('heroSubtext')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/find-clinic')}
              className="bg-retro-red text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg"
            >
              {t('findClinicBtn')}
            </button>
            <button 
              onClick={() => setIsSupportModalOpen(true)}
              className="bg-retro-grey text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-600 transition-colors shadow-lg"
            >
              {t('chatNowBtn')}
            </button>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: 100% Confidential */}
            <div className="bg-white border-2 border-retro-grey rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <Shield className="w-16 h-16 text-retro-red" />
              </div>
              <h3 className="text-2xl font-bold text-retro-black mb-4 text-center">{t('confidential')}</h3>
              <p className="text-retro-grey text-center">
                {t('confidentialDesc')}
              </p>
            </div>

            {/* Card 2: Warm Community */}
            <div className="bg-white border-2 border-retro-grey rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <Users className="w-16 h-16 text-retro-red" />
              </div>
              <h3 className="text-2xl font-bold text-retro-black mb-4 text-center">{t('community')}</h3>
              <p className="text-retro-grey text-center">
                {t('communityDesc')}
              </p>
            </div>

            {/* Card 3: 24/7 AI Support */}
            <div className="bg-white border-2 border-retro-grey rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <Bot className="w-16 h-16 text-retro-red" />
              </div>
              <h3 className="text-2xl font-bold text-retro-black mb-4 text-center">{t('aiSupport')}</h3>
              <p className="text-retro-grey text-center">
                {t('aiSupportDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Wellness Planner */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-retro-black mb-6 text-center">
            {t('wellnessPlanner')}
          </h2>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <label htmlFor="wellness-input" className="block text-retro-grey mb-3 font-medium">
              {t('howAreYouFeeling')}
            </label>
            <textarea
              id="wellness-input"
              value={wellnessInput}
              onChange={(e) => setWellnessInput(e.target.value)}
              placeholder={t('wellnessPlaceholder')}
              className="w-full px-4 py-3 border-2 border-retro-grey rounded-lg focus:outline-none focus:border-retro-red resize-none"
              rows="4"
            />
            <button
              onClick={handleCreatePlan}
              className="mt-4 w-full bg-retro-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-md"
            >
              {t('createPlan')}
            </button>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsSupportModalOpen(true)}
        className="fixed bottom-6 right-6 bg-retro-red text-white rounded-full p-4 shadow-2xl hover:bg-red-700 transition-colors z-50 flex items-center space-x-2"
        aria-label={t('getSupport')}
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline font-semibold">{t('getSupport')}</span>
      </button>

      <GetSupportModal isOpen={isSupportModalOpen} onClose={() => setIsSupportModalOpen(false)} />
    </>
  )
}
