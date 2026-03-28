/**
 * Street Seller Simulator Online - Backend Server
 * Works with both local Node.js and Vercel deployment
 */

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');
const Database = require('./database');

const app = express();
const server = http.createServer(app);

// Socket.io with CORS for Vercel
const io = new Server(server, {
  cors: {
    origin: process.env.VERCEL ? true : "*",
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from frontend
const frontendPath = path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));

// Initialize database
const db = new Database();

// Store connected players in memory
const onlinePlayers = new Map();

// =====================
// REST API ENDPOINTS
// =====================

app.get('/api/leaderboard', (req, res) => {
  try {
    const leaderboard = db.getLeaderboard();
    res.json({ success: true, data: leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/player/:id', (req, res) => {
  try {
    const player = db.getPlayer(req.params.id);
    if (!player) {
      return res.status(404).json({ success: false, error: 'Player not found' });
    }
    res.json({ success: true, data: player });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/player', (req, res) => {
  try {
    const { name, avatar } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: 'Name is required' });
    }
    const player = db.createPlayer(name, avatar || 'default');
    res.json({ success: true, data: player });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/player/:id', (req, res) => {
  try {
    const updates = req.body;
    const player = db.updatePlayer(req.params.id, updates);
    res.json({ success: true, data: player });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Serve index.html for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// =====================
// SOCKET.IO EVENTS
// =====================

io.on('connection', (socket) => {
  console.log(`Player connected: ${socket.id}`);

  socket.on('player:join', (data) => {
    const { playerId, name, avatar } = data;
    
    let player;
    if (playerId) {
      player = db.getPlayer(playerId);
    }
    
    if (!player) {
      player = db.createPlayer(name || 'Seller', avatar || 'default');
    }

    const playerData = {
      id: player.id,
      name: player.name,
      avatar: player.avatar,
      money: player.money,
      level: player.level,
      exp: player.exp,
      map: player.currentMap || 'street',
      socketId: socket.id
    };

    onlinePlayers.set(socket.id, playerData);
    socket.playerId = player.id;
    socket.playerData = playerData;

    socket.join(playerData.map);

    socket.emit('player:joined', {
      player: db.getPlayer(player.id),
      onlineCount: onlinePlayers.size
    });

    socket.to(playerData.map).emit('player:enteredMap', playerData);

    const playersInMap = getPlayersInMap(playerData.map);
    socket.emit('map:players', playersInMap);

    console.log(`Player ${player.name} joined map: ${playerData.map}`);
  });

  socket.on('player:switchMap', (data) => {
    const { mapId } = data;
    if (!socket.playerData) return;

    const oldMap = socket.playerData.map;
    socket.leave(oldMap);
    socket.join(mapId);

    socket.playerData.map = mapId;
    db.updatePlayer(socket.playerId, { currentMap: mapId });

    socket.to(oldMap).emit('player:leftMap', { playerId: socket.playerId });
    socket.to(mapId).emit('player:enteredMap', socket.playerData);

    const playersInMap = getPlayersInMap(mapId);
    socket.emit('map:players', playersInMap);

    console.log(`Player ${socket.playerData.name} switched to map: ${mapId}`);
  });

  socket.on('player:action', (data) => {
    if (!socket.playerData) return;
    
    const { actionType, amount } = data;
    
    socket.to(socket.playerData.map).emit('player:actionPerformed', {
      playerId: socket.playerId,
      actionType,
      amount,
      playerName: socket.playerData.name
    });
  });

  socket.on('player:chat', (data) => {
    if (!socket.playerData) return;
    
    const { message, type } = data;
    
    io.to(socket.playerData.map).emit('player:message', {
      playerId: socket.playerId,
      playerName: socket.playerData.name,
      message,
      type,
      timestamp: Date.now()
    });
  });

  socket.on('player:save', (data) => {
    if (!socket.playerId) return;
    
    try {
      db.updatePlayer(socket.playerId, data);
      
      if (socket.playerData) {
        if (data.money !== undefined) socket.playerData.money = data.money;
        if (data.level !== undefined) socket.playerData.level = data.level;
        if (data.exp !== undefined) socket.playerData.exp = data.exp;
      }

      socket.emit('player:saved', { success: true });
      
      if (socket.playerData) {
        socket.to(socket.playerData.map).emit('player:statsUpdate', {
          playerId: socket.playerId,
          money: socket.playerData.money,
          level: socket.playerData.level
        });
      }
    } catch (error) {
      socket.emit('player:saved', { success: false, error: error.message });
    }
  });

  socket.on('leaderboard:request', (data) => {
    const sortBy = data?.sortBy || 'money';
    const leaderboard = db.getLeaderboard(50, sortBy);
    socket.emit('leaderboard:data', leaderboard);
  });

  socket.on('disconnect', () => {
    if (socket.playerData) {
      console.log(`Player disconnected: ${socket.playerData.name}`);
      
      socket.to(socket.playerData.map).emit('player:leftMap', {
        playerId: socket.playerId,
        playerName: socket.playerData.name
      });

      onlinePlayers.delete(socket.id);
    }
  });
});

function getPlayersInMap(mapId) {
  const players = [];
  for (const [socketId, player] of onlinePlayers.entries()) {
    if (player.map === mapId) {
      players.push({
        id: player.id,
        name: player.name,
        avatar: player.avatar,
        money: player.money,
        level: player.level
      });
    }
  }
  return players;
}

// Start server only if not in Vercel
if (!process.env.VERCEL) {
  server.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║     🎮 Street Seller Simulator Online Server             ║
║                                                           ║
║     Server running on: http://localhost:${PORT}            ║
║     Socket.io ready for real-time multiplayer            ║
║     Database: JSON (backend/game_data.json)              ║
╚═══════════════════════════════════════════════════════════╝
    `);
  });
}

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  db.close();
  if (!process.env.VERCEL) {
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  }
});

// Export for Vercel
module.exports = { app, server, io };
