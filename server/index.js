import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

const app = express()
app.use(cors({
  origin: ["http://localhost:3000", "https://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true
}))

const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:3000", "https://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST"],
    credentials: true
  }
})

// In-memory storage
const rooms = new Map()
const roomTimeouts = new Map() // Track timeouts for room cleanup

// Questions for the game
const questions = [
  "When your brain loads slower than your phone.",
  "If Friday had a face.",
  "The moment you realize you left the charger at home.",
  "POV: You said 'I'll only sleep 10 minutes.'",
  "When your friend lies in front of you and you stare like…",
  "That one cousin who eats like they're sponsored.",
  "When someone takes a picture of you eating.",
  "Trying to act smart in front of someone you like.",
  "When your friend starts telling your secrets.",
  "The face you make when you pretend to understand math.",
  "When your mom says 'Come here' but doesn't tell you why.",
  "How I look waiting for my download to hit 100%.",
  "When you sneeze in public and everyone looks at you like a criminal.",
  "POV: You're trying not to laugh in a serious situation.",
  "When someone says 'Don't be shy, eat.'",
  "When your friend says 'Trust me,' and you instantly regret it.",
  "Trying to act okay after stubbing your toe.",
  "The face you make when someone wakes you up for no reason.",
  "When you pretend you didn't see the message.",
  "How it feels when you finish the last slice of pizza alone.",
  "POV: Someone tries to open the bathroom door while you're inside.",
  "When you lie 'I'm on the way' but you're still at home.",
  "Trying to act normal after tripping in public.",
  "The face you make when your phone battery hits 1%.",
  "When your friend explains a story but starts from 1998.",
  "POV: You're the only one who understood the joke.",
  "When someone copies your homework wrong.",
  "How parents look at you when you're smiling at your phone.",
  "When someone asks you to take their photo — then wants 100 angles.",
  "Trying to avoid eye contact with a teacher.",
  "When you realize you left the stove on.",
  "POV: Your food falls on the floor.",
  "How I look trying to remember something I just forgot.",
  "The moment you realize the guest won't leave.",
  "When you hear someone chewing loudly.",
  "Trying to open a snack quietly in class.",
  "The face you make when you hear your alarm.",
  "When someone says 'I need a favor.'",
  "POV: You've been scrolling for 2 hours and forgot your life.",
  "When you see your friend running and you start running too.",
  "POV: You said 'I know what I'm doing.'",
  "This image explains my whole life.",
  "The face you make in those 5 seconds of ads you can't skip.",
  "The face you make when the Skip Ad button FINALLY appears.",
  "When you accidentally leave someone on seen and can't undo it.",
  "The face you make when you open a message you've been trying to ignore… accidentally."
]

// Generate random room ID
function generateRoomId() {
  return Math.random().toString(36).substring(2, 8).toUpperCase()
}

io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('create_room', ({ playerName, roomId: requestedRoomId }) => {
    // If roomId is provided, try to reconnect to existing room
    if (requestedRoomId) {
      const existingRoom = rooms.get(requestedRoomId)
      if (existingRoom) {
        // Check if this player was the admin
        const wasAdmin = existingRoom.players.some(p => p.name === playerName && p.isAdmin)
        if (wasAdmin && existingRoom.gameState === 'lobby') {
          // Reconnect admin to existing room
          const adminIndex = existingRoom.players.findIndex(p => p.name === playerName && p.isAdmin)
          if (adminIndex !== -1) {
            existingRoom.players[adminIndex].id = socket.id
          } else {
            // Admin was removed, add them back
            existingRoom.players.unshift({
              id: socket.id,
              name: playerName,
              isAdmin: true,
              score: existingRoom.players.find(p => p.name === playerName)?.score || 0
            })
          }
          socket.join(requestedRoomId)
          io.to(requestedRoomId).emit('room_update', existingRoom)
          socket.emit('room_created', { roomId: requestedRoomId, ...existingRoom })
          console.log(`${playerName} reconnected to existing room ${requestedRoomId}`)
          return
        }
      }
    }

    // Check if this player already has a room (by name)
    for (const [existingRoomId, existingRoom] of rooms.entries()) {
      const existingAdmin = existingRoom.players.find(p => p.name === playerName && p.isAdmin)
      if (existingAdmin && existingRoom.gameState === 'lobby') {
        // Update socket.id for reconnecting admin
        existingAdmin.id = socket.id
        socket.join(existingRoomId)
        io.to(existingRoomId).emit('room_update', existingRoom)
        socket.emit('room_created', { roomId: existingRoomId, ...existingRoom })
        console.log(`${playerName} reconnected to existing room ${existingRoomId}`)
        return
      }
    }

    // Create new room
    const roomId = generateRoomId()
    const room = {
      id: roomId,
      players: [{
        id: socket.id,
        name: playerName,
        isAdmin: true,
        score: 0
      }],
      gameState: 'lobby',
      currentRound: 0,
      currentQuestion: null,
      submissions: [],
      questions: [...questions].sort(() => 0.5 - Math.random())
    }
    
    rooms.set(roomId, room)
    socket.join(roomId)
    
    socket.emit('room_created', { roomId, ...room })
    console.log(`Room created: ${roomId} by ${playerName}`)
  })

  socket.on('join_room', ({ roomId, playerName }) => {
    // Normalize roomId to uppercase
    const normalizedRoomId = roomId?.toUpperCase().trim()
    
    console.log(`Attempting to join room: ${normalizedRoomId}`)
    console.log(`Available rooms:`, Array.from(rooms.keys()))
    
    const room = rooms.get(normalizedRoomId)
    
    if (!room) {
      console.log(`Room ${normalizedRoomId} not found. Available rooms:`, Array.from(rooms.keys()))
      socket.emit('error', { message: `Room "${normalizedRoomId}" not found. The room may have been closed or the code is incorrect.` })
      return
    }

    if (room.gameState !== 'lobby') {
      socket.emit('error', { message: 'Game has already started' })
      return
    }

    // Check if player already exists by socket.id (same connection)
    const existingPlayerById = room.players.find(p => p.id === socket.id)
    if (existingPlayerById) {
      socket.emit('room_joined', { roomId: room.id, ...room })
      return
    }

    // Check if player is reconnecting (same name)
    const existingPlayerByName = room.players.find(p => p.name === playerName)
    if (existingPlayerByName) {
      // Update socket.id for reconnecting player
      existingPlayerByName.id = socket.id
      socket.join(normalizedRoomId)
      io.to(normalizedRoomId).emit('room_update', room)
      socket.emit('room_joined', { roomId: room.id, ...room })
      console.log(`${playerName} reconnected to room ${normalizedRoomId}`)
      return
    }

    // New player joining
    room.players.push({
      id: socket.id,
      name: playerName,
      isAdmin: false,
      score: 0
    })

    // Cancel any pending timeout since room has players again
    if (roomTimeouts.has(normalizedRoomId)) {
      clearTimeout(roomTimeouts.get(normalizedRoomId))
      roomTimeouts.delete(normalizedRoomId)
    }

    socket.join(normalizedRoomId)
    io.to(normalizedRoomId).emit('room_update', room)
    socket.emit('room_joined', { roomId: room.id, ...room })
    console.log(`${playerName} joined room ${normalizedRoomId}`)
  })

  socket.on('start_game', () => {
    const room = findRoomBySocket(socket.id)
    if (!room) return

    const player = room.players.find(p => p.id === socket.id)
    if (!player || !player.isAdmin) {
      socket.emit('error', { message: 'Only admin can start the game' })
      return
    }

    if (room.players.length < 2) {
      socket.emit('error', { message: 'Need at least 2 players' })
      return
    }

    room.gameState = 'playing'
    room.currentRound = 1
    room.currentQuestion = room.questions[0]
    room.submissions = []

    io.to(room.id).emit('round_started', {
      question: room.currentQuestion,
      round: room.currentRound
    })
  })

  socket.on('submit_meme', ({ memeUrl }) => {
    const room = findRoomBySocket(socket.id)
    if (!room || room.gameState !== 'playing') return

    const player = room.players.find(p => p.id === socket.id)
    if (!player) return

    // Check if already submitted
    const existingSubmission = room.submissions.find(s => s.playerId === socket.id)
    if (existingSubmission) return

    const submission = {
      id: `${socket.id}-${Date.now()}`,
      playerId: socket.id,
      playerName: player.name,
      memeUrl: memeUrl
    }

    room.submissions.push(submission)
    io.to(room.id).emit('submissions_update', {
      submissions: room.submissions
    })
  })

  socket.on('select_winner', ({ submissionId }) => {
    const room = findRoomBySocket(socket.id)
    if (!room) return

    const player = room.players.find(p => p.id === socket.id)
    if (!player || !player.isAdmin) {
      socket.emit('error', { message: 'Only admin can select winner' })
      return
    }

    const submission = room.submissions.find(s => s.id === submissionId)
    if (!submission) return

    const winner = room.players.find(p => p.id === submission.playerId)
    if (winner) {
      winner.score = (winner.score || 0) + 1
    }

    const winnerData = {
      playerName: submission.playerName,
      memeUrl: submission.memeUrl,
      newScore: winner.score
    }

    io.to(room.id).emit('winner_chosen', winnerData)
    room.gameState = 'roundEnd'
  })

  socket.on('next_round', () => {
    const room = findRoomBySocket(socket.id)
    if (!room) return

    const player = room.players.find(p => p.id === socket.id)
    if (!player || !player.isAdmin) {
      socket.emit('error', { message: 'Only admin can start next round' })
      return
    }

    room.currentRound += 1
    
    if (room.currentRound > room.questions.length) {
      // Game over
      io.to(room.id).emit('game_ended', {
        players: room.players.sort((a, b) => (b.score || 0) - (a.score || 0))
      })
      return
    }

    room.currentQuestion = room.questions[room.currentRound - 1]
    room.submissions = []
    room.gameState = 'playing'

    io.to(room.id).emit('round_started', {
      question: room.currentQuestion,
      round: room.currentRound
    })
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
    // Remove player from room, but keep room alive for a short time for reconnection
    for (const [roomId, room] of rooms.entries()) {
      const playerIndex = room.players.findIndex(p => p.id === socket.id)
      if (playerIndex !== -1) {
        const disconnectedPlayer = room.players[playerIndex]
        const wasAdmin = disconnectedPlayer.isAdmin
        
        // Remove player
        room.players.splice(playerIndex, 1)
        
        // If admin left, assign new admin or keep room for reconnection
        if (room.players.length === 0) {
          // Keep room alive for 60 seconds to allow reconnection (increased from 30)
          // Only delete if it's in lobby state
          if (room.gameState === 'lobby') {
            // Clear any existing timeout for this room
            if (roomTimeouts.has(roomId)) {
              clearTimeout(roomTimeouts.get(roomId))
            }
            
            // Set new timeout
            const timeout = setTimeout(() => {
              // Check if room still exists and is still empty
              const currentRoom = rooms.get(roomId)
              if (currentRoom && currentRoom.players.length === 0) {
                rooms.delete(roomId)
                roomTimeouts.delete(roomId)
                console.log(`Room ${roomId} deleted (empty lobby after timeout)`)
              }
            }, 60000) // 60 second grace period (increased for better UX)
            
            roomTimeouts.set(roomId, timeout)
            console.log(`Room ${roomId} kept alive for reconnection (empty, will delete in 60s)`)
          }
        } else {
          // If admin disconnected, assign new admin
          if (wasAdmin) {
            room.players[0].isAdmin = true
            console.log(`New admin assigned in room ${roomId}`)
          }
          // Cancel any pending timeout since room has players again
          if (roomTimeouts.has(roomId)) {
            clearTimeout(roomTimeouts.get(roomId))
            roomTimeouts.delete(roomId)
          }
          io.to(roomId).emit('room_update', room)
        }
        break
      }
    }
  })
})

function findRoomBySocket(socketId) {
  for (const room of rooms.values()) {
    if (room.players.some(p => p.id === socketId)) {
      return room
    }
  }
  return null
}

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

