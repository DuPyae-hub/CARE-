import { useState, useRef, useEffect } from 'react'
import { X, Send, Bot, Phone, AlertCircle } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function GetSupportModal({ isOpen, onClose }) {
  const { t, language } = useLanguage()
  const [messages, setMessages] = useState([
    { id: 1, text: t('supportSubtitle'), sender: 'ai', timestamp: new Date() }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages])
  
  if (!isOpen) return null
  
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return
    
    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        language === 'EN' 
          ? "I understand. How can I help you with that?"
          : "နားလည်ပါတယ်။ ဒါနဲ့ပတ်သက်ပြီး ဘယ်လို ကူညီပေးနိုင်မလဲ?",
        language === 'EN'
          ? "Thank you for sharing. Would you like to talk to a healthcare professional?"
          : "မျှဝေပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။ ကျန်းမာရေး ပညာရှင်တစ်ယောက်နဲ့ စကားပြောလိုပါသလား?",
        language === 'EN'
          ? "I'm here to support you. Is there anything specific you'd like to discuss?"
          : "ကျွန်တော် သင်ကို ထောက်ပံ့ဖို့ ဒီမှာ ရှိနေပါတယ်။ ဆွေးနွေးလိုတဲ့ အရာတစ်ခု ရှိပါသလား?"
      ]
      
      const aiMessage = {
        id: messages.length + 2,
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        sender: 'ai',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }
  
  const handleEmergency = () => {
    window.location.href = 'tel:199'
  }
  
  const handleScheduleCall = () => {
    alert(language === 'EN' 
      ? 'Call scheduling feature coming soon!'
      : 'ခေါ်ဆိုမှု စီစဉ်ခြင်း အင်္ဂါရပ်ကို မကြာမီ ရရှိပါမည်!')
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl h-[600px] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-retro-red text-white p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot className="w-6 h-6" />
            <h2 className="text-xl font-bold">{t('supportTitle')}</h2>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-red-700 rounded-full p-1 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Quick Actions */}
        <div className="p-4 border-b border-retro-grey flex flex-wrap gap-2">
          <button
            onClick={handleScheduleCall}
            className="px-4 py-2 bg-retro-grey text-white rounded-lg hover:bg-gray-600 transition-colors text-sm flex items-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>{t('scheduleCall')}</span>
          </button>
          <button
            onClick={handleEmergency}
            className="px-4 py-2 bg-retro-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm flex items-center space-x-2"
          >
            <AlertCircle className="w-4 h-4" />
            <span>{t('emergencyHelp')}</span>
          </button>
        </div>
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-retro-red text-white'
                    : 'bg-white border-2 border-retro-grey text-retro-black'
                }`}
              >
                {message.sender === 'ai' && (
                  <div className="flex items-center mb-1">
                    <Bot className="w-4 h-4 mr-2" />
                    <span className="text-xs font-semibold">AI Assistant</span>
                  </div>
                )}
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border-2 border-retro-grey rounded-lg p-3">
                <p className="text-sm text-retro-grey">{t('aiTyping')}</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input */}
        <div className="p-4 border-t border-retro-grey bg-white rounded-b-lg">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={t('typeMessage')}
              className="flex-1 px-4 py-2 border-2 border-retro-grey rounded-lg focus:outline-none focus:border-retro-red"
            />
            <button
              onClick={handleSendMessage}
              className="bg-retro-red text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
