/**
 * Street Seller Simulator Online - Main Game Logic
 * 
 * Core gameplay mechanics, UI management, multiplayer integration
 */

// =====================
// Game Configuration
// =====================
const CONFIG = {
  // Level progression: exp needed = base * (multiplier ^ (level - 1))
  LEVEL_BASE_EXP: 100,
  LEVEL_MULTIPLIER: 1.5,
  
  // Income calculation
  BASE_INCOME: 1,
  BASE_CLICK_POWER: 1,
  
  // NPC spawn rate (ms)
  NPC_SPAWN_BASE: 3000,
  NPC_SPAWN_MIN: 1000,
  
  // NPC patience (seconds)
  NPC_PATIENCE_BASE: 8,
  NPC_PATIENCE_MIN: 4,
  
  // Auto-save interval (ms)
  AUTO_SAVE_INTERVAL: 30000,

  // Server URL - Auto-detect for Vercel deployment
  SERVER_URL: window.location.hostname === 'localhost' 
    ? 'http://localhost:3000' 
    : window.location.origin
};

// =====================
// Game State
// =====================
const gameState = {
  // Player data
  player: {
    id: null,
    name: '',
    avatar: 'default',
    money: 100,
    coins: 0,
    exp: 0,
    level: 1,
    totalEarned: 0,
    totalClicks: 0,
    currentMap: 'street',
    incomePerSecond: 1,
    clickPower: 1,
    npcSpawnRate: 1,
    inventory: [],
    equippedItems: [],
    quests: [],
    completedQuests: []
  },
  
  // Runtime state
  lastSaveTime: Date.now(),
  lastIncomeTime: Date.now(),
  playStartTime: Date.now(),
  isConnected: false,
  
  // Map data
  maps: [],
  currentMapData: null,
  
  // NPCs
  npcs: [],
  npcIdCounter: 0,
  
  // Other players in map
  otherPlayers: [],
  
  // Shop items
  shopItems: [],
  
  // Quests
  questTemplates: [],
  
  // Settings
  settings: {
    soundEnabled: true,
    autoSaveEnabled: true,
    autoSaveInterval: 30
  },
  
  // Socket connection
  socket: null
};

// =====================
// Utility Functions
// =====================
function generateId() {
  return 'npc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return Math.floor(num).toString();
}

function formatMoney(amount) {
  return '$' + formatNumber(amount);
}

function getExpForLevel(level) {
  return Math.floor(CONFIG.LEVEL_BASE_EXP * Math.pow(CONFIG.LEVEL_MULTIPLIER, level - 1));
}

function getExpProgress(exp, level) {
  const needed = getExpForLevel(level);
  return (exp / needed) * 100;
}

function checkUnlockRequirement(requirement, player) {
  if (requirement === 'none') return true;
  
  if (requirement.startsWith('level:')) {
    const requiredLevel = parseInt(requirement.split(':')[1]);
    return player.level >= requiredLevel;
  }
  
  if (requirement.startsWith('money:')) {
    const requiredMoney = parseInt(requirement.split(':')[1]);
    return player.money >= requiredMoney;
  }
  
  return true;
}

// =====================
// Local Storage Functions
// =====================
const Storage = {
  KEY: 'street_seller_save',
  SETTINGS_KEY: 'street_seller_settings',
  
  save() {
    const saveData = {
      player: gameState.player,
      lastSaveTime: Date.now(),
      settings: gameState.settings
    };
    localStorage.setItem(this.KEY, JSON.stringify(saveData));
  },
  
  load() {
    const saved = localStorage.getItem(this.KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.player) {
          gameState.player = { ...gameState.player, ...data.player };
        }
        if (data.settings) {
          gameState.settings = { ...gameState.settings, ...data.settings };
        }
        return true;
      } catch (e) {
        console.error('Failed to load save:', e);
      }
    }
    return false;
  },
  
  clear() {
    localStorage.removeItem(this.KEY);
  },
  
  saveSettings() {
    localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(gameState.settings));
  },
  
  loadSettings() {
    const saved = localStorage.getItem(this.SETTINGS_KEY);
    if (saved) {
      try {
        gameState.settings = { ...gameState.settings, ...JSON.parse(saved) };
      } catch (e) {
        console.error('Failed to load settings:', e);
      }
    }
  }
};

// =====================
// Socket/Network Functions
// =====================
function connectToServer() {
  gameState.socket = io(CONFIG.SERVER_URL);
  
  gameState.socket.on('connect', () => {
    console.log('Connected to server');
    gameState.isConnected = true;
  });
  
  gameState.socket.on('disconnect', () => {
    console.log('Disconnected from server');
    gameState.isConnected = false;
  });
  
  gameState.socket.on('player:joined', (data) => {
    console.log('Joined game:', data);
    gameState.player = { ...gameState.player, ...data.player };
    updateUI();
    // Get current active leaderboard filter
    const activeFilter = document.querySelector('.lb-filter.active');
    const sortBy = activeFilter?.dataset?.type || 'money';
    requestLeaderboard(sortBy);
  });
  
  gameState.socket.on('player:saved', (data) => {
    if (data.success) {
      showNotification('Game saved!', 'success');
    }
  });
  
  gameState.socket.on('player:enteredMap', (playerData) => {
    if (playerData.id !== gameState.player.id) {
      gameState.otherPlayers.push(playerData);
      renderOtherPlayers();
      showNotification(`${playerData.name} entered the area`, 'info');
    }
  });
  
  gameState.socket.on('player:leftMap', (data) => {
    gameState.otherPlayers = gameState.otherPlayers.filter(p => p.id !== data.playerId);
    renderOtherPlayers();
    if (data.playerName) {
      showNotification(`${data.playerName} left the area`, 'info');
    }
  });
  
  gameState.socket.on('player:statsUpdate', (data) => {
    const player = gameState.otherPlayers.find(p => p.id === data.playerId);
    if (player) {
      player.money = data.money;
      player.level = data.level;
      renderOtherPlayers();
    }
  });
  
  gameState.socket.on('player:actionPerformed', (data) => {
    // Show floating text for other player actions
    if (data.actionType === 'sell') {
      // Could show visual feedback
    }
  });
  
  gameState.socket.on('player:message', (data) => {
    addChatMessage(data.playerName, data.message, data.type);
  });
  
  gameState.socket.on('map:players', (players) => {
    gameState.otherPlayers = players.filter(p => p.id !== gameState.player.id);
    renderOtherPlayers();
    updateOnlineCount();
  });
  
  gameState.socket.on('leaderboard:data', (leaderboard) => {
    renderLeaderboard(leaderboard);
    renderMiniLeaderboard(leaderboard.slice(0, 5));
  });
  
  gameState.socket.on('onlineCount', (count) => {
    updateOnlineCount(count);
  });
}

function joinGame(name, avatar) {
  if (!gameState.socket) connectToServer();
  
  // Check for existing player ID in localStorage
  const savedPlayerId = localStorage.getItem('player_id');
  
  gameState.socket.emit('player:join', {
    playerId: savedPlayerId || null,
    name: name,
    avatar: avatar
  });
  
  // Store player ID for future sessions
  gameState.socket.on('player:joined', (data) => {
    localStorage.setItem('player_id', data.player.id);
  }, { once: true });
}

function switchMap(mapId) {
  if (gameState.socket && gameState.isConnected) {
    gameState.socket.emit('player:switchMap', { mapId });
    gameState.player.currentMap = mapId;
  }
}

function savePlayerData() {
  if (gameState.socket && gameState.isConnected) {
    gameState.socket.emit('player:save', {
      money: gameState.player.money,
      coins: gameState.player.coins,
      exp: gameState.player.exp,
      level: gameState.player.level,
      totalEarned: gameState.player.totalEarned,
      totalClicks: gameState.player.totalClicks,
      currentMap: gameState.player.currentMap,
      incomePerSecond: gameState.player.incomePerSecond,
      clickPower: gameState.player.clickPower,
      npcSpawnRate: gameState.player.npcSpawnRate,
      inventory: gameState.player.inventory,
      equippedItems: gameState.player.equippedItems,
      quests: gameState.player.quests,
      completedQuests: gameState.player.completedQuests
    });
  }
  Storage.save();
}

function requestLeaderboard(sortBy = 'money') {
  if (gameState.socket && gameState.isConnected) {
    gameState.socket.emit('leaderboard:request', { sortBy });
  }
}

function sendChatMessage(message, type = 'chat') {
  if (gameState.socket && gameState.isConnected && message.trim()) {
    gameState.socket.emit('player:chat', { message: message.trim(), type });
  }
}

// =====================
// NPC System
// =====================
const NPC_TYPES = [
  { emoji: '👨', name: 'Man', minSpend: 1, maxSpend: 5, chance: 0.4 },
  { emoji: '👩', name: 'Woman', minSpend: 1, maxSpend: 5, chance: 0.4 },
  { emoji: '👴', name: 'Elder', minSpend: 2, maxSpend: 8, chance: 0.1 },
  { emoji: '👵', name: 'Elder', minSpend: 2, maxSpend: 8, chance: 0.05 },
  { emoji: '🧑', name: 'Person', minSpend: 1, maxSpend: 4, chance: 0.05 }
];

const VIP_NPC = {
  emoji: '🤑',
  name: 'VIP Customer',
  multiplier: 5,
  chance: 0.05
};

function spawnNPC() {
  const isVIP = Math.random() < VIP_NPC.chance;
  let npcType;
  
  if (isVIP) {
    npcType = VIP_NPC;
  } else {
    const rand = Math.random();
    let cumulative = 0;
    for (const type of NPC_TYPES) {
      cumulative += type.chance;
      if (rand <= cumulative) {
        npcType = type;
        break;
      }
    }
    if (!npcType) npcType = NPC_TYPES[0];
  }
  
  const mapMultiplier = gameState.currentMapData?.incomeMultiplier || 1;
  const patience = Math.max(
    CONFIG.NPC_PATIENCE_MIN,
    CONFIG.NPC_PATIENCE_BASE / gameState.player.npcSpawnRate
  );
  
  const npc = {
    id: generateId(),
    type: npcType,
    isVIP: isVIP,
    baseSpend: isVIP ? 
      (npcType.minSpend + npcType.maxSpend) / 2 * npcType.multiplier :
      Math.random() * (npcType.maxSpend - npcType.minSpend) + npcType.minSpend,
    spend: 0,
    patience: patience * 1000,
    maxPatience: patience * 1000,
    spawnTime: Date.now(),
    position: {
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 50
    }
  };
  
  npc.spend = npc.baseSpend * mapMultiplier;
  
  gameState.npcs.push(npc);
  renderNPC(npc);
  
  // Schedule patience decay
  setTimeout(() => removeNPC(npc.id), npc.patience);
}

function removeNPC(npcId) {
  const index = gameState.npcs.findIndex(n => n.id === npcId);
  if (index !== -1) {
    gameState.npcs.splice(index, 1);
    const element = document.getElementById(`npc_${npcId}`);
    if (element) element.remove();
  }
}

function renderNPC(npc) {
  const container = document.getElementById('npcsContainer');
  const npcEl = document.createElement('div');
  npcEl.className = `npc ${npc.isVIP ? 'vip' : ''}`;
  npcEl.id = `npc_${npc.id}`;
  npcEl.style.left = npc.position.x + '%';
  npcEl.style.top = npc.position.y + '%';
  npcEl.innerHTML = `
    <div class="npc-bubble">💰 ${formatMoney(npc.spend)}</div>
    <div class="npc-avatar">${npc.type.emoji}</div>
    <div class="npc-timer">
      <div class="npc-timer-bar" id="npc_timer_${npc.id}"></div>
    </div>
  `;
  
  npcEl.addEventListener('click', () => serveNPC(npc));
  npcEl.addEventListener('touchstart', (e) => {
    e.preventDefault();
    npcEl.style.transform = 'scale(0.9)';
    serveNPC(npc);
  });
  container.appendChild(npcEl);
  
  // Start patience timer animation
  updateNPCTimer(npc);
}

function updateNPCTimer(npc) {
  const update = () => {
    const elapsed = Date.now() - npc.spawnTime;
    const remaining = Math.max(0, npc.patience - elapsed);
    const percent = (remaining / npc.maxPatience) * 100;
    
    const bar = document.getElementById(`npc_timer_${npc.id}`);
    if (bar) {
      bar.style.width = percent + '%';
      bar.style.background = percent > 50 ? '#00D9A5' : percent > 25 ? '#FFD93D' : '#FF6B6B';
    }
    
    if (remaining > 0 && gameState.npcs.find(n => n.id === npc.id)) {
      requestAnimationFrame(update);
    }
  };
  requestAnimationFrame(update);
}

function serveNPC(npc) {
  if (!gameState.npcs.find(n => n.id === npc.id)) return;
  
  const earnings = npc.spend * gameState.player.clickPower;
  addMoney(earnings);
  addExp(earnings * 0.5);
  gameState.player.totalClicks++;
  
  // Visual feedback
  showFloatingText(`+${formatMoney(earnings)}`, npc.position.x, npc.position.y, npc.isVIP ? 'vip' : 'positive');
  
  if (npc.isVIP) {
    soundManager.playVIP();
    showNotification('VIP Customer! Big sale!', 'success');
  } else {
    soundManager.playCoin();
  }
  
  // Update quest progress
  updateQuestProgress('earn', earnings);
  
  removeNPC(npc.id);
  updateUI();
}

function updateNPCs() {
  // Check for expired NPCs
  const now = Date.now();
  for (const npc of [...gameState.npcs]) {
    if (now - npc.spawnTime > npc.patience) {
      removeNPC(npc.id);
    }
  }
}

// =====================
// Player Actions
// =====================
function clickSell() {
  const baseAmount = gameState.player.clickPower;
  const mapMultiplier = gameState.currentMapData?.incomeMultiplier || 1;
  const earnings = baseAmount * mapMultiplier;
  
  addMoney(earnings);
  addExp(earnings * 0.3);
  gameState.player.totalClicks++;
  
  // Visual feedback
  const button = document.getElementById('sellButton');
  const rect = button.getBoundingClientRect();
  const container = document.getElementById('mapContainer');
  const containerRect = container.getBoundingClientRect();
  
  const x = ((rect.left + rect.width / 2) - containerRect.left) / containerRect.width * 100;
  const y = ((rect.top) - containerRect.top) / containerRect.height * 100;
  
  showFloatingText(`+${formatMoney(earnings)}`, x, y, 'positive');
  
  soundManager.playClick();
  soundManager.playCoin();
  
  // Update quest progress
  updateQuestProgress('click', 1);
  updateQuestProgress('earn', earnings);
  
  // Notify other players
  if (gameState.socket && gameState.isConnected) {
    gameState.socket.emit('player:action', {
      actionType: 'sell',
      amount: earnings
    });
  }
  
  updateUI();
}

function addMoney(amount) {
  gameState.player.money += amount;
  gameState.player.totalEarned += amount;
  
  // Award coins based on money earned (10% conversion rate)
  const coinsEarned = Math.floor(amount * 0.1);
  if (coinsEarned > 0) {
    addCoins(coinsEarned);
  }
}

function addCoins(amount) {
  gameState.player.coins += amount;
}

function addExp(amount) {
  const expNeeded = getExpForLevel(gameState.player.level);
  const oldLevel = gameState.player.level;
  
  gameState.player.exp += amount;
  
  // Check for level up
  while (gameState.player.exp >= getExpForLevel(gameState.player.level)) {
    gameState.player.exp -= getExpForLevel(gameState.player.level);
    gameState.player.level++;
  }
  
  if (gameState.player.level > oldLevel) {
    onLevelUp(gameState.player.level);
  }
}

function onLevelUp(newLevel) {
  soundManager.playLevelUp();
  
  // Show level up modal
  document.getElementById('newLevel').textContent = newLevel;
  document.getElementById('levelUpModal').classList.remove('hidden');
  
  // Bonus reward
  const bonusExp = 10 * newLevel;
  gameState.player.exp += bonusExp;
  document.getElementById('levelUpExp').textContent = bonusExp;
  
  // Update quest progress
  updateQuestProgress('level', 1);
}

// =====================
// Quest System
// =====================
function initQuests() {
  // Default quest templates
  gameState.questTemplates = [
    { id: 'first_sale', name: 'First Sale', description: 'Make your first sale', type: 'earn', target: 10, rewardMoney: 50, rewardExp: 20, difficulty: 'easy' },
    { id: 'earning_100', name: 'Getting Started', description: 'Earn $100 total', type: 'earn', target: 100, rewardMoney: 100, rewardExp: 50, difficulty: 'easy' },
    { id: 'click_master', name: 'Click Master', description: 'Click 50 times', type: 'click', target: 50, rewardMoney: 75, rewardExp: 30, difficulty: 'easy' },
    { id: 'level_up', name: 'Level Up!', description: 'Reach level 3', type: 'level', target: 3, rewardMoney: 200, rewardExp: 100, difficulty: 'medium' },
    { id: 'rich_seller', name: 'Rich Seller', description: 'Earn $1000 total', type: 'earn', target: 1000, rewardMoney: 500, rewardExp: 200, difficulty: 'medium' },
    { id: 'click_legend', name: 'Click Legend', description: 'Click 500 times', type: 'click', target: 500, rewardMoney: 300, rewardExp: 150, difficulty: 'hard' },
    { id: 'tycoon', name: 'Tycoon', description: 'Earn $10,000 total', type: 'earn', target: 10000, rewardMoney: 2000, rewardExp: 500, difficulty: 'hard' }
  ];
  
  // Initialize active quests for new players
  if (gameState.player.quests.length === 0) {
    assignNewQuests();
  }
  
  renderQuests();
}

function assignNewQuests() {
  // Assign quests based on player level
  const availableQuests = gameState.questTemplates.filter(q => {
    const alreadyHas = gameState.player.quests.find(aq => aq.templateId === q.id);
    const completed = gameState.player.completedQuests.includes(q.id);
    return !alreadyHas && !completed;
  });
  
  // Assign up to 3 quests
  const toAssign = availableQuests.slice(0, 3);
  
  for (const quest of toAssign) {
    gameState.player.quests.push({
      templateId: quest.id,
      progress: 0,
      completed: false,
      claimed: false
    });
  }
}

function updateQuestProgress(type, amount) {
  let changed = false;
  
  for (const quest of gameState.player.quests) {
    if (quest.completed || quest.claimed) continue;
    
    const template = gameState.questTemplates.find(t => t.id === quest.templateId);
    if (!template || template.type !== type) continue;
    
    if (type === 'level') {
      // Special handling for level quests
      if (gameState.player.level >= template.target && quest.progress < template.target) {
        quest.progress = template.target;
        changed = true;
      }
    } else {
      quest.progress += amount;
      changed = true;
    }
    
    // Check completion
    if (quest.progress >= template.target && !quest.completed) {
      quest.completed = true;
      onQuestComplete(quest);
    }
  }
  
  if (changed) {
    renderQuests();
  }
}

function onQuestComplete(quest) {
  const template = gameState.questTemplates.find(t => t.id === quest.templateId);
  if (!template) return;
  
  soundManager.playQuestComplete();
  
  // Show modal (queue if multiple)
  setTimeout(() => {
    document.getElementById('completedQuestName').textContent = template.name;
    document.getElementById('questMoneyReward').textContent = template.rewardMoney;
    document.getElementById('questExpReward').textContent = template.rewardExp;
    document.getElementById('questCompleteModal').classList.remove('hidden');
    
    // Store pending quest reward
    gameState.pendingQuestReward = {
      quest: quest,
      template: template
    };
  }, 500);
}

function claimQuestReward(quest) {
  const template = gameState.questTemplates.find(t => t.id === quest.templateId);
  if (!template || !quest.completed || quest.claimed) return;
  
  quest.claimed = true;
  gameState.player.completedQuests.push(template.id);
  
  addMoney(template.rewardMoney);
  addExp(template.rewardExp);
  
  gameState.pendingQuestReward = null;
  
  // Assign new quest
  assignNewQuests();
  
  renderQuests();
  updateUI();
  savePlayerData();
}

// =====================
// Shop System
// =====================
function initShop() {
  const lang = window.i18n?.currentLang() || 'vi';
  const isVi = lang === 'vi';

  gameState.shopItems = [
    // Income upgrades
    { id: 'better_sign', name: isVi ? 'Biển hiệu tốt' : 'Better Sign', type: 'upgrade', description: isVi ? '+1 thu nhập/giây' : '+1 income/sec', price: 50, effect: 'incomePerSecond', effectValue: 1, category: 'upgrades', icon: '📋' },
    { id: 'loud_speaker', name: isVi ? 'Loa phóng thanh' : 'Loud Speaker', type: 'upgrade', description: isVi ? '+2 thu nhập/giây' : '+2 income/sec', price: 150, effect: 'incomePerSecond', effectValue: 2, category: 'upgrades', icon: '📢' },
    { id: 'marketing_flyers', name: isVi ? 'Tờ rơi quảng cáo' : 'Marketing Flyers', type: 'upgrade', description: isVi ? '+5 thu nhập/giây' : '+5 income/sec', price: 500, effect: 'incomePerSecond', effectValue: 5, category: 'upgrades', icon: '📄' },
    { id: 'neon_sign', name: isVi ? 'Đèn neon' : 'Neon Sign', type: 'upgrade', description: isVi ? '+10 thu nhập/giây' : '+10 income/sec', price: 1500, effect: 'incomePerSecond', effectValue: 10, category: 'upgrades', icon: '💡' },
    { id: 'digital_display', name: isVi ? 'Màn hình kỹ thuật số' : 'Digital Display', type: 'upgrade', description: isVi ? '+25 thu nhập/giây' : '+25 income/sec', price: 5000, effect: 'incomePerSecond', effectValue: 25, category: 'upgrades', icon: '📺' },

    // Click power upgrades
    { id: 'friendly_smile', name: isVi ? 'Nụ cười thân thiện' : 'Friendly Smile', type: 'upgrade', description: isVi ? '+0.5 sức mạnh click' : '+0.5 click power', price: 30, effect: 'clickPower', effectValue: 0.5, category: 'upgrades', icon: '😊' },
    { id: 'sales_pitch', name: isVi ? 'Kịch bản bán hàng' : 'Sales Pitch', type: 'upgrade', description: isVi ? '+1 sức mạnh click' : '+1 click power', price: 100, effect: 'clickPower', effectValue: 1, category: 'upgrades', icon: '🗣️' },
    { id: 'persuasion', name: isVi ? 'Sự thuyết phục' : 'Persuasion', type: 'upgrade', description: isVi ? '+2.5 sức mạnh click' : '+2.5 click power', price: 300, effect: 'clickPower', effectValue: 2.5, category: 'upgrades', icon: '💬' },
    { id: 'charisma', name: isVi ? 'Duyên dáng' : 'Charisma', type: 'upgrade', description: isVi ? '+5 sức mạnh click' : '+5 click power', price: 1000, effect: 'clickPower', effectValue: 5, category: 'upgrades', icon: '⭐' },

    // NPC spawn rate upgrades
    { id: 'attractive_booth', name: isVi ? 'Quầy hấp dẫn' : 'Attractive Booth', type: 'upgrade', description: isVi ? '+10% tỷ lệ NPC' : '+10% NPC spawn', price: 200, effect: 'npcSpawnRate', effectValue: 0.1, category: 'upgrades', icon: '🏪' },
    { id: 'music_player', name: isVi ? 'Máy nghe nhạc' : 'Music Player', type: 'upgrade', description: isVi ? '+25% tỷ lệ NPC' : '+25% NPC spawn', price: 600, effect: 'npcSpawnRate', effectValue: 0.25, category: 'upgrades', icon: '🎵' },

    // Clothing - More options
    { id: 'casual_shirt', name: isVi ? 'Áo thường ngày' : 'Casual Shirt', type: 'cosmetic', description: isVi ? 'Trông thật ngầu!' : 'Look cool!', price: 100, category: 'clothing', icon: '👕' },
    { id: 'business_suit', name: isVi ? 'Vest công sở' : 'Business Suit', type: 'cosmetic', description: isVi ? 'Phong cách chuyên nghiệp' : 'Professional look', price: 500, category: 'clothing', icon: '🤵' },
    { id: 'sporty_jacket', name: isVi ? 'Áo khoác thể thao' : 'Sporty Jacket', type: 'cosmetic', description: isVi ? 'Phong cách năng động' : 'Active style', price: 250, category: 'clothing', icon: '🧥' },
    { id: 'hoodie', name: isVi ? 'Áo hoodie' : 'Hoodie', type: 'cosmetic', description: isVi ? 'Thoải mái và thời trang' : 'Comfy and stylish', price: 180, category: 'clothing', icon: '👚' },
    { id: 'tank_top', name: isVi ? 'Áo ba lỗ' : 'Tank Top', type: 'cosmetic', description: isVi ? 'Mát mẻ mùa hè' : 'Summer cool', price: 80, category: 'clothing', icon: '🎽' },
    { id: 'polo_shirt', name: isVi ? 'Áo polo' : 'Polo Shirt', type: 'cosmetic', description: isVi ? 'Thanh lịch' : 'Elegant', price: 200, category: 'clothing', icon: '👔' },
    { id: 'traditional_shirt', name: isVi ? 'Áo dài truyền thống' : 'Traditional Shirt', type: 'cosmetic', description: isVi ? 'Văn hóa Việt' : 'Vietnamese culture', price: 350, category: 'clothing', icon: '👘' },
    { id: 'raincoat', name: isVi ? 'Áo mưa' : 'Raincoat', type: 'cosmetic', description: isVi ? 'Chống nước' : 'Waterproof', price: 120, category: 'clothing', icon: '🥽' },

    // Accessories - More options
    { id: 'cool_sunglasses', name: isVi ? 'Kính râm ngầu' : 'Cool Sunglasses', type: 'cosmetic', description: isVi ? 'Luôn ngầu!' : 'Stay shady', price: 150, category: 'accessories', icon: '🕶️' },
    { id: 'golden_watch', name: isVi ? 'Đồng hồ vàng' : 'Golden Watch', type: 'cosmetic', description: isVi ? 'Khoe với mọi người' : 'Flex on them', price: 1000, category: 'accessories', icon: '⌚' },
    { id: 'fancy_hat', name: isVi ? 'Mũ sang trọng' : 'Fancy Hat', type: 'cosmetic', description: isVi ? 'Đẳng cấp cao' : 'Top class', price: 400, category: 'accessories', icon: '🎩' },
    { id: 'baseball_cap', name: isVi ? 'Mũ lưỡi trai' : 'Baseball Cap', type: 'cosmetic', description: isVi ? 'Thể thao' : 'Sporty', price: 100, category: 'accessories', icon: '🧢' },
    { id: 'beanie', name: isVi ? 'Mũ len' : 'Beanie', type: 'cosmetic', description: isVi ? 'Ấm áp' : 'Warm', price: 90, category: 'accessories', icon: '🧶' },
    { id: 'headphones', name: isVi ? 'Tai nghe' : 'Headphones', type: 'cosmetic', description: isVi ? 'Yêu âm nhạc' : 'Music lover', price: 300, category: 'accessories', icon: '🎧' },
    { id: 'backpack', name: isVi ? 'Balo' : 'Backpack', type: 'cosmetic', description: isVi ? 'Tiện dụng' : 'Practical', price: 180, category: 'accessories', icon: '🎒' },
    { id: 'necklace', name: isVi ? 'Dây chuyền' : 'Necklace', type: 'cosmetic', description: isVi ? 'Tỏa sáng' : 'Shine bright', price: 500, category: 'accessories', icon: '📿' },
    { id: 'bow_tie', name: isVi ? 'Nơ cổ' : 'Bow Tie', type: 'cosmetic', description: isVi ? 'Quý ông' : 'Gentleman', price: 220, category: 'accessories', icon: '🎀' },
    { id: 'scarf', name: isVi ? 'Khăn choàng' : 'Scarf', type: 'cosmetic', description: isVi ? 'Thời trang' : 'Fashionable', price: 160, category: 'accessories', icon: '🧣' },

    // REDEMPTION ITEMS - Special items that can only be bought with coins
    { id: 'rare_skin_gold', name: isVi ? '🌟 Skin Vàng Hiếm' : '🌟 Rare Gold Skin', type: 'redemption', description: isVi ? 'Skin đặc biệt - Chỉ đổi bằng xu' : 'Special skin - Coins only', price: 500, coinPrice: 500, category: 'redemption', icon: '🌟', currency: 'coins' },
    { id: 'rare_skin_diamond', name: isVi ? '💎 Skin Kim Cương' : '💎 Diamond Skin', type: 'redemption', description: isVi ? 'Skin kim cương cao cấp' : 'Premium diamond skin', price: 1000, coinPrice: 1000, category: 'redemption', icon: '💎', currency: 'coins' },
    { id: 'rare_skin_crystal', name: isVi ? '🔮 Skin Pha Lê' : '🔮 Crystal Skin', type: 'redemption', description: isVi ? 'Skin pha lê huyền bí' : 'Mysterious crystal skin', price: 750, coinPrice: 750, category: 'redemption', icon: '🔮', currency: 'coins' },
    { id: 'rare_skin_rainbow', name: isVi ? '🌈 Skin Cầu Vồng' : '🌈 Rainbow Skin', type: 'redemption', description: isVi ? 'Skin cầu vồng rực rỡ' : 'Vibrant rainbow skin', price: 1500, coinPrice: 1500, category: 'redemption', icon: '🌈', currency: 'coins' },
    { id: 'mega_income_boost', name: isVi ? '🚀 Tăng Thu Nhập Khổng Lồ' : '🚀 Mega Income Boost', type: 'redemption', description: isVi ? '+50 thu nhập/giây' : '+50 income/sec', price: 10000, coinPrice: 2000, category: 'redemption', icon: '🚀', effect: 'incomePerSecond', effectValue: 50, currency: 'coins' },
    { id: 'mega_click_boost', name: isVi ? '💪 Tăng Sức Mạnh Click' : '💪 Mega Click Boost', type: 'redemption', description: isVi ? '+20 sức mạnh click' : '+20 click power', price: 5000, coinPrice: 1000, category: 'redemption', icon: '💪', effect: 'clickPower', effectValue: 20, currency: 'coins' },
    { id: 'legendary_crown', name: isVi ? '👑 Vương Miện Huyền Thoại' : '👑 Legendary Crown', type: 'redemption', description: isVi ? 'Biểu tượng đẳng cấp' : 'Symbol of legend', price: 2000, coinPrice: 2000, category: 'redemption', icon: '👑', currency: 'coins' },
    { id: 'magic_wand', name: isVi ? '🪄 Đũa Phép Thuật' : '🪄 Magic Wand', type: 'redemption', description: isVi ? 'Phép màu cho việc bán hàng' : 'Magic for selling', price: 1200, coinPrice: 1200, category: 'redemption', icon: '🪄', currency: 'coins' },
    { id: 'treasure_chest', name: isVi ? '📦 Rương Báu Vật' : '📦 Treasure Chest', type: 'redemption', description: isVi ? 'Chứa phần thưởng ngẫu nhiên' : 'Contains random rewards', price: 500, coinPrice: 500, category: 'redemption', icon: '📦', currency: 'coins' }
  ];

  renderShop('upgrades');
}

function buyItem(itemId) {
  const item = gameState.shopItems.find(i => i.id === itemId);
  if (!item) return;

  // Check if already owned (for cosmetics)
  if (item.type === 'cosmetic' || item.type === 'redemption') {
    const owned = gameState.player.inventory.find(i => i.itemId === itemId);
    if (owned) {
      showNotification('Already owned!', 'error');
      soundManager.playError();
      return;
    }
  }

  // Check currency type (coins or money)
  const useCoins = item.currency === 'coins';
  const currency = useCoins ? item.coinPrice : item.price;
  const playerCurrency = useCoins ? gameState.player.coins : gameState.player.money;

  if (playerCurrency < currency) {
    showNotification(`Not enough ${useCoins ? 'coins' : 'money'}!`, 'error');
    soundManager.playError();
    return;
  }

  // Purchase
  if (useCoins) {
    gameState.player.coins -= item.coinPrice;
  } else {
    gameState.player.money -= item.price;
  }
  soundManager.playPurchase();

  if (item.type === 'upgrade' || item.type === 'redemption') {
    // Apply upgrade effect
    if (item.effect) {
      gameState.player[item.effect] += item.effectValue;
    }

    // Add to inventory (for tracking purchases)
    const existing = gameState.player.inventory.find(i => i.itemId === itemId);
    if (existing) {
      existing.count++;
    } else {
      gameState.player.inventory.push({ itemId, count: 1, type: item.type, category: item.category, name: item.name, icon: item.icon });
    }
  } else if (item.type === 'cosmetic') {
    // Add cosmetic to inventory
    gameState.player.inventory.push({
      itemId,
      count: 1,
      type: item.type,
      category: item.category,
      name: item.name,
      icon: item.icon
    });
  }

  showNotification(`Purchased ${item.name}!`, 'success');
  renderShop(document.querySelector('.shop-tab.active')?.dataset?.category || 'upgrades');
  renderInventory();
  updateUI();
  savePlayerData();
}

function equipItem(itemId) {
  const invItem = gameState.player.inventory.find(i => i.itemId === itemId);
  if (!invItem || invItem.type !== 'cosmetic') return;
  
  // Check if already equipped
  const alreadyEquipped = gameState.player.equippedItems.includes(itemId);
  
  if (alreadyEquipped) {
    // Unequip
    gameState.player.equippedItems = gameState.player.equippedItems.filter(id => id !== itemId);
  } else {
    // Equip (remove others in same category)
    const category = invItem.category;
    const categoryItems = gameState.player.inventory
      .filter(i => i.category === category && i.type === 'cosmetic')
      .map(i => i.itemId);
    
    gameState.player.equippedItems = gameState.player.equippedItems.filter(id => !categoryItems.includes(id));
    gameState.player.equippedItems.push(itemId);
  }
  
  updatePlayerAvatar();
  renderInventory();
  savePlayerData();
}

// =====================
// Map System
// =====================
function initMaps() {
  gameState.maps = [
    { id: 'street', name: 'Street', description: 'Beginner area', incomeMultiplier: 1, unlockRequirement: 'none', backgroundColor: 'linear-gradient(180deg, #87CEEB 0%, #98D8E8 100%)', orderIndex: 0 },
    { id: 'night_market', name: 'Night Market', description: 'Bustling night market', incomeMultiplier: 1.5, unlockRequirement: 'level:5', backgroundColor: 'linear-gradient(180deg, #2C3E50 0%, #4CA1AF 100%)', orderIndex: 1 },
    { id: 'city_center', name: 'City Center', description: 'Busy city center', incomeMultiplier: 2, unlockRequirement: 'level:10', backgroundColor: 'linear-gradient(180deg, #3498DB 0%, #2ECC71 100%)', orderIndex: 2 },
    { id: 'mall', name: 'Shopping Mall', description: 'Luxury shopping mall', incomeMultiplier: 3, unlockRequirement: 'level:20', backgroundColor: 'linear-gradient(180deg, #9B59B6 0%, #E91E63 100%)', orderIndex: 3 }
  ];
  
  renderMaps();
  loadMap(gameState.player.currentMap);
}

function loadMap(mapId) {
  const map = gameState.maps.find(m => m.id === mapId);
  if (!map) return;
  
  gameState.currentMapData = map;
  gameState.player.currentMap = mapId;
  
  // Update background
  const bg = document.getElementById('mapBackground');
  bg.style.background = map.backgroundColor;
  
  // Update map info
  document.getElementById('currentMapName').textContent = map.name;
  document.getElementById('currentMapMultiplier').textContent = map.incomeMultiplier;
  
  // Switch to game panel
  switchPanel('game');
  
  soundManager.playMapChange();
  showNotification(`Entered ${map.name}`, 'info');
  
  // Notify server
  if (gameState.socket && gameState.isConnected) {
    switchMap(mapId);
  }
  
  renderMaps();
}

// =====================
// Payment Simulation
// =====================
function simulatePayment(amount, price) {
  // Show confirmation
  if (confirm(`Simulate purchase: $${price} for ${amount} coins?`)) {
    // Simulate processing delay
    showNotification('Processing payment...', 'info');
    
    setTimeout(() => {
      // Add coins (we'll use money as coins for simplicity)
      gameState.player.money += amount;
      showNotification(`Received ${amount} coins!`, 'success');
      soundManager.playCoin();
      updateUI();
      savePlayerData();
    }, 1500);
  }
}

// =====================
// UI Functions
// =====================
function updateUI() {
  // Player info
  document.getElementById('playerNameDisplay').textContent = gameState.player.name;
  document.getElementById('levelDisplay').textContent = gameState.player.level;
  document.getElementById('levelBadge').textContent = `Lv.${gameState.player.level}`;
  document.getElementById('moneyDisplay').textContent = formatMoney(gameState.player.money);
  document.getElementById('coinsDisplay').textContent = formatNumber(gameState.player.coins);
  document.getElementById('incomeDisplay').textContent = `+${formatMoney(gameState.player.incomePerSecond)}/s`;
  document.getElementById('clickPowerDisplay').textContent = `+${formatMoney(gameState.player.clickPower)}`;

  // EXP bar
  const expNeeded = getExpForLevel(gameState.player.level);
  const expPercent = (gameState.player.exp / expNeeded) * 100;
  document.getElementById('expBar').style.width = expPercent + '%';
  document.getElementById('expDisplay').textContent = Math.floor(gameState.player.exp);
  document.getElementById('expNeeded').textContent = Math.floor(expNeeded);

  // Stats
  document.getElementById('totalClicks').textContent = formatNumber(gameState.player.totalClicks);
  document.getElementById('totalEarned').textContent = formatMoney(gameState.player.totalEarned);

  const playTime = Math.floor((Date.now() - gameState.playStartTime) / 60000);
  document.getElementById('playTime').textContent = playTime + 'm';

  // Update avatar
  updatePlayerAvatar();
}

function updatePlayerAvatar() {
  // Get equipped avatar items
  const avatarDisplay = document.getElementById('playerAvatarDisplay');
  const characterAvatar = document.getElementById('characterAvatar');
  
  // Base avatar from player setting
  const avatars = {
    'seller': '🧑‍💼',
    'chef': '👨‍🍳',
    'artist': '🧑‍🎨',
    'student': '🧑‍🎓',
    'worker': '👷',
    'cool': '😎'
  };
  
  let baseAvatar = avatars[gameState.player.avatar] || '🧑‍💼';
  
  // Add equipped accessories
  const equippedAccessory = gameState.player.equippedItems.find(id => {
    const item = gameState.player.inventory.find(i => i.itemId === id);
    return item && item.category === 'accessory';
  });
  
  if (equippedAccessory) {
    const item = gameState.player.inventory.find(i => i.itemId === equippedAccessory);
    if (item) {
      baseAvatar = item.icon + baseAvatar;
    }
  }
  
  avatarDisplay.textContent = baseAvatar;
  characterAvatar.textContent = baseAvatar;
}

function renderShop(category) {
  const container = document.getElementById('shopItems');
  container.innerHTML = '';

  const items = gameState.shopItems.filter(i => i.category === category);

  for (const item of items) {
    const owned = gameState.player.inventory.find(i => i.itemId === item.id);
    const useCoins = item.currency === 'coins';
    const currency = useCoins ? item.coinPrice : item.price;
    const playerCurrency = useCoins ? gameState.player.coins : gameState.player.money;
    const canAfford = playerCurrency >= currency;

    const el = document.createElement('div');
    el.className = `shop-item ${owned ? 'owned' : ''} ${item.type === 'redemption' ? 'redemption-item' : ''}`;
    el.innerHTML = `
      <div class="shop-item-icon">${item.icon || '📦'}</div>
      <div class="shop-item-name">${item.name}</div>
      <div class="shop-item-description">${item.description}</div>
      <div class="shop-item-price">
        <span>${useCoins ? '🪙' : '💰'} ${formatNumber(currency)}</span>
        <button ${!canAfford || owned ? 'disabled' : ''}>
          ${owned ? 'Owned' : (useCoins ? 'Redeem' : 'Buy')}
        </button>
      </div>
    `;

    if (!owned) {
      el.querySelector('button').addEventListener('click', () => buyItem(item.id));
    }

    container.appendChild(el);
  }
}

function renderMaps() {
  const container = document.getElementById('mapsGrid');
  container.innerHTML = '';
  
  for (const map of gameState.maps) {
    const unlocked = checkUnlockRequirement(map.unlockRequirement, gameState.player);
    const isCurrent = gameState.player.currentMap === map.id;
    
    const el = document.createElement('div');
    el.className = `map-card ${!unlocked ? 'locked' : ''} ${isCurrent ? 'current' : ''}`;
    el.style.background = map.backgroundColor;
    el.innerHTML = `
      ${!unlocked ? '<span class="map-card-lock">🔒</span>' : ''}
      <div class="map-card-name">${map.name}</div>
      <div class="map-card-desc">${map.description}</div>
      <div class="map-card-multiplier">💰 x${map.incomeMultiplier} income</div>
      ${!unlocked ? `<div class="map-card-requirement">Requires: ${map.unlockRequirement}</div>` : ''}
    `;
    
    if (unlocked && !isCurrent) {
      el.addEventListener('click', () => loadMap(map.id));
    }
    
    container.appendChild(el);
  }
}

function renderQuests(filter = 'active') {
  const container = document.getElementById('questsList');
  container.innerHTML = '';
  
  let questsToShow = [];
  
  if (filter === 'active') {
    questsToShow = gameState.player.quests.filter(q => !q.claimed);
  } else if (filter === 'completed') {
    questsToShow = gameState.player.quests.filter(q => q.claimed);
  } else if (filter === 'available') {
    questsToShow = gameState.questTemplates.filter(t => 
      !gameState.player.quests.find(q => q.templateId === t.id) &&
      !gameState.player.completedQuests.includes(t.id)
    );
  }
  
  for (const questData of questsToShow) {
    const template = filter === 'available' ? questData : 
      gameState.questTemplates.find(t => t.id === questData.templateId);
    const progress = filter === 'available' ? 0 : questData.progress;
    const completed = filter === 'available' ? false : questData.completed;
    const claimed = filter === 'available' ? false : questData.claimed;
    
    const percent = Math.min(100, (progress / template.target) * 100);
    
    const el = document.createElement('div');
    el.className = `quest-item ${claimed ? 'completed' : ''}`;
    el.innerHTML = `
      <div class="quest-header">
        <span class="quest-name">${template.name}</span>
        <span class="quest-difficulty ${template.difficulty}">${template.difficulty}</span>
      </div>
      <div class="quest-description">${template.description}</div>
      ${filter !== 'available' ? `
      <div class="quest-progress">
        <div class="quest-progress-bar">
          <div class="quest-progress-fill" style="width: ${percent}%"></div>
        </div>
        <small>${Math.floor(progress)} / ${template.target}</small>
      </div>
      ` : ''}
      <div class="quest-rewards">
        <span>💰 +${template.rewardMoney}</span>
        <span>⭐ +${template.rewardExp} EXP</span>
        ${completed && !claimed ? `<button class="quest-claim-btn">Claim Reward</button>` : ''}
      </div>
    `;
    
    if (completed && !claimed) {
      el.querySelector('.quest-claim-btn').addEventListener('click', () => {
        claimQuestReward(questData);
      });
    }
    
    container.appendChild(el);
  }
}

function renderInventory(filter = 'all') {
  const container = document.getElementById('inventoryItems');
  container.innerHTML = '';
  
  const items = gameState.player.inventory.filter(i => 
    filter === 'all' ? true : i.category === filter
  );
  
  if (items.length === 0) {
    container.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No items yet</p>';
    return;
  }
  
  for (const invItem of items) {
    const shopItem = gameState.shopItems.find(s => s.id === invItem.itemId);
    const isEquipped = gameState.player.equippedItems.includes(invItem.itemId);
    
    const el = document.createElement('div');
    el.className = `inv-item ${isEquipped ? 'equipped' : ''}`;
    el.innerHTML = `
      <div class="inv-item-icon">${invItem.icon || shopItem?.icon || '📦'}</div>
      <div class="inv-item-name">${invItem.name || shopItem?.name || invItem.itemId}</div>
      <div class="inv-item-type">${invItem.category}</div>
      ${invItem.count > 1 ? `<div class="inv-item-count">x${invItem.count}</div>` : ''}
    `;
    
    if (invItem.type === 'cosmetic') {
      el.addEventListener('click', () => equipItem(invItem.itemId));
    }
    
    container.appendChild(el);
  }
}

function renderLeaderboard(leaderboard) {
  const container = document.getElementById('leaderboardList');
  container.innerHTML = '';

  const avatars = {
    'seller': '🧑‍💼',
    'chef': '👨‍🍳',
    'artist': '🧑‍🎨',
    'student': '🧑‍🎓',
    'worker': '👷',
    'cool': '😎',
    'default': '🧑‍💼'
  };

  // Get current filter type
  const activeFilter = document.querySelector('.lb-filter.active');
  const filterType = activeFilter?.dataset?.type || 'money';

  for (const entry of leaderboard) {
    const isTop3 = entry.rank <= 3;
    const rankClass = entry.rank === 1 ? 'gold' : entry.rank === 2 ? 'silver' : entry.rank === 3 ? 'bronze' : '';

    let valueDisplay;
    let valueIcon;
    
    switch (filterType) {
      case 'coins':
        valueDisplay = formatNumber(entry.coins || 0);
        valueIcon = '🪙';
        break;
      case 'level':
        valueDisplay = entry.level;
        valueIcon = '⭐';
        break;
      case 'earned':
        valueDisplay = formatMoney(entry.totalEarned || 0);
        valueIcon = '💵';
        break;
      default:
        valueDisplay = formatMoney(entry.money);
        valueIcon = '💰';
    }

    const el = document.createElement('div');
    el.className = `lb-entry ${isTop3 ? 'top-3' : ''}`;
    el.innerHTML = `
      <span class="lb-rank ${rankClass}">${entry.rank}</span>
      <span class="lb-avatar">${avatars[entry.avatar] || '🧑‍💼'}</span>
      <div class="lb-info">
        <div class="lb-name">${entry.name}</div>
        <div class="lb-level">Level ${entry.level}</div>
      </div>
      <span class="lb-value">${valueIcon} ${valueDisplay}</span>
    `;

    container.appendChild(el);
  }
}

function renderMiniLeaderboard(leaderboard) {
  const container = document.getElementById('miniLeaderboardList');
  container.innerHTML = '';
  
  const avatars = {
    'seller': '🧑‍💼',
    'chef': '👨‍🍳',
    'artist': '🧑‍🎨',
    'student': '🧑‍🎓',
    'worker': '👷',
    'cool': '😎',
    'default': '🧑‍💼'
  };
  
  for (const entry of leaderboard) {
    const el = document.createElement('div');
    el.className = 'mini-player';
    el.innerHTML = `
      <span class="rank">#${entry.rank}</span>
      <span class="avatar">${avatars[entry.avatar] || '🧑‍💼'}</span>
      <span class="name">${entry.name}</span>
      <span class="money">${formatMoney(entry.money)}</span>
    `;
    
    container.appendChild(el);
  }
}

function renderOtherPlayers() {
  const container = document.getElementById('playersContainer');
  container.innerHTML = '';
  
  const avatars = {
    'seller': '🧑‍💼',
    'chef': '👨‍🍳',
    'artist': '🧑‍🎨',
    'student': '🧑‍🎓',
    'worker': '👷',
    'cool': '😎',
    'default': '🧑‍💼'
  };
  
  for (const player of gameState.otherPlayers) {
    const el = document.createElement('div');
    el.className = 'other-player';
    el.style.left = (20 + Math.random() * 60) + '%';
    el.style.top = (20 + Math.random() * 40) + '%';
    el.innerHTML = `
      <div class="other-player-avatar">${avatars[player.avatar] || '🧑‍💼'}</div>
      <div class="other-player-name">${player.name}</div>
      <div class="other-player-money">${formatMoney(player.money)}</div>
    `;
    
    container.appendChild(el);
  }
}

function updateOnlineCount(count) {
  document.getElementById('onlineCount').textContent = count !== undefined ? count : gameState.otherPlayers.length + 1;
}

function addChatMessage(playerName, message, type = 'chat') {
  const container = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = `chat-message ${type}`;
  el.innerHTML = `
    <span class="player-name">${playerName}:</span>
    <span class="message-text">${type === 'emote' ? message : escapeHtml(message)}</span>
  `;
  
  container.appendChild(el);
  container.scrollTop = container.scrollHeight;
  
  // Limit messages
  while (container.children.length > 50) {
    container.removeChild(container.firstChild);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showFloatingText(text, x, y, type = 'positive') {
  const container = document.getElementById('floatingTextContainer');
  const el = document.createElement('div');
  el.className = `floating-text ${type}`;
  el.textContent = text;
  el.style.left = x + '%';
  el.style.top = y + '%';
  
  container.appendChild(el);
  
  setTimeout(() => el.remove(), 1000);
}

function showNotification(message, type = 'info') {
  const toast = document.getElementById('notificationToast');
  toast.textContent = message;
  toast.className = `notification-toast ${type} show`;
  
  soundManager.playNotification();
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function switchPanel(panelId) {
  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.panel === panelId);
  });
  
  // Update panels
  document.querySelectorAll('.panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === panelId + 'Panel');
  });
}

// =====================
// Event Listeners Setup
// =====================
function setupEventListeners() {
  // Login
  document.getElementById('startBtn').addEventListener('click', () => {
    const name = document.getElementById('playerName').value.trim() || 'Seller';
    const avatar = document.querySelector('.avatar-option.selected').dataset.avatar;
    
    soundManager.init();
    joinGame(name, avatar);
    
    // Switch screens
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');
    
    // Initialize game systems
    initMaps();
    initShop();
    initQuests();
    
    // Start game loops
    startGameLoops();
  });
  
  // Avatar selection
  document.querySelectorAll('.avatar-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.player.avatar = btn.dataset.avatar;
    });
  });
  
  // Sell button (with touch support)
  const sellBtn = document.getElementById('sellButton');
  sellBtn.addEventListener('click', clickSell);
  sellBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    sellBtn.style.transform = 'translateX(-50%) scale(0.95)';
    clickSell();
  });
  sellBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    sellBtn.style.transform = 'translateX(-50%) scale(1)';
  });

  // Navigation (with touch support)
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchPanel(btn.dataset.panel);
    });
    btn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      btn.style.transform = 'scale(0.95)';
      switchPanel(btn.dataset.panel);
    });
    btn.addEventListener('touchend', (e) => {
      e.preventDefault();
      btn.style.transform = 'scale(1)';
    });
  });
  
  // Language toggle on login screen
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      window.i18n.setLanguage(btn.dataset.lang);
    });
  });

  // Language toggle button in game
  document.getElementById('langToggleBtn').addEventListener('click', () => {
    const currentLang = window.i18n.currentLang();
    const newLang = currentLang === 'vi' ? 'en' : 'vi';
    window.i18n.setLanguage(newLang);
    document.getElementById('langToggleBtn').textContent = newLang === 'vi' ? '🇻🇳' : '🇬🇧';
    
    // Re-render shop with new language
    initShop();
    renderInventory();
  });

  // Shop tabs
  document.querySelectorAll('.shop-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.shop-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderShop(tab.dataset.category);
    });
  });
  
  // Quest filters
  document.querySelectorAll('.quest-filter').forEach(filter => {
    filter.addEventListener('click', () => {
      document.querySelectorAll('.quest-filter').forEach(f => f.classList.remove('active'));
      filter.classList.add('active');
      renderQuests(filter.dataset.filter);
    });
  });
  
  // Inventory tabs
  document.querySelectorAll('.inv-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.inv-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderInventory(tab.dataset.type);
    });
  });
  
  // Leaderboard filters
  document.querySelectorAll('.lb-filter').forEach(filter => {
    filter.addEventListener('click', () => {
      document.querySelectorAll('.lb-filter').forEach(f => f.classList.remove('active'));
      filter.classList.add('active');
      // Request leaderboard with new sort type
      if (gameState.socket && gameState.isConnected) {
        gameState.socket.emit('leaderboard:request', { sortBy: filter.dataset.type });
      }
    });
  });
  
  // Chat
  document.getElementById('chatSendBtn').addEventListener('click', () => {
    const input = document.getElementById('chatInput');
    sendChatMessage(input.value, 'chat');
    input.value = '';
  });
  
  document.getElementById('chatInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const input = document.getElementById('chatInput');
      sendChatMessage(input.value, 'chat');
      input.value = '';
    }
  });
  
  // Emote button
  document.getElementById('emoteBtn').addEventListener('click', () => {
    const selector = document.getElementById('emoteSelector');
    selector.classList.toggle('hidden');
  });
  
  // Emote selection
  document.querySelectorAll('.emote-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sendChatMessage(btn.dataset.emote, 'emote');
      document.getElementById('emoteSelector').classList.add('hidden');
    });
  });
  
  // Payment options
  document.querySelectorAll('.payment-option').forEach(option => {
    option.addEventListener('click', () => {
      const amount = parseInt(option.dataset.amount);
      const price = parseFloat(option.dataset.price);
      simulatePayment(amount, price);
    });
  });
  
  // Save button
  document.getElementById('saveBtn').addEventListener('click', () => {
    savePlayerData();
  });
  
  // Settings
  document.getElementById('settingsBtn').addEventListener('click', () => {
    document.getElementById('settingsModal').classList.remove('hidden');
  });
  
  document.getElementById('closeSettingsBtn').addEventListener('click', () => {
    document.getElementById('settingsModal').classList.add('hidden');
  });
  
  document.getElementById('soundToggle').addEventListener('change', (e) => {
    gameState.settings.soundEnabled = e.target.checked;
    soundManager.toggle(e.target.checked);
    Storage.saveSettings();
  });
  
  document.getElementById('autoSaveToggle').addEventListener('change', (e) => {
    gameState.settings.autoSaveEnabled = e.target.checked;
    Storage.saveSettings();
  });
  
  document.getElementById('autoSaveInterval').addEventListener('change', (e) => {
    gameState.settings.autoSaveInterval = parseInt(e.target.value);
    Storage.saveSettings();
  });
  
  document.getElementById('resetGameBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
      Storage.clear();
      localStorage.removeItem('player_id');
      location.reload();
    }
  });
  
  // Level up modal
  document.getElementById('levelUpContinueBtn').addEventListener('click', () => {
    document.getElementById('levelUpModal').classList.add('hidden');
  });
  
  // Quest complete modal
  document.getElementById('questCompleteContinueBtn').addEventListener('click', () => {
    if (gameState.pendingQuestReward) {
      claimQuestReward(gameState.pendingQuestReward.quest);
    }
    document.getElementById('questCompleteModal').classList.add('hidden');
  });
  
  // Close modals on outside click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  });
  
  // Close emote selector when clicking outside
  document.addEventListener('click', (e) => {
    const selector = document.getElementById('emoteSelector');
    const btn = document.getElementById('emoteBtn');
    if (!selector.contains(e.target) && !btn.contains(e.target)) {
      selector.classList.add('hidden');
    }
  });
}

// =====================
// Game Loops
// =====================
let idleIncomeInterval;
let npcSpawnInterval;
let autoSaveInterval;
let uiUpdateInterval;

function startGameLoops() {
  // Idle income (every second)
  idleIncomeInterval = setInterval(() => {
    const income = gameState.player.incomePerSecond;
    if (income > 0) {
      const mapMultiplier = gameState.currentMapData?.incomeMultiplier || 1;
      const earned = income * mapMultiplier;
      addMoney(earned);
      addExp(earned * 0.2);
      
      // Visual feedback
      showFloatingText(`+${formatMoney(earned)}`, 50, 40, 'positive');
      
      updateUI();
    }
  }, 1000);
  
  // NPC spawning
  npcSpawnInterval = setInterval(() => {
    const baseRate = CONFIG.NPC_SPAWN_BASE / gameState.player.npcSpawnRate;
    const spawnRate = Math.max(CONFIG.NPC_SPAWN_MIN, baseRate);
    
    if (gameState.npcs.length < 5 + gameState.player.npcSpawnRate * 2) {
      spawnNPC();
    }
  }, 1000);
  
  // Auto-save
  autoSaveInterval = setInterval(() => {
    if (gameState.settings.autoSaveEnabled) {
      savePlayerData();
    }
  }, CONFIG.AUTO_SAVE_INTERVAL);
  
  // UI updates
  uiUpdateInterval = setInterval(() => {
    updateNPCs();
    updateOnlineCount();
  }, 100);
}

// =====================
// Initialization
// =====================
function init() {
  // Initialize internationalization
  window.i18n.init();
  
  // Load settings
  Storage.loadSettings();

  // Apply settings
  document.getElementById('soundToggle').checked = gameState.settings.soundEnabled;
  document.getElementById('autoSaveToggle').checked = gameState.settings.autoSaveEnabled;
  document.getElementById('autoSaveInterval').value = gameState.settings.autoSaveInterval;

  soundManager.toggle(gameState.settings.soundEnabled);
  
  // Set initial language button state
  const currentLang = window.i18n.currentLang();
  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) {
    langBtn.textContent = currentLang === 'vi' ? '🇻🇳' : '🇬🇧';
  }

  // Try to load saved game
  const hasSave = Storage.load();

  // Setup event listeners
  setupEventListeners();

  // Hide loading screen, show login
  setTimeout(() => {
    document.getElementById('loadingScreen').classList.remove('active');

    if (hasSave && gameState.player.name) {
      // Auto-login with saved data
      document.getElementById('playerName').value = gameState.player.name;
      // Find and select saved avatar
      const avatarBtn = document.querySelector(`.avatar-option[data-avatar="${gameState.player.avatar}"]`);
      if (avatarBtn) {
        document.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
        avatarBtn.classList.add('selected');
      }
      // Set language selector
      const savedLang = localStorage.getItem('game_language') || 'vi';
      document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === savedLang);
      });
    }

    document.getElementById('loginScreen').classList.add('active');
  }, 1500);
}

// Start the game when DOM is ready
document.addEventListener('DOMContentLoaded', init);
