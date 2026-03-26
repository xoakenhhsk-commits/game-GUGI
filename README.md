# 🛒 Street Seller Simulator Online

A complete fullstack browser game - an idle tycoon multiplayer experience where you start as a street seller and build your empire!

**🌍 Languages**: Vietnamese (Tiếng Việt) & English

## 🎮 Features

### Core Gameplay
- **Idle Income**: Earn money automatically every second
- **Click Selling**: Tap the sell button for instant cash
- **NPC Customers**: Smart customers with patience timers and VIP bonuses
- **Level System**: Progress through levels with increasing EXP requirements

### Multiplayer
- **Real-time Online Players**: See other sellers in the same area
- **Live Leaderboard**: Compete for the richest seller title
- **Chat & Emotes**: Interact with other players
- **Map System**: Multiple areas with different income multipliers

### Progression
- **4 Maps**: Street → Night Market → City Center → Shopping Mall
- **Shop Upgrades**: Increase income/sec, click power, and NPC spawn rate
- **Cosmetics**: Customize your avatar with clothing and accessories
- **Quest System**: Daily challenges with rewards

### Quality of Life
- **Auto-save**: Progress saved every 30 seconds
- **Sound Effects**: Synthesized audio using Web Audio API
- **Glassmorphism UI**: Modern, beautiful interface
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop

## 📱 Responsive Design

The game is fully responsive and works on all devices:

| Device | Screen Width | Features |
|--------|--------------|----------|
| 📱 Mobile (Portrait) | < 480px | Single column layout, optimized touch targets |
| 📱 Mobile (Landscape) | < 500px height | Compact UI, auto-adjusted elements |
| 📟 Tablet | 481px - 1024px | Two-column layout, horizontal nav |
| 💻 Desktop | > 1024px | Full three-column layout |

### Mobile Optimizations:
- ✅ Touch-friendly buttons (44px minimum tap targets)
- ✅ Gesture support (touchstart/touchend)
- ✅ Safe area insets for notched devices
- ✅ Viewport fit for edge-to-edge display
- ✅ Reduced motion support
- ✅ High contrast mode support
- ✅ No zoom on input focus
- ✅ PWA-ready meta tags

## 📁 Project Structure

```
gameGUGI/
├── backend/
│   ├── server.js          # Express + Socket.io server
│   ├── database.js        # SQLite database module
│   ├── package.json       # Node.js dependencies
│   └── game.db            # SQLite database (created on first run)
│
├── frontend/
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   └── style.css      # All styles (glassmorphism)
│   ├── js/
│   │   ├── game.js        # Main game logic
│   │   └── sounds.js      # Sound effects manager
│   └── assets/
│       └── sounds/        # (Optional sound files)
│
└── README.md              # This file
```

## 🚀 How to Run

### Prerequisites
- **Node.js** (v14 or higher recommended)
- **npm** (comes with Node.js)

### Step 1: Install Dependencies

Open a terminal in the `backend` folder:

```bash
cd backend
npm install
```

This installs:
- `express` - Web server framework
- `socket.io` - Real-time WebSocket communication
- `better-sqlite3` - SQLite database driver
- `cors` - Cross-origin resource sharing
- `uuid` - Unique ID generation

### Step 2: Start the Server

```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║     🎮 Street Seller Simulator Online Server             ║
║                                                           ║
║     Server running on: http://localhost:3000            ║
║     Socket.io ready for real-time multiplayer            ║
║     Database: SQLite (backend/game.db)                   ║
╚═══════════════════════════════════════════════════════════╝
```

### Step 3: Open the Game

Open your browser and navigate to:
```
http://localhost:3000
```

### Step 4: Play!

1. Enter your name
2. Choose an avatar
3. Click "Start Selling"
4. Start earning money!

## 🎯 Game Guide

### Getting Started
1. **Click the SELL button** to earn your first coins
2. **Serve NPC customers** before they leave for bonus money
3. **Buy upgrades** from the shop to increase income

### Tips
- **VIP Customers** (🤑) pay 5x more - serve them quickly!
- **Unlock new maps** by leveling up for higher income multipliers
- **Complete quests** for bonus money and EXP
- **Auto-save** runs every 30 seconds, but manual save is recommended

### Maps
| Map | Multiplier | Requirement |
|-----|------------|-------------|
| Street | x1 | None |
| Night Market | x1.5 | Level 5 |
| City Center | x2 | Level 10 |
| Shopping Mall | x3 | Level 20 |

### Upgrades
- **Income/sec**: Passive income every second
- **Click Power**: More money per click
- **NPC Spawn Rate**: More customers appear

## 🛠️ Development

### Changing the Port

Edit `backend/server.js` and change:
```javascript
const PORT = process.env.PORT || 3000;
```

### Modifying Game Balance

Edit `CONFIG` in `frontend/js/game.js`:
```javascript
const CONFIG = {
  LEVEL_BASE_EXP: 100,      // Base EXP needed for level 1→2
  LEVEL_MULTIPLIER: 1.5,    // EXP curve multiplier
  BASE_INCOME: 1,           // Starting income/sec
  BASE_CLICK_POWER: 1,      // Starting click power
  NPC_SPAWN_BASE: 3000,     // Base NPC spawn time (ms)
  // ...
};
```

### Adding New Items

Edit `initShop()` in `frontend/js/game.js`:
```javascript
{
  id: 'new_item',
  name: 'New Item',
  type: 'upgrade',
  description: 'Does something cool',
  price: 1000,
  effect: 'incomePerSecond',
  effectValue: 10,
  category: 'upgrades',
  icon: '🆕'
}
```

### Adding New Maps

Edit `initMaps()` in `frontend/js/game.js`:
```javascript
{
  id: 'new_map',
  name: 'New Area',
  description: 'A cool place',
  incomeMultiplier: 2.5,
  unlockRequirement: 'level:15',
  backgroundColor: 'linear-gradient(...)',
  orderIndex: 4
}
```

## 🌐 Multiplayer

The game uses **Socket.io** for real-time communication:

### Events

**Client → Server:**
- `player:join` - Join the game
- `player:switchMap` - Change area
- `player:action` - Perform an action
- `player:chat` - Send message/emote
- `player:save` - Save player data
- `leaderboard:request` - Get leaderboard

**Server → Client:**
- `player:joined` - Successfully joined
- `player:enteredMap` - Player entered your area
- `player:leftMap` - Player left your area
- `player:message` - Chat message received
- `leaderboard:data` - Leaderboard data

## 💾 Save System

### Local Storage
- Player progress saved to browser localStorage
- Key: `street_seller_save`
- Auto-saves every 30 seconds

### Server Database
- SQLite database stores all player data
- Syncs on manual save and auto-save
- Persists across sessions and devices

## 🎨 Technologies Used

### Frontend
- **HTML5** - Structure
- **CSS3** - Glassmorphism styling, animations
- **Vanilla JavaScript** - Game logic (ES6+)
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Runtime
- **Express** - HTTP server
- **Socket.io** - WebSocket server
- **better-sqlite3** - Database
- **UUID** - ID generation

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

Mobile browsers supported with responsive design.

## 🐛 Troubleshooting

### Server won't start
- Make sure Node.js is installed: `node --version`
- Run `npm install` in the backend folder
- Check if port 3000 is already in use

### Can't connect to server
- Ensure the server is running
- Check browser console for errors
- Verify Socket.io client is loaded

### Game not saving
- Check browser localStorage is enabled
- Ensure server connection is active
- Click the save button manually

## 📄 License

MIT License - Feel free to use this project for learning or as a base for your own games!

## 🙏 Credits

Built with ❤️ as a demonstration of fullstack game development.

## 🚀 Deploy to Vercel

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/street-seller-simulator)

### Deploy Steps

1. Push code to GitHub
2. Import project in Vercel
3. Deploy!

---

**Enjoy the game!** 🎮

**Chúc bạn chơi game vui vẻ!** 🎮
