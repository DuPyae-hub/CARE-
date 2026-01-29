import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { Search, Phone, MapPin, Star, Clock, Filter, MessageCircle, Navigation } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import GetSupportModal from '../components/GetSupportModal'
import L from 'leaflet'

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Custom icon for art centers
const artCenterIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

// Custom icon for user location
const userLocationIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

// Component to update map view when user location changes
function MapUpdater({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center, zoom, map])
  return null
}

const mockArtCenters = [
  {
    id: 1,
    name: 'Yangon Art Therapy Center',
    type: 'artCenter',
    address: 'Bogyoke Aung San Road, Yangon',
    lat: 16.8661,
    lng: 96.1951,
    distance: '2.5 km',
    rating: 4.5,
    phone: '+95 1 123 456',
    open24h: true,
    image: '🎨',
    description: 'Art therapy center specializing in retro disease support through creative expression'
  },
  {
    id: 2,
    name: 'Retro Disease Support Group',
    type: 'supportGroup',
    address: 'Insein Road, Yangon',
    lat: 16.9000,
    lng: 96.1200,
    distance: '5.0 km',
    rating: 4.8,
    phone: '+95 1 234 567',
    open24h: false,
    image: '🤝',
    description: 'Community support group for individuals and families affected by retro disease'
  },
  {
    id: 3,
    name: 'Creative Wellness Center',
    type: 'therapyCenter',
    address: 'Pyay Road, Yangon',
    lat: 16.8500,
    lng: 96.1800,
    distance: '3.2 km',
    rating: 4.7,
    phone: '+95 1 345 678',
    open24h: true,
    image: '🖼️',
    description: 'Therapy center offering art-based interventions for retro disease management'
  },
  {
    id: 4,
    name: 'Retro Disease Resource Hub',
    type: 'resourceCenter',
    address: 'Kandawgyi Road, Yangon',
    lat: 16.8200,
    lng: 96.1600,
    distance: '4.1 km',
    rating: 4.6,
    phone: '+95 1 456 789',
    open24h: false,
    image: '📚',
    description: 'Comprehensive resource center with information and support for retro disease'
  },
  {
    id: 5,
    name: 'Community Art Space',
    type: 'communityCenter',
    address: 'Bahan Township, Yangon',
    lat: 16.8300,
    lng: 96.1400,
    distance: '6.5 km',
    rating: 4.4,
    phone: '+95 1 567 890',
    open24h: false,
    image: '🏛️',
    description: 'Community center providing art programs and support for retro disease community'
  },
  {
    id: 6,
    name: 'Healing Arts Studio',
    type: 'artCenter',
    address: 'Hlaing Township, Yangon',
    lat: 16.8700,
    lng: 96.1100,
    distance: '7.8 km',
    rating: 4.3,
    phone: '+95 1 678 901',
    open24h: true,
    image: '🎭',
    description: 'Art studio offering therapeutic programs for retro disease patients and families'
  }
]

export default function FindClinic() {
  const { t, language } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false)
  const [userLocation, setUserLocation] = useState(null)
  const [isTracking, setIsTracking] = useState(false)
  const [mapCenter, setMapCenter] = useState([16.8661, 96.1951]) // Default to Yangon
  const [mapZoom, setMapZoom] = useState(12)
  
  const types = [
    { value: 'all', label: t('allSpecialties') },
    { value: 'artCenter', label: t('artCenter') },
    { value: 'therapyCenter', label: t('therapyCenter') },
    { value: 'supportGroup', label: t('supportGroup') },
    { value: 'resourceCenter', label: t('resourceCenter') },
    { value: 'communityCenter', label: t('communityCenter') }
  ]
  
  const filteredCenters = mockArtCenters.filter(center => {
    const matchesSearch = center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         center.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || center.type === selectedType
    return matchesSearch && matchesType
  })
  
  // Get user's current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setIsTracking(true)
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserLocation([latitude, longitude])
          setMapCenter([latitude, longitude])
          setMapZoom(14)
          setIsTracking(false)
        },
        (error) => {
          console.error('Error getting location:', error)
          setIsTracking(false)
          alert(language === 'EN' 
            ? 'Unable to get your location. Please enable location services.'
            : 'သင့်တည်နေရာကို ရယူ၍ မရပါ။ ကျေးဇူးပြု၍ တည်နေရာ ဝန်ဆောင်မှုများကို ဖွင့်ပါ။')
        }
      )
    } else {
      alert(language === 'EN'
        ? 'Geolocation is not supported by your browser.'
        : 'သင့်ဘရောက်ဆာက တည်နေရာ ရှာဖွေမှုကို မပံ့ပိုးပါ။')
    }
  }
  
  // Real-time location tracking
  useEffect(() => {
    let watchId = null
    if (isTracking && navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserLocation([latitude, longitude])
          setMapCenter([latitude, longitude])
        },
        (error) => {
          console.error('Error tracking location:', error)
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      )
    }
    
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId)
      }
    }
  }, [isTracking])
  
  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`
  }
  
  const handleDirections = (lat, lng) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank')
  }
  
  const handleCenterClick = (center) => {
    setMapCenter([center.lat, center.lng])
    setMapZoom(15)
  }
  
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-retro-grey to-white py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl md:text-5xl font-bold text-retro-black mb-4 text-center">
              {t('findClinicTitle')}
            </h1>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto mt-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-retro-grey w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-12 pr-4 py-4 border-2 border-retro-grey rounded-lg focus:outline-none focus:border-retro-red text-lg"
                />
              </div>
            </div>
            
            {/* Filter and Location Tracking */}
            <div className="max-w-3xl mx-auto mt-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Filter className="w-5 h-5 text-retro-grey" />
                    <span className="text-retro-grey font-medium">{t('filterBySpecialty')}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {types.map(type => (
                      <button
                        key={type.value}
                        onClick={() => setSelectedType(type.value)}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          selectedType === type.value
                            ? 'bg-retro-red text-white'
                            : 'bg-white border-2 border-retro-grey text-retro-black hover:bg-gray-100'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={getCurrentLocation}
                    disabled={isTracking}
                    className="px-4 py-2 bg-retro-red text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
                  >
                    <Navigation className="w-5 h-5" />
                    <span>{t('trackLocation')}</span>
                  </button>
                  {userLocation && (
                    <span className="text-sm text-retro-grey text-center">
                      {t('myLocation')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Map Section */}
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="bg-white border-2 border-retro-grey rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="h-[500px] w-full relative">
                <MapContainer
                  center={mapCenter}
                  zoom={mapZoom}
                  style={{ height: '100%', width: '100%' }}
                  scrollWheelZoom={true}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <MapUpdater center={mapCenter} zoom={mapZoom} />
                  
                  {/* User Location Marker */}
                  {userLocation && (
                    <Marker position={userLocation} icon={userLocationIcon}>
                      <Popup>
                        <strong>{t('myLocation')}</strong>
                      </Popup>
                    </Marker>
                  )}
                  
                  {/* Art Center Markers */}
                  {filteredCenters.map(center => (
                    <Marker
                      key={center.id}
                      position={[center.lat, center.lng]}
                      icon={artCenterIcon}
                      eventHandlers={{
                        click: () => handleCenterClick(center)
                      }}
                    >
                      <Popup>
                        <div className="p-2">
                          <h3 className="font-bold text-lg mb-1">{center.name}</h3>
                          <p className="text-sm text-retro-grey mb-2">{center.description}</p>
                          <p className="text-sm mb-2">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            {center.address}
                          </p>
                          <div className="flex items-center space-x-1 mb-2">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm">{center.rating}</span>
                          </div>
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => handleCall(center.phone)}
                              className="px-3 py-1 bg-retro-red text-white text-sm rounded hover:bg-red-700"
                            >
                              {t('call')}
                            </button>
                            <button
                              onClick={() => handleDirections(center.lat, center.lng)}
                              className="px-3 py-1 bg-retro-grey text-white text-sm rounded hover:bg-gray-600"
                            >
                              {t('directions')}
                            </button>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>
        </section>
        
        {/* Art Center Listings */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            {filteredCenters.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-retro-grey text-xl">{t('noResults')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCenters.map(center => (
                  <div
                    key={center.id}
                    className="bg-white border-2 border-retro-grey rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => handleCenterClick(center)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{center.image}</div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold">{center.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-retro-black mb-2">{center.name}</h3>
                    <p className="text-sm text-retro-grey mb-3">{center.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-start space-x-2 text-retro-grey">
                        <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{center.address}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-retro-grey">
                        <span className="text-sm">{t('distance')}: {center.distance}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-retro-grey" />
                        <span className={`text-sm ${center.open24h ? 'text-green-600' : 'text-retro-grey'}`}>
                          {center.open24h ? t('open24h') : t('closed')}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-2 mt-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCall(center.phone)
                        }}
                        className="flex-1 bg-retro-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Phone className="w-4 h-4" />
                        <span>{t('call')}</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDirections(center.lat, center.lng)
                        }}
                        className="flex-1 bg-retro-grey text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2"
                      >
                        <MapPin className="w-4 h-4" />
                        <span>{t('directions')}</span>
                      </button>
                    </div>
                  </div>
                ))}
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
