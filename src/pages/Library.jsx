import { useState } from 'react'
import { Search, BookOpen, Heart, Brain, Apple, Dumbbell, Shield, MessageCircle } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import GetSupportModal from '../components/GetSupportModal'

const mockResources = [
  {
    id: 1,
    title: 'Understanding Mental Wellness',
    category: 'mentalWellness',
    description: 'A comprehensive guide to maintaining good mental health and recognizing when to seek help.',
    readTime: '5 min read',
    icon: Brain
  },
  {
    id: 2,
    title: 'Daily Exercise Routine',
    category: 'exercise',
    description: 'Simple exercises you can do at home to improve your physical health and energy levels.',
    readTime: '7 min read',
    icon: Dumbbell
  },
  {
    id: 3,
    title: 'Nutrition Basics for Health',
    category: 'nutrition',
    description: 'Learn about essential nutrients and how to create a balanced diet for optimal health.',
    readTime: '6 min read',
    icon: Apple
  },
  {
    id: 4,
    title: 'Preventing Common Illnesses',
    category: 'prevention',
    description: 'Practical tips and strategies to prevent common health issues and maintain wellness.',
    readTime: '4 min read',
    icon: Shield
  },
  {
    id: 5,
    title: 'Heart Health Guide',
    category: 'physicalHealth',
    description: 'Everything you need to know about maintaining a healthy heart and cardiovascular system.',
    readTime: '8 min read',
    icon: Heart
  },
  {
    id: 6,
    title: 'Stress Management Techniques',
    category: 'mentalWellness',
    description: 'Effective methods to manage stress and anxiety in your daily life.',
    readTime: '5 min read',
    icon: Brain
  },
  {
    id: 7,
    title: 'Building Healthy Habits',
    category: 'physicalHealth',
    description: 'How to establish and maintain healthy lifestyle habits for long-term wellness.',
    readTime: '6 min read',
    icon: Heart
  },
  {
    id: 8,
    title: 'Mindful Eating Practices',
    category: 'nutrition',
    description: 'Learn how to practice mindful eating for better digestion and overall health.',
    readTime: '4 min read',
    icon: Apple
  },
  {
    id: 9,
    title: 'Home Workout Plans',
    category: 'exercise',
    description: 'Complete workout plans you can follow at home without any equipment.',
    readTime: '10 min read',
    icon: Dumbbell
  }
]

export default function Library() {
  const { t, language } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false)
  
  const categories = [
    { value: 'all', label: t('allCategories'), icon: BookOpen },
    { value: 'mentalWellness', label: t('mentalWellness'), icon: Brain },
    { value: 'physicalHealth', label: t('physicalHealth'), icon: Heart },
    { value: 'nutrition', label: t('nutrition'), icon: Apple },
    { value: 'exercise', label: t('exercise'), icon: Dumbbell },
    { value: 'prevention', label: t('prevention'), icon: Shield }
  ]
  
  const filteredResources = mockResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    return matchesSearch && matchesCategory
  })
  
  const handleViewArticle = (resource) => {
    alert(language === 'EN'
      ? `Opening article: ${resource.title}`
      : `ဆောင်းပါးကို ဖွင့်နေသည်: ${resource.title}`)
  }
  
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-retro-grey to-white py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl md:text-5xl font-bold text-retro-black mb-4 text-center">
              {t('libraryTitle')}
            </h1>
            <p className="text-lg text-retro-grey text-center mb-8">
              {t('librarySubtitle')}
            </p>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-retro-grey w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchResources')}
                  className="w-full pl-12 pr-4 py-4 border-2 border-retro-grey rounded-lg focus:outline-none focus:border-retro-red text-lg"
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Categories Filter */}
        <section className="py-8 px-4 bg-white border-b border-retro-grey">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-xl font-bold text-retro-black mb-4">{t('categories')}</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map(category => {
                const Icon = category.icon
                return (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                      selectedCategory === category.value
                        ? 'bg-retro-red text-white'
                        : 'bg-white border-2 border-retro-grey text-retro-black hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{category.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
        
        {/* Resources Grid */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            {filteredResources.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-retro-grey text-xl">{t('noResults')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map(resource => {
                  const Icon = resource.icon
                  return (
                    <div
                      key={resource.id}
                      className="bg-white border-2 border-retro-grey rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="bg-retro-red bg-opacity-10 p-3 rounded-lg">
                          <Icon className="w-6 h-6 text-retro-red" />
                        </div>
                        <span className="text-sm text-retro-grey">{resource.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-retro-black mb-3">{resource.title}</h3>
                      <p className="text-retro-grey mb-4 line-clamp-3">{resource.description}</p>
                      
                      <button
                        onClick={() => handleViewArticle(resource)}
                        className="w-full bg-retro-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                      >
                        {t('viewArticle')}
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      </div>
      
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
