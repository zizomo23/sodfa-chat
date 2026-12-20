const http = require('http');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const compression = require('compression');
const { WebSocketServer, WebSocket } = require('ws');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
const BASE_ONLINE =
  process.env.BASE_ONLINE !== undefined && process.env.BASE_ONLINE !== ''
    ? Math.max(0, Number(process.env.BASE_ONLINE) || 0)
    : 7587;
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const MAX_CONN_PER_IP = Number(process.env.MAX_CONN_PER_IP) || 10;
// Extra allowed origins for WebSocket (comma separated), e.g. https://sodfa.example.com
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const MAX_IMAGE_CHARS = 1500000;
const MAX_AVATAR_CHARS = 150000;
const IMAGE_RE = /^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/;

const wss = new WebSocketServer({
  server,
  maxPayload: 2 * 1024 * 1024,
  verifyClient: (info, done) => {
    const origin = info.origin || info.req.headers.origin;
    if (!origin) return done(true); // non-browser clients
    try {
      const originHost = new URL(origin).host;
      if (originHost === info.req.headers.host || ALLOWED_ORIGINS.includes(origin)) {
        return done(true);
      }
    } catch {
      // fallthrough
    }
    return done(false, 403, 'Forbidden origin');
  }
});

if (TRUST_PROXY) app.set('trust proxy', true);
app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
      "font-src 'self'; img-src 'self' data: blob:; connect-src 'self' ws: wss:; " +
      "frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
  );
  next();
});

// gzip/brotli-friendly responses: much smaller downloads on slow Wi-Fi
app.use(compression());

app.use(
  express.static(path.join(__dirname, 'public'), {
    etag: true,
    setHeaders(res, filePath) {
      if (/\.(woff2|png|ico|svg)$/i.test(filePath)) {
        // fonts/icons rarely change: let the browser keep them
        res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
      } else {
        // html/js/css: always check for a newer version (cheap 304 when unchanged)
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    online: clients.size,
    displayedOnline: BASE_ONLINE + clients.size
  });
});

const ICEBREAKERS = [
  'لو تقدر تسافر أي مكان في العالم دلوقتي حالاً، هتختار تروح فين وليه؟',
  'لو حياتك كانت فيلم، عنوانه هيكون إيه ومين الممثل اللي هيعمل دورك؟',
  'إيه الحاجة الغريبة اللي بتعملها لما تكون لوحدك ومحدش شايفك؟',
  'لو صحيت بكره لقيت معاك قدرة خارقة واحدة بس، هتختار إيه وهتستخدمها إزاي؟',
  'إيه أكتر أكلة مستعد تاكلها كل يوم لمدة أسبوع من غير ما تزهق؟',
  'لو تقدر تبعت رسالة لنفسك وأنت عندك 15 سنة من 5 كلمات بس، هتقوله إيه؟',
  'إيه أكتر فيلم أو مسلسل شفته وأثر في تفكيرك لفترة طويلة؟',
  'لو هتفتح كافيه أو مشروع صغير بكرة، هتسميه إيه وهتقدم فيه إيه؟',
  'إيه أكتر أغنية بتسمعها اليومين دول وحاسس إنها بتحكي مودك؟',
  'لو معاك تذكرة سفر ذهاب وعودة لأي زمن في الماضي أو المستقبل، هتروح سنة كام؟',
  'بتفضل السهر بالليل ولا الصحيان بدري؟ وإيه طقوسك المفضلة في الوقت ده؟',
  'إيه أكتر صدفة حلوة حصلتلك في حياتك ومكنتش متوقعها خالص؟',
  'لو مضطر تعيش في عالم كرتون أو لعبة فيديو لمدة شهر، هتختار أي عالم؟',
  'إيه الحاجة الصغيرة اللي لو حصلتلك النهاردة هتفرحك جداً؟',
  'لو تقدر تتعلم لغة أو مهارة جديدة في ليلة واحدة، هتختار إيه؟',
  'إيه أكتر نصيحة سمعتها وفرقت معاك فعلاً، ومين اللي قالها لك؟',
  'لو هتختار تعيش في مدينة ساحلية هادية ولا مدينة كبيرة زحمة ومليانة حياة؟',
  'إيه أكتر موقف محرج حصلك وبتضحك عليه كل ما تفتكره دلوقتي؟',
  'لو تقدر تقعد تشرب قهوة أو شاي مع أي شخصية تاريخية أو مشهورة، هتختار مين؟',
  'إيه الصفة اللي بتخليك ترتاح لأي شخص غريب من أول كلام معاه؟',
  'لو الكهربا قطعت عن العالم كله يومين، هتقضي وقتك إزاي؟',
  'إيه الحلم اللي لسه مكسوف تحكيه للناس بس نفسك تحققه؟'
];

const TRUTH_PROMPTS = [
  'صراحة: إيه أكتر موقف محرج حصلك ومبتنساهوش؟',
  'صراحة: لو تقدر تغير قرار واحد خدته السنة اللي فاتت، هيكون إيه؟',
  'صراحة: إيه أكتر صفة بتعجبك في الشخص اللي قدامك؟',
  'صراحة: هل في حلم قديم نفسك ترجع تحققه؟',
  'صراحة: إيه الحاجة اللي بتخليك تبتسم حتى لو يومك صعب؟'
];

const DARE_PROMPTS = [
  'تحدي: اكتب رسالة مدح لطيفة للغريب اللي بتكلمه دلوقتي من 5 كلمات على الأقل!',
  'تحدي: احكي نكتة أو موقف مضحك في سطرين!',
  'تحدي: أوصف مودك دلوقتي باستخدام 3 إيموجيز بس!',
  'تحدي: قول اسم أكتر أكلة بتحبها واعترف بتاكلها إزاي!',
  'تحدي: رشح أغنية أو فيلم للطرف التاني وقوله ليه يتابعه!'
];

/** @type {Map<WebSocket, { id: string, alias: string, country: string, gender: string, interests: string[], partner: WebSocket | null, searching: boolean, queuedAt: number, blockedIds: Set<string>, lastMsgTime: number, msgCountWindow: number, isAlive: boolean, rpsChoice: string | null }>} */
const clients = new Map();

/** @type {WebSocket[]} */
const waitingQueue = [];

/** connections per IP */
const ipCounts = new Map();

/** clientId -> { until: number } temporary bans after repeated reports */
const tempBans = new Map();
/** clientId -> Map<reporterId, timestamp> */
const reportLog = new Map();
const REPORTS_TO_BAN = 3;
const REPORT_WINDOW_MS = 60 * 60 * 1000;
const BAN_MS = 60 * 60 * 1000;

function getIp(req) {
  if (TRUST_PROXY) {
    const xff = req.headers['x-forwarded-for'];
    if (typeof xff === 'string' && xff) return xff.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

/** Sliding window limiter. Returns true when the action is allowed. */
function allow(state, key, max, windowMs) {
  const now = Date.now();
  const arr = (state.limits[key] = (state.limits[key] || []).filter((t) => now - t < windowMs));
  if (arr.length >= max) return false;
  arr.push(now);
  return true;
}

function sanitizeClientId(raw) {
  if (typeof raw !== 'string') return '';
  return /^[A-Za-z0-9_-]{8,64}$/.test(raw) ? raw : '';
}

function isBanned(clientId) {
  const ban = tempBans.get(clientId);
  if (!ban) return false;
  if (ban.until <= Date.now()) {
    tempBans.delete(clientId);
    return false;
  }
  return true;
}

function checkWinner(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return board.every(Boolean) ? 'draw' : null;
}

function newXoGame() {
  return { board: Array(9).fill(''), turn: 'X', over: false };
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function sendJson(ws, payload) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function broadcastStats() {
  const payload = {
    type: 'stats',
    online: BASE_ONLINE + clients.size,
    waiting: waitingQueue.length
  };
  for (const ws of clients.keys()) {
    sendJson(ws, payload);
  }
}

function removeFromQueue(ws) {
  const idx = waitingQueue.indexOf(ws);
  if (idx !== -1) {
    waitingQueue.splice(idx, 1);
  }
}

function sanitizeInterests(raw) {
  if (!Array.isArray(raw)) return [];
  const cleaned = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const tag = item.trim().slice(0, 24);
    if (tag && !cleaned.includes(tag)) {
      cleaned.push(tag);
    }
    if (cleaned.length >= 6) break;
  }
  return cleaned;
}

function sanitizeAvatar(raw) {
  if (typeof raw !== 'string') return '';
  if (raw.length > MAX_AVATAR_CHARS) return '';
  return IMAGE_RE.test(raw) ? raw : '';
}

function sanitizeImage(raw) {
  if (typeof raw !== 'string') return '';
  if (raw.length > MAX_IMAGE_CHARS) return '';
  return IMAGE_RE.test(raw) ? raw : '';
}

function sanitizeProfile(data) {
  const hideName = Boolean(data.hideName);
  const rawAlias = typeof data.alias === 'string' ? data.alias.trim().slice(0, 24) : '';
  const alias = hideName || !rawAlias ? 'مجهول' : rawAlias;

  const hideCountry = Boolean(data.hideCountry);
  const rawCountry = typeof data.country === 'string' ? data.country.trim().slice(0, 32) : '';
  const country = hideCountry ? '' : rawCountry;

  const rawGender = typeof data.gender === 'string' ? data.gender.trim() : '';
  const gender = rawGender === 'male' || rawGender === 'female' ? rawGender : '';

  const avatar = sanitizeAvatar(data.avatar);

  return { alias, country, gender, avatar };
}

function getCommonInterests(a, b) {
  const setB = new Set(b.map((s) => s.toLowerCase()));
  return a.filter((tag) => setB.has(tag.toLowerCase()));
}

function endPartnership(ws, reason = 'ended') {
  const state = clients.get(ws);
  if (!state || !state.partner) return;

  const partnerWs = state.partner;
  const partnerState = clients.get(partnerWs);

  state.partner = null;
  state.rpsChoice = null;
  state.xo = null;
  if (partnerState) {
    partnerState.partner = null;
    partnerState.rpsChoice = null;
    partnerState.xo = null;
    sendJson(partnerWs, { type: 'partner_left', reason });
  }
}

function registerReport(targetId, reporterId) {
  if (!targetId || targetId === reporterId) return;
  const now = Date.now();
  const log = reportLog.get(targetId) || new Map();
  for (const [rid, ts] of log) {
    if (now - ts > REPORT_WINDOW_MS) log.delete(rid);
  }
  log.set(reporterId, now);
  reportLog.set(targetId, log);
  console.log(`[report] target=${targetId.slice(0, 8)} distinct_reporters=${log.size}`);
  if (log.size >= REPORTS_TO_BAN) {
    tempBans.set(targetId, { until: now + BAN_MS });
    reportLog.delete(targetId);
    console.log(`[ban] target=${targetId.slice(0, 8)} for ${BAN_MS / 60000} min`);
  }
}

function tryMatch(ws) {
  const state = clients.get(ws);
  if (!state || !state.searching || state.partner || ws.readyState !== WebSocket.OPEN) {
    return false;
  }

  let bestCandidate = null;
  let bestScore = -1;
  let bestCommon = [];

  for (const candidateWs of waitingQueue) {
    if (candidateWs === ws) continue;
    if (candidateWs.readyState !== WebSocket.OPEN) continue;

    const candidate = clients.get(candidateWs);
    if (!candidate || !candidate.searching || candidate.partner) continue;
    if (state.blockedIds.has(candidate.clientId) || candidate.blockedIds.has(state.clientId)) continue;
    if (isBanned(candidate.clientId)) continue;

    const common = getCommonInterests(state.interests, candidate.interests);
    const score = common.length;

    if (score > bestScore) {
      bestScore = score;
      bestCandidate = candidateWs;
      bestCommon = common;
    }
  }

  if (!bestCandidate) {
    return false;
  }

  const partnerState = clients.get(bestCandidate);
  removeFromQueue(ws);
  removeFromQueue(bestCandidate);

  state.searching = false;
  partnerState.searching = false;
  state.partner = bestCandidate;
  partnerState.partner = ws;
  state.rpsChoice = null;
  partnerState.rpsChoice = null;
  const game = newXoGame();
  state.xo = game;
  partnerState.xo = game;

  state.xoSymbol = 'X';
  partnerState.xoSymbol = 'O';

  const icebreaker = randomFrom(ICEBREAKERS);

  sendJson(ws, {
    type: 'matched',
    partnerAlias: partnerState.alias,
    partnerCountry: partnerState.country,
    partnerGender: partnerState.gender,
    partnerAvatar: partnerState.avatar,
    commonInterests: bestCommon,
    icebreaker,
    xoSymbol: 'X'
  });

  sendJson(bestCandidate, {
    type: 'matched',
    partnerAlias: state.alias,
    partnerCountry: state.country,
    partnerGender: state.gender,
    partnerAvatar: state.avatar,
    commonInterests: bestCommon,
    icebreaker,
    xoSymbol: 'O'
  });

  broadcastStats();
  return true;
}

function resolveRps(wsA, stateA, wsB, stateB) {
  const a = stateA.rpsChoice;
  const b = stateB.rpsChoice;
  if (!a || !b) return;

  stateA.rpsChoice = null;
  stateB.rpsChoice = null;

  let outcomeA = 'draw';
  let outcomeB = 'draw';
  if (a !== b) {
    const aWins =
      (a === 'rock' && b === 'scissors') ||
      (a === 'paper' && b === 'rock') ||
      (a === 'scissors' && b === 'paper');
    outcomeA = aWins ? 'win' : 'lose';
    outcomeB = aWins ? 'lose' : 'win';
  }

  sendJson(wsA, { type: 'rps_result', yourChoice: a, partnerChoice: b, outcome: outcomeA });
  sendJson(wsB, { type: 'rps_result', yourChoice: b, partnerChoice: a, outcome: outcomeB });
}

wss.on('connection', (ws, req) => {
  const ip = getIp(req);
  const count = ipCounts.get(ip) || 0;
  if (count >= MAX_CONN_PER_IP) {
    ws.close(1008, 'Too many connections');
    return;
  }
  ipCounts.set(ip, count + 1);

  const state = {
    id: crypto.randomUUID(),
    clientId: '',
    ip,
    limits: {},
    xo: null,
    xoSymbol: '',
    alias: 'مجهول',
    country: '',
    gender: '',
    avatar: '',
    interests: [],
    partner: null,
    searching: false,
    queuedAt: 0,
    blockedIds: new Set(),
    lastMsgTime: 0,
    msgCountWindow: 0,
    isAlive: true,
    rpsChoice: null
  };

  state.clientId = state.id;
  clients.set(ws, state);

  sendJson(ws, {
    type: 'welcome',
    alias: state.alias,
    online: BASE_ONLINE + clients.size
  });
  broadcastStats();

  ws.on('pong', () => {
    state.isAlive = true;
  });

  ws.on('message', (raw) => {
    let data;
    try {
      data = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (!data || typeof data.type !== 'string') return;

    // Global flood protection (all events)
    if (!allow(state, 'all', 80, 10000)) return;

    switch (data.type) {
      case 'hello': {
        state.clientId = sanitizeClientId(data.clientId) || state.id;
        break;
      }

      case 'update_profile': {
        const profile = sanitizeProfile(data);
        state.alias = profile.alias;
        state.country = profile.country;
        state.gender = profile.gender;
        state.avatar = profile.avatar;
        sendJson(ws, { type: 'profile_updated', ...profile });

        if (state.partner && state.partner.readyState === WebSocket.OPEN) {
          sendJson(state.partner, {
            type: 'partner_profile_updated',
            partnerAlias: state.alias,
            partnerCountry: state.country,
            partnerGender: state.gender,
            partnerAvatar: state.avatar
          });
        }
        break;
      }

      case 'find_match': {
        if (isBanned(state.clientId)) {
          sendJson(ws, { type: 'system_notice', text: 'تم إيقاف مطابقتك مؤقتاً بسبب بلاغات متكررة.' });
          sendJson(ws, { type: 'search_cancelled' });
          return;
        }
        endPartnership(ws, 'skipped');
        removeFromQueue(ws);

        const profile = sanitizeProfile(data);
        state.alias = profile.alias;
        state.country = profile.country;
        state.gender = profile.gender;
        state.avatar = profile.avatar;
        state.interests = sanitizeInterests(data.interests);
        state.searching = true;
        state.queuedAt = Date.now();

        waitingQueue.push(ws);
        sendJson(ws, { type: 'searching', alias: state.alias });
        broadcastStats();

        tryMatch(ws);
        break;
      }

      case 'cancel_search': {
        state.searching = false;
        removeFromQueue(ws);
        sendJson(ws, { type: 'search_cancelled' });
        broadcastStats();
        break;
      }

      case 'message': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        const text = typeof data.text === 'string' ? data.text.trim() : '';
        const image = sanitizeImage(data.image);

        if (!text && !image) return;
        if (text.length > 1000) {
          sendJson(ws, { type: 'system_notice', text: 'الرسالة طويلة جداً (الحد 1000 حرف).' });
          return;
        }
        if (!allow(state, 'msg', 8, 10000) || (image && !allow(state, 'img', 4, 30000))) {
          sendJson(ws, { type: 'system_notice', text: 'مهلاً! ترسل الرسائل بسرعة كبيرة.' });
          return;
        }

        sendJson(state.partner, {
          type: 'message',
          text,
          image,
          timestamp: Date.now()
        });
        break;
      }

      case 'typing': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        if (!allow(state, 'typing', 20, 10000)) return;
        sendJson(state.partner, {
          type: 'typing',
          isTyping: Boolean(data.isTyping)
        });
        break;
      }

      case 'icebreaker_request': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        if (!allow(state, 'icebreaker', 3, 15000)) return;
        const question = randomFrom(ICEBREAKERS);
        sendJson(ws, { type: 'icebreaker', text: question });
        sendJson(state.partner, { type: 'icebreaker', text: question });
        break;
      }

      case 'xo_move': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        if (!state.xo || !allow(state, 'game', 30, 10000)) return;
        const index = Number(data.index);
        if (!Number.isInteger(index) || index < 0 || index > 8) return;

        const mySymbol = state.xoSymbol;
        const game = state.xo;
        if (game.over || game.turn !== mySymbol || game.board[index]) return;

        game.board[index] = mySymbol;
        const result = checkWinner(game.board);
        if (result) {
          game.over = true;
        } else {
          game.turn = mySymbol === 'X' ? 'O' : 'X';
        }
        sendJson(state.partner, { type: 'xo_move', index });
        break;
      }

      case 'xo_reset': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        if (!state.xo || !allow(state, 'game', 30, 10000)) return;
        const fresh = newXoGame();
        state.xo.board = fresh.board;
        state.xo.turn = fresh.turn;
        state.xo.over = false;
        sendJson(state.partner, { type: 'xo_reset' });
        break;
      }

      case 'rps_choice': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        if (!allow(state, 'game', 30, 10000)) return;
        const choice = data.choice;
        if (!['rock', 'paper', 'scissors'].includes(choice)) return;

        state.rpsChoice = choice;
        const partnerState = clients.get(state.partner);
        if (!partnerState) return;

        if (partnerState.rpsChoice) {
          resolveRps(ws, state, state.partner, partnerState);
        } else {
          sendJson(state.partner, { type: 'rps_partner_ready' });
        }
        break;
      }

      case 'truth_or_dare': {
        if (!state.partner || state.partner.readyState !== WebSocket.OPEN) return;
        if (!allow(state, 'tod', 4, 15000)) return;
        const mode = data.mode === 'dare' ? 'dare' : 'truth';
        const prompt = mode === 'dare' ? randomFrom(DARE_PROMPTS) : randomFrom(TRUTH_PROMPTS);
        sendJson(ws, { type: 'game_prompt', mode, text: prompt, sender: 'me' });
        sendJson(state.partner, { type: 'game_prompt', mode, text: prompt, sender: 'partner' });
        break;
      }

      case 'next': {
        if (isBanned(state.clientId)) {
          sendJson(ws, { type: 'system_notice', text: 'تم إيقاف مطابقتك مؤقتاً بسبب بلاغات متكررة.' });
          sendJson(ws, { type: 'search_cancelled' });
          return;
        }
        endPartnership(ws, 'skipped');
        removeFromQueue(ws);

        state.searching = true;
        state.queuedAt = Date.now();
        waitingQueue.push(ws);
        sendJson(ws, { type: 'searching', alias: state.alias });
        broadcastStats();

        tryMatch(ws);
        break;
      }

      case 'disconnect_chat': {
        endPartnership(ws, 'left');
        state.searching = false;
        removeFromQueue(ws);
        sendJson(ws, { type: 'chat_ended' });
        broadcastStats();
        break;
      }

      case 'report': {
        if (state.partner) {
          const partnerState = clients.get(state.partner);
          if (partnerState) {
            state.blockedIds.add(partnerState.clientId);
            registerReport(partnerState.clientId, state.clientId);
          }
          endPartnership(ws, 'left');
        }
        state.searching = false;
        removeFromQueue(ws);
        sendJson(ws, { type: 'reported' });
        broadcastStats();
        break;
      }

      default:
        break;
    }
  });

  ws.on('close', () => {
    endPartnership(ws, 'disconnected');
    removeFromQueue(ws);
    clients.delete(ws);
    const n = (ipCounts.get(state.ip) || 1) - 1;
    if (n <= 0) ipCounts.delete(state.ip);
    else ipCounts.set(state.ip, n);
    broadcastStats();
  });

  ws.on('error', () => {
    // errors (e.g. oversized payload) are followed by close; nothing else to do
  });
});

// Heartbeat interval to clean stale sockets
const heartbeat = setInterval(() => {
  for (const [ws, state] of clients.entries()) {
    if (!state.isAlive) {
      ws.terminate(); // triggers the 'close' handler which does the cleanup
      continue;
    }
    state.isAlive = false;
    ws.ping();
  }
}, 30000);

wss.on('close', () => clearInterval(heartbeat));

// Drop expired report logs / bans so memory doesn't grow forever
setInterval(() => {
  const now = Date.now();
  for (const [id, ban] of tempBans) if (ban.until <= now) tempBans.delete(id);
  for (const [id, log] of reportLog) {
    for (const [rid, ts] of log) if (now - ts > REPORT_WINDOW_MS) log.delete(rid);
    if (log.size === 0) reportLog.delete(id);
  }
}, 10 * 60 * 1000).unref();

function shutdown() {
  clearInterval(heartbeat);
  for (const ws of clients.keys()) ws.close(1001, 'Server restarting');
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 3000).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.listen(PORT, () => {
  console.log(`Sodfa server running at http://localhost:${PORT}`);
});
