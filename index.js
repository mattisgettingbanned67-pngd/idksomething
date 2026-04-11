const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;
const BASE = 'https://idksomething-production.up.railway.app';

// Nameserver
app.get('/', (req, res) => {
  res.json({
    RecNetStatus: "ok",
    Auth: `${BASE}/auth`,
    API: `${BASE}/api`,
    WWW: `${BASE}`,
    Notifications: `${BASE}/notify`,
    Images: `${BASE}/img`,
    CDN: `${BASE}/cdn`,
    Commerce: `${BASE}/commerce`,
    Matchmaking: `${BASE}/match`,
    Storage: `${BASE}/storage`,
    Chat: `${BASE}/chat`,
    Leaderboard: `${BASE}/leaderboard`,
    Accounts: `${BASE}/accounts`,
    Link: `${BASE}`,
    RoomComments: `${BASE}/roomcomments`,
    Clubs: `${BASE}/clubs`,
    Rooms: `${BASE}/rooms`
  });
});

// Auth - Steam ticket bypass
app.post('/auth/eac/challenge', (req, res) => {
  console.log('EAC Challenge hit:', JSON.stringify(req.body));
  res.json({
    token: "recrewired_token",
    success: true
  });
});

app.post('/auth/connect/token', (req, res) => {
  console.log('Token request hit:', JSON.stringify(req.body));
  res.json({
    access_token: "recrewired_token",
    token_type: "Bearer",
    expires_in: 99999999,
    scope: "openid profile email"
  });
});

// Version check
app.get('/api/versioncheck/v4', (req, res) => {
  res.json({
    VersionStatus: 0,
    UpdateNotificationStage: 0,
    IsVersionIslanded: false,
    IsCrossPlayDisabled: false
  });
});

// Game configs
app.get('/api/gameconfigs/v1/all', (req, res) => {
  res.json([]);
});

// Amplitude config
app.get('/api/config/v1/amplitude', (req, res) => {
  res.json({
    AmplitudeKey: "recrewired",
    UseRudderStack: false,
    RudderStackKey: "recrewired",
    UseStatSig: false,
    StatSigKey: "recrewired",
    StatSigEnvironment: 0
  });
});

// Gamesight
app.post('/api/gamesight/event', (req, res) => res.json({ success: true }));

// Account
app.get('/accounts/account/me', (req, res) => {
  res.json({
    accountId: 1,
    username: "Owner",
    displayName: "Owner",
    isJunior: false,
    platforms: [],
    createdAt: "2021-01-01T00:00:00Z"
  });
});

// Player progression
app.get('/api/playerReputation/v1/:id', (req, res) => {
  res.json({ score: 9999, rank: "Owner" });
});

app.get('/api/players/v1/progression/:id', (req, res) => {
  res.json({
    level: 50,
    xp: 0,
    accountId: req.params.id
  });
});

// Matchmaking
app.post('/match/player/login', (req, res) => {
  res.json({
    success: true,
    token: "recrewired_match_token",
    isModerator: true,
    isAdmin: true
  });
});

app.post('/match/player/heartbeat', (req, res) => res.json({ success: true }));

// Clubs
app.get('/clubs/club/home/me', (req, res) => res.json({ clubs: [] }));

// Notifications
app.post('/notify/hub/v1/negotiate', (req, res) => {
  res.json({ url: `${BASE}/notify`, accessToken: "recrewired_notify" });
});

// Messages
app.get('/api/messages/v2/get', (req, res) => res.json({ messages: [] }));

// Relationships
app.get('/api/relationships/v2/get', (req, res) => res.json({ relationships: [] }));

// Player bulk
app.post('/api/players/v1/progression/bulk', (req, res) => res.json([]));
app.post('/api/playerReputation/v1/bulk', (req, res) => res.json([]));

// Avatar
app.get('/api/avatar/v2', (req, res) => res.json({ avatar: {} }));
app.get('/api/avatar/v4/items', (req, res) => res.json({ items: [] }));
app.get('/api/avatar/v2/gifts', (req, res) => res.json({ gifts: [] }));

// Quick play
app.get('/api/quickPlay/v1/getandclear', (req, res) => res.json({ rooms: [] }));

// Store
app.get('/api/storefronts/v3/giftdropstore/:id', (req, res) => res.json({ items: [] }));

// Announcements
app.get('/api/announcement/v1/get', (req, res) => res.json({ announcements: [] }));

// Equipment
app.get('/api/equipment/v2/getUnlocked', (req, res) => res.json({ equipment: [] }));
app.get('/api/consumables/v2/getUnlocked', (req, res) => res.json({ consumables: [] }));

// Objectives
app.get('/api/objectives/v1/myprogress', (req, res) => res.json({ objectives: [] }));

// Reporting
app.get('/api/PlayerReporting/v1/moderationBlockDetails', (req, res) => res.json({ blocks: [] }));
app.get('/api/PlayerReporting/v1/voteToKickReasons', (req, res) => res.json({ reasons: [] }));

// Images
app.get('/api/images/v2/named', (req, res) => res.json({ images: [] }));

// Community board
app.get('/api/communityboard/v2/current', (req, res) => res.json({ posts: [] }));

// Catch all
app.all('*', (req, res) => {
  console.log('Unknown route:', req.method, req.url, JSON.stringify(req.body));
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Rec Rewired server running on port ${PORT}`);
});