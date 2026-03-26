/**
 * Vercel Serverless Entry Point
 * Handles Socket.io connections for Vercel deployment
 */

const { Server } = require('socket.io');
const Database = require('../database');

const db = new Database();
const onlinePlayers = new Map();

module.exports = (req, res) => {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // For Socket.io upgrade requests
  if (req.url.startsWith('/socket.io/')) {
    // Socket.io will handle this via WebSocket
    return res.status(200).send('OK');
  }

  // REST API endpoints
  if (req.url === '/api/leaderboard' && req.method === 'GET') {
    try {
      const leaderboard = db.getLeaderboard();
      return res.status(200).json({ success: true, data: leaderboard });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  if (req.url.startsWith('/api/player/') && req.method === 'GET') {
    try {
      const id = req.url.split('/')[3];
      const player = db.getPlayer(id);
      if (!player) {
        return res.status(404).json({ success: false, error: 'Player not found' });
      }
      return res.status(200).json({ success: true, data: player });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  if (req.url === '/api/player' && req.method === 'POST') {
    try {
      const { name, avatar } = req.body;
      if (!name) {
        return res.status(400).json({ success: false, error: 'Name is required' });
      }
      const player = db.createPlayer(name, avatar || 'default');
      return res.status(200).json({ success: true, data: player });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  // Default response
  return res.status(200).json({ 
    success: true, 
    message: 'Street Seller Simulator Online API',
    note: 'For real-time features, WebSocket connection required'
  });
};

// Helper function for Socket.io (used in server.js)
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

module.exports.getPlayersInMap = getPlayersInMap;
module.exports.onlinePlayers = onlinePlayers;
module.exports.db = db;
