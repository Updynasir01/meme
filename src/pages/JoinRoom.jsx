import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { io } from 'socket.io-client'
import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'
import LanguageSelector from '../components/LanguageSelector'

export default function JoinRoom() {
  const [playerName, setPlayerName] = useState('')
  const [roomId, setRoomId] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const socketRef = useRef(null)
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  useEffect(() => {
    // Cleanup socket on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [])

  const handleJoinRoom = (e) => {
    e.preventDefault()
    if (!playerName.trim() || !roomId.trim()) {
      alert(t('enterNameAndCode'))
      return
    }

    setLoading(true)
    // Use relative path to go through Vite proxy (avoids CORS)
    const socket = io('', { 
      path: '/socket.io',
      transports: ['websocket', 'polling']
    })
    socketRef.current = socket
    
    socket.on('connect', () => {
      socket.emit('join_room', { 
        roomId: roomId.trim().toUpperCase(),
        playerName: playerName.trim() 
      })
    })

    socket.on('room_joined', (data) => {
      const joinedRoomId = data.roomId || data.id
      if (!joinedRoomId) {
        alert('Error: Room ID not received from server')
        setLoading(false)
        socket.disconnect()
        return
      }
      
      localStorage.setItem('playerName', playerName.trim())
      localStorage.setItem('isAdmin', 'false')
      localStorage.setItem('roomId', joinedRoomId)
      // Socket will be cleaned up by useEffect on unmount
      navigate(`/room/${joinedRoomId}`)
    })

    socket.on('error', (error) => {
      alert(error.message)
      setLoading(false)
      socket.disconnect()
    })
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        {/* Language Selector */}
        <div className="absolute top-4 right-4 z-20">
          <LanguageSelector />
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full border-2 border-gray-200">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl">🚀</span>
              <h2 className="text-4xl md:text-5xl font-bungee text-black">
                {t('joinRoomTitle')}
              </h2>
              <span className="text-4xl">🎯</span>
            </div>
            <p className="text-gray-600 text-lg">{t('joinRoomSubtitle')}</p>
          </div>
          
          <form onSubmit={handleJoinRoom} className="space-y-6">
            <div>
              <label className="block text-gray-800 font-bold mb-3 text-lg">{t('yourName')}</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder={t('enterYourName')}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-lg transition-all"
                disabled={loading}
              />
            </div>
            
            <div>
              <label className="block text-gray-800 font-bold mb-3 text-lg">{t('roomCode')}</label>
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                placeholder={t('enterRoomCode')}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 uppercase text-lg font-mono transition-all"
                disabled={loading}
                maxLength={6}
              />
            </div>
            
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl transition-all duration-200 border-2 border-gray-300"
                disabled={loading}
              >
                {t('back')}
              </button>
              <button
                type="submit"
                className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? t('joining') : t('joinRoomTitle')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

