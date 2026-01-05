import React, { useState } from 'react'
import { Github, Mail, MessageCircle, BookOpen, X, Copy, Check } from 'lucide-react'

const SocialLinks = () => {
  const [showWeChatModal, setShowWeChatModal] = useState(false)
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState('')

  const socials = [
    { 
      icon: MessageCircle, 
      name: '微信', 
      type: 'modal'
    },
    { 
      icon: BookOpen, 
      name: '小红书', 
      url: 'https://xhslink.com/m/3MFWG06Rocn',
      type: 'link'
    },
    { 
      icon: Mail, 
      name: '邮箱', 
      type: 'email-modal'
    },
    { 
      icon: Github, 
      name: 'GitHub', 
      url: 'https://github.com/yourusername',
      type: 'link'
    }
  ]

  const handleSocialClick = (social) => {
    if (social.type === 'modal') {
      setShowWeChatModal(true)
    } else if (social.type === 'email-modal') {
      setShowEmailModal(true)
    } else if (social.url) {
      window.open(social.url, '_blank', 'noopener,noreferrer')
    }
  }

  const copyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(email)
      setTimeout(() => setCopiedEmail(''), 2000)
    } catch (err) {
      console.error('Failed to copy email: ', err)
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-12 sm:mb-16 text-center text-text-primary">
          联系我
        </h2>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-4xl mx-auto">
          {socials.map((social, index) => {
            const Icon = social.icon
            return (
              <button
                key={index}
                onClick={() => handleSocialClick(social)}
                className="bg-bento-card rounded-xl shadow-soft px-6 sm:px-8 py-4 sm:py-5 font-medium text-base sm:text-lg text-text-primary hover:shadow-soft-lg transition-all flex items-center gap-3 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                <span>{social.name}</span>
              </button>
            )
          })}
        </div>

        {/* 微信模态框 */}
        {showWeChatModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 relative">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-text-primary">添加我的微信</h3>
                  <button
                    onClick={() => setShowWeChatModal(false)}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="text-center">
                  <div className="bg-gray-100 rounded-xl mb-4 w-full h-64 flex justify-center items-center">
                    <img 
                      src="/ewm.jpg" 
                      alt="微信二维码" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-gray-600 text-sm mb-4">扫码添加微信</p>
                  
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-text-primary font-medium">Wechat ID: qyldbs7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default SocialLinks

