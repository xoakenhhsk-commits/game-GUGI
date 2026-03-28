/**
 * Database Module - JSON File Storage
 * Simple file-based persistence for player data
 */

const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_FILE = path.join(__dirname, 'game_data.json');

class GameDatabase {
  constructor() {
    this.data = this.loadData();
    this.initializeDefaultData();
  }

  loadData() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(content);
      }
    } catch (e) {
      console.error('Error loading database:', e);
    }
    return { players: [], items: [], maps: [], questTemplates: [] };
  }

  saveData() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (e) {
      console.error('Error saving database:', e);
    }
  }

  initializeDefaultData() {
    if (this.data.maps.length === 0) {
      this.data.maps = [
        { id: 'street', name: 'Street', description: 'Beginner area', incomeMultiplier: 1, unlockRequirement: 'none', backgroundColor: '#87CEEB', orderIndex: 0 },
        { id: 'night_market', name: 'Night Market', description: 'Bustling night market', incomeMultiplier: 1.5, unlockRequirement: 'level:5', backgroundColor: '#2C3E50', orderIndex: 1 },
        { id: 'city_center', name: 'City Center', description: 'Busy city center', incomeMultiplier: 2, unlockRequirement: 'level:10', backgroundColor: '#3498DB', orderIndex: 2 },
        { id: 'mall', name: 'Shopping Mall', description: 'Luxury shopping mall', incomeMultiplier: 3, unlockRequirement: 'level:20', backgroundColor: '#9B59B6', orderIndex: 3 }
      ];
    }
    if (this.data.items.length === 0) {
      this.data.items = [
        { id: 'better_sign', name: 'Better Sign', type: 'upgrade', description: '+1 income/sec', price: 50, effect: 'incomePerSecond', effectValue: 1, category: 'upgrade' },
        { id: 'loud_speaker', name: 'Loud Speaker', type: 'upgrade', description: '+2 income/sec', price: 150, effect: 'incomePerSecond', effectValue: 2, category: 'upgrade' },
        { id: 'marketing_flyers', name: 'Marketing Flyers', type: 'upgrade', description: '+5 income/sec', price: 500, effect: 'incomePerSecond', effectValue: 5, category: 'upgrade' },
        { id: 'neon_sign', name: 'Neon Sign', type: 'upgrade', description: '+10 income/sec', price: 1500, effect: 'incomePerSecond', effectValue: 10, category: 'upgrade' },
        { id: 'digital_display', name: 'Digital Display', type: 'upgrade', description: '+25 income/sec', price: 5000, effect: 'incomePerSecond', effectValue: 25, category: 'upgrade' },
        { id: 'friendly_smile', name: 'Friendly Smile', type: 'upgrade', description: '+0.5 click power', price: 30, effect: 'clickPower', effectValue: 0.5, category: 'upgrade' },
        { id: 'sales_pitch', name: 'Sales Pitch', type: 'upgrade', description: '+1 click power', price: 100, effect: 'clickPower', effectValue: 1, category: 'upgrade' },
        { id: 'persuasion', name: 'Persuasion', type: 'upgrade', description: '+2.5 click power', price: 300, effect: 'clickPower', effectValue: 2.5, category: 'upgrade' },
        { id: 'charisma', name: 'Charisma', type: 'upgrade', description: '+5 click power', price: 1000, effect: 'clickPower', effectValue: 5, category: 'upgrade' },
        { id: 'attractive_booth', name: 'Attractive Booth', type: 'upgrade', description: '+10% NPC spawn rate', price: 200, effect: 'npcSpawnRate', effectValue: 0.1, category: 'upgrade' },
        { id: 'music_player', name: 'Music Player', type: 'upgrade', description: '+25% NPC spawn rate', price: 600, effect: 'npcSpawnRate', effectValue: 0.25, category: 'upgrade' },
        { id: 'casual_shirt', name: 'Casual Shirt', type: 'cosmetic', description: 'Look cool!', price: 100, effect: null, effectValue: 0, category: 'clothing' },
        { id: 'business_suit', name: 'Business Suit', type: 'cosmetic', description: 'Professional look', price: 500, effect: null, effectValue: 0, category: 'clothing' },
        { id: 'cool_sunglasses', name: 'Cool Sunglasses', type: 'cosmetic', description: 'Stay shady', price: 150, effect: null, effectValue: 0, category: 'accessory' },
        { id: 'golden_watch', name: 'Golden Watch', type: 'cosmetic', description: 'Flex on them', price: 1000, effect: null, effectValue: 0, category: 'accessory' }
      ];
    }
    if (this.data.questTemplates.length === 0) {
      this.data.questTemplates = [
        { id: 'first_sale', name: 'First Sale', description: 'Make your first sale', type: 'earn', target: 10, rewardMoney: 50, rewardExp: 20, difficulty: 'easy' },
        { id: 'earning_100', name: 'Getting Started', description: 'Earn $100 total', type: 'earn', target: 100, rewardMoney: 100, rewardExp: 50, difficulty: 'easy' },
        { id: 'click_master', name: 'Click Master', description: 'Click 50 times', type: 'click', target: 50, rewardMoney: 75, rewardExp: 30, difficulty: 'easy' },
        { id: 'level_up', name: 'Level Up!', description: 'Reach level 3', type: 'level', target: 3, rewardMoney: 200, rewardExp: 100, difficulty: 'medium' },
        { id: 'rich_seller', name: 'Rich Seller', description: 'Earn $1000 total', type: 'earn', target: 1000, rewardMoney: 500, rewardExp: 200, difficulty: 'medium' },
        { id: 'click_legend', name: 'Click Legend', description: 'Click 500 times', type: 'click', target: 500, rewardMoney: 300, rewardExp: 150, difficulty: 'hard' },
        { id: 'tycoon', name: 'Tycoon', description: 'Earn $10,000 total', type: 'earn', target: 10000, rewardMoney: 2000, rewardExp: 500, difficulty: 'hard' }
      ];
    }
    this.saveData();
  }

  createPlayer(name, avatar = 'default') {
    const id = uuidv4();
    const player = {
      id, name, avatar, money: 100, coins: 0, exp: 0, level: 1, totalEarned: 0, totalClicks: 0,
      currentMap: 'street', incomePerSecond: 1, clickPower: 1, npcSpawnRate: 1,
      inventory: [], equippedItems: [], quests: [], completedQuests: [],
      createdAt: Date.now(), updatedAt: Date.now()
    };
    this.data.players.push(player);
    this.saveData();
    return this.getPlayer(id);
  }

  getPlayer(id) {
    return this.data.players.find(p => p.id === id) || null;
  }

  getPlayerByName(name) {
    return this.data.players.find(p => p.name === name) || null;
  }

  updatePlayer(id, updates) {
    const player = this.data.players.find(p => p.id === id);
    if (!player) return null;
    const allowedFields = ['name', 'avatar', 'money', 'coins', 'exp', 'level', 'totalEarned', 'totalClicks',
                          'currentMap', 'incomePerSecond', 'clickPower', 'npcSpawnRate',
                          'inventory', 'equippedItems', 'quests', 'completedQuests'];
    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) player[key] = value;
    }
    player.updatedAt = Date.now();
    this.saveData();
    return this.getPlayer(id);
  }

  getLeaderboard(limit = 10, sortBy = 'money') {
    let sortedPlayers = [...this.data.players];
    
    // Sort based on the specified criteria
    switch (sortBy) {
      case 'coins':
        sortedPlayers.sort((a, b) => (b.coins || 0) - (a.coins || 0));
        break;
      case 'level':
        sortedPlayers.sort((a, b) => b.level - a.level);
        break;
      case 'totalEarned':
        sortedPlayers.sort((a, b) => b.totalEarned - a.totalEarned);
        break;
      default:
        sortedPlayers.sort((a, b) => b.money - a.money);
    }
    
    return sortedPlayers
      .slice(0, limit)
      .map((p, i) => ({ 
        rank: i + 1, 
        id: p.id, 
        name: p.name, 
        avatar: p.avatar, 
        money: p.money, 
        coins: p.coins || 0,
        level: p.level, 
        totalEarned: p.totalEarned 
      }));
  }

  getAllPlayers() { return this.data.players; }
  getItem(id) { return this.data.items.find(i => i.id === id); }
  getAllItems() { return this.data.items; }
  getMap(id) { return this.data.maps.find(m => m.id === id); }
  getAllMaps() { return this.data.maps; }
  getQuestTemplates() { return this.data.questTemplates; }
  close() { this.saveData(); }
}

module.exports = GameDatabase;
