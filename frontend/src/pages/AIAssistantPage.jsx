import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Sparkles, Shield, MessageSquare, Loader2, Send } from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import Badge from '@components/ui/Badge'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '@context/LanguageContext'
import api from '@services/api'
import ReactMarkdown from 'react-markdown'

function AIAssistantPage() {
  const { t } = useTranslation(['common', 'aiAssistant'])
  const { language } = useLanguage()

  const [messages, setMessages] = useState([
    {
      role: 'model',
      text: t('aiAssistant:welcomeMsg', "Namaste! I'm your Voice of Rights AI Assistant. I can help you understand your legal rights, find government schemes you're eligible for, and provide emergency helpline numbers — in your preferred language.")
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [loading, setLoading] = useState(false)
  
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const handleSend = async (e) => {
    if (e) e.preventDefault()
    if (!inputMessage.trim() || loading) return

    const userText = inputMessage.trim()
    setInputMessage('')
    setMessages(prev => [...prev, { role: 'user', text: userText }])
    setLoading(true)

    try {
      const history = messages.filter(m => m.text).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }))

      const response = await api.post('/chat', {
        message: userText,
        history,
        language: language || 'en'
      })

      const reply = response.data?.reply || response.data?.data?.reply || "I'm sorry, I couldn't generate a response."
      setMessages(prev => [...prev, { role: 'model', text: reply }])
    } catch (error) {
      console.error('Chat API Error:', error)
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: 'Sorry, I encountered an error. Please try again.',
        isError: true 
      }])
    } finally {
      setLoading(false)
      // Return focus to input after sending
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="relative py-12 bg-gradient-to-b from-green-950/20 to-transparent border-b border-white/5 shrink-0">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-96
                          rounded-full bg-emerald-700/10 blur-3xl" />
        </div>
        <PageContainer size="xl" spacing="none">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center justify-center w-14 h-14
                            rounded-2xl bg-emerald-500/15 border border-emerald-500/25
                            mb-4 mx-auto">
              <Bot size={26} className="text-emerald-400" />
            </div>
            <h1 className="section-title mb-2">{t('aiAssistant:title', 'AI Assistant')}</h1>
            <p className="section-subtitle mx-auto max-w-xl text-sm">
              {t('aiAssistant:subtitle', 'Ask me anything about your rights, schemes, or eligibility — in any Indian language.')}
            </p>
          </motion.div>
        </PageContainer>
      </div>

      <PageContainer size="lg" spacing="md" className="flex-1 flex flex-col h-full overflow-hidden py-6">
        <motion.div
          className="glass-card flex-1 flex flex-col overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          style={{ maxHeight: 'calc(100vh - 300px)' }}
        >
          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/20
                                    flex items-center justify-center shrink-0 mt-1">
                      <Bot size={16} className="text-emerald-400" />
                    </div>
                  )}
                  
                  <div className={`${msg.role === 'user' 
                    ? 'bg-purple-500/20 border border-purple-500/25 rounded-2xl rounded-tr-none' 
                    : 'bg-white/5 border border-white/10 rounded-2xl rounded-tl-none'} 
                    p-4 max-w-[85%] prose prose-invert prose-sm prose-p:leading-relaxed prose-a:text-emerald-400`}
                  >
                    {msg.role === 'user' ? (
                      <p className="text-sm text-purple-100 m-0 whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className={`text-sm ${msg.isError ? 'text-red-300' : 'text-neutral-200'}`}>
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/20
                                    flex items-center justify-center shrink-0 mt-1">
                      <MessageSquare size={15} className="text-purple-400" />
                    </div>
                  )}
                </motion.div>
              ))}
              
              {/* Typing indicator */}
              {loading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/20
                                  flex items-center justify-center shrink-0 mt-1">
                    <Bot size={16} className="text-emerald-400" />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 h-12 flex items-center">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full bg-emerald-500/50"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 sm:p-6 border-t border-white/5 bg-black/20">
            <div className="flex gap-3 relative">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                placeholder={t('aiAssistant:inputPlaceholder', 'Type your question here...')}
                className="input-base flex-1 min-h-[50px] max-h-[150px] resize-none py-3 px-4 pr-12
                         disabled:opacity-50 disabled:cursor-not-allowed bg-white/5
                         border border-white/10 focus:border-emerald-500/50 rounded-xl"
                rows={1}
              />
              <button
                onClick={handleSend}
                disabled={!inputMessage.trim() || loading}
                className="absolute right-2 top-1.5 bottom-1.5 btn btn-sm btn-primary aspect-square p-0 rounded-lg
                         disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                title="Send Message"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </div>

            <div className="mt-3 text-center">
              <p className="text-xs text-neutral-500">
                <Shield size={11} className="inline mr-1 opacity-70" />
                {t('aiAssistant:disclaimer', 'AI answers are grounded in verified Indian laws. Do not treat as formal legal advice.')}
              </p>
            </div>
          </div>
        </motion.div>
      </PageContainer>
    </div>
  )
}

export default AIAssistantPage
