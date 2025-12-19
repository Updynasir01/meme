import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { io } from 'socket.io-client'
import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'
import Header from '../components/Header'
import Lobby from '../components/Lobby'
import QuestionCard from '../components/QuestionCard'
import MemeGrid from '../components/MemeGrid'
import SubmissionsList from '../components/SubmissionsList'
import WinnerScreen from '../components/WinnerScreen'
import GameOver from '../components/GameOver'

export default function Room() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const [socket, setSocket] = useState(null)
  const [roomData, setRoomData] = useState(null)
  const [gameState, setGameState] = useState('lobby') // lobby, playing, roundEnd, gameOver
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [selectedMeme, setSelectedMeme] = useState(null)
  const [winner, setWinner] = useState(null)
  const [finalScores, setFinalScores] = useState(null)
  const [currentMemes, setCurrentMemes] = useState([]) // Memes for current round

  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  useEffect(() => {
    const playerName = localStorage.getItem('playerName')
    const isAdmin = localStorage.getItem('isAdmin') === 'true'
    const storedRoomId = localStorage.getItem('roomId')
    
    if (!playerName) {
      navigate('/')
      return
    }

    // If roomId from URL doesn't match stored, but we have storedRoomId, use stored
    // This handles cases where URL might be /room/undefined
    if (!roomId && storedRoomId) {
      // Redirect to correct URL if roomId is missing from URL
      navigate(`/room/${storedRoomId}`, { replace: true })
      return
    }
    
    // If roomId doesn't match stored, redirect
    if (storedRoomId && roomId && storedRoomId !== roomId) {
      navigate('/')
      return
    }

    // Use relative path to go through Vite proxy (avoids CORS)
    const newSocket = io('', { 
      path: '/socket.io',
      transports: ['websocket', 'polling']
    })
    setSocket(newSocket)

    newSocket.on('connect', () => {
      // Use roomId from URL params, fallback to stored roomId
      const targetRoomId = roomId || storedRoomId
      
      if (isAdmin) {
        // Admin - try to reconnect to existing room or create new one
        if (targetRoomId) {
          // Try to reconnect to existing room by passing roomId to create_room
          newSocket.emit('create_room', { playerName, roomId: targetRoomId })
        } else {
          // Creating new room
          newSocket.emit('create_room', { playerName })
        }
      } else {
        // Player joining existing room
        if (!targetRoomId) {
          alert(t('roomIdNotFound'))
          navigate('/')
          return
        }
        newSocket.emit('join_room', { roomId: targetRoomId, playerName })
      }
    })

    newSocket.on('room_created', (data) => {
      localStorage.setItem('roomId', data.roomId)
      setRoomData(data)
    })

    newSocket.on('room_joined', (data) => {
      // Ensure roomId is set in localStorage
      const joinedRoomId = data.roomId || data.id
      if (joinedRoomId) {
        localStorage.setItem('roomId', joinedRoomId)
      }
      setRoomData(data)
    })

    newSocket.on('room_update', (data) => {
      setRoomData(data)
    })

    newSocket.on('round_started', (data) => {
      setGameState('playing')
      setCurrentQuestion(data.question)
      setSubmissions([])
      setSelectedMeme(null)
      setWinner(null)
      // Set memes from server (tag-filtered)
      setCurrentMemes(data.memes || [])
    })

    newSocket.on('submissions_update', (data) => {
      console.log('Received submissions_update:', data.submissions)
      setSubmissions(data.submissions)
    })

    newSocket.on('winner_chosen', (data) => {
      setWinner(data)
      setGameState('roundEnd')
    })

    newSocket.on('game_ended', (data) => {
      setFinalScores(data.players)
      setGameState('gameOver')
    })

    newSocket.on('error', (error) => {
      console.error('Socket error:', error)
      if (error.message) {
        // Translate common error messages
        let errorText = error.message
        if (error.message.includes('Room not found')) {
          errorText = t('roomNotFound')
        } else if (error.message.includes('Game has already started')) {
          errorText = t('gameStarted')
        } else if (error.message.includes('Need at least 2 players')) {
          errorText = t('needTwoPlayers')
        } else if (error.message.includes('Only admin can')) {
          if (error.message.includes('start the game')) {
            errorText = t('onlyAdmin')
          } else if (error.message.includes('start next round')) {
            errorText = t('onlyAdminNextRound')
          } else if (error.message.includes('select winner')) {
            errorText = t('onlyAdminSelectWinner')
          }
        }
        alert(errorText)
        // If room not found and we're admin, try creating new room
        if (error.message.includes('Room not found') && isAdmin) {
          newSocket.emit('create_room', { playerName })
        }
      }
    })

    return () => {
      newSocket.disconnect()
    }
  }, [roomId, navigate])

  const handleStartGame = () => {
    if (socket) {
      socket.emit('start_game')
    }
  }

  const handleSelectMeme = (memeUrl) => {
    if (socket) {
      setSelectedMeme(memeUrl)
      socket.emit('submit_meme', { memeUrl })
    }
  }

  const handleSelectWinner = (submissionId) => {
    if (socket) {
      socket.emit('select_winner', { submissionId })
    }
  }

  const handleNextRound = () => {
    if (socket) {
      socket.emit('next_round')
    }
  }

  if (!roomData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-800 text-xl font-bold">Loading...</div>
      </div>
    )
  }

  // Determine if current player is admin from room data (more reliable than localStorage)
  const currentPlayerName = localStorage.getItem('playerName')
  const currentPlayer = roomData?.players?.find(p => p.name === currentPlayerName)
  const isAdminFromRoom = currentPlayer?.isAdmin === true
  
  // Use room data if available, otherwise fallback to localStorage
  const isAdmin = roomData ? isAdminFromRoom : (localStorage.getItem('isAdmin') === 'true')
  
  // Update localStorage to match room data
  if (roomData && isAdminFromRoom !== (localStorage.getItem('isAdmin') === 'true')) {
    localStorage.setItem('isAdmin', isAdminFromRoom ? 'true' : 'false')
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <Header roomId={roomData.roomId || roomData.id} />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {gameState === 'lobby' && (
          <Lobby 
            players={roomData.players} 
            isAdmin={isAdmin}
            onStartGame={handleStartGame}
          />
        )}

        {gameState === 'playing' && (
          <div className="space-y-8">
            <QuestionCard question={currentQuestion} />
            
            {isAdmin ? (
              <SubmissionsList 
                submissions={submissions}
                onSelectWinner={handleSelectWinner}
              />
            ) : (
              <MemeGrid 
                onSelectMeme={handleSelectMeme}
                selectedMeme={selectedMeme}
                memes={currentMemes}
              />
            )}
          </div>
        )}

        {gameState === 'roundEnd' && winner && (
          <WinnerScreen 
            winner={winner}
            isAdmin={isAdmin}
            onNextRound={handleNextRound}
          />
        )}

        {gameState === 'gameOver' && finalScores && (
          <GameOver players={finalScores} />
        )}
      </div>
    </div>
  )
}

