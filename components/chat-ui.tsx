'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, MoreHorizontal, Plus, Send } from 'lucide-react'

interface Message {
  id: number
  text: string
  isSent: boolean
  timestamp: Date
}

export default function ChatUI() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [questionIndex, setQuestionIndex] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const questions = [
    'Hello, what is your name and age?',
    'Are you currently pregnant or planning to be pregnant?'
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      addDoctorMessage(questions[0])
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addDoctorMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      isSent: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const sendMessage = () => {
    if (!inputValue.trim()) return

    const newMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isSent: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setInputValue('')

    if (questionIndex < questions.length) {
      const nextIndex = questionIndex + 1
      setQuestionIndex(nextIndex)
      
      if (nextIndex < questions.length) {
        setTimeout(() => {
          addDoctorMessage(questions[nextIndex])
        }, 1500)
      }
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <div className="max-w-md mx-auto h-[600px] bg-white border border-gray-200 rounded-xl flex flex-col shadow-lg md:max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white rounded-t-xl">
        <ArrowLeft className="w-6 h-6 text-gray-600 cursor-pointer" />
        <h1 className="text-lg font-semibold text-gray-900">Messages</h1>
        <MoreHorizontal className="w-6 h-6 text-gray-600 cursor-pointer" />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
        <div className="text-center text-xs text-gray-500 mb-4">
          Today 2:30 PM
        </div>
        
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isSent ? 'justify-end' : 'justify-start'} mb-2`}
          >
            <div className={`flex flex-col ${message.isSent ? 'items-end' : 'items-start'} max-w-[70%]`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-1 ${
                message.isSent 
                  ? 'bg-gray-200 text-gray-700' 
                  : 'bg-emerald-500 text-white'
              }`}>
                {message.isSent ? 'U' : 'Dr'}
              </div>
              <div className={`px-4 py-3 rounded-2xl text-sm ${
                message.isSent
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-gray-900 border border-gray-200'
              }`}>
                {message.text}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-center p-4 border-t border-gray-200 bg-white rounded-b-xl">
        <Plus className="w-6 h-6 text-gray-400 mr-3 cursor-pointer" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message…"
          className="flex-1 border-none outline-none text-sm text-gray-900 placeholder-gray-400"
        />
        <button
          onClick={sendMessage}
          disabled={!inputValue.trim()}
          className="w-9 h-9 bg-emerald-500 text-white rounded-full flex items-center justify-center ml-3 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}