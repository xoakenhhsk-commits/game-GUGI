/**
 * Internationalization (i18n) Module
 * Vietnamese and English language support
 */

const translations = {
  vi: {
    // Game Title
    gameTitle: '🛒 Street Seller',
    gameSubtitle: 'Mô Phỏng Bán Hàng Online',
    
    // Loading
    loading: 'Đang tải game...',
    
    // Login
    yourName: 'Tên của bạn',
    enterName: 'Nhập tên của bạn',
    chooseAvatar: 'Chọn Avatar',
    startSelling: '🚀 Bắt Đầu Bán Hàng',
    loginNote: 'Tham gia cùng hàng ngàn người bán trên toàn thế giới!',
    
    // Player Info
    level: 'Cấp',
    money: 'Tiền',
    incomePerSecond: '+$/giây',
    clickPower: '+$/click',
    
    // Navigation
    navGame: '🏪 Game',
    navShop: '🛍️ Shop',
    navQuests: '📋 Nhiệm vụ',
    navMaps: '🗺️ Bản đồ',
    navLeaderboard: '🏆 Xếp hạng',
    navInventory: '🎒 Túi đồ',
    
    // Game Panel
    sellButton: 'BÁN!',
    currentArea: '📍 Khu vực hiện tại',
    incomeMultiplier: 'x thu nhập',
    
    // Online Players
    onlinePlayers: '🌐 Online',
    
    // Statistics
    statistics: '📊 Thống kê',
    totalClicks: 'Tổng click:',
    totalEarned: 'Tổng kiếm được:',
    playTime: 'Thời gian chơi:',
    
    // Shop
    shopTitle: '🛍️ Cửa hàng',
    tabUpgrades: '⬆️ Nâng cấp',
    tabClothing: '👕 Quần áo',
    tabAccessories: '💎 Phụ kiện',
    buy: 'Mua',
    owned: 'Đã sở hữu',
    notEnoughMoney: 'Không đủ tiền!',
    purchased: 'Đã mua',
    
    // Payment
    buyCoins: '💳 Mua Xu',
    coins: 'Xu',
    paymentNote: '⚠️ Đây là mô phỏng - không thanh toán thật!',
    
    // Quests
    questsTitle: '📋 Nhiệm vụ',
    questActive: 'Đang làm',
    questCompleted: 'Hoàn thành',
    questAvailable: 'Sẵn sàng',
    claimReward: 'Nhận thưởng',
    questComplete: '✅ Hoàn thành nhiệm vụ!',
    
    // Maps
    mapsTitle: '🗺️ Chọn khu vực',
    mapStreet: 'Đường phố',
    mapStreetDesc: 'Khu vực người mới',
    mapNightMarket: 'Chợ đêm',
    mapNightMarketDesc: 'Chợ đêm nhộn nhịp',
    mapCityCenter: 'Trung tâm thành phố',
    mapCityCenterDesc: 'Trung tâm thành phố đông đúc',
    mapMall: 'Trung tâm thương mại',
    mapMallDesc: 'Trung tâm thương mại sang trọng',
    requires: 'Yêu cầu',
    locked: '🔒',
    
    // Leaderboard
    leaderboardTitle: '🏆 Bảng xếp hạng',
    richest: '💰 Giàu nhất',
    byLevel: '⭐ Cấp độ',
    totalEarned: '💵 Tổng kiếm được',
    
    // Inventory
    inventoryTitle: '🎒 Túi đồ',
    invAll: 'Tất cả',
    invUpgrade: 'Nâng cấp',
    invClothing: 'Quần áo',
    invAccessory: 'Phụ kiện',
    equip: 'Trang bị',
    unequip: 'Tháo ra',
    
    // Chat
    chatPlaceholder: 'Nhập tin nhắn...',
    send: 'Gửi',
    
    // Notifications
    levelUp: '🎉 Lên cấp!',
    levelUpText: 'Bạn đã đạt cấp',
    continueBtn: 'Tiếp tục',
    awesomeBtn: 'Tuyệt vời!',
    gameSaved: 'Đã lưu game!',
    enteredArea: 'Đã vào',
    playerEntered: 'vào khu vực',
    playerLeft: 'rời khỏi khu vực',
    vipCustomer: 'Khách VIP! Bán lớn!',
    
    // Settings
    settings: '⚙️ Cài đặt',
    soundEffects: 'Âm thanh',
    autoSave: 'Tự động lưu',
    autoSaveInterval: 'Khoảng thời gian lưu',
    seconds: 'giây',
    minute: 'phút',
    resetGame: 'Xóa tiến trình',
    close: 'Đóng',
    resetConfirm: 'Bạn có chắc muốn xóa toàn bộ tiến trình? Không thể hoàn tác!',
    
    // Items
    itemBetterSign: 'Biển hiệu tốt hơn',
    itemBetterSignDesc: '+1 thu nhập/giây',
    itemLoudSpeaker: 'Loa phóng thanh',
    itemLoudSpeakerDesc: '+2 thu nhập/giây',
    itemMarketingFlyers: 'Tờ rơi quảng cáo',
    itemMarketingFlyersDesc: '+5 thu nhập/giây',
    itemNeonSign: 'Đèn neon',
    itemNeonSignDesc: '+10 thu nhập/giây',
    itemDigitalDisplay: 'Màn hình kỹ thuật số',
    itemDigitalDisplayDesc: '+25 thu nhập/giây',
    
    itemFriendlySmile: 'Nụ cười thân thiện',
    itemFriendlySmileDesc: '+0.5 sức mạnh click',
    itemSalesPitch: 'Kịch bản bán hàng',
    itemSalesPitchDesc: '+1 sức mạnh click',
    itemPersuasion: 'Sự thuyết phục',
    itemPersuasionDesc: '+2.5 sức mạnh click',
    itemCharisma: 'Duyên dáng',
    itemCharismaDesc: '+5 sức mạnh click',
    
    itemAttractiveBooth: 'Quầy hấp dẫn',
    itemAttractiveBoothDesc: '+10% tỷ lệ NPC xuất hiện',
    itemMusicPlayer: 'Máy nghe nhạc',
    itemMusicPlayerDesc: '+25% tỷ lệ NPC xuất hiện',
    
    // Clothing
    itemCasualShirt: 'Áo thường ngày',
    itemCasualShirtDesc: 'Trông thật ngầu!',
    itemBusinessSuit: 'Vest công sở',
    itemBusinessSuitDesc: 'Phong cách chuyên nghiệp',
    itemSportyJacket: 'Áo khoác thể thao',
    itemSportyJacketDesc: 'Phong cách năng động',
    itemHoodie: 'Áo hoodie',
    itemHoodieDesc: 'Thoải mái và thời trang',
    itemTankTop: 'Áo ba lỗ',
    itemTankTopDesc: 'Mát mẻ mùa hè',
    itemPoloShirt: 'Áo polo',
    itemPoloShirtDesc: 'Thanh lịch',
    
    // Accessories
    itemCoolSunglasses: 'Kính râm ngầu',
    itemCoolSunglassesDesc: 'Luôn ngầu!',
    itemGoldenWatch: 'Đồng hồ vàng',
    itemGoldenWatchDesc: 'Khoe với mọi người',
    itemFancyHat: 'Mũ sang trọng',
    itemFancyHatDesc: 'Đẳng cấp cao',
    itemBaseballCap: 'Mũ lưỡi trai',
    itemBaseballCapDesc: 'Thể thao',
    itemBeanie: 'Mũ len',
    itemBeanieDesc: 'Ấm áp',
    itemHeadphones: 'Tai nghe',
    itemHeadphonesDesc: 'Yêu âm nhạc',
    itemBackpack: 'Balo',
    itemBackpackDesc: 'Tiện dụng',
    itemNecklace: 'Dây chuyền',
    itemNecklaceDesc: 'Tỏa sáng',
    
    // Avatars
    avatarSeller: 'Người bán',
    avatarChef: 'Đầu bếp',
    avatarArtist: 'Họa sĩ',
    avatarStudent: 'Học sinh',
    avatarWorker: 'Công nhân',
    avatarCool: 'Ngầu',
    
    // Quest Names
    questFirstSale: 'Đơn hàng đầu tiên',
    questFirstSaleDesc: 'Kiếm được $10',
    questEarning100: 'Bắt đầu',
    questEarning100Desc: 'Kiếm $100 tổng cộng',
    questClickMaster: 'Bậc thầy click',
    questClickMasterDesc: 'Click 50 lần',
    questLevelUp: 'Lên cấp!',
    questLevelUpDesc: 'Đạt cấp 3',
    questRichSeller: 'Người bán giàu',
    questRichSellerDesc: 'Kiếm $1000 tổng cộng',
    questClickLegend: 'Huyền thoại click',
    questClickLegendDesc: 'Click 500 lần',
    questTycoon: 'Ông trùm',
    questTycoonDesc: 'Kiếm $10,000 tổng cộng',
    
    // Difficulties
    difficultyEasy: 'Dễ',
    difficultyMedium: 'Trung bình',
    difficultyHard: 'Khó'
  },
  
  en: {
    // Game Title
    gameTitle: '🛒 Street Seller',
    gameSubtitle: 'Simulator Online',
    
    // Loading
    loading: 'Loading game...',
    
    // Login
    yourName: 'Your Name',
    enterName: 'Enter your name',
    chooseAvatar: 'Choose Avatar',
    startSelling: '🚀 Start Selling',
    loginNote: 'Join thousands of sellers worldwide!',
    
    // Player Info
    level: 'Level',
    money: 'Money',
    incomePerSecond: '+$/sec',
    clickPower: '+$/click',
    
    // Navigation
    navGame: '🏪 Game',
    navShop: '🛍️ Shop',
    navQuests: '📋 Quests',
    navMaps: '🗺️ Maps',
    navLeaderboard: '🏆 Top',
    navInventory: '🎒 Items',
    
    // Game Panel
    sellButton: 'SELL!',
    currentArea: '📍 Current Area',
    incomeMultiplier: 'x income',
    
    // Online Players
    onlinePlayers: '🌐 Online',
    
    // Statistics
    statistics: '📊 Statistics',
    totalClicks: 'Total Clicks:',
    totalEarned: 'Total Earned:',
    playTime: 'Play Time:',
    
    // Shop
    shopTitle: '🛍️ Shop',
    tabUpgrades: '⬆️ Upgrades',
    tabClothing: '👕 Clothing',
    tabAccessories: '💎 Accessories',
    buy: 'Buy',
    owned: 'Owned',
    notEnoughMoney: 'Not enough money!',
    purchased: 'Purchased',
    
    // Payment
    buyCoins: '💳 Buy Coins',
    coins: 'Coins',
    paymentNote: '⚠️ This is a simulation - no real payment!',
    
    // Quests
    questsTitle: '📋 Quests',
    questActive: 'Active',
    questCompleted: 'Completed',
    questAvailable: 'Available',
    claimReward: 'Claim Reward',
    questComplete: '✅ Quest Complete!',
    
    // Maps
    mapsTitle: '🗺️ Select Area',
    mapStreet: 'Street',
    mapStreetDesc: 'Beginner area',
    mapNightMarket: 'Night Market',
    mapNightMarketDesc: 'Bustling night market',
    mapCityCenter: 'City Center',
    mapCityCenterDesc: 'Busy city center',
    mapMall: 'Shopping Mall',
    mapMallDesc: 'Luxury shopping mall',
    requires: 'Requires',
    locked: '🔒',
    
    // Leaderboard
    leaderboardTitle: '🏆 Leaderboard',
    richest: '💰 Richest',
    byLevel: '⭐ Level',
    totalEarned: '💵 Total Earned',
    
    // Inventory
    inventoryTitle: '🎒 Inventory',
    invAll: 'All',
    invUpgrade: 'Upgrades',
    invClothing: 'Clothing',
    invAccessory: 'Accessories',
    equip: 'Equip',
    unequip: 'Unequip',
    
    // Chat
    chatPlaceholder: 'Type message...',
    send: 'Send',
    
    // Notifications
    levelUp: '🎉 Level Up!',
    levelUpText: 'You reached Level',
    continueBtn: 'Continue',
    awesomeBtn: 'Awesome!',
    gameSaved: 'Game saved!',
    enteredArea: 'Entered',
    playerEntered: 'entered the area',
    playerLeft: 'left the area',
    vipCustomer: 'VIP Customer! Big sale!',
    
    // Settings
    settings: '⚙️ Settings',
    soundEffects: 'Sound Effects',
    autoSave: 'Auto-save',
    autoSaveInterval: 'Auto-save Interval',
    seconds: 'seconds',
    minute: 'minute',
    resetGame: 'Reset Progress',
    close: 'Close',
    resetConfirm: 'Are you sure you want to reset all progress? This cannot be undone!',
    
    // Items
    itemBetterSign: 'Better Sign',
    itemBetterSignDesc: '+1 income/sec',
    itemLoudSpeaker: 'Loud Speaker',
    itemLoudSpeakerDesc: '+2 income/sec',
    itemMarketingFlyers: 'Marketing Flyers',
    itemMarketingFlyersDesc: '+5 income/sec',
    itemNeonSign: 'Neon Sign',
    itemNeonSignDesc: '+10 income/sec',
    itemDigitalDisplay: 'Digital Display',
    itemDigitalDisplayDesc: '+25 income/sec',
    
    itemFriendlySmile: 'Friendly Smile',
    itemFriendlySmileDesc: '+0.5 click power',
    itemSalesPitch: 'Sales Pitch',
    itemSalesPitchDesc: '+1 click power',
    itemPersuasion: 'Persuasion',
    itemPersuasionDesc: '+2.5 click power',
    itemCharisma: 'Charisma',
    itemCharismaDesc: '+5 click power',
    
    itemAttractiveBooth: 'Attractive Booth',
    itemAttractiveBoothDesc: '+10% NPC spawn rate',
    itemMusicPlayer: 'Music Player',
    itemMusicPlayerDesc: '+25% NPC spawn rate',
    
    // Clothing
    itemCasualShirt: 'Casual Shirt',
    itemCasualShirtDesc: 'Look cool!',
    itemBusinessSuit: 'Business Suit',
    itemBusinessSuitDesc: 'Professional look',
    itemSportyJacket: 'Sporty Jacket',
    itemSportyJacketDesc: 'Active style',
    itemHoodie: 'Hoodie',
    itemHoodieDesc: 'Comfy and stylish',
    itemTankTop: 'Tank Top',
    itemTankTopDesc: 'Summer cool',
    itemPoloShirt: 'Polo Shirt',
    itemPoloShirtDesc: 'Elegant',
    
    // Accessories
    itemCoolSunglasses: 'Cool Sunglasses',
    itemCoolSunglassesDesc: 'Stay shady',
    itemGoldenWatch: 'Golden Watch',
    itemGoldenWatchDesc: 'Flex on them',
    itemFancyHat: 'Fancy Hat',
    itemFancyHatDesc: 'Top class',
    itemBaseballCap: 'Baseball Cap',
    itemBaseballCapDesc: 'Sporty',
    itemBeanie: 'Beanie',
    itemBeanieDesc: 'Warm',
    itemHeadphones: 'Headphones',
    itemHeadphonesDesc: 'Music lover',
    itemBackpack: 'Backpack',
    itemBackpackDesc: 'Practical',
    itemNecklace: 'Necklace',
    itemNecklaceDesc: 'Shine bright',
    
    // Avatars
    avatarSeller: 'Seller',
    avatarChef: 'Chef',
    avatarArtist: 'Artist',
    avatarStudent: 'Student',
    avatarWorker: 'Worker',
    avatarCool: 'Cool',
    
    // Quest Names
    questFirstSale: 'First Sale',
    questFirstSaleDesc: 'Make your first sale',
    questEarning100: 'Getting Started',
    questEarning100Desc: 'Earn $100 total',
    questClickMaster: 'Click Master',
    questClickMasterDesc: 'Click 50 times',
    questLevelUp: 'Level Up!',
    questLevelUpDesc: 'Reach level 3',
    questRichSeller: 'Rich Seller',
    questRichSellerDesc: 'Earn $1000 total',
    questClickLegend: 'Click Legend',
    questClickLegendDesc: 'Click 500 times',
    questTycoon: 'Tycoon',
    questTycoonDesc: 'Earn $10,000 total',
    
    // Difficulties
    difficultyEasy: 'Easy',
    difficultyMedium: 'Medium',
    difficultyHard: 'Hard'
  }
};

// Current language
let currentLang = 'vi';

// Language detection
function detectLanguage() {
  const saved = localStorage.getItem('game_language');
  if (saved) return saved;
  
  const browserLang = navigator.language || navigator.userLanguage;
  return browserLang.startsWith('vi') ? 'vi' : 'en';
}

// Set language
function setLanguage(lang) {
  if (translations[lang]) {
    currentLang = lang;
    localStorage.setItem('game_language', lang);
    updateUIText();
  }
}

// Get translation
function t(key) {
  return translations[currentLang][key] || translations['en'][key] || key;
}

// Update all UI text
function updateUIText() {
  // Update elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  
  // Update document title
  document.title = t('gameTitle') + ' - ' + t('gameSubtitle');
}

// Initialize language
function initI18n() {
  setLanguage(detectLanguage());
}

// Export functions
window.i18n = {
  t,
  setLanguage,
  currentLang: () => currentLang,
  init: initI18n,
  updateUI: updateUIText
};
