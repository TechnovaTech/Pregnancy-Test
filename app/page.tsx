'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TestTube, Stethoscope, ChevronDown, Menu, X, Phone, MapPin, Clock, MessageCircle, Heart, CreditCard } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from './contexts/language-context'
import ChatUI from '@/components/chat-ui'

export default function HomePage() {
  const { language, translations } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const services = [
    {
      icon: TestTube,
      titleKey: 'services.test.title',
      descriptionKey: 'services.test.description'
    },
    {
      icon: Stethoscope,
      titleKey: 'services.ultrasound.title',
      descriptionKey: 'services.ultrasound.description'
    },
    {
      icon: Heart,
      titleKey: 'services.wic.title',
      descriptionKey: 'services.wic.description'
    },
    {
      icon: CreditCard,
      titleKey: 'services.payment.title',
      descriptionKey: 'services.payment.description'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-animated" suppressHydrationWarning={true}>
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 left-10 w-4 h-4 bg-emerald-300/20 rounded-full animate-float-1"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-orange-300/20 rounded-full animate-float-2"></div>
        <div className="absolute top-40 left-1/4 w-3 h-3 bg-emerald-400/30 rounded-full animate-float-3"></div>
        <div className="absolute top-60 right-1/3 w-5 h-5 bg-orange-400/25 rounded-full animate-float-4"></div>
        <div className="absolute bottom-40 left-20 w-4 h-4 bg-emerald-300/20 rounded-full animate-float-5"></div>
        <div className="absolute bottom-60 right-10 w-6 h-6 bg-orange-300/20 rounded-full animate-float-6"></div>
        <div className="absolute bottom-20 left-1/2 w-3 h-3 bg-emerald-400/30 rounded-full animate-float-1"></div>
        <div className="absolute top-1/2 left-10 w-5 h-5 bg-orange-400/25 rounded-full animate-float-2"></div>
        <div className="absolute top-1/3 right-40 w-4 h-4 bg-emerald-300/20 rounded-full animate-float-3"></div>
        <div className="absolute bottom-1/3 left-40 w-6 h-6 bg-orange-300/20 rounded-full animate-float-4"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-100/50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-emerald-600 hover:text-emerald-700 transition-all duration-300 transform hover:scale-105">
              {language === 'es' ? 'PruebaEmbarazoGratisAZ' : 'FreePregnancyTestAZ'}
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="tel:6235550123" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium">
                <Phone className="w-4 h-4" />
                <span>(623) 555-0123</span>
              </a>
              <Link href="/" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium relative group">
                {translations.nav.home}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <button
                onClick={() => setIsChatOpen(true)}
                className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium relative group flex items-center space-x-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <Link href="/blog" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium relative group">
                {translations.nav.blog}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <LanguageDropdown />
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-emerald-600 transition-all duration-300 transform hover:scale-110"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-emerald-100 pt-4 animate-slide-down">
              <div className="flex flex-col space-y-4">
                <a href="tel:6235550123" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium">
                  <Phone className="w-4 h-4" />
                  <span>(623) 555-0123</span>
                </a>
                <Link href="/" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                  {translations.nav.home}
                </Link>
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium flex items-center space-x-2 text-left"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat</span>
                </button>
                <Link href="/blog" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                  {translations.nav.blog}
                </Link>
                <LanguageDropdown />
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-emerald-200/30 rounded-full animate-bounce-slow blur-sm"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-orange-200/30 rounded-full animate-float blur-sm"></div>
          <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-emerald-300/20 rounded-full animate-pulse-slow blur-sm"></div>
          <div className="absolute bottom-20 right-1/3 w-24 h-24 bg-orange-300/20 rounded-full animate-bounce-slow delay-1000 blur-sm"></div>
          <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-emerald-400/25 rounded-full animate-float delay-500 blur-sm"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Image */}
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-orange-400/20 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                <Image
                  src="/pregnant-woman-holding-belly.png"
                  alt="Caring pregnancy support"
                  width={600}
                  height={500}
                  className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-emerald-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                  <TestTube className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>
            
            {/* Right side - Text */}
            <div className="lg:pl-8">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-800 mb-6 transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                <span className="bg-gradient-to-r from-emerald-600 to-orange-600 bg-clip-text text-transparent animate-gradient-text">
                  {translations.hero.headline}
                </span>
              </h1>
              <p className={`text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {translations.hero.subheadline}
              </p>
              
              {/* Hero Points */}
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-all duration-1000 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {translations.hero.points.map((point, index) => {
                  const gradients = [
                    'from-emerald-500 to-emerald-600',
                    'from-orange-500 to-orange-600',
                    'from-emerald-500 to-orange-500',
                    'from-orange-500 to-emerald-500'
                  ]
                  const hoverColors = ['group-hover:text-emerald-600', 'group-hover:text-orange-600', 'group-hover:text-emerald-600', 'group-hover:text-orange-600']
                  return (
                    <div key={index} className="group bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-emerald-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up" style={{animationDelay: `${800 + index * 100}ms`}}>
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 bg-gradient-to-r ${gradients[index]} rounded-full animate-pulse`}></div>
                        <span className={`font-semibold text-gray-800 ${hoverColors[index]} transition-colors`}>{point}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm relative">
        {/* Background Animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 to-orange-50/50 animate-gradient-shift"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
              {translations.services.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up delay-200">
              {translations.services.subtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border-0 shadow-lg bg-gradient-to-br from-white to-emerald-50/30 animate-fade-in-up hover:bg-gradient-to-br hover:from-white hover:to-orange-50/30" style={{animationDelay: `${index * 200}ms`}}>
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-125 transition-all duration-500 animate-pulse-glow">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                    {translations[service.titleKey.split('.')[0]][service.titleKey.split('.')[1]][service.titleKey.split('.')[2]]}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300" dangerouslySetInnerHTML={{
                    __html: translations[service.descriptionKey.split('.')[0]][service.descriptionKey.split('.')[1]][service.descriptionKey.split('.')[2]]
                  }}></p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-orange-900/20 animate-gradient-shift"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Company Info */}
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-bold mb-4 text-emerald-400">
                {translations.footer.companyName}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                {translations.footer.description}
              </p>
            </div>
            
            {/* Quick Links */}
            <div className="animate-fade-in-up delay-200">
              <h4 className="font-bold mb-4 text-orange-400">{translations.footer.quickLinks}</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-gray-300 hover:text-emerald-400 transition-all duration-300 transform hover:translate-x-2">
                  {translations.nav.home}
                </Link>
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="block text-gray-300 hover:text-emerald-400 transition-all duration-300 transform hover:translate-x-2 text-left"
                >
                  Chat
                </button>
                <Link href="/blog" className="block text-gray-300 hover:text-emerald-400 transition-all duration-300 transform hover:translate-x-2">
                  {translations.nav.blog}
                </Link>
              </div>
            </div>

            {/* Contact Info */}
            <div className="animate-fade-in-up delay-400">
              <h4 className="font-bold mb-4 text-orange-400">{translations.footer.contact}</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-sm text-gray-400">{translations.footer.phone}</p>
                    <p>(623) 555-0123</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-sm text-gray-400">{translations.footer.address}</p>
                    <p>Phoenix, AZ 85001</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-sm text-gray-400">{translations.footer.hours}</p>
                    <p>{language === 'es' ? 'Lun-Vie 8AM-5PM' : 'Mon-Fri 8AM-5PM'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 animate-fade-in-up delay-600">
            <p>&copy; 2024 {translations.footer.companyName}. {translations.footer.rights}</p>
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-all duration-300 transform hover:scale-110 animate-pulse-glow"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat UI */}
      {isChatOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="relative">
            <button
              onClick={() => setIsChatOpen(false)}
              className="absolute -top-2 -right-2 w-8 h-8 bg-gray-800 text-white rounded-full flex items-center justify-center z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <ChatUI />
          </div>
        </div>
      )}
    </div>
  )
}

function LanguageDropdown() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white/90 border border-gray-200 rounded-lg hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
      >
        <span className="text-xl">{language === 'en' ? '🇺🇸' : '🇪🇸'}</span>
        <span className="font-medium">{language === 'en' ? 'English' : 'Español'}</span>
        <ChevronDown className="h-4 w-4" />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 min-w-full animate-slide-down">
          <button
            onClick={() => {
              setLanguage('en')
              setIsOpen(false)
            }}
            className="flex items-center space-x-2 px-4 py-2 hover:bg-emerald-50 transition-colors w-full text-left"
          >
            <span className="text-xl">🇺🇸</span>
            <span>English</span>
          </button>
          <button
            onClick={() => {
              setLanguage('es')
              setIsOpen(false)
            }}
            className="flex items-center space-x-2 px-4 py-2 hover:bg-emerald-50 transition-colors w-full text-left"
          >
            <span className="text-xl">🇪🇸</span>
            <span>Español</span>
          </button>
        </div>
      )}
    </div>
  )
}
