const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// Account data - will be populated on first login
const accounts = {};

function getOrCreateAccount(accountId, steamId) {
  if (!accounts[accountId]) {
    accounts[accountId] = {
      accountId: parseInt(accountId),
      displayName: 'Player' + accountId,
      bannerImage: 'Player' + accountId,
      createdAt: '0001-01-01T00:00:00',
      isJunior: false,
      platforms: 0,
      profileImage: 'Player' + accountId,
      username: 'Player' + accountId,
    };
  }
  return accounts[accountId];
}

// ---- NAMESERVER ----
app.get('/', (req, res) => {
  // NameServer response
  res.json({
    Auth: `https://${req.hostname}`,
    API: `https://${req.hostname}`,
    WWW: `https://${req.hostname}`,
    Notifications: `https://${req.hostname}`,
    Images: `https://${req.hostname}`,
    CDN: `https://${req.hostname}`,
    Commerce: `https://${req.hostname}`,
    Matchmaking: `https://${req.hostname}`,
    Storage: `https://${req.hostname}`,
    Chat: `https://${req.hostname}`,
    Leaderboard: `https://${req.hostname}`,
    Accounts: `https://${req.hostname}`,
    Link: `https://${req.hostname}`,
    RoomComments: `https://${req.hostname}`,
    Clubs: `https://${req.hostname}`,
    Rooms: `https://${req.hostname}`,
    PlatformNotifications: `https://${req.hostname}`,
    Moderation: `https://${req.hostname}`,
    DataCollection: `https://${req.hostname}`,
  });
});

// ---- VERSION CHECK ----
app.get('/api/versioncheck/v4', (req, res) => {
  res.json({ VersionStatus: 0 });
});

// ---- GAMESIGHT ----
app.all('/api/gamesight/event', (req, res) => res.send(''));

// ---- GAME CONFIGS ----
app.get('/api/gameconfigs/v1/all', (req, res) => {
  res.json([
    { Key: 'Gift.MaxDaily', Value: '100', StartTime: null, EndTime: null },
    { Key: 'Gift.Falloff', Value: '1', StartTime: null, EndTime: null },
    { Key: 'Gift.DropChance', Value: '100', StartTime: null, EndTime: null },
    { Key: 'UseHeartbeatWebSocket', Value: '0', StartTime: null, EndTime: null },
    { Key: 'Screens.ForceVerification', Value: '1', StartTime: null, EndTime: null },
    { Key: 'forceRegistration', Value: '0', StartTime: null, EndTime: null },
    { Key: 'Door.Creative.Query', Value: '#puzzle', StartTime: null, EndTime: null },
    { Key: 'Door.Creative.Title', Value: 'PUZZLE', StartTime: null, EndTime: null },
    { Key: 'Door.Featured.Query', Value: '#featured', StartTime: null, EndTime: null },
    { Key: 'Door.Featured.Title', Value: 'Featured', StartTime: null, EndTime: null },
    { Key: 'Door.Quests.Query', Value: '#quest', StartTime: null, EndTime: null },
    { Key: 'Door.Quests.Title', Value: 'QUESTS', StartTime: null, EndTime: null },
    { Key: 'Door.Shooters.Query', Value: '#pvp', StartTime: null, EndTime: null },
    { Key: 'Door.Shooters.Title', Value: 'PVP', StartTime: null, EndTime: null },
    { Key: 'Door.Sports.Query', Value: '#sport', StartTime: null, EndTime: null },
    { Key: 'Door.Sports.Title', Value: 'SPORTS & REC', StartTime: null, EndTime: null },
  ]);
});

app.get('/api/config/v1/amplitude', (req, res) => {
  res.json({ AmplitudeKey: 'RecRewiredKey' });
});

app.get('/api/config/v2', (req, res) => {
  res.json({
    MessageOfTheDay: 'Welcome to RecRewired!',
    CdnBaseUri: `https://${req.hostname}/`,
    ShareBaseUrl: 'https://rec.net',
    LevelProgressionMaps: [],
    MatchmakingParams: { PreferFullRoomsFrequency: 1, PreferEmptyRoomsFrequency: 0 },
    DailyObjectives: [
      [{ type: 21, score: 1, xp: 0 }, { type: 802, score: 3, xp: 0 }, { type: 100, score: 2, xp: 0 }],
      [{ type: 502, score: 5, xp: 0 }, { type: 400, score: 3, xp: 0 }, { type: 101, score: 2, xp: 0 }],
      [{ type: 301, score: 3, xp: 0 }, { type: 202, score: 4, xp: 0 }, { type: 603, score: 2, xp: 0 }],
      [{ type: 21, score: 1, xp: 0 }, { type: 802, score: 3, xp: 0 }, { type: 100, score: 2, xp: 0 }],
      [{ type: 502, score: 5, xp: 0 }, { type: 400, score: 3, xp: 0 }, { type: 101, score: 2, xp: 0 }],
      [{ type: 301, score: 3, xp: 0 }, { type: 202, score: 4, xp: 0 }, { type: 603, score: 2, xp: 0 }],
      [{ type: 302, score: 3, xp: 0 }, { type: 401, score: 2, xp: 0 }, { type: 800, score: 1, xp: 0 }],
    ],
    ConfigTable: [
      { Key: 'Gift.DropChance', Value: '0.5' },
      { Key: 'Gift.XP', Value: '0.5' },
    ],
    PhotonConfig: { CloudRegion: 'us', CrcCheckEnabled: false, EnableServerTracingAfterDisconnect: false },
    AutoMicMutingConfig: {
      MicSpamVolumeThreshold: 0, MicVolumeSampleInterval: 0, MicVolumeSampleRollingWindowLength: 0,
      MicSpamSamplePercentageForWarning: 0, MicSpamSamplePercentageForWarningToEnd: 0,
      MicSpamSamplePercentageForForceMute: 0, MicSpamSamplePercentageForForceMuteToEnd: 0,
      MicSpamWarningStateVolumeMultiplier: 0
    }
  });
});

// ---- AVATAR ----
app.get('/api/avatar/v1/defaultunlocked', (req, res) => res.json([]));

app.get('/api/avatar/v2', (req, res) => {
  res.json({
    OutfitSelections: '64ad8789-1645-45f7-819a-a413ff7c9622,,,,2;64ad8789-1645-45f7-819a-a413ff7c9622,,,,3;2e59d8d0-91a0-4449-bfdc-a5d663fd9343,48abd952-214f-48b2-a8f1-1146f6f69aa2,c2a91a10-2f5b-4ab0-a79f-51408cf4b047,eac63653-9736-48bf-bdea-62d03bd47be3,1;e15b13a7-9e9a-4b32-ba2c-0cb31ed55a8c,48abd952-214f-48b2-a8f1-1146f6f69aa2,,,1;f17a2f9e-1eab-44e8-b10a-1f53c5d0778c,,,,0',
    FaceFeatures: '{"ver":3,"eyeId":"AjGMoJhEcEehacRZjUMuDg","eyePos":{"x":-0.01,"y":-0.04},"eyeScl":0.05,"mouthId":"FrZBRanXEEK29yKJ4jiMjg","mouthPos":{"x":0.0,"y":0.08},"mouthScl":0.05,"hairPrimaryColorId":"","hairSecondaryColorId":"Kav8RGYTCEy7zPPtL8uWaQ","hairPatternId":"AiSN9l_eLEaREbjsOl594A","beardColorId":"5ee30295-b05f-4e96-819e-5ac865b2c63d","beardSecondaryColorId":"5ee30295-b05f-4e96-819e-5ac865b2c63d","beardPatternId":"","faceShapeId":"yR4oYZr_AUSynXCgwS2lGw","bodyShapeId":"bY1RGIph0kiAxbd6Shn9tQ","useHatAnchorParams":false,"hideEars":true,"hatAnchorParams":{"NormalizedPosition":{"x":0.5,"y":0.5},"HemisphereOffsets":{"x":0.0,"y":0.0,"z":0.0},"HemisphereRotations":{"x":0.0,"y":0.0,"z":0.0}}}',
    SkinColor: '85343b16-d58a-4091-96d8-083a81fb03ae',
    HairColor: 'befcc00a-a2e6-48e4-864c-593d57bbbb5b',
  });
});

app.post('/api/avatar/v2/set', (req, res) => res.send(''));
app.get('/api/avatar/v2/gifts', (req, res) => res.json([]));
app.get('/api/avatar/v3/saved', (req, res) => res.json([]));
app.get('/api/avatar/v4/items', (req, res) => res.json([]));

// ---- EAC ----
app.all('/eac/challenge', (req, res) => res.send(':3'));

// ---- AUTH / TOKEN ----
// Use the exact token from Reborn Rec - proven to work with this game build
const REBORN_TOKEN = 'eyJhbGciOiJSUzI1NiIsImtpZCI6IkREU2F1d2dZdkE1S1NEcVFQWHJRbk1ZeXhMbyIsInR5cCI6ImF0K2p3dCIsIng1dCI6IkREU2F1d2dZdkE1S1NEcVFQWHJRbk1ZeXhMbyJ9.eyJuYmYiOjE2Njk1NzUzOTksImV4cCI6MTY2OTU3ODk5OSwiaXNzIjoiaHR0cHM6Ly9hdXRoLnJlYy5uZXQiLCJjbGllbnRfaWQiOiJyZWNuZXQiLCJyb2xlIjoid2ViQ2xpZW50Iiwic3ViIjoiNjIyNjgwNyIsImF1dGhfdGltZSI6MTY1Nzc3Mzk1NSwiaWRwIjoibG9jYWwiLCJqdGkiOiJEOUUwNTY2QjU2NTE4QkNEMjBBNjRDMkQ2MzUwQzRFMyIsInNpZCI6IjU2NEY5QUFGQzNBRjQxREQwQTQzOENDMTlFODk5NzYzIiwiaWF0IjoxNjY5NTc1Mzk5LCJzY29wZSI6WyJvcGVuaWQiLCJybi5hcGkiLCJybi5jb21tZXJjZSIsInJuLm5vdGlmeSIsInJuLm1hdGNoLnJlYWQiLCJybi5jaGF0Iiwicm4uYWNjb3VudHMiLCJybi5hdXRoIiwicm4ubGluayIsInJuLmNsdWJzIiwicm4ucm9vbXMiLCJybi5kaXNjb3ZlcnkiXSwiYW1yIjpbIm1mYSJdfQ.TVkpz8Nbmz_8fFdbf3xI0CHwjogaIR45TmhK4NXSgx__e85M0xNO8UDSbGJaUMeSN7rn_I1obrzvqqJhDjqOAyQs39rtKJ-lyMq_oFDf1DOjFhB_KWCQ3V_N1SIOpoTnzoD7kr3voixtB4VrTo1HkUQPK_6a2FvUfg3sNwBBAxVvSv7jRPF5_BLGLRACfT3vIHfM7baSOFYkgijnGu9Okd4XKCSolb0hBO14vRMSUZ_gzdm2YubWEF5PK4kiIKMLnnvqUIAXt37sn0m7SjFK_7CI5K7TcSGJcnO-r63PaKsH3UfPqkTq6QWJKUh9X59mQcUJ6iClkY6Pv8LZWjqpkg';

app.post('/connect/token', (req, res) => {
  res.json({ access_token: REBORN_TOKEN, refresh_token: REBORN_TOKEN, key: '' });
});

// ---- CACHED LOGIN (Steam platform login - KEY ENDPOINT) ----
// accountId MUST match the "sub" claim in REBORN_TOKEN above: 6226807
const ACCOUNT_ID = 6226807;
const ACCOUNT = {
  accountId: ACCOUNT_ID,
  displayName: 'RecRewired',
  bannerImage: 'RecRewired',
  createdAt: '0001-01-01T00:00:00',
  isJunior: false,
  platforms: 0,
  profileImage: 'RecRewired',
  username: 'RecRewired',
};
accounts[ACCOUNT_ID] = ACCOUNT;

app.get('/cachedlogin/forplatformid/:platform/:steamId', (req, res) => {
  const { platform, steamId } = req.params;
  res.json([{ platform: parseInt(platform), platformId: steamId, accountId: ACCOUNT_ID, lastLoginTime: '0001-01-01T00:00:00' }]);
});

// ---- ACCOUNT ----
app.get('/account/me', (req, res) => {
  res.json(ACCOUNT);
});

app.get('/account/bulk', (req, res) => {
  const ids = (req.query.id || '').toString().split(',').map(Number);
  const result = ids.map(id => accounts[id] || ACCOUNT);
  res.json(result);
});

app.get('/account/:id/bio', (req, res) => res.send(''));
app.get('/account/me/haspassword', (req, res) => res.send('false'));

// ---- SETTINGS ----
app.get('/api/settings/v2/', (req, res) => {
  res.json([
    { Key: 'MOD_BLOCKED_TIME', Value: '0' },
    { Key: 'MOD_BLOCKED_DURATION', Value: '0' },
    { Key: 'PlayerSessionCount', Value: '1' },
    { Key: 'ShowRoomCenter', Value: '0' },
    { Key: 'QualitySettings', Value: '2' },
    { Key: 'Recroom.OOBE', Value: '100' },
    { Key: 'VoiceFilter2', Value: '1' },
    { Key: 'VIGNETTED_TELEPORT_ENABLED', Value: '0' },
    { Key: 'CONTINUOUS_ROTATION_MODE', Value: '0' },
    { Key: 'ROTATION_INCREMENT', Value: '0' },
    { Key: 'ROTATE_IN_PLACE_ENABLED', Value: '0' },
    { Key: 'OOBE_OBJECTIVES_GRANTED', Value: '0' },
    { Key: 'TeleportBuffer', Value: '0' },
    { Key: 'VoiceChat', Value: '1' },
    { Key: 'PersonalBubble', Value: '0' },
    { Key: 'IgnoreBuffer', Value: '0' },
    { Key: 'H.264 plugin', Value: '1' },
    { Key: 'USER_TRACKING', Value: '54' },
    { Key: 'SplitTestAssignedSegments', Value: '1|{"SplitTesting+RoomRecommendations_2020_05_06":"On","SplitTesting+RoomRecommendationsType_2020_08_14":"Aug14JuniorAccessibleModelForAll"}' },
    { Key: 'Recroom.AccountCreation.HasStarted', Value: 'True' },
    { Key: 'Recroom.AccountCreation.HasFinished', Value: 'True' },
    { Key: 'Recroom.AccountCreation.HasChosenUsername', Value: 'True' },
    { Key: 'Recroom.AccountCreation.HasCreatedPassword', Value: 'True' },
    { Key: 'TUTORIAL_COMPLETE_MASK', Value: '8' },
    { Key: 'BACKPACK_FAVORITE_TOOL', Value: '-1' },
    { Key: 'MakerPen_SnappingMode', Value: '0' },
    { Key: 'Recroom.ChallengeMap', Value: '0' },
    { Key: 'HasCheckedForPlatformReferrers', Value: 'True' },
    { Key: 'HAS_OPENED_WATCH_MENU_BEFORE', Value: 'True' },
    { Key: 'HAS_SEEN_HOME_SCREEN_CHOICE', Value: 'True' },
    { Key: 'USE_NEW_HOME_SCREEN', Value: 'True' },
  ]);
});

app.post('/api/settings/v2/set', (req, res) => res.send(''));

// ---- PLAYER ----
app.post('/player/login', (req, res) => res.send(''));
app.post('/player/logout', (req, res) => res.send(''));
app.post('/player/heartbeat', (req, res) => {
  res.json({
    playerId: ACCOUNT_ID,
    statusVisibility: 0,
    deviceClass: 0,
    roomInstance: {
      roomInstanceId: 826492368,
      roomId: 1,
      subRoomId: 1,
      roomInstanceType: 0,
      location: '76d98498-60a1-430c-ab76-b54a29b7a163',
      photonRegionId: 'us',
      photonRoomId: '1RecRewired',
      name: '^DormRoom',
      maxCapacity: 20,
      dataBlob: '',
      isFull: false,
      isPrivate: true,
      isInProgress: false,
    },
    isOnline: true,
  });
});
app.post('/player/notifydisconnect', (req, res) => res.send(''));
app.post('/player/photonregionpings', (req, res) => res.send(''));
app.post('/player/statusvisibility', (req, res) => res.send(''));
app.get('/player/avoidjuniors', (req, res) => res.send('false'));

// ---- PLAYER REPUTATION / PROGRESSION ----
app.get('/api/playerReputation/v2/bulk', (req, res) => {
  const ids = (req.query.id || '').toString().split(',').map(Number);
  res.json(ids.map(id => ({ AccountId: id, IsCheerful: false, Noteriety: 0, CheerGeneral: 1, CheerHelpful: 1, CheerGreatHost: 1, CheerSportsman: 1, CheerCreative: 1, CheerCredit: 77, SubscriberCount: 2, SubscribedCount: 0, SelectedCheer: 20 })));
});

app.get('/api/players/v2/progression/bulk', (req, res) => {
  const ids = (req.query.id || '').toString().split(',').map(Number);
  res.json(ids.map(id => ({ PlayerId: id, Level: 50, XP: 48 })));
});

// ---- PLAYER REPORTING ----
app.get('/api/PlayerReporting/v1/moderationBlockDetails', (req, res) => {
  res.json({ ReportCategory: 0, Duration: 0, GameSessionId: 0, Message: '' });
});
app.get('/api/PlayerReporting/v1/voteToKickReasons', (req, res) => res.json([]));

// ---- CLUBS ----
app.get('/club/home/me', (req, res) => res.send(''));
app.get('/club/mine/created', (req, res) => res.send(''));
app.get('/club/mine/member', (req, res) => res.json([]));
app.get('/club/categoryTags', (req, res) => res.send(''));

// ---- RELATIONSHIPS ----
app.get('/api/relationships/v2/get', (req, res) => res.json([]));

// ---- SUBSCRIPTIONS ----
app.get('/subscription/mine/member', (req, res) => res.json([]));
app.get('/subscription/details/:id', (req, res) => res.json({ accountId: parseInt(req.params.id), clubId: 0, subscriberCount: 2 }));
app.get('/subscription/subscriberCount/:id', (req, res) => res.send('2'));
app.get('/subscription/mine/member', (req, res) => res.json([]));

// ---- ROOMS ----
const rooms = {
  1: { RoomId: 1, Name: 'DormRoom', Description: 'Your private dorm room.', ImageName: 'ca673ff19c054158a15ff00f0b844ba7', WarningMask: 0, CustomWarning: null, CreatorAccountId: 1, State: 0, Accessibility: 2, SupportsLevelVoting: false, IsRRO: true, SupportsScreens: true, SupportsWalkVR: true, SupportsTeleportVR: true, SupportsVRLow: true, SupportsMobile: true, SupportsJuniors: true, MinLevel: 0, CreatedAt: '2021-01-01T00:00:00Z', Stats: { CheerCount: 1, FavoriteCount: 1, VisitorCount: 1, VisitCount: 1 }, IsDorm: true, MaxPlayerCalculationMode: 0, MaxPlayers: 20, CloningAllowed: false, DisableMicAutoMute: true, DisableRoomComments: true, EncryptVoiceChat: true, SubRooms: [{ SubRoomId: 1, RoomId: 1, Name: 'Home', DataBlob: '', IsSandbox: true, MaxPlayers: 20, Accessibility: 2, UnitySceneId: '76d98498-60a1-430c-ab76-b54a29b7a163', SavedByAccountId: 1 }], Roles: [{ AccountId: 1, Role: 255 }], Tags: [{ Tag: 'rro', Type: 2 }], DataBlob: '', PromoImages: [], PromoExternalContent: [], LoadScreens: [] },
  2: { RoomId: 2, Name: 'RecCenter', Description: 'The Rec Center hub.', ImageName: '22eefa3219f046fd9e2090814650ede3', WarningMask: 0, CustomWarning: null, CreatorAccountId: 0, State: 0, Accessibility: 0, SupportsLevelVoting: false, IsRRO: true, SupportsScreens: true, SupportsWalkVR: true, SupportsTeleportVR: true, SupportsVRLow: true, SupportsMobile: true, SupportsJuniors: true, MinLevel: 0, CreatedAt: '2021-01-01T00:00:00Z', Stats: { CheerCount: 100, FavoriteCount: 100, VisitorCount: 1000, VisitCount: 5000 }, IsDorm: false, MaxPlayerCalculationMode: 0, MaxPlayers: 20, CloningAllowed: false, DisableMicAutoMute: false, DisableRoomComments: false, EncryptVoiceChat: false, SubRooms: [{ SubRoomId: 1, RoomId: 2, Name: 'Rec Center', DataBlob: '', IsSandbox: false, MaxPlayers: 20, Accessibility: 0, UnitySceneId: 'reccenter', SavedByAccountId: 0 }], Roles: [], Tags: [{ Tag: 'rro', Type: 2 }], DataBlob: '', PromoImages: [], PromoExternalContent: [], LoadScreens: [] },
};

app.get('/rooms/:id', (req, res) => {
  const room = rooms[req.params.id] || rooms[1];
  res.json(room);
});

app.get('/rooms/bulk', (req, res) => {
  const name = req.query.name;
  const found = Object.values(rooms).find(r => r.Name === name);
  res.json(found ? [found] : []);
});

app.get('/rooms/createdby/me', (req, res) => res.json([]));
app.get('/rooms/ownedby/me', (req, res) => res.json([]));
app.get('/rooms/visitedby/me', (req, res) => res.json([]));
app.get('/rooms/favoritedby/me', (req, res) => res.json([]));
app.get('/rooms/hot', (req, res) => res.json([]));
app.get('/rooms/:id/playerdata/me', (req, res) => res.json({ data: '' }));
app.get('/rooms/:id/interactionby/me', (req, res) => res.json({ Cheered: false, Favorited: false }));
app.get('/rooms/:id/bans', (req, res) => res.json([]));

// ---- MATCHMAKING / GOTO ----
app.get('/goto/room/:name', (req, res) => {
  const name = req.params.name;
  const roomId = name === 'DormRoom' ? 1 : name === 'RecCenter' ? 2 : 1;
  res.json({
    errorCode: 0,
    roomInstance: {
      roomInstanceId: 826492368 + roomId,
      roomId,
      subRoomId: 1,
      roomInstanceType: 0,
      location: '76d98498-60a1-430c-ab76-b54a29b7a163',
      photonRegionId: 'us',
      photonRoomId: roomId + 'RecRewired',
      name: '^' + name,
      maxCapacity: 20,
      dataBlob: '',
      isFull: false,
      isPrivate: roomId === 1,
      isInProgress: false,
    },
  });
});

app.post('/roominstance/:id/reportjoinresult', (req, res) => res.send(''));
app.post('/player/notifydisconnect', (req, res) => res.send(''));

// ---- ROOM CURRENCIES ----
app.get('/api/roomcurrencies/v1/currencies', (req, res) => res.json([]));
app.get('/api/roomcurrencies/v1/getAllBalances', (req, res) => res.json([]));
app.get('/api/roomcurrencies/v1/betaEnabled', (req, res) => res.send('true'));

// ---- ROOM KEYS ----
app.get('/api/roomkeys/v1/mine', (req, res) => res.json([]));
app.get('/api/roomkeys/v1/room', (req, res) => res.json([]));

// ---- EQUIPMENT / CONSUMABLES ----
app.get('/api/equipment/v2/getUnlocked', (req, res) => res.json([]));
app.get('/api/consumables/v2/getUnlocked', (req, res) => res.json([]));
app.post('/api/consumables/v1/consume', (req, res) => res.json({ success: true }));

// ---- STOREFRONTS ----
app.get('/api/storefronts/v3/giftdropstore/:id', (req, res) => res.send(''));
app.get('/api/storefronts/v4/balance/:id', (req, res) => res.send(''));

// ---- CAMPUS CARD ----
app.post('/api/CampusCard/v1/UpdateAndGetSubscription', (req, res) => {
  res.json({ subscription: { subscriptionId: 1, recNetPlayerId: 1, platformId: '1', platformPurchaseId: '1', level: 0, period: 0, expirationDate: '2099-12-27T21:27:38.188Z', isAutoRenewing: true, createdAt: '2021-12-27T21:27:38.188Z', modifiedAt: '2021-12-27T21:27:38.188Z' } });
});

// ---- CHAT / THREAD ----
app.get('/thread', (req, res) => res.send(''));
app.get('/api/messages/v2/get', (req, res) => res.json([]));
app.get('/api/messages/v1/favoriteFriendOnlineStatus', (req, res) => res.send(''));

// ---- ANNOUNCEMENTS ----
app.get('/announcements/v2/subscription/mine/unread', (req, res) => res.json([]));
app.get('/announcements/v2/mine/unread', (req, res) => res.json([]));
app.get('/api/announcement/v1/get', (req, res) => res.json([]));

// ---- CHALLENGES ----
app.get('/api/challenge/v2/getCurrent', (req, res) => {
  res.json({ ChallengeMapId: 0, StartAt: '2021-12-27T21:27:38.188Z', EndAt: '2025-12-27T21:27:38.188Z', ServerTime: new Date().toISOString(), Challenges: [], Gift: { GiftDropId: 1, AvatarItemDesc: '', Xp: 2, Level: 0, EquipmentPrefabName: '[WaterBottle]' }, ChallengeThemeString: 'RecRewired Water', FallbackGiftName: '' });
});

// ---- OBJECTIVES ----
app.get('/api/objectives/v1/myprogress', (req, res) => {
  res.json({ Objectives: [{ Index: 2, Group: 0, Progress: 0, VisualProgress: 0, IsCompleted: false, IsRewarded: false, HasClaimedReward: false }, { Index: 1, Group: 0, Progress: 0, VisualProgress: 0, IsCompleted: false, IsRewarded: false, HasClaimedReward: false }, { Index: 0, Group: 0, Progress: 0, VisualProgress: 0, IsCompleted: false, IsRewarded: false, HasClaimedReward: false }], ObjectiveGroups: [{ Group: 0, IsCompleted: false, ClearedAt: '2021-04-18T01:59:14.864Z' }] });
});
app.post('/api/objectives/v1/cleargroup', (req, res) => res.send(''));

// ---- IMAGES ----
app.get('/api/images/v2/named', (req, res) => {
  res.json([
    { FriendlyImageName: 'DormRoomBucket', ImageName: 'placeholder', StartTime: '2021-12-27T21:27:38.188Z', EndTime: '2099-12-27T21:27:38.188Z' },
    { FriendlyImageName: 'Loft', ImageName: 'placeholder', StartTime: '2021-12-27T21:27:38.188Z', EndTime: '2099-12-27T21:27:38.188Z' },
    { FriendlyImageName: 'BackStairs', ImageName: 'placeholder', StartTime: '2021-12-27T21:27:38.188Z', EndTime: '2099-12-27T21:27:38.188Z' },
  ]);
});
app.get('/api/images/v1/slideshow', (req, res) => res.json([]));
app.get('/api/images/v4/room/:id', (req, res) => res.json([]));
app.get('/api/images/v1/cheer', (req, res) => res.json({ success: true }));

// ---- COMMUNITY BOARD ----
app.get('/api/communityboard/v2/current', (req, res) => {
  res.json({
    FeaturedPlayer: { Id: 1, TitleOverride: 'RecRewired', UrlOverride: null },
    FeaturedRoomGroup: { FeaturedRoomGroupId: 0, Name: 'Get Started', Rooms: [{ RoomName: 'DormRoom', RoomId: 1, ImageName: 'placeholder' }, { RoomName: 'RecCenter', RoomId: 2, ImageName: '22eefa3219f046fd9e2090814650ede3' }], FeaturedRooms: [] },
    CurrentAnnouncement: { Message: 'Welcome to RecRewired!', MoreInfoUrl: 'https://github.com/mattisgettingbanned67-pngd/idksomething' },
    InstagramImages: null,
    Videos: null,
  });
});

// ---- PLAYER EVENTS ----
app.get('/api/playerevents/v1/all', (req, res) => res.json({ Created: [], Responses: [] }));
app.get('/api/playerevents/v1/room/:id', (req, res) => res.json({ Created: [], Responses: [] }));

// ---- GAME REWARDS ----
app.get('/api/gamerewards/v1/pending', (req, res) => res.json([]));

// ---- WISHLIST ----
app.get('/api/itemWishlists/v1/wishlist/me', (req, res) => res.send(''));

// ---- INVENTIONS ----
app.get('/api/inventions/v2/mine', (req, res) => res.json([]));

// ---- SHOWCASE ----
app.get('/showcase/:id', (req, res) => res.json([]));

// ---- QUICKPLAY ----
app.get('/api/quickPlay/v1/getandclear', (req, res) => res.json({}));

// ---- PLAYLISTS ----
app.get('/playlists/:id', (req, res) => res.json([]));

// ---- ROOMS FILTERS ----
app.get('/api/rooms/v1/filters', (req, res) => res.json({ PinnedFilters: ['recroomoriginal', 'community'], PopularFilters: ['fun', 'games', 'social', 'creative', 'action', 'adventure', 'puzzles', 'sports', 'music', 'art'] }));
app.get('/api/rooms/v1/verifyRole', (req, res) => res.json({ hasRole: true }));

// ---- CHEER ----
app.post('/api/PlayerCheer/v1/SetSelectedCheer', (req, res) => res.send(''));

// ---- EXTERNAL FRIEND INVITE ----
app.get('/api/externalfriendinvite/v1/getplatformreferrers', (req, res) => res.json([]));

// ---- PLATFORM NOTIFICATIONS ----
app.all('/api/notification*', (req, res) => res.json([]));

// ---- IMAGE SERVER (CDN) ----
// Serve a blank 1x1 PNG for any image request
const BLANK_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

app.get('/config/LoadingScreenTipData', (req, res) => {
  res.json({ tips: ['Welcome to RecRewired!'] });
});

// Catch-all for image requests
app.get('/:hash', (req, res, next) => {
  const hash = req.params.hash;
  // Only serve blank image for hash-like paths
  if (hash && (hash.includes('.png') || hash.includes('.jpg') || hash.match(/^[a-zA-Z0-9_\-]{10,}$/))) {
    res.set('Content-Type', 'image/png');
    return res.send(BLANK_PNG);
  }
  next();
});

// ---- WEBSOCKET (SignalR) ----
app.post('/hub/v1/negotiate', (req, res) => {
  res.json({
    connectionId: 'RecRewired-' + Date.now(),
    availableTransports: [{ transport: 'WebSockets', transferFormats: ['Text', 'Binary'] }],
  });
});

// ---- CATCH ALL ----
app.all('*', (req, res) => {
  console.log(`[UNHANDLED] ${req.method} ${req.path}`, req.query, req.body ? JSON.stringify(req.body).slice(0, 200) : '');
  res.status(200).send('');
});

app.listen(PORT, () => {
  console.log(`RecRewired server running on port ${PORT}`);
});