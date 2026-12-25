// === config.js ===
(function (global) {
// Enable proper sRGB <-> Linear color management in Three.js r149 (prevents double-gamma pastel washout!)
if (global.THREE && global.THREE.ColorManagement) {
global.THREE.ColorManagement.legacyMode = false;
}
const CPF = (global.ClayPigFarm = global.ClayPigFarm || {});

CPF.CROPS = [
{
id: 'carrot',
name: 'แครอท',
emoji: '🥕',
unlockCost: 0,
seedCost: 2,
growTime: 7,
weightGain: 10,
color: 0xff8c42,
leafColor: 0x6ec96b,
accentColor: 0xffb36b,
description: 'โตไว เคี้ยวมันส์ หมูน้อยชอบมาก!'
},
{
id: 'cabbage',
name: 'กะหล่ำปลี',
emoji: '🥬',
unlockCost: 55,
seedCost: 6,
growTime: 10,
weightGain: 22,
color: 0x8be086,
leafColor: 0x5bbd63,
accentColor: 0xc8f5be,
description: 'กลมกรอบใบแน่น เพิ่มพุงได้ไวขึ้น'
},
{
id: 'corn',
name: 'ข้าวโพด',
emoji: '🌽',
unlockCost: 140,
seedCost: 14,
growTime: 13,
weightGain: 40,
color: 0xffd75e,
leafColor: 0x76c768,
accentColor: 0xfff0a6,
description: 'เมล็ดหวานมัน ขุนหมูตุ้ยนุ้ยสุดโปรด'
},
{
id: 'pumpkin',
name: 'ฟักทอง',
emoji: '🎃',
unlockCost: 320,
seedCost: 28,
growTime: 16,
weightGain: 72,
color: 0xf4843d,
leafColor: 0x6c9c56,
accentColor: 0xffb570,
description: 'ลูกโตเนื้อแน่น กินทีพุงป่องทันตา!'
},
{
id: 'watermelon',
name: 'แตงโม',
emoji: '🍉',
unlockCost: 680,
seedCost: 52,
growTime: 20,
weightGain: 120,
color: 0x5ec473,
leafColor: 0x3b8c52,
accentColor: 0xff7588,
description: 'หวานฉ่ำลูกยักษ์ กลมจนหมูกลิ้งตาม!'
},
{
id: 'golden',
name: 'ผักทองคำ',
emoji: '✨',
unlockCost: 1350,
seedCost: 105,
growTime: 24,
weightGain: 200,
goldenBonus: true,
color: 0xffd24d,
leafColor: 0xffe994,
accentColor: 0xfff8cc,
description: 'สุดยอดผักวิเศษ! เพิ่มน้ำหนักมหาศาล + ออร่าทองขายแพงขึ้น 20%'
}
];

CPF.CROP_BY_ID = {};
CPF.CROPS.forEach((c) => {
CPF.CROP_BY_ID[c.id] = c;
});

CPF.PIG_STAGES = [
{
id: 'piglet',
name: 'ลูกหมูน้อย',
minWeight: 0,
badgeColor: '#ffb5c5',
textColor: '#6b3342',
sellMult: 1.0,
rolls: false,
sparkles: false
},
{
id: 'chubby',
name: 'หมูอวบ',
minWeight: 25,
badgeColor: '#ffd4a3',
textColor: '#6e4118',
sellMult: 1.12,
rolls: false,
sparkles: false
},
{
id: 'plump',
name: 'หมูตุ้ยนุ้ย',
minWeight: 60,
badgeColor: '#ffe794',
textColor: '#6a4d09',
sellMult: 1.25,
rolls: false,
sparkles: false
},
{
id: 'rolypoly',
name: 'หมูกลมกลิ้ง',
minWeight: 120,
badgeColor: '#b7ebb3',
textColor: '#1f5b24',
sellMult: 1.42,
rolls: true,
sparkles: false
},
{
id: 'jumbo',
name: 'หมูยักษ์จัมโบ้',
minWeight: 220,
badgeColor: '#b9dcff',
textColor: '#1b4775',
sellMult: 1.62,
rolls: true,
sparkles: true
},
{
id: 'emperor',
name: 'หมูจักรพรรดิกลิ้งได้',
minWeight: 350,
badgeColor: '#ffe066',
textColor: '#734a00',
sellMult: 1.88,
rolls: true,
sparkles: true
}
];

CPF.PIG_COATS = [
{ id: 'blush', name: 'ชมพูมาร์ชเมลโล่', body: 0xff9ebb, snout: 0xff709a, ear: 0xff85ab, spot: null },
{ id: 'peach', name: 'พีชมิลค์เชค', body: 0xffb494, snout: 0xff8866, ear: 0xff9c7a, spot: null },
{ id: 'strawberry', name: 'นมสตรอว์เบอร์รี', body: 0xff85ad, snout: 0xf25c8c, ear: 0xff6e9c, spot: 0xffe0ec },
{ id: 'spotted', name: 'ลายจุดโกโก้', body: 0xffc2d1, snout: 0xff8fab, ear: 0xc47e62, spot: 0xb87358 },
{ id: 'cream', name: 'ครีมวานิลลา', body: 0xffe5c4, snout: 0xff9eb3, ear: 0xffb3c4, spot: 0xe0a372 }
];

CPF.PIG_NAMES = [
'น้องหมูเด้ง',
'น้องโมจิ',
'น้องตุ้ยนุ้ย',
'น้องพุดดิ้ง',
'น้องก้อนเมฆ',
'น้องบิงซู',
'น้องลูกชิ้น',
'น้องชาไทย',
'น้องขนมปัง',
'น้องเปาเปา',
'น้องกะทิ',
'น้องมันม่วง',
'น้องมาการอง',
'น้องชูครีม',
'น้องถั่วแดง',
'น้องปุยฝ้าย',
'น้องนมเย็น',
'น้องสังขยา'
];

CPF.HATS = [
{ id: 'none', name: 'ไม่ใส่หมวก', emoji: '🐷', cost: 0, bonus: 0, description: 'โชว์หูนุ่มๆ แบบธรรมชาติ' },
{ id: 'sprout', name: 'ใบอ่อนน่ารัก', emoji: '🌱', cost: 35, bonus: 0.06, description: 'ราคาขายหมู +6%' },
{ id: 'bow', name: 'โบว์ชมพูหวาน', emoji: '🎀', cost: 65, bonus: 0.09, description: 'ราคาขายหมู +9%' },
{ id: 'straw', name: 'หมวกฟางชาวนา', emoji: '👒', cost: 95, bonus: 0.12, description: 'ราคาขายหมู +12%' },
{ id: 'party', name: 'หมวกปาร์ตี้', emoji: '🎉', cost: 135, bonus: 0.15, description: 'ราคาขายหมู +15%' },
{ id: 'shades', name: 'แว่นกันแดดเท่ๆ', emoji: '🕶️', cost: 195, bonus: 0.18, description: 'ราคาขายหมู +18%' },
{ id: 'chef', name: 'หมวกเชฟตัวจิ๋ว', emoji: '👨🍳', cost: 270, bonus: 0.22, description: 'ราคาขายหมู +22%' },
{ id: 'frog', name: 'หมวกกบสุดคิ้วท์', emoji: '🐸', cost: 390, bonus: 0.26, description: 'ราคาขายหมู +26%' },
{ id: 'crown', name: 'มงกุฎจักรพรรดิ', emoji: '👑', cost: 650, bonus: 0.35, description: 'ราคาขายหมู +35% + ออร่าหรูหรา!' }
];

CPF.HAT_BY_ID = {};
CPF.HATS.forEach((h) => {
CPF.HAT_BY_ID[h.id] = h;
});

CPF.UPGRADES = {
wateringCan: {
id: 'wateringCan',
name: 'บัวรดน้ำดินน้ำมัน',
emoji: '🚿',
levels: [
{ level: 1, title: 'บัวเล็ก (รดทีละ 1 แปลง)', cost: 0, radius: 1.5, growthBoost: 1.0 },
{ level: 2, title: 'บัวกลาง (รดรอบตัว 4 แปลง + โตไวขึ้น 18%)', cost: 85, radius: 3.1, growthBoost: 1.18 },
{ level: 3, title: 'บัวทองคำ (รดวงกว้าง 9 แปลง + โตไวขึ้น 38%)', cost: 260, radius: 4.9, growthBoost: 1.38 }
]
},
gardenSize: {
id: 'gardenSize',
name: 'ขยายแปลงปลูกผัก',
emoji: '🌱',
levels: [
{ level: 1, title: '6 แปลงเริ่มต้น', cost: 0, plotCount: 6 },
{ level: 2, title: '12 แปลงฟาร์มกลาง', cost: 95, plotCount: 12 },
{ level: 3, title: '18 แปลงฟาร์มใหญ่', cost: 275, plotCount: 18 },
{ level: 4, title: '24 แปลงฟาร์มเต็มพิกัด', cost: 600, plotCount: 24 }
]
},
penCapacity: {
id: 'penCapacity',
name: 'ขยายคอกหมู',
emoji: '🏡',
levels: [
{ level: 1, title: 'เลี้ยงได้สูงสุด 3 ตัว', cost: 0, maxPigs: 3 },
{ level: 2, title: 'เลี้ยงได้สูงสุด 5 ตัว', cost: 125, maxPigs: 5 },
{ level: 3, title: 'เลี้ยงได้สูงสุด 8 ตัว', cost: 340, maxPigs: 8 },
{ level: 4, title: 'เลี้ยงได้สูงสุด 12 ตัว', cost: 780, maxPigs: 12 }
]
},
harvestGear: {
id: 'harvestGear',
name: 'ตะกร้า & รองเท้าชาวนา',
emoji: '🧺',
levels: [
{ level: 1, title: 'เก็บได้แปลงละ 1 หัว', cost: 0, yield: 1, speedMult: 1.0, interactBonus: 0 },
{ level: 2, title: 'เก็บได้แปลงละ 2 หัว + วิ่งไว 18%', cost: 150, yield: 2, speedMult: 1.18, interactBonus: 0.45 },
{ level: 3, title: 'เก็บได้แปลงละ 3 หัว + วิ่งไว 35%', cost: 440, yield: 3, speedMult: 1.35, interactBonus: 0.9 }
]
},
richSoil: {
id: 'richSoil',
name: 'ปุ๋ยดินดีออร์แกนิก',
emoji: '🪴',
levels: [
{ level: 1, title: 'ดินมาตรฐาน (ต้องรดน้ำจึงโต)', cost: 0, speedMult: 1.0, dryGrowth: 0.06 },
{ level: 2, title: 'ดินชุ่มฉ่ำ (ผักโตไวขึ้น 30%)', cost: 120, speedMult: 1.3, dryGrowth: 0.25 },
{ level: 3, title: 'ดินมหัศจรรย์ (โตไว 65% + ไม่รดน้ำก็โตช้าๆ)', cost: 360, speedMult: 1.65, dryGrowth: 0.55 }
]
}
};

CPF.PIGLET_COST = 45;

CPF.getStageForWeight = function (weight) {
let stage = CPF.PIG_STAGES[0];
for (let i = 0; i < CPF.PIG_STAGES.length; i++) {
if (weight >= CPF.PIG_STAGES[i].minWeight) {
stage = CPF.PIG_STAGES[i];
}
}
return stage;
};

CPF.getNextStageForWeight = function (weight) {
for (let i = 0; i < CPF.PIG_STAGES.length; i++) {
if (weight < CPF.PIG_STAGES[i].minWeight) {
return CPF.PIG_STAGES[i];
}
}
return null;
};

CPF.getPigSellPrice = function (pig) {
const w = Math.max(5, pig.weight);
const stage = CPF.getStageForWeight(w);
const hat = CPF.HAT_BY_ID[pig.hatId] || CPF.HATS[0];
const base = 16 + w * 1.45 + Math.pow(w, 1.24) * 0.48;
const hatMult = 1 + (hat.bonus || 0);
const goldenMult = pig.goldenAura ? 1.2 : 1.0;
return Math.round(base * stage.sellMult * hatMult * goldenMult);
};

CPF.getPigVisualScale = function (weight) {
// Smooth comical inflation curve from piglet (10kg) to giant rolling orb (400kg+)
const t = Math.max(0, (weight - 8) / 360);
const eased = Math.pow(t, 0.72);
const bellyRadius = 0.44 + Math.min(1.38, eased * 1.18);
const elongation = Math.max(1.0, 1.24 - Math.min(0.24, eased * 0.28));
const roundness = Math.min(1.0, eased * 1.35);
return {
bellyRadius,
sx: bellyRadius * (0.94 + roundness * 0.1),
sy: bellyRadius * (0.9 + roundness * 0.1),
sz: bellyRadius * elongation,
headScale: 0.78 + Math.min(0.42, eased * 0.36),
cheekPuff: 1.0 + Math.min(0.65, eased * 0.65)
};
};
})(window);


// === audio.js ===
(function (global) {
const CPF = (global.ClayPigFarm = global.ClayPigFarm || {});

class FarmAudio {
constructor() {
this.ctx = null;
this.master = null;
this.bgmGain = null;
this.sfxGain = null;
this.sfxEnabled = true;
this.bgmEnabled = true;
this.bgmTimer = null;
this.stepIndex = 0;
this.started = false;
}

init() {
if (this.ctx) {
if (this.ctx.state === 'suspended') {
this.ctx.resume().catch(() => {});
}
return;
}
const AudioCtx = global.AudioContext || global.webkitAudioContext;
if (!AudioCtx) return;
this.ctx = new AudioCtx();

this.master = this.ctx.createGain();
this.master.gain.value = 0.85;
this.master.connect(this.ctx.destination);

this.bgmGain = this.ctx.createGain();
this.bgmGain.gain.value = this.bgmEnabled ? 0.22 : 0.0;
this.bgmGain.connect(this.master);

this.sfxGain = this.ctx.createGain();
this.sfxGain.gain.value = this.sfxEnabled ? 0.72 : 0.0;
this.sfxGain.connect(this.master);

this.started = true;
this._startBgmLoop();
}

setBgmEnabled(enabled) {
this.bgmEnabled = enabled;
if (this.bgmGain && this.ctx) {
this.bgmGain.gain.setTargetAtTime(enabled ? 0.22 : 0.0, this.ctx.currentTime, 0.08);
}
}

setSfxEnabled(enabled) {
this.sfxEnabled = enabled;
if (this.sfxGain && this.ctx) {
this.sfxGain.gain.setTargetAtTime(enabled ? 0.72 : 0.0, this.ctx.currentTime, 0.05);
}
}

_startBgmLoop() {
if (this.bgmTimer) return;
// Cozy bouncy farm pentatonic melody (C major / F major / G major feel)
const melody = [
523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 0,
587.33, 659.25, 783.99, 587.33, 659.25, 523.25, 440.0, 0,
523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33,
659.25, 587.33, 523.25, 440.0, 523.25, 0, 0, 0
];
const bass = [
261.63, 0, 196.0, 0, 220.0, 0, 196.0, 0,
174.61, 0, 220.0, 0, 196.0, 0, 196.0, 0,
261.63, 0, 196.0, 0, 174.61, 0, 220.0, 0,
196.0, 0, 146.83, 0, 261.63, 0, 196.0, 0
];

this.bgmTimer = setInterval(() => {
if (!this.ctx || !this.bgmEnabled || this.ctx.state !== 'running') return;
const now = this.ctx.currentTime;
const idx = this.stepIndex % melody.length;
const note = melody[idx];
const bNote = bass[idx];
this.stepIndex++;

if (note > 0) {
this._playMarimba(note, now, 0.24, 0.38, this.bgmGain);
}
if (bNote > 0) {
this._playSoftBass(bNote, now, 0.34, 0.35, this.bgmGain);
}
}, 310);
}

_playMarimba(freq, time, duration, volume, dest) {
const osc = this.ctx.createOscillator();
const harmonic = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(freq, time);
harmonic.type = 'triangle';
harmonic.frequency.setValueAtTime(freq * 2, time);

const hGain = this.ctx.createGain();
hGain.gain.setValueAtTime(0.12, time);
hGain.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.45);

gain.gain.setValueAtTime(0.001, time);
gain.gain.linearRampToValueAtTime(volume, time + 0.012);
gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

osc.connect(gain);
harmonic.connect(hGain);
hGain.connect(gain);
gain.connect(dest);

osc.start(time);
harmonic.start(time);
osc.stop(time + duration + 0.02);
harmonic.stop(time + duration + 0.02);
}

_playSoftBass(freq, time, duration, volume, dest) {
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'triangle';
osc.frequency.setValueAtTime(freq, time);

const filter = this.ctx.createBiquadFilter();
filter.type = 'lowpass';
filter.frequency.value = 500;

gain.gain.setValueAtTime(0.001, time);
gain.gain.linearRampToValueAtTime(volume, time + 0.02);
gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

osc.connect(filter);
filter.connect(gain);
gain.connect(dest);

osc.start(time);
osc.stop(time + duration + 0.03);
}

playOink(weight = 20) {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
// Deeper, funnier oink as pig gets heavier!
const fatFactor = Math.min(1, Math.max(0, (weight - 10) / 300));
const baseFreq = 250 - fatFactor * 145 + (Math.random() - 0.5) * 20;

const makeSnort = (offset, dur, mult) => {
const t = now + offset;
const osc = this.ctx.createOscillator();
const mod = this.ctx.createOscillator();
const modGain = this.ctx.createGain();
const filter = this.ctx.createBiquadFilter();
const gain = this.ctx.createGain();

osc.type = 'sawtooth';
osc.frequency.setValueAtTime(baseFreq * mult, t);
osc.frequency.exponentialRampToValueAtTime(baseFreq * mult * 1.42, t + dur * 0.45);
osc.frequency.exponentialRampToValueAtTime(baseFreq * mult * 0.85, t + dur);

mod.type = 'sine';
mod.frequency.value = 38 - fatFactor * 14;
modGain.gain.value = 26;
mod.connect(modGain);
modGain.connect(osc.frequency);

filter.type = 'bandpass';
filter.frequency.setValueAtTime(720 - fatFactor * 260, t);
filter.Q.value = 3.2;

gain.gain.setValueAtTime(0.001, t);
gain.gain.linearRampToValueAtTime(0.32, t + 0.02);
gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

osc.connect(filter);
filter.connect(gain);
gain.connect(this.sfxGain);

osc.start(t);
mod.start(t);
osc.stop(t + dur + 0.02);
mod.stop(t + dur + 0.02);
};

makeSnort(0, 0.13, 1.0);
if (Math.random() < 0.65) {
makeSnort(0.145, 0.11, 1.12);
}
}

playChomp() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
for (let i = 0; i < 2; i++) {
const t = now + i * 0.095;
const bufferSize = Math.floor(this.ctx.sampleRate * 0.065);
const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
const data = buffer.getChannelData(0);
for (let j = 0; j < bufferSize; j++) {
data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.35));
}
const noise = this.ctx.createBufferSource();
noise.buffer = buffer;

const filter = this.ctx.createBiquadFilter();
filter.type = 'bandpass';
filter.frequency.value = 1100 + i * 320;
filter.Q.value = 1.6;

const gain = this.ctx.createGain();
gain.gain.setValueAtTime(0.45, t);
gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);

noise.connect(filter);
filter.connect(gain);
gain.connect(this.sfxGain);
noise.start(t);
}
}

playInflateBoing(weight = 20) {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const fatFactor = Math.min(1, weight / 350);
const startF = 240 - fatFactor * 110;
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(startF, now);
osc.frequency.exponentialRampToValueAtTime(startF * 1.9, now + 0.11);
osc.frequency.exponentialRampToValueAtTime(startF * 1.35, now + 0.24);

gain.gain.setValueAtTime(0.001, now);
gain.gain.linearRampToValueAtTime(0.32, now + 0.02);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

osc.connect(gain);
gain.connect(this.sfxGain);
osc.start(now);
osc.stop(now + 0.28);
}

playPlant() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(210, now);
osc.frequency.exponentialRampToValueAtTime(340, now + 0.09);
gain.gain.setValueAtTime(0.28, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
osc.connect(gain);
gain.connect(this.sfxGain);
osc.start(now);
osc.stop(now + 0.12);
}

playWater() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
for (let i = 0; i < 4; i++) {
const t = now + i * 0.045;
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'sine';
const f = 520 + Math.random() * 480;
osc.frequency.setValueAtTime(f, t);
osc.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.06);
gain.gain.setValueAtTime(0.18, t);
gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
osc.connect(gain);
gain.connect(this.sfxGain);
osc.start(t);
osc.stop(t + 0.08);
}
}

playHarvest() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const notes = [440, 659.25, 880];
notes.forEach((f, idx) => {
this._playMarimba(f, now + idx * 0.045, 0.15, 0.32, this.sfxGain);
});
}

playThrow() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'triangle';
osc.frequency.setValueAtTime(280, now);
osc.frequency.exponentialRampToValueAtTime(640, now + 0.12);
gain.gain.setValueAtTime(0.22, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
osc.connect(gain);
gain.connect(this.sfxGain);
osc.start(now);
osc.stop(now + 0.14);
}

playLevelUp() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
notes.forEach((f, idx) => {
this._playMarimba(f, now + idx * 0.07, 0.34, 0.42, this.sfxGain);
});
}

playCoinJingle() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const notes = [987.77, 1318.5, 1567.98, 2093.0];
notes.forEach((f, idx) => {
this._playMarimba(f, now + idx * 0.055, 0.28, 0.36, this.sfxGain);
});
}

playTruckHorn() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
const honk = (offset, dur) => {
const t = now + offset;
[349.23, 440.0].forEach((freq) => {
const osc = this.ctx.createOscillator();
const filter = this.ctx.createBiquadFilter();
const gain = this.ctx.createGain();
osc.type = 'sawtooth';
osc.frequency.setValueAtTime(freq, t);
filter.type = 'lowpass';
filter.frequency.value = 1200;
gain.gain.setValueAtTime(0.001, t);
gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
gain.gain.setValueAtTime(0.18, t + dur - 0.03);
gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
osc.connect(filter);
filter.connect(gain);
gain.connect(this.sfxGain);
osc.start(t);
osc.stop(t + dur + 0.02);
});
};
honk(0, 0.14);
honk(0.2, 0.24);
}

playClick() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
this._playMarimba(680, now, 0.07, 0.22, this.sfxGain);
}

playBuy() {
if (!this.ctx || !this.sfxEnabled) return;
const now = this.ctx.currentTime;
this._playMarimba(587.33, now, 0.14, 0.35, this.sfxGain);
this._playMarimba(880.0, now + 0.08, 0.22, 0.4, this.sfxGain);
}
}

CPF.audio = new FarmAudio();
})(window);


// === particles.js ===
(function (global) {
const CPF = (global.ClayPigFarm = global.ClayPigFarm || {});

class ParticleSystem {
constructor(scene, overlayEl) {
this.scene = scene;
this.overlayEl = overlayEl;
this.particles = [];
this.floatingTexts = [];
this.sharedSphereGeo = new THREE.SphereGeometry(1, 10, 8);
this.sharedCoinGeo = new THREE.CylinderGeometry(1, 1, 0.35, 12);
this.matCache = {};
}

_getMat(color, metalness = 0.04, roughness = 0.72) {
const key = `${color}_${metalness}_${roughness}`;
if (!this.matCache[key]) {
this.matCache[key] = new THREE.MeshStandardMaterial({
color,
metalness,
roughness
});
}
return this.matCache[key];
}

burst(pos, color, count = 10, options = {}) {
const speed = options.speed || 3.4;
const size = options.size || 0.11;
const upBoost = options.upBoost || 2.8;
const life = options.life || 0.65;
const gravity = options.gravity !== undefined ? options.gravity : 9.8;
const isCoin = !!options.isCoin;

const mat = this._getMat(color, isCoin ? 0.55 : 0.03, isCoin ? 0.28 : 0.76);
const geo = isCoin ? this.sharedCoinGeo : this.sharedSphereGeo;

for (let i = 0; i < count; i++) {
const mesh = new THREE.Mesh(geo, mat);
const s = size * (0.65 + Math.random() * 0.75);
mesh.scale.setScalar(s);
mesh.position.set(
pos.x + (Math.random() - 0.5) * 0.35,
pos.y + Math.random() * 0.25,
pos.z + (Math.random() - 0.5) * 0.35
);
const angle = Math.random() * Math.PI * 2;
const hSpeed = (0.35 + Math.random() * 0.75) * speed;
this.scene.add(mesh);
this.particles.push({
mesh,
vx: Math.cos(angle) * hSpeed,
vy: upBoost * (0.65 + Math.random() * 0.75),
vz: Math.sin(angle) * hSpeed,
gravity,
life,
maxLife: life,
baseScale: s,
spin: isCoin ? 7 + Math.random() * 4 : 0
});
}
}

spawnWaterSplash(pos) {
this.burst(pos, 0x7fd4ff, 11, { speed: 2.5, upBoost: 3.1, size: 0.09, life: 0.5 });
this.burst(pos, 0xc7eeff, 5, { speed: 1.8, upBoost: 2.3, size: 0.07, life: 0.42 });
}

spawnConfetti(pos) {
const colors = [0xff8eb5, 0xffd75e, 0x8be086, 0x8ccdff, 0xffa66b];
colors.forEach((col) => {
this.burst(pos, col, 5, { speed: 4.4, upBoost: 5.2, size: 0.12, life: 0.95, gravity: 7.2 });
});
}

spawnCoins(pos, count = 14) {
this.burst(pos, 0xffd24d, count, {
speed: 4.0,
upBoost: 5.5,
size: 0.16,
life: 1.05,
gravity: 9.0,
isCoin: true
});
}

spawnPuff(pos, color = 0xfff8f0, size = 0.22) {
const mat = this._getMat(color, 0.0, 0.9);
const mesh = new THREE.Mesh(this.sharedSphereGeo, mat);
mesh.position.copy(pos);
mesh.scale.setScalar(size);
this.scene.add(mesh);
this.particles.push({
mesh,
vx: (Math.random() - 0.5) * 0.5,
vy: 0.9 + Math.random() * 0.6,
vz: (Math.random() - 0.5) * 0.5,
gravity: -0.3,
life: 0.75,
maxLife: 0.75,
baseScale: size,
grow: true,
spin: 0
});
}

spawnFloatingText(worldPos, text, color = '#4d3528', scale = 1.0) {
if (!this.overlayEl) return;
const el = document.createElement('div');
el.className = 'float-tag';
el.textContent = text;
el.style.color = color;
el.style.fontSize = `${Math.round(16 * scale)}px`;
this.overlayEl.appendChild(el);
this.floatingTexts.push({
el,
worldPos: worldPos.clone(),
life: 1.35,
maxLife: 1.35,
riseSpeed: 1.25
});
}

update(dt, camera, renderer) {
for (let i = this.particles.length - 1; i >= 0; i--) {
const p = this.particles[i];
p.life -= dt;
if (p.life <= 0) {
this.scene.remove(p.mesh);
this.particles.splice(i, 1);
continue;
}
p.vy -= p.gravity * dt;
p.mesh.position.x += p.vx * dt;
p.mesh.position.y += p.vy * dt;
p.mesh.position.z += p.vz * dt;
if (p.mesh.position.y < 0.05 && p.gravity > 0) {
p.mesh.position.y = 0.05;
p.vy = -p.vy * 0.35;
p.vx *= 0.75;
p.vz *= 0.75;
}
if (p.spin) {
p.mesh.rotation.y += p.spin * dt;
p.mesh.rotation.x += p.spin * 0.4 * dt;
}
const t = p.life / p.maxLife;
if (p.grow) {
p.mesh.scale.setScalar(p.baseScale * (1 + (1 - t) * 1.1) * t);
} else {
p.mesh.scale.setScalar(p.baseScale * Math.min(1, t * 2.2));
}
}

// Project floating texts to screen coordinates
if (this.floatingTexts.length > 0 && camera && renderer) {
const w = renderer.domElement.clientWidth;
const h = renderer.domElement.clientHeight;
const tempV = new THREE.Vector3();
for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
const ft = this.floatingTexts[i];
ft.life -= dt;
if (ft.life <= 0) {
ft.el.remove();
this.floatingTexts.splice(i, 1);
continue;
}
ft.worldPos.y += ft.riseSpeed * dt;
tempV.copy(ft.worldPos).project(camera);
if (tempV.z > 1) {
ft.el.style.opacity = '0';
} else {
const x = (tempV.x * 0.5 + 0.5) * w;
const y = (-tempV.y * 0.5 + 0.5) * h;
const alpha = Math.min(1, (ft.life / ft.maxLife) * 2.4);
ft.el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
ft.el.style.opacity = alpha.toFixed(2);
}
}
}
}
}

CPF.ParticleSystem = ParticleSystem;
})(window);


// === clayModels.js ===
(function (global) {
const CPF = (global.ClayPigFarm = global.ClayPigFarm || {});

let clayBumpTexture = null;

function getClayBumpTexture() {
if (clayBumpTexture) return clayBumpTexture;
const canvas = document.createElement('canvas');
canvas.width = 128;
canvas.height = 128;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#808080';
ctx.fillRect(0, 0, 128, 128);
// Soft organic matte thumbprint grain
for (let i = 0; i < 650; i++) {
const x = Math.random() * 128;
const y = Math.random() * 128;
const r = 1.5 + Math.random() * 5.5;
const v = 112 + Math.floor(Math.random() * 32);
ctx.fillStyle = `rgba(${v},${v},${v},0.22)`;
ctx.beginPath();
ctx.arc(x, y, r, 0, Math.PI * 2);
ctx.fill();
}
clayBumpTexture = new THREE.CanvasTexture(canvas);
clayBumpTexture.wrapS = THREE.RepeatWrapping;
clayBumpTexture.wrapT = THREE.RepeatWrapping;
clayBumpTexture.repeat.set(3, 3);
return clayBumpTexture;
}

function clayMat(color, opts = {}) {
// Clean velvety matte clay material — rich vibrant pastels with true 3D shading and zero washout!
return new THREE.MeshStandardMaterial({
color,
roughness: opts.roughness !== undefined ? opts.roughness : 0.78,
metalness: opts.metalness !== undefined ? opts.metalness : 0.0,
bumpMap: opts.noBump ? null : getClayBumpTexture(),
bumpScale: opts.bumpScale !== undefined ? opts.bumpScale : 0.012,
emissive: opts.emissive !== undefined ? opts.emissive : 0x000000,
emissiveIntensity: opts.emissiveIntensity !== undefined ? opts.emissiveIntensity : 0
});
}

function setShadows(obj, cast = true, receive = true) {
obj.traverse((child) => {
if (child.isMesh) {
child.castShadow = cast;
child.receiveShadow = receive;
}
});
return obj;
}

// Soft cotton-candy pastel sky dome + glowing clay sun orb
function createSkyDome() {
const g = new THREE.Group();
const skyGeo = new THREE.SphereGeometry(118, 28, 20);
const skyMat = new THREE.ShaderMaterial({
side: THREE.BackSide,
depthWrite: false,
uniforms: {
topColor: { value: new THREE.Color(0x8ed1ff) },
midColor: { value: new THREE.Color(0xd7f0ff) },
horizonPink: { value: new THREE.Color(0xffe4ec) },
bottomColor: { value: new THREE.Color(0xfff4de) }
},
vertexShader: `
varying vec3 vWorldPos;
void main() {
vec4 wp = modelMatrix * vec4(position, 1.0);
vWorldPos = wp.xyz;
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,
fragmentShader: `
uniform vec3 topColor;
uniform vec3 midColor;
uniform vec3 horizonPink;
uniform vec3 bottomColor;
varying vec3 vWorldPos;
void main() {
float h = normalize(vWorldPos).y;
vec3 col = mix(bottomColor, horizonPink, smoothstep(-0.08, 0.08, h));
col = mix(col, midColor, smoothstep(0.08, 0.28, h));
col = mix(col, topColor, smoothstep(0.28, 0.78, h));
gl_FragColor = vec4(col, 1.0);
#include <encodings_fragment>
}
`
});
g.add(new THREE.Mesh(skyGeo, skyMat));

// Cute glowing pastel butter-sun floating high in the sky
const sunOrb = new THREE.Mesh(
new THREE.SphereGeometry(4.4, 20, 16),
new THREE.MeshBasicMaterial({ color: 0xfff3b8 })
);
sunOrb.position.set(36, 46, -42);
g.add(sunOrb);

const sunHalo = new THREE.Mesh(
new THREE.SphereGeometry(6.8, 18, 14),
new THREE.MeshBasicMaterial({ color: 0xffe4c4, transparent: true, opacity: 0.28, depthWrite: false })
);
sunHalo.position.copy(sunOrb.position);
g.add(sunHalo);

return g;
}

function createClayCloud(scale = 1) {
const g = new THREE.Group();
const mat = clayMat(0xfff6f2, { roughness: 0.9, noBump: true });
const puffs = [
[0, 0, 0, 1.35],
[1.15, -0.15, 0.1, 1.05],
[-1.15, -0.1, -0.05, 1.1],
[0.5, 0.55, -0.15, 0.95],
[-0.45, 0.48, 0.18, 0.9]
];
puffs.forEach(([x, y, z, r]) => {
const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), mat);
m.position.set(x, y, z);
m.scale.set(1.05, 0.78, 0.92);
g.add(m);
});
g.scale.setScalar(scale);
return g;
}

function createClayTree(variant = 0) {
const g = new THREE.Group();
const trunkMat = clayMat(0xa66f4d, { roughness: 0.84 });
const trunk = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.35, 8, 12), trunkMat);
trunk.position.y = 0.85;
g.add(trunk);

const palettes = [
[0x64c468, 0x7dd47c, 0x52b05a], // fresh vibrant apple-mint
[0x56bd8d, 0x70d1a4, 0x47a67b], // macaron turquoise-mint
[0xff94b8, 0xffb3ce, 0xf07aa3], // sweet sakura pink!
[0xffd25c, 0xffe285, 0xf2be44]  // honey lemon blossom!
];
const cols = palettes[variant % palettes.length];
const puffs = [
[0, 2.35, 0, 1.28, cols[0]],
[0.72, 1.95, 0.42, 0.86, cols[1]],
[-0.74, 2.0, 0.25, 0.84, cols[1]],
[0.12, 2.05, -0.72, 0.88, cols[2]],
[0, 3.05, 0.08, 0.85, cols[1]]
];
puffs.forEach(([x, y, z, r, col]) => {
const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), clayMat(col, { roughness: 0.82 }));
m.position.set(x, y, z);
g.add(m);
});
return setShadows(g);
}

function createButterfly(color = 0xff7eb6) {
const g = new THREE.Group();
const wingMat = clayMat(color, { roughness: 0.55, noBump: true });
const leftWing = new THREE.Group();
const rightWing = new THREE.Group();
const wGeo = new THREE.SphereGeometry(0.14, 8, 6);

const lw = new THREE.Mesh(wGeo, wingMat);
lw.scale.set(1.25, 0.2, 1.5);
lw.position.set(-0.14, 0, 0);
leftWing.add(lw);

const rw = new THREE.Mesh(wGeo, wingMat);
rw.scale.set(1.25, 0.2, 1.5);
rw.position.set(0.14, 0, 0);
rightWing.add(rw);

const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.14, 4, 6), clayMat(0x5e4033, { noBump: true }));
body.rotation.x = Math.PI / 2;

g.add(body, leftWing, rightWing);
g.userData = { leftWing, rightWing };
return g;
}

function createMushroom(color = 0xf07f78) {
const g = new THREE.Group();
const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.22, 6, 10), clayMat(0xfff1dc));
stem.position.y = 0.17;
g.add(stem);
const cap = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), clayMat(color));
cap.position.y = 0.26;
g.add(cap);
const dotMat = clayMat(0xfff9ee, { noBump: true });
for (let i = 0; i < 4; i++) {
const a = (i / 4) * Math.PI * 2 + 0.3;
const d = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), dotMat);
d.position.set(Math.cos(a) * 0.18, 0.39, Math.sin(a) * 0.18);
g.add(d);
}
return setShadows(g);
}

function createFlower(petalColor = 0xffc6d9) {
const g = new THREE.Group();
const center = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), clayMat(0xffe066, { noBump: true }));
center.position.y = 0.14;
g.add(center);
const pMat = clayMat(petalColor, { noBump: true });
for (let i = 0; i < 5; i++) {
const a = (i / 5) * Math.PI * 2;
const p = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), pMat);
p.scale.set(1.1, 0.55, 1.1);
p.position.set(Math.cos(a) * 0.12, 0.13, Math.sin(a) * 0.12);
g.add(p);
}
return g;
}

function createFenceSegment(x1, z1, x2, z2) {
const g = new THREE.Group();
const dx = x2 - x1;
const dz = z2 - z1;
const len = Math.hypot(dx, dz);
const angle = Math.atan2(dx, dz);
const woodMat = clayMat(0xf5e2c8, { roughness: 0.8 });
const capMat = clayMat(0xf29c8e, { roughness: 0.76 });

const posts = Math.max(2, Math.round(len / 2.2) + 1);
for (let i = 0; i < posts; i++) {
const t = i / (posts - 1);
const px = x1 + dx * t;
const pz = z1 + dz * t;
const post = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.92, 6, 10), woodMat);
post.position.set(px, 0.52, pz);
g.add(post);
const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), capMat);
cap.position.set(px, 1.04, pz);
cap.scale.set(1, 0.72, 1);
g.add(cap);
}

[0.36, 0.78].forEach((ry) => {
const rail = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, Math.max(0.1, len - 0.15), 6, 10), woodMat);
rail.position.set((x1 + x2) * 0.5, ry, (z1 + z2) * 0.5);
rail.rotation.x = Math.PI / 2;
rail.rotation.z = -angle;
g.add(rail);
});

return setShadows(g);
}

function createBarnAndWindmill() {
  const group = new THREE.Group();

  // Barn body
  const barn = new THREE.Group();
  const wallMat = clayMat(0xfff0dc, { roughness: 0.8 });
  const roofMat = clayMat(0xf06c7a, { roughness: 0.74 });
  const trimMat = clayMat(0xd99262, { roughness: 0.78 });
  const doorMat = clayMat(0xe36d74, { roughness: 0.78 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.6, 4.8), wallMat);
  base.position.y = 1.8;
  barn.add(base);

  // Rounded clay corners for softer clay look
  const cornerPositions = [
  [-3.0, -2.3], [3.0, -2.3], [-3.0, 2.3], [3.0, 2.3]
  ];
  cornerPositions.forEach(([cx, cz]) => {
  const col = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 3.3, 6, 10), trimMat);
  col.position.set(cx, 1.8, cz);
  barn.add(col);
  });

  // Cozy chunky pitched roof
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.42, 5.5), roofMat);
  roofL.position.set(-1.62, 4.55, 0);
  roofL.rotation.z = 0.54;
  barn.add(roofL);

  const roofR = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.42, 5.5), roofMat);
  roofR.position.set(1.62, 4.55, 0);
  roofR.rotation.z = -0.54;
  barn.add(roofR);

  const ridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 5.3, 8, 12), roofMat);
  ridge.rotation.x = Math.PI / 2;
  ridge.position.set(0, 5.48, 0);
  barn.add(ridge);

  // Gable front/back triangles filled cleanly
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-3.1, 0);
  gableShape.lineTo(3.1, 0);
  gableShape.lineTo(0, 1.95);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 4.76, bevelEnabled: false });
  const gable = new THREE.Mesh(gableGeo, wallMat);
  gable.position.set(0, 3.55, -2.38);
  barn.add(gable);

  // Cute double barn door
  const door = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.35, 0.2), doorMat);
  door.position.set(0, 1.2, 2.42);
  barn.add(door);

  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.22, 0.28), trimMat);
  doorFrame.position.set(0, 2.42, 2.42);
  barn.add(doorFrame);

  // Round loft window
  const winFrame = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.11, 10, 18), trimMat);
  winFrame.position.set(0, 4.2, 2.45);
  barn.add(winFrame);
  const winGlass = new THREE.Mesh(new THREE.CircleGeometry(0.5, 16), clayMat(0xa9dcff, { roughness: 0.35, noBump: true }));
  winGlass.position.set(0, 4.2, 2.43);
  barn.add(winGlass);

  // Cute clay pig medallion on barn roof!
  const badge = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), clayMat(0xffb5c6));
  badge.scale.set(1.1, 0.9, 0.5);
  badge.position.set(0, 3.05, 2.46);
  barn.add(badge);
  const badgeSnout = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.18, 12), clayMat(0xff92ad));
  badgeSnout.rotation.x = Math.PI / 2;
  badgeSnout.position.set(0, 3.0, 2.66);
  barn.add(badgeSnout);

  barn.position.set(-6.5, 0, -12.0);
  group.add(barn);

  // Spinning Windmill Tower next to Barn
  const windmill = new THREE.Group();
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.35, 6.2, 14), clayMat(0xf7e4cb));
  tower.position.y = 3.1;
  windmill.add(tower);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.82, 14, 10), clayMat(0x5ec9ad));
  dome.position.y = 6.25;
  windmill.add(dome);

  const bladesPivot = new THREE.Group();
  bladesPivot.position.set(0, 5.7, 0.86);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), clayMat(0xe29870));
  bladesPivot.add(hub);
  const bladeMat = clayMat(0xfff7ea);
  const sparMat = clayMat(0xc9946b);
  for (let i = 0; i < 4; i++) {
  const arm = new THREE.Group();
  arm.rotation.z = (i * Math.PI) / 2;
  const spar = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 2.1, 6, 8), sparMat);
  spar.position.y = 1.15;
  arm.add(spar);
  const sail = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.7, 0.08), bladeMat);
  sail.position.set(0.24, 1.35, 0.04);
  arm.add(sail);
  bladesPivot.add(arm);
  }
  windmill.add(bladesPivot);
  windmill.position.set(-12.2, 0, -10.8);
  windmill.rotation.y = 0.28;
  group.add(windmill);

  return { group: setShadows(group), windmillBlades: bladesPivot };
  }

  function createShopStall() {
  const g = new THREE.Group();
  const wood = clayMat(0xdca77b);
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.15, 1.6), wood);
  counter.position.y = 0.58;
  g.add(counter);

  const topBoard = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.18, 1.85), clayMat(0xf4dec0));
  topBoard.position.y = 1.22;
  g.add(topBoard);

  [-1.75, 1.75].forEach((px) => {
  const pole = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 2.5, 6, 10), wood);
  pole.position.set(px, 1.5, -0.55);
  g.add(pole);
  });

  // Cute striped awning
  const stripeColors = [0xf28b82, 0xfff8ed, 0xf28b82, 0xfff8ed, 0xf28b82, 0xfff8ed, 0xf28b82];
  stripeColors.forEach((col, i) => {
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 2.2), clayMat(col));
  strip.position.set(-1.86 + i * 0.62, 2.75, 0.05);
  strip.rotation.x = 0.22;
  g.add(strip);
  const scallop = new THREE.Mesh(new THREE.SphereGeometry(0.31, 10, 8), clayMat(col));
  scallop.scale.set(1, 0.72, 0.55);
  scallop.position.set(-1.86 + i * 0.62, 2.5, 1.1);
  g.add(scallop);
  });

  // Display basket of clay veggies on counter
  const crate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.8), clayMat(0xc98e62));
  crate.position.set(-0.9, 1.45, 0.05);
  g.add(crate);
  const carrotPop = createCropMesh('carrot');
  carrotPop.scale.setScalar(0.65);
  carrotPop.position.set(-1.1, 1.55, 0.05);
  g.add(carrotPop);
  const pumpPop = createCropMesh('pumpkin');
  pumpPop.scale.setScalar(0.52);
  pumpPop.position.set(-0.62, 1.58, 0.05);
  g.add(pumpPop);

  const hatDisplay = createHatMesh('crown');
  hatDisplay.scale.setScalar(0.95);
  hatDisplay.position.set(0.95, 1.42, 0.05);
  g.add(hatDisplay);

  g.position.set(1.6, 0, -10.8);
  return setShadows(g);
  }

  function createWell() {
  const g = new THREE.Group();
  const stone = clayMat(0xd5cec6);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.24, 10, 18), stone);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.7;
  g.add(rim);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.96, 0.72, 14), stone);
  base.position.y = 0.36;
  g.add(base);
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.66, 16), clayMat(0x7fd4ff, { roughness: 0.22, noBump: true }));
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.72;
  g.add(water);
  const wood = clayMat(0xc79269);
  [-0.75, 0.75].forEach((px) => {
  const post = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 1.35, 6, 8), wood);
  post.position.set(px, 1.35, 0);
  g.add(post);
  });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.85, 4), clayMat(0x84c9b2));
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 2.35;
  g.add(roof);
  g.position.set(-13.2, 0, -2.2);
  return setShadows(g);
  }

  function buildWorld(scene) {
  const animRefs = { clouds: [], butterflies: [], windmillBlades: null };

  scene.add(createSkyDome());

  // Fluffy floating cotton-candy clay clouds
  const cloudCoords = [
  [-24, 18, -26, 2.2],
  [14, 21, -30, 2.6],
  [30, 17, -10, 1.9],
  [-28, 19, 12, 2.1],
  [4, 23, 24, 2.3],
  [-6, 17, -38, 2.0]
  ];
  cloudCoords.forEach(([x, y, z, s], idx) => {
  const c = createClayCloud(s);
  c.position.set(x, y, z);
  c.userData = { speed: 0.35 + (idx % 3) * 0.16, baseY: y, phase: idx * 1.3 };
  scene.add(c);
  animRefs.clouds.push(c);
  });

  // Main Meadow Ground (lush fresh pastel spring grass!)
  const ground = new THREE.Mesh(
  new THREE.CylinderGeometry(58, 60, 2.4, 48),
  clayMat(0x78cc70, { roughness: 0.88 })
  );
  ground.position.y = -1.2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Gentle layered pastel green rolling hills around the edge
  const hillConfigs = [
  [-32, -26, 15, 5.2, 0x66be69],
  [-10, -34, 17, 6.0, 0x72c775],
  [18, -32, 16, 5.5, 0x5cb674],
  [36, -12, 15, 4.8, 0x6dc26c],
  [34, 18, 14, 4.4, 0x5fb876],
  [-34, 14, 15, 4.9, 0x6bc06d],
  [-16, 34, 16, 4.5, 0x62b974]
  ];
  hillConfigs.forEach(([x, z, r, h, col]) => {
  const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), clayMat(col, { roughness: 0.9 }));
  hill.scale.set(1.25, h / r, 1.0);
  hill.position.set(x, -1.2, z);
  hill.receiveShadow = true;
  scene.add(hill);
  });

  // Cozy golden-biscuit dirt paths connecting zones
  const pathMat = clayMat(0xe6be8c, { roughness: 0.88 });
  const addPathPad = (x, z, w, d, r = 0) => {
  const pad = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), pathMat);
  pad.position.set(x, 0.02, z);
  pad.rotation.y = r;
  pad.receiveShadow = true;
  scene.add(pad);
  };
  // Central walkway between garden & pig pen
  addPathPad(0.1, 0, 3.4, 16.5);
  // Horizontal cross-path to Barn & Shop
  addPathPad(-2.2, -8.2, 13.5, 3.0);
  // Market truck driveway (south-east road)
  addPathPad(9.6, 10.6, 4.2, 10.0);
  addPathPad(20.0, 13.0, 24.0, 4.0);

  // Soft rounded pastel pebble stepping stones
  const stoneMat = clayMat(0xdfd0bc, { roughness: 0.84 });
  [-3.5, -1.5, 0.5, 2.5, 4.5].forEach((sz, idx) => {
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.1, 12), stoneMat);
  st.position.set(0.1 + (idx % 2 === 0 ? -0.35 : 0.35), 0.04, sz);
  st.receiveShadow = true;
  scene.add(st);
  });

  // Pig Pen Ground (warm honey-sand floor so pink pigs POP!)
  const penFloor = new THREE.Mesh(
  new THREE.BoxGeometry(11.6, 0.09, 12.2),
  clayMat(0xdeb27c, { roughness: 0.9 })
  );
  penFloor.position.set(8.0, 0.02, 0.0);
  penFloor.receiveShadow = true;
  scene.add(penFloor);

  // Pig Pen Fence (x: 2.2 to 13.8, z: -6.1 to 6.1)
  scene.add(createFenceSegment(2.2, -6.1, 13.8, -6.1));
  scene.add(createFenceSegment(13.8, -6.1, 13.8, 6.1));
  scene.add(createFenceSegment(2.2, -6.1, 2.2, -1.8));
  scene.add(createFenceSegment(2.2, 1.8, 2.2, 6.1));
  scene.add(createFenceSegment(2.2, 6.1, 7.3, 6.1));
  scene.add(createFenceSegment(10.7, 6.1, 13.8, 6.1));

  // Cute archway header over West Pen Entrance + Colorful Candy Bunting Flags!
  const archMat = clayMat(0xd99262);
  [-1.8, 1.8].forEach((az) => {
  const tallPost = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 2.35, 6, 10), archMat);
  tallPost.position.set(2.2, 1.25, az);
  setShadows(tallPost);
  scene.add(tallPost);
  });
  const archBeam = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 3.8, 6, 10), archMat);
  archBeam.rotation.x = Math.PI / 2;
  archBeam.position.set(2.2, 2.52, 0);
  setShadows(archBeam);
  scene.add(archBeam);

  // Colorful macaron bunting flags strung under the archway!
  const buntingColors = [0xff6f9e, 0xffd24c, 0x5ec4ff, 0x6ee08d, 0xb98aff, 0xff9366];
  for (let b = 0; b < 6; b++) {
  const bz = -1.35 + b * 0.54;
  const flag = new THREE.Mesh(
  new THREE.ConeGeometry(0.18, 0.34, 4),
  clayMat(buntingColors[b % buntingColors.length], { roughness: 0.7 })
  );
  flag.rotation.x = Math.PI;
  flag.position.set(2.2, 2.25 - Math.cos(((b - 2.5) / 3) * 1.1) * 0.14, bz);
  setShadows(flag);
  scene.add(flag);
  }

  // Pig Pen Cozy Cocoa Mud Puddle + Cute Floating Bubbles
  const puddleRim = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.45, 0.12, 22), clayMat(0xba8560, { roughness: 0.85 }));
  puddleRim.position.set(10.4, 0.05, -2.5);
  puddleRim.scale.set(1.18, 1, 0.88);
  puddleRim.receiveShadow = true;
  scene.add(puddleRim);
  const mudInner = new THREE.Mesh(new THREE.CylinderGeometry(1.88, 1.95, 0.14, 20), clayMat(0x8c5c3e, { roughness: 0.32, noBump: true }));
  mudInner.position.set(10.4, 0.06, -2.5);
  mudInner.scale.set(1.16, 1, 0.86);
  mudInner.receiveShadow = true;
  scene.add(mudInner);
  [[9.8, -2.2, 0.18], [10.9, -2.8, 0.14], [10.3, -3.1, 0.11]].forEach(([bx, bz, br]) => {
  const bub = new THREE.Mesh(new THREE.SphereGeometry(br, 10, 8), clayMat(0xb58062, { roughness: 0.38, noBump: true }));
  bub.scale.set(1, 0.55, 1);
  bub.position.set(bx, 0.13, bz);
  scene.add(bub);
  });

  // Cozy Golden Straw Hay Bales inside Pen
  const hayMat = clayMat(0xf2c95c, { roughness: 0.86 });
  const hay1 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.3, 14), hayMat);
  hay1.rotation.z = Math.PI / 2;
  hay1.position.set(4.3, 0.7, -4.6);
  setShadows(hay1);
  scene.add(hay1);
  const hay2 = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.2, 14), hayMat);
  hay2.rotation.z = Math.PI / 2;
  hay2.rotation.y = 0.55;
  hay2.position.set(5.5, 0.65, -4.7);
  setShadows(hay2);
  scene.add(hay2);

  // Wooden Feeding Trough with sparkling pastel sky water
  const trough = new THREE.Group();
  const tBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.48, 0.85), clayMat(0xdea57a));
  tBody.position.y = 0.28;
  trough.add(tBody);
  const tWater = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.58), clayMat(0x9ce3ff, { roughness: 0.2, clearcoat: 0.6, noBump: true }));
  tWater.position.y = 0.5;
  trough.add(tWater);
  trough.position.set(4.5, 0, 4.7);
  setShadows(trough);
  scene.add(trough);

  // Barn, Windmill, Shop Stall, Garden Well
  const { group: barnGroup, windmillBlades } = createBarnAndWindmill();
  scene.add(barnGroup);
  animRefs.windmillBlades = windmillBlades;
  scene.add(createShopStall());
  scene.add(createWell());

  // Surrounding Macaron Pastel Clay Trees (Sakura, Mint, Lemon-Blossom!)
  const treePlacements = [
  [-17, -13, 2, 1.25],
  [-18, -4, 0, 1.15],
  [-16.5, 6, 3, 1.2],
  [-12, 12.5, 2, 1.15],
  [-4, 13.5, 1, 1.05],
  [18.5, -10.5, 2, 1.3],
  [19.5, -1, 3, 1.15],
  [18.5, 7, 1, 1.1],
  [10.5, -14.5, 0, 1.25],
  [-1, -16.5, 2, 1.15]
  ];
  treePlacements.forEach(([x, z, variant, sc]) => {
  const t = createClayTree(variant);
  t.position.set(x, 0, z);
  t.scale.setScalar(sc);
  t.rotation.y = (x * 0.7 + z) % (Math.PI * 2);
  scene.add(t);
  });

  // Cute Pastel Toadstool Mushrooms & Lush Flower Patches
  const mushCoords = [
  [-14.8, -5.5, 0xff8ea0],
  [-14.2, -5.9, 0xffb388],
  [-13.5, 7.6, 0xff8ea0],
  [16.2, -5.2, 0xffa6c4],
  [15.6, 5.4, 0xff8ea0],
  [5.5, -11.5, 0xffc08c]
  ];
  mushCoords.forEach(([x, z, col]) => {
  const m = createMushroom(col);
  m.position.set(x, 0, z);
  m.scale.setScalar(0.9 + Math.abs(Math.sin(x)) * 0.45);
  scene.add(m);
  });

  const flowerColors = [0xffb8d4, 0xfff08a, 0xb8e2ff, 0xffcca6, 0xe8c4ff, 0xff9ec4];
  for (let i = 0; i < 42; i++) {
  const angle = (i / 42) * Math.PI * 2;
  const dist = 14.5 + (i % 5) * 1.45;
  const fx = Math.cos(angle) * dist;
  const fz = Math.sin(angle) * (dist * 0.85);
  if (fx > 6 && fz > 8) continue;
  const fl = createFlower(flowerColors[i % flowerColors.length]);
  fl.position.set(fx, 0, fz);
  fl.scale.setScalar(1.0 + (i % 3) * 0.18);
  fl.rotation.y = i;
  scene.add(fl);
  }

  // Animated Pastel Butterflies fluttering around the garden & pig pen!
  const bColors = [0xffaad4, 0xffe680, 0xa8e4ff, 0xe2b8ff, 0xffbfa3];
  for (let i = 0; i < 6; i++) {
  const bf = createButterfly(bColors[i % bColors.length]);
  const cx = i < 3 ? -6.2 + i * 1.5 : 7.5 + (i - 3) * 1.8;
  const cz = -2.5 + (i % 3) * 2.4;
  bf.userData.center = new THREE.Vector3(cx, 1.55 + (i % 2) * 0.45, cz);
  bf.userData.radius = 1.6 + (i % 3) * 0.65;
  bf.userData.speed = 0.65 + (i % 3) * 0.2;
  bf.userData.phase = i * 1.45;
  scene.add(bf);
  animRefs.butterflies.push(bf);
  }

  return animRefs;
  }



  // Sculpted 3D Clay Crops (used in garden plots, thrown arcs, and farmer's hands!)
  function createCropMesh(cropId) {
  const g = new THREE.Group();
  const crop = CPF.CROP_BY_ID[cropId] || CPF.CROPS[0];

  if (cropId === 'carrot') {
  const body = new THREE.Mesh(
  new THREE.ConeGeometry(0.24, 0.78, 12),
  clayMat(crop.color, { roughness: 0.72 })
  );
  body.rotation.x = Math.PI;
  body.position.y = 0.24;
  g.add(body);
  const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), clayMat(crop.color));
  topCap.scale.set(1, 0.55, 1);
  topCap.position.y = 0.62;
  g.add(topCap);
  const leafMat = clayMat(crop.leafColor);
  for (let i = 0; i < 3; i++) {
  const leaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.34, 6, 8), leafMat);
  const a = (i / 3) * Math.PI * 2;
  leaf.position.set(Math.cos(a) * 0.08, 0.84, Math.sin(a) * 0.08);
  leaf.rotation.z = Math.cos(a) * 0.35;
  leaf.rotation.x = Math.sin(a) * 0.35;
  g.add(leaf);
  }
  } else if (cropId === 'cabbage') {
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), clayMat(crop.accentColor));
  core.position.y = 0.36;
  g.add(core);
  const leafMat = clayMat(crop.color);
  const outerMat = clayMat(crop.leafColor);
  for (let i = 0; i < 5; i++) {
  const a = (i / 5) * Math.PI * 2;
  const petal = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), i % 2 === 0 ? leafMat : outerMat);
  petal.scale.set(1.05, 0.88, 0.62);
  petal.position.set(Math.cos(a) * 0.2, 0.32, Math.sin(a) * 0.2);
  petal.rotation.y = -a + Math.PI / 2;
  petal.rotation.x = 0.25;
  g.add(petal);
  }
  } else if (cropId === 'corn') {
  const cob = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.56, 8, 14), clayMat(crop.color, { roughness: 0.68 }));
  cob.position.y = 0.52;
  g.add(cob);
  const huskMat = clayMat(crop.leafColor);
  for (let i = 0; i < 3; i++) {
  const a = (i / 3) * Math.PI * 2;
  const husk = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 6, 8), huskMat);
  husk.scale.set(1.1, 1.0, 0.52);
  husk.position.set(Math.cos(a) * 0.2, 0.34, Math.sin(a) * 0.2);
  husk.rotation.y = -a;
  husk.rotation.z = -0.32;
  g.add(husk);
  }
  } else if (cropId === 'pumpkin') {
  const pMat = clayMat(crop.color, { roughness: 0.72 });
  for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), pMat);
  lobe.scale.set(0.85, 0.9, 1.08);
  lobe.position.set(Math.cos(a) * 0.16, 0.36, Math.sin(a) * 0.16);
  g.add(lobe);
  }
  const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.24, 6, 8), clayMat(crop.leafColor));
  stem.position.set(0.04, 0.72, 0);
  stem.rotation.z = -0.25;
  g.add(stem);
  } else if (cropId === 'watermelon') {
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 14), clayMat(crop.color, { roughness: 0.6 }));
  body.scale.set(1.16, 0.94, 0.94);
  body.position.y = 0.44;
  g.add(body);
  const stripeMat = clayMat(crop.leafColor, { roughness: 0.65 });
  for (let i = 0; i < 4; i++) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 16), stripeMat);
  ring.scale.set(1.18, 0.96, 1);
  ring.rotation.x = (i / 4) * Math.PI;
  ring.position.y = 0.44;
  g.add(ring);
  }
  const curl = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 6, 12, Math.PI * 1.4), stripeMat);
  curl.position.set(0.48, 0.68, 0);
  g.add(curl);
  } else {
  // Golden Radish!
  const goldMat = clayMat(crop.color, {
  roughness: 0.34,
  metalness: 0.38,
  emissive: 0xffb700,
  emissiveIntensity: 0.22
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), goldMat);
  bulb.scale.set(1.05, 1.14, 1.05);
  bulb.position.y = 0.42;
  g.add(bulb);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 10), goldMat);
  tip.rotation.x = Math.PI;
  tip.position.y = 0.08;
  g.add(tip);
  const leafMat = clayMat(0xffe67a, { roughness: 0.4, metalness: 0.25, emissive: 0xffcc33, emissiveIntensity: 0.18 });
  for (let i = 0; i < 4; i++) {
  const a = (i / 4) * Math.PI * 2;
  const leaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.38, 6, 8), leafMat);
  leaf.position.set(Math.cos(a) * 0.12, 0.88, Math.sin(a) * 0.12);
  leaf.rotation.z = Math.cos(a) * 0.42;
  leaf.rotation.x = Math.sin(a) * 0.42;
  g.add(leaf);
  }
  }

  return setShadows(g);
  }

  // Garden Plot Mesh (raised clay bed + moist/dry soil + locked state)
  function createGardenPlotMesh() {
  const g = new THREE.Group();

  const frameMat = clayMat(0xd98f5b, { roughness: 0.82 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.24, 1.78), frameMat);
  frame.position.y = 0.12;
  g.add(frame);

  const soilMat = clayMat(0x8c5d42, { roughness: 0.88 });
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.2, 1.48), soilMat);
  soil.position.y = 0.17;
  g.add(soil);

  // Highlight ring when farmer targets this plot
  const ringMat = new THREE.MeshBasicMaterial({
  color: 0xfff099,
  transparent: true,
  opacity: 0.0,
  side: THREE.DoubleSide
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.12, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  g.add(ring);

  // Ripe ready sparkle halo
  const ripeRingMat = new THREE.MeshBasicMaterial({
  color: 0xffe45e,
  transparent: true,
  opacity: 0.0,
  side: THREE.DoubleSide
  });
  const ripeRing = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.88, 20), ripeRingMat);
  ripeRing.rotation.x = -Math.PI / 2;
  ripeRing.position.y = 0.29;
  g.add(ripeRing);

  // Locked stake indicator
  const lockGroup = new THREE.Group();
  const stake = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.65, 6, 8), clayMat(0xc4a282));
  stake.position.y = 0.36;
  lockGroup.add(stake);
  const lockBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.16), clayMat(0xe7c98f));
  lockBody.position.set(0, 0.62, 0);
  lockGroup.add(lockBody);
  g.add(lockGroup);

  const cropMount = new THREE.Group();
  cropMount.position.y = 0.22;
  g.add(cropMount);

  setShadows(g, true, true);
  ring.castShadow = false;
  ripeRing.castShadow = false;

  return {
  group: g,
  frame,
  soil,
  soilMat,
  ringMat,
  ripeRingMat,
  lockGroup,
  cropMount
  };
  }

  // Adorable 3D Clay Pig Hats!
  function createHatMesh(hatId) {
  const g = new THREE.Group();
  if (!hatId || hatId === 'none') return g;

  if (hatId === 'sprout') {
  const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.22, 6, 8), clayMat(0x69bd66));
  stem.position.y = 0.12;
  g.add(stem);
  [-1, 1].forEach((dir) => {
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), clayMat(0x8be07e));
  leaf.scale.set(1.45, 0.45, 0.85);
  leaf.position.set(dir * 0.14, 0.24, 0);
  leaf.rotation.z = dir * 0.45;
  g.add(leaf);
  });
  } else if (hatId === 'bow') {
  const bowMat = clayMat(0xff6b9d);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), clayMat(0xff4f8b));
  knot.position.y = 0.08;
  g.add(knot);
  [-1, 1].forEach((dir) => {
  const loop = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), bowMat);
  loop.scale.set(1.35, 0.92, 0.65);
  loop.position.set(dir * 0.18, 0.1, 0);
  loop.rotation.z = dir * 0.18;
  g.add(loop);
  });
  } else if (hatId === 'straw') {
  const straw = clayMat(0xf5d47a);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.46, 0.07, 18), straw);
  brim.position.y = 0.04;
  g.add(brim);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.24, 16), straw);
  crown.position.y = 0.17;
  g.add(crown);
  const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.285, 0.07, 16), clayMat(0xee6c65));
  ribbon.position.y = 0.1;
  g.add(ribbon);
  } else if (hatId === 'party') {
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.48, 16), clayMat(0x88c9ff));
  cone.position.y = 0.25;
  g.add(cone);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 16), clayMat(0xffdf6b));
  stripe.rotation.x = Math.PI / 2;
  stripe.position.y = 0.16;
  g.add(stripe);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), clayMat(0xff8eb5));
  pom.position.y = 0.51;
  g.add(pom);
  } else if (hatId === 'shades') {
  // Positioned forward across the pig's eyes!
  const frameMat = clayMat(0x52c7b8, { roughness: 0.55 });
  const lensMat = clayMat(0x282936, { roughness: 0.18, metalness: 0.25, noBump: true });
  const shadesGroup = new THREE.Group();
  shadesGroup.position.set(0, -0.22, 0.32);
  [-0.145, 0.145].forEach((lx) => {
  const rim = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.14, 0.06), frameMat);
  rim.position.x = lx;
  shadesGroup.add(rim);
  const lens = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.075), lensMat);
  lens.position.x = lx;
  shadesGroup.add(lens);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.055), frameMat);
  bridge.position.y = 0.02;
  shadesGroup.add(bridge);
  g.add(shadesGroup);
  } else if (hatId === 'chef') {
  const white = clayMat(0xfffaf4, { roughness: 0.86 });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 16), white);
  band.position.y = 0.11;
  g.add(band);
  const puffs = [
  [0, 0.34, 0, 0.22],
  [0.15, 0.3, 0.06, 0.17],
  [-0.15, 0.3, 0.06, 0.17],
  [0, 0.3, -0.14, 0.17],
  [0, 0.3, 0.14, 0.17]
  ];
  puffs.forEach(([px, py, pz, r]) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), white);
  m.position.set(px, py, pz);
  g.add(m);
  });
  } else if (hatId === 'frog') {
  const green = clayMat(0x7fd476);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), green);
  cap.position.y = -0.02;
  g.add(cap);
  [-0.17, 0.17].forEach((ex) => {
  const bump = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), green);
  bump.position.set(ex, 0.26, 0.06);
  g.add(bump);
  const eyeW = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), clayMat(0xffffff, { noBump: true }));
  eyeW.position.set(ex, 0.27, 0.14);
  g.add(eyeW);
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 8), clayMat(0x2a2220, { roughness: 0.2, noBump: true }));
  pupil.position.set(ex, 0.27, 0.205);
  g.add(pupil);
  });
  } else if (hatId === 'crown') {
  const gold = clayMat(0xffd24d, { roughness: 0.32, metalness: 0.45, emissive: 0xffb700, emissiveIntensity: 0.14 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.18, 16), gold);
  base.position.y = 0.1;
  g.add(base);
  const gemColors = [0xff6b8b, 0x6fd8ff, 0x8be086, 0xff6b8b, 0x6fd8ff];
  for (let i = 0; i < 5; i++) {
  const a = (i / 5) * Math.PI * 2;
  const prong = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 8), gold);
  prong.position.set(Math.cos(a) * 0.22, 0.26, Math.sin(a) * 0.22);
  g.add(prong);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), gold);
  tip.position.set(Math.cos(a) * 0.22, 0.37, Math.sin(a) * 0.22);
  g.add(tip);
  const gem = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), clayMat(gemColors[i], { roughness: 0.2, noBump: true }));
  gem.position.set(Math.cos(a) * 0.24, 0.11, Math.sin(a) * 0.24);
  g.add(gem);
  }
  }

  return setShadows(g);
  }

  // Adorable Clay Watering Can (scales and upgrades Lv 1 -> 2 -> 3)
  function createWateringCanMesh(level = 1) {
  const g = new THREE.Group();
  const colors = [0x82cfff, 0xff9ec2, 0xffd252];
  const isGold = level >= 3;
  const mat = clayMat(colors[Math.min(2, level - 1)], {
  roughness: isGold ? 0.35 : 0.65,
  metalness: isGold ? 0.42 : 0.05
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.32, 14), mat);
  g.add(body);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.38, 10), mat);
  spout.position.set(0, 0.06, 0.26);
  spout.rotation.x = Math.PI / 3;
  g.add(spout);
  const rose = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), clayMat(isGold ? 0xfff0a6 : 0xf4e4ce));
  rose.scale.set(1, 0.65, 1);
  rose.position.set(0, 0.16, 0.44);
  g.add(rose);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 12, Math.PI), mat);
  handle.position.set(0, 0.04, -0.17);
  handle.rotation.y = Math.PI / 2;
  handle.rotation.z = Math.PI / 2;
  g.add(handle);

  const sc = 0.95 + (level - 1) * 0.22;
  g.scale.setScalar(sc);
  return setShadows(g);
  }

  // Sculpted Pastel Clay Farmer Character
  function createFarmerMesh() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const skinMat = clayMat(0xffd7ba, { roughness: 0.78 });
  const shirtMat = clayMat(0xfff5e4, { roughness: 0.84 });
  const overallMat = clayMat(0x5594cc, { roughness: 0.82 });
  const bootMat = clayMat(0x8a583b, { roughness: 0.84 });
  const blushMat = clayMat(0xff9eb0, { roughness: 0.82, noBump: true });
  const eyeMat = clayMat(0x2d211d, { roughness: 0.18, noBump: true });
  const shineMat = clayMat(0xffffff, { roughness: 0.1, noBump: true });

  // Torso (plump clay overalls)
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.36, 10, 14), overallMat);
  torso.position.y = 0.82;
  bodyGroup.add(torso);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.33, 14, 10), shirtMat);
  chest.scale.set(1.02, 0.82, 0.94);
  chest.position.y = 1.06;
  bodyGroup.add(chest);

  // Overall bib & cute brass buttons
  const bib = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.16), overallMat);
  bib.position.set(0, 0.98, 0.28);
  bodyGroup.add(bib);
  [-0.12, 0.12].forEach((bx) => {
  const btn = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), clayMat(0xffd65c));
  btn.position.set(bx, 1.08, 0.36);
  bodyGroup.add(btn);
  });

  // Head
  const head = new THREE.Group();
  head.position.set(0, 1.54, 0);
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), skinMat);
  head.add(headSphere);

  // Eyes & blush cheeks
  [-0.13, 0.13].forEach((ex) => {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), eyeMat);
  eye.position.set(ex, 0.03, 0.32);
  head.add(eye);
  const shine = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), shineMat);
  shine.position.set(ex + 0.016, 0.05, 0.362);
  head.add(shine);
  const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), blushMat);
  cheek.scale.set(1.2, 0.72, 0.45);
  cheek.position.set(ex * 1.65, -0.055, 0.285);
  head.add(cheek);
  });

  // Cute nose button
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), clayMat(0xffbe9d));
  nose.position.set(0, -0.02, 0.36);
  head.add(nose);

  // Iconic Clay Straw Sun Hat!
  const strawMat = clayMat(0xf4d278, { roughness: 0.85 });
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.09, 22), strawMat);
  brim.position.set(0, 0.26, -0.02);
  brim.rotation.x = -0.06;
  head.add(brim);
  const hatTop = new THREE.Mesh(new THREE.SphereGeometry(0.37, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), strawMat);
  hatTop.position.set(0, 0.25, -0.02);
  head.add(hatTop);
  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.385, 0.1, 18), clayMat(0xef746c));
  hatBand.position.set(0, 0.32, -0.02);
  head.add(hatBand);

  bodyGroup.add(head);

  // Legs
  const makeLeg = (xOffset) => {
  const pivot = new THREE.Group();
  pivot.position.set(xOffset, 0.52, 0);
  const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.24, 6, 10), overallMat);
  leg.position.y = -0.18;
  pivot.add(leg);
  const boot = new THREE.Mesh(new THREE.SphereGeometry(0.155, 12, 10), bootMat);
  boot.scale.set(0.95, 0.78, 1.32);
  boot.position.set(0, -0.4, 0.05);
  pivot.add(boot);
  return pivot;
  };
  const leftLeg = makeLeg(-0.17);
  const rightLeg = makeLeg(0.17);
  bodyGroup.add(leftLeg, rightLeg);

  // Arms + Held item mount on right arm
  const makeArm = (xOffset) => {
  const pivot = new THREE.Group();
  pivot.position.set(xOffset, 1.12, 0);
  const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.24, 6, 10), shirtMat);
  sleeve.position.y = -0.18;
  pivot.add(sleeve);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), skinMat);
  hand.position.y = -0.36;
  pivot.add(hand);
  return pivot;
  };
  const leftArm = makeArm(-0.42);
  const rightArm = makeArm(0.42);
  bodyGroup.add(leftArm, rightArm);

  const handItemMount = new THREE.Group();
  handItemMount.position.set(0, -0.38, 0.24);
  rightArm.add(handItemMount);

  setShadows(root);

  return {
  root,
  bodyGroup,
  head,
  leftLeg,
  rightLeg,
  leftArm,
  rightArm,
  handItemMount
  };
  }

  // Inflatable Pastel Clay Pig (scales continuously to giant rolling orb!)
  function createPigMesh(coat, hatId = 'none') {
  const root = new THREE.Group();

  // Soft ground contact shadow disc
  const shadowMat = new THREE.MeshBasicMaterial({
  color: 0x5c4433,
  transparent: true,
  opacity: 0.2,
  depthWrite: false
  });
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.055;
  root.add(shadowDisc);

  // Selection indicator ring around pig
  const selMat = new THREE.MeshBasicMaterial({
  color: 0xffdf59,
  transparent: true,
  opacity: 0.0,
  side: THREE.DoubleSide
  });
  const selRing = new THREE.Mesh(new THREE.RingGeometry(0.76, 0.92, 28), selMat);
  selRing.rotation.x = -Math.PI / 2;
  selRing.position.y = 0.065;
  root.add(selRing);

  // Roll & squash pivot (centered inside the pig's belly!)
  const rollPivot = new THREE.Group();
  root.add(rollPivot);

  const bodyMat = clayMat(coat.body, { roughness: 0.72 });
  const snoutMat = clayMat(coat.snout, { roughness: 0.68 });
  const earMat = clayMat(coat.ear, { roughness: 0.74 });
  const hoofMat = clayMat(0xd47d94, { roughness: 0.78 });
  const eyeMat = clayMat(0x291e1c, { roughness: 0.16, noBump: true });
  const shineMat = clayMat(0xffffff, { roughness: 0.1, noBump: true });
  const cheekMat = clayMat(0xff8da8, { roughness: 0.78, noBump: true });

  // Main inflatable spherical belly (unit sphere scaled dynamically!)
  const bellyMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), bodyMat);
  rollPivot.add(bellyMesh);

  // Optional cute clay spots stuck onto the belly
  if (coat.spot) {
  const spotMat = clayMat(coat.spot, { roughness: 0.78 });
  const spots = [
  [0.62, 0.42, 0.22, 0.42],
  [-0.58, 0.25, -0.35, 0.46],
  [0.25, 0.68, -0.45, 0.34]
  ];
  spots.forEach(([sx, sy, sz, r]) => {
  const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), spotMat);
  sp.position.set(sx, sy, sz);
  sp.scale.set(1, 0.72, 1);
  bellyMesh.add(sp);
  });
  }

  // Head Group (repositioned dynamically onto front of belly)
  const headGroup = new THREE.Group();
  const headBall = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), bodyMat);
  headBall.scale.set(1.06, 0.96, 0.98);
  headGroup.add(headBall);

  // Adorable Puffy Cheeks (swell even cuter as pig gets chonkier!)
  const cheeks = [];
  [-0.29, 0.29].forEach((cx) => {
  const ch = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10), cheekMat);
  ch.scale.set(1.0, 0.82, 0.65);
  ch.position.set(cx, -0.08, 0.24);
  headGroup.add(ch);
  cheeks.push(ch);
  });

  // Classic cute clay pig snout
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.18, 16), snoutMat);
  snout.rotation.x = Math.PI / 2;
  snout.scale.set(1.25, 1, 0.92);
  snout.position.set(0, -0.05, 0.41);
  headGroup.add(snout);

  const nostrilMat = clayMat(0x8c4459, { roughness: 0.6, noBump: true });
  [-0.072, 0.072].forEach((nx) => {
  const nos = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), nostrilMat);
  nos.scale.set(0.85, 1.25, 0.5);
  nos.position.set(nx, -0.045, 0.5);
  headGroup.add(nos);
  });

  // Glossy dark eyes with sparkle dots
  [-0.175, 0.175].forEach((ex) => {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), eyeMat);
  eye.position.set(ex, 0.1, 0.345);
  headGroup.add(eye);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), shineMat);
  dot.position.set(ex + 0.022, 0.125, 0.402);
  headGroup.add(dot);
  });

  // Floppy clay ears
  const ears = [];
  [-1, 1].forEach((dir) => {
  const earPivot = new THREE.Group();
  earPivot.position.set(dir * 0.28, 0.3, 0.05);
  const ear = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), earMat);
  ear.scale.set(0.95, 1.22, 0.46);
  ear.position.set(dir * 0.08, 0.06, 0.05);
  ear.rotation.z = -dir * 0.55;
  ear.rotation.x = 0.28;
  earPivot.add(ear);
  headGroup.add(earPivot);
  ears.push(earPivot);
  });

  // Hat Mount right on top of the head
  const hatMount = new THREE.Group();
  hatMount.position.set(0, 0.38, 0.02);
  headGroup.add(hatMount);

  rollPivot.add(headGroup);

  // Curly clay spring tail at back
  const tailGroup = new THREE.Group();
  const tailCurve = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.042, 8, 16, Math.PI * 1.65), snoutMat);
  tailCurve.rotation.y = Math.PI / 2;
  tailCurve.position.set(0, 0.04, -0.1);
  tailGroup.add(tailCurve);
  rollPivot.add(tailGroup);

  // 4 Stubby adorable legs
  const legs = [];
  const legOffsets = [
  [-1, 1],
  [1, 1],
  [-1, -1],
  [1, -1]
  ];
  legOffsets.forEach(([lx, lz]) => {
  const legPivot = new THREE.Group();
  const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.18, 6, 10), bodyMat);
  leg.position.y = -0.14;
  legPivot.add(leg);
  const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.1, 10), hoofMat);
  hoof.position.y = -0.28;
  legPivot.add(hoof);
  legPivot.userData = { lx, lz };
  rollPivot.add(legPivot);
  legs.push(legPivot);
  });

  // Golden Aura Ring (hidden unless fed golden veggies or Emperor tier)
  const auraGroup = new THREE.Group();
  const starMat = clayMat(0xffe159, {
  roughness: 0.25,
  metalness: 0.4,
  emissive: 0xffbf00,
  emissiveIntensity: 0.45
  });
  for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), starMat);
  star.position.set(Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35);
  auraGroup.add(star);
  }
  auraGroup.visible = false;
  root.add(auraGroup);

  setShadows(root, true, true);
  shadowDisc.castShadow = false;
  shadowDisc.receiveShadow = false;
  selRing.castShadow = false;

  const pigRig = {
  root,
  rollPivot,
  bellyMesh,
  bodyMat,
  headGroup,
  cheeks,
  ears,
  hatMount,
  tailGroup,
  legs,
  shadowDisc,
  selRing,
  selMat,
  auraGroup,
  setHat(newHatId) {
  while (hatMount.children.length > 0) {
  hatMount.remove(hatMount.children[0]);
  }
  const hm = createHatMesh(newHatId);
  hatMount.add(hm);
  },
  applyWeightVisuals(weight, goldenAura, isEmperor) {
  const sc = CPF.getPigVisualScale(weight);
  bellyMesh.scale.set(sc.sx, sc.sy, sc.sz);

  // Anchor head cleanly at the front-upper edge of the round belly
  headGroup.scale.setScalar(sc.headScale);
  headGroup.position.set(0, sc.sy * 0.16, sc.sz * 0.78);
  cheeks.forEach((ch) => {
  ch.scale.set(sc.cheekPuff, 0.82 * sc.cheekPuff, 0.65 * sc.cheekPuff);
  });

  // Curly tail sits cleanly at the back
  tailGroup.position.set(0, sc.sy * 0.14, -sc.sz * 0.96);
  tailGroup.scale.setScalar(0.85 + Math.min(0.4, (weight - 10) / 450));

  // Stubby legs hug the bottom of the growing belly (pure comedy!)
  const legScale = 0.82 + Math.min(0.42, (weight - 10) / 520);
  legs.forEach((legPivot) => {
  const { lx, lz } = legPivot.userData;
  legPivot.scale.setScalar(legScale);
  legPivot.position.set(
  lx * Math.min(sc.sx * 0.56, 0.72),
  -sc.sy * 0.78,
  lz * Math.min(sc.sz * 0.46, 0.62)
  );
  });

  // Ground shadow & selection ring match belly footprint
  const footR = Math.max(0.65, sc.sx * 1.15);
  shadowDisc.scale.setScalar(footR / 0.6);
  selRing.scale.setScalar(Math.max(1.0, sc.sx * 1.45));

  // Subtle golden shimmer if fed Golden Veggie
  if (goldenAura) {
  bodyMat.emissive.setHex(0xffb700);
  bodyMat.emissiveIntensity = 0.18;
  } else {
  bodyMat.emissive.setHex(0x000000);
  bodyMat.emissiveIntensity = 0;
  }

  auraGroup.visible = !!(goldenAura || isEmperor);
  auraGroup.position.y = sc.sy + 0.35;
  auraGroup.scale.setScalar(Math.max(0.85, sc.sx * 0.95));

  return sc;
  }
  };

  pigRig.setHat(hatId);
  return pigRig;
  }

  // Adorable Pastel Clay Market Truck ("รถรับซื้อหมู ตลาดอู๊ดๆ")
  function createMarketTruck() {
  const root = new THREE.Group();
  const chassis = new THREE.Group();
  root.add(chassis);

  const mintMat = clayMat(0x5cd1b4, { roughness: 0.72 });
  const bedMat = clayMat(0xffd766, { roughness: 0.78 });
  const woodMat = clayMat(0xd48c59, { roughness: 0.82 });
  const glassMat = clayMat(0x9ce2ff, { roughness: 0.25, noBump: true });
  const bumperMat = clayMat(0xff94b4, { roughness: 0.74 });
  const tireMat = clayMat(0x3e3740, { roughness: 0.88 });
  const hubMat = clayMat(0xfff2df, { roughness: 0.72 });

  // Cab (front faces +X so truck drives smoothly along +X road)
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.95, 2.55), mintMat);
  cab.position.set(2.0, 1.52, 0);
  chassis.add(cab);

  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.12, 2.48), mintMat);
  hood.position.set(3.4, 1.12, 0);
  chassis.add(hood);

  const roofCap = new THREE.Mesh(new THREE.SphereGeometry(1.18, 16, 12), mintMat);
  roofCap.scale.set(1.05, 0.34, 1.12);
  roofCap.position.set(1.95, 2.48, 0);
  chassis.add(roofCap);

  // Windshield & side windows
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.86, 2.1), glassMat);
  windshield.position.set(3.08, 1.92, 0);
  windshield.rotation.z = 0.14;
  chassis.add(windshield);

  [-1.29, 1.29].forEach((sz) => {
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.72, 0.08), glassMat);
  sideWin.position.set(2.0, 1.92, sz);
  chassis.add(sideWin);
  });

  // Cute round headlights & pig-nose front grille!
  const lightMat = clayMat(0xfff8c7, { roughness: 0.2, emissive: 0xffe985, emissiveIntensity: 0.45, noBump: true });
  [-0.84, 0.84].forEach((lz) => {
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), lightMat);
  lamp.scale.set(0.55, 1, 1);
  lamp.position.set(3.98, 1.14, lz);
  chassis.add(lamp);
  });
  const bumper = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 2.3, 6, 10), bumperMat);
  bumper.rotation.x = Math.PI / 2;
  bumper.position.set(4.02, 0.62, 0);
  chassis.add(bumper);

  // Cute pink pig snout badge on front of truck!
  const pigBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.22, 14), clayMat(0xff9eb6));
  pigBadge.rotation.z = Math.PI / 2;
  pigBadge.scale.set(1, 1, 1.28);
  pigBadge.position.set(4.02, 1.15, 0);
  chassis.add(pigBadge);

  // Flatbed Cargo Area (holds the pig!)
  const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.32, 2.75), bedMat);
  bedFloor.position.set(-1.0, 0.78, 0);
  chassis.add(bedFloor);

  // Side wooden slats
  [-1.28, 1.28].forEach((sz) => {
  [1.24, 1.72].forEach((sy) => {
  const slat = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 0.14), woodMat);
  slat.position.set(-1.0, sy, sz);
  chassis.add(slat);
  });
  [-2.65, -1.0, 0.65].forEach((sx) => {
  const post = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 1.05, 6, 8), woodMat);
  post.position.set(sx, 1.38, sz);
  chassis.add(post);
  });
  });

  // Hinged Wooden Loading Ramp at back of truck (-X side)
  const rampPivot = new THREE.Group();
  rampPivot.position.set(-2.85, 0.85, 0);
  const rampPlank = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 2.35), woodMat);
  rampPlank.position.set(-1.15, 0, 0);
  rampPivot.add(rampPlank);
  chassis.add(rampPivot);

  // Pig cargo mount on truck bed
  const cargoMount = new THREE.Group();
  cargoMount.position.set(-1.05, 0.94, 0);
  chassis.add(cargoMount);

  // 4 Chunky Clay Wheels
  const wheels = [];
  const wheelPos = [
  [2.45, 0.56, 1.38],
  [2.45, 0.56, -1.38],
  [-1.55, 0.56, 1.38],
  [-1.55, 0.56, -1.38]
  ];
  wheelPos.forEach(([wx, wy, wz]) => {
  const wGroup = new THREE.Group();
  wGroup.position.set(wx, wy, wz);
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.42, 18), tireMat);
  tire.rotation.x = Math.PI / 2;
  wGroup.add(tire);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.46, 14), hubMat);
  hub.rotation.x = Math.PI / 2;
  wGroup.add(hub);
  root.add(wGroup);
  wheels.push(wGroup);
  });

  // Exhaust pipe
  const exhaustPos = new THREE.Vector3(-2.75, 0.55, 1.05);

  setShadows(root);

  return {
  root,
  chassis,
  rampPivot,
  cargoMount,
  wheels,
  exhaustPos
  };
  }

  CPF.models = {
  clayMat,
  buildWorld,
  createCropMesh,
  createGardenPlotMesh,
  createHatMesh,
  createWateringCanMesh,
  createFarmerMesh,
  createPigMesh,
  createMarketTruck
  };
  })(window);


  // === game.js ===
  (function (global) {
  const CPF = (global.ClayPigFarm = global.ClayPigFarm || {});

  const SAVE_KEY = 'clay_pig_farm_3d_v1';

  class ClayPigFarmGame {
  constructor() {
  this.canvas = document.getElementById('game-canvas');
  this.floatLayer = document.getElementById('float-layer');

  // Scene & Renderer
  this.scene = new THREE.Scene();
  // Linear fog starts far away (44m) so the farm stays crystal-clear & vibrant with zero white haze!
  this.scene.fog = new THREE.Fog(0xdff2ff, 44, 112);

  this.renderer = new THREE.WebGLRenderer({
  canvas: this.canvas,
  antialias: true,
  powerPreference: 'high-performance'
  });
  this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  this.renderer.setSize(window.innerWidth, window.innerHeight);
  this.renderer.shadowMap.enabled = true;
  this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  this.renderer.outputEncoding = THREE.sRGBEncoding;
  this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  this.renderer.toneMappingExposure = 1.08;

  this.camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 220);
  this.cameraYaw = 0.52;
  this.cameraPitch = 0.62;
  this.cameraDist = 15.5;
  this.cameraTarget = new THREE.Vector3(0, 1.0, 0);

  // Properly calibrated linear-space Storybook Pastel Daylight!
  const hemi = new THREE.HemisphereLight(0xd9f2ff, 0xffd2b8, 0.86);
  hemi.position.set(0, 30, 0);
  this.scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff4df, 1.18);
  sun.position.set(16, 28, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 75;
  const d = 24;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 3.0;
  this.scene.add(sun);

  // Subtle pastel pink rim light for cute 3D separation
  const rim = new THREE.DirectionalLight(0xffc4de, 0.3);
  rim.position.set(-18, 14, -16);
  this.scene.add(rim);

  // World & Particles
  this.worldAnim = CPF.models.buildWorld(this.scene);
  this.particles = new CPF.ParticleSystem(this.scene, this.floatLayer);

  // Interactive raycasting helpers
  this.raycaster = new THREE.Raycaster();
  this.mouseNDC = new THREE.Vector2();
  this.penFloorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  // Farmer
  this.farmerRig = CPF.models.createFarmerMesh();
  this.farmerPos = new THREE.Vector3(-0.2, 0, 1.2);
  this.farmerYaw = Math.PI * 0.4;
  this.farmerRig.root.position.copy(this.farmerPos);
  this.farmerRig.root.rotation.y = this.farmerYaw;
  this.scene.add(this.farmerRig.root);
  this.farmerAnim = { walkPhase: 0, actionTimer: 0, actionType: null, heldKey: '' };

  // Market Truck
  this.truck = CPF.models.createMarketTruck();
  this.truckHomeX = 11.8;
  this.truckZ = 10.6;
  this.truck.root.position.set(this.truckHomeX, 0, this.truckZ);
  this.scene.add(this.truck.root);
  this.truckState = {
  mode: 'parked', // parked, rampDown, waitingPig, rampUp, leaving, returning
  timer: 0,
  rampAngle: 0,
  exhaustTimer: 0,
  sellingPig: null,
  pendingPayout: 0
  };

  // Game State
  this.state = this._createInitialState();
  this.plots = [];
  this.pigs = [];
  this.thrownVeggies = [];
  this.selectedPigId = null;
  this.nearestPlot = null;
  this.nextPigUid = 1;
  this.started = false;
  this.activeShopTab = 'pigs';
  this.saveTimer = 0;

  // Controls state
  this.keys = {};
  this.isDragging = false;
  this.dragMoved = false;
  this.dragStart = { x: 0, y: 0 };
  this.lastPointer = { x: 0, y: 0 };
  this.actionCooldown = 0;

  // Build garden plots (24 positions)
  this._initGardenPlots();

  // Load save or populate fresh starter farm
  const hadSave = this._tryLoadSave();
  if (!hadSave) {
  this._populateStarterFarm();
  }
  this._syncGardenUnlocks();
  this._updateFarmerHeldItem();

  // Bind inputs & UI
  this._bindInputs();
  this._bindUI(hadSave);
  this.refreshHUD();

  // Main loop
  this.clock = new THREE.Clock();
  this.elapsed = 0;
  this._animate = this._animate.bind(this);
  requestAnimationFrame(this._animate);
  }

  _createInitialState() {
  const inv = {};
  CPF.CROPS.forEach((c) => {
  inv[c.id] = c.id === 'carrot' ? 3 : 0;
  });
  return {
  coins: 65,
  selectedCropId: 'carrot',
  unlockedCrops: ['carrot'],
  inventory: inv,
  ownedHats: ['none'],
  upgrades: {
  wateringCan: 1,
  gardenSize: 1,
  penCapacity: 1,
  harvestGear: 1,
  richSoil: 1
  },
  stats: {
  totalSold: 0,
  biggestWeight: 10,
  totalFed: 0
  }
  };
  }

  _initGardenPlots() {
  // 4 columns x 6 rows on left side, ordered closest to center walkway first
  const cols = [-3.4, -5.6, -7.8, -10.0];
  const rows = [-1.1, 1.1, 3.3, -3.3, 5.5, -5.5];
  let idx = 0;
  for (let c = 0; c < cols.length; c++) {
  for (let r = 0; r < rows.length; r++) {
  const x = cols[c];
  const z = rows[r];
  const meshObj = CPF.models.createGardenPlotMesh();
  meshObj.group.position.set(x, 0, z);
  this.scene.add(meshObj.group);
  this.plots.push({
  index: idx++,
  x,
  z,
  unlocked: false,
  cropId: null,
  progress: 0,
  watered: false,
  cropMesh: null,
  meshObj
  });
  }
  }
  }

  _populateStarterFarm() {
  // Give player 2 ripe carrots and 2 growing carrots right away!
  this._syncGardenUnlocks();
  this._setPlotCrop(this.plots[0], 'carrot', 1.0, true);
  this._setPlotCrop(this.plots[1], 'carrot', 1.0, true);
  this._setPlotCrop(this.plots[2], 'carrot', 0.62, true);
  this._setPlotCrop(this.plots[3], 'carrot', 0.45, false);

  // Start with 2 adorable piglets
  this.spawnPig({ name: 'น้องหมูเด้ง', weight: 12, coatId: 'blush', x: 6.4, z: -0.6 });
  this.spawnPig({ name: 'น้องโมจิ', weight: 10, coatId: 'spotted', x: 8.8, z: 1.4 });
  }

  _syncGardenUnlocks() {
  const gardenLvl = this.state.upgrades.gardenSize;
  const cfg = CPF.UPGRADES.gardenSize.levels[gardenLvl - 1];
  const count = cfg ? cfg.plotCount : 6;
  this.plots.forEach((plot, i) => {
  plot.unlocked = i < count;
  plot.meshObj.lockGroup.visible = !plot.unlocked;
  plot.meshObj.frame.visible = plot.unlocked;
  plot.meshObj.soil.visible = plot.unlocked;
  });
  }

  _setPlotCrop(plot, cropId, progress = 0, watered = false) {
  if (plot.cropMesh) {
  plot.meshObj.cropMount.remove(plot.cropMesh);
  plot.cropMesh = null;
  }
  plot.cropId = cropId;
  plot.progress = progress;
  plot.watered = watered;
  if (cropId) {
  const mesh = CPF.models.createCropMesh(cropId);
  plot.meshObj.cropMount.add(mesh);
  plot.cropMesh = mesh;
  this._updatePlotCropVisual(plot);
  }
  this._updatePlotSoilColor(plot);
  }

  _updatePlotSoilColor(plot) {
  if (plot.watered) {
  plot.meshObj.soilMat.color.setHex(0x4f3120);
  plot.meshObj.soilMat.roughness = 0.5;
  } else {
  plot.meshObj.soilMat.color.setHex(0x8c5d42);
  plot.meshObj.soilMat.roughness = 0.88;
  }
  }

  _updatePlotCropVisual(plot) {
  if (!plot.cropMesh) return;
  const s = 0.16 + Math.min(1, plot.progress) * 0.94;
  plot.cropMesh.scale.setScalar(s);
  }

  spawnPig(opts = {}) {
  const coat =
  CPF.PIG_COATS.find((c) => c.id === opts.coatId) ||
  CPF.PIG_COATS[Math.floor(Math.random() * CPF.PIG_COATS.length)];
  const usedNames = new Set(this.pigs.map((p) => p.name));
  let name = opts.name;
  if (!name) {
  const unused = CPF.PIG_NAMES.filter((n) => !usedNames.has(n));
  const pool = unused.length > 0 ? unused : CPF.PIG_NAMES;
  name = pool[Math.floor(Math.random() * pool.length)];
  }
  const weight = opts.weight || 10;
  const hatId = opts.hatId || 'none';
  const rig = CPF.models.createPigMesh(coat, hatId);

  const x = opts.x !== undefined ? opts.x : 5.2 + Math.random() * 5.8;
  const z = opts.z !== undefined ? opts.z : -3.4 + Math.random() * 6.8;
  rig.root.position.set(x, 0, z);
  this.scene.add(rig.root);

  const pig = {
  id: this.nextPigUid++,
  name,
  weight,
  coatId: coat.id,
  hatId,
  goldenAura: !!opts.goldenAura,
  stageId: CPF.getStageForWeight(weight).id,
  x,
  z,
  vx: 0,
  vz: 0,
  yaw: Math.random() * Math.PI * 2,
  rollAngle: 0,
  walkPhase: Math.random() * 6.28,
  inflateBounce: 0,
  chompTimer: 0,
  state: 'wander', // wander, chase, boarding, onTruck
  targetX: x,
  targetZ: z,
  wanderWait: 0.5 + Math.random() * 2.2,
  oinkTimer: 3 + Math.random() * 6,
  mudTimer: 0,
  boardStep: 0,
  visualScale: null,
  rig
  };

  this._refreshPigVisual(pig);
  // Tag all pig child meshes with pigId for click raycasting
  rig.root.traverse((obj) => {
  if (obj.isMesh) obj.userData.pigId = pig.id;
  });

  this.pigs.push(pig);
  return pig;
  }

  _refreshPigVisual(pig) {
  const stage = CPF.getStageForWeight(pig.weight);
  pig.stageId = stage.id;
  const sc = pig.rig.applyWeightVisuals(pig.weight, pig.goldenAura, stage.id === 'emperor');
  pig.visualScale = sc;
  // Keep roll pivot centered above ground
  const centerH = sc.sy + (stage.rolls ? 0.04 : 0.24);
  pig.rig.rollPivot.position.y = centerH;
  }

  getMaxPigs() {
  const lvl = this.state.upgrades.penCapacity;
  return CPF.UPGRADES.penCapacity.levels[lvl - 1].maxPigs;
  }

  getTotalInventoryCount() {
  return Object.values(this.state.inventory).reduce((a, b) => a + b, 0);
  }

  _updateFarmerHeldItem() {
  const mount = this.farmerRig.handItemMount;
  const invCount = this.state.inventory[this.state.selectedCropId] || 0;
  const wcLvl = this.state.upgrades.wateringCan;
  const nearPen = this.farmerPos.x > 0.2 && Math.abs(this.farmerPos.z) < 7.2;

  let desiredKey = `can_${wcLvl}`;
  if (this.nearestPlot && this.nearestPlot.unlocked) {
  if (this.nearestPlot.cropId && !this.nearestPlot.watered && this.nearestPlot.progress < 1) {
  desiredKey = `can_${wcLvl}`;
  } else if (!this.nearestPlot.cropId) {
  desiredKey = `seed_${this.state.selectedCropId}`;
  } else if (invCount > 0) {
  desiredKey = `veg_${this.state.selectedCropId}`;
  }
  } else if (nearPen && invCount > 0) {
  desiredKey = `veg_${this.state.selectedCropId}`;
  } else if (invCount > 0 && this.farmerPos.x > -1.2) {
  desiredKey = `veg_${this.state.selectedCropId}`;
  }

  if (this.farmerAnim.heldKey === desiredKey) return;
  this.farmerAnim.heldKey = desiredKey;

  while (mount.children.length > 0) {
  mount.remove(mount.children[0]);
  }

  if (desiredKey.startsWith('can_')) {
  const can = CPF.models.createWateringCanMesh(wcLvl);
  can.position.set(0, 0.02, 0.08);
  mount.add(can);
  } else if (desiredKey.startsWith('veg_')) {
  const veg = CPF.models.createCropMesh(this.state.selectedCropId);
  veg.scale.setScalar(0.72);
  veg.position.set(0, -0.1, 0.08);
  mount.add(veg);
  } else if (desiredKey.startsWith('seed_')) {
  // Cute clay seed pouch
  const pouch = new THREE.Mesh(
  new THREE.SphereGeometry(0.18, 12, 10),
  CPF.models.clayMat(0xe7c593)
  );
  pouch.scale.set(0.95, 1.15, 0.85);
  mount.add(pouch);
  }
  }

  // Core contextual action (Space / E / Action button)
  performContextAction() {
  if (this.actionCooldown > 0) return;
  CPF.audio.init();

  // 1. Check nearest unlocked garden plot
  const plot = this.nearestPlot;
  if (plot && plot.unlocked) {
  if (plot.cropId && plot.progress >= 1.0) {
  this._harvestPlot(plot);
  this.actionCooldown = 0.22;
  return;
  }
  if (plot.cropId && !plot.watered) {
  this._waterAround(plot.x, plot.z);
  this.actionCooldown = 0.34;
  return;
  }
  if (!plot.cropId) {
  this._plantPlot(plot);
  this.actionCooldown = 0.22;
  return;
  }
  }

  // 2. Otherwise if near pen (or has veggies), throw a veggie to pigs!
  const nearPen = this.farmerPos.x > -1.8 && Math.abs(this.farmerPos.z) < 8.5;
  if (nearPen) {
  this.throwVeggie();
  this.actionCooldown = 0.24;
  return;
  }

  // 3. If near Shop Stall (x: 1.6, z: -10.8), open shop
  if (Math.hypot(this.farmerPos.x - 1.6, this.farmerPos.z + 9.2) < 3.4) {
  this.openShop('pigs');
  this.actionCooldown = 0.4;
  return;
  }

  // 4. Fallback: throw veggie if player has any
  if (this.getTotalInventoryCount() > 0) {
  this.throwVeggie();
  this.actionCooldown = 0.25;
  }
  }

  _plantPlot(plot) {
  const crop = CPF.CROP_BY_ID[this.state.selectedCropId] || CPF.CROPS[0];
  let cost = crop.seedCost;
  // Anti-softlock: carrot seeds are free if completely broke with no crops
  if (crop.id === 'carrot' && this.state.coins < cost && this.getTotalInventoryCount() === 0) {
  cost = 0;
  }
  if (this.state.coins < cost) {
  this.showToast(`เหรียญไม่พอซื้อเมล็ด${crop.name} (${cost} 💰) ลองปลูกแครอทหรือขายหมูก่อนนะ!`, 'warn');
  return;
  }

  this.state.coins -= cost;
  this._setPlotCrop(plot, crop.id, 0.05, false);
  this.farmerAnim.actionType = 'plant';
  this.farmerAnim.actionTimer = 0.26;
  CPF.audio.playPlant();
  this.particles.burst(new THREE.Vector3(plot.x, 0.35, plot.z), 0x8d6346, 8, { speed: 2.0, upBoost: 2.4 });
  if (cost > 0) {
  this.particles.spawnFloatingText(new THREE.Vector3(plot.x, 1.0, plot.z), `-${cost} 💰`, '#a85a32', 0.9);
  }
  this.refreshHUD();
  this._saveGame();
  }

  _waterAround(cx, cz) {
  const wcLvl = this.state.upgrades.wateringCan;
  const cfg = CPF.UPGRADES.wateringCan.levels[wcLvl - 1];
  const radius = cfg.radius;
  let wateredAny = false;

  this.plots.forEach((p) => {
  if (!p.unlocked || !p.cropId || p.progress >= 1) return;
  const dist = Math.hypot(p.x - cx, p.z - cz);
  if (dist <= radius) {
  if (!p.watered) {
  p.watered = true;
  this._updatePlotSoilColor(p);
  }
  // Tiny instant growth nudge for satisfaction!
  p.progress = Math.min(1, p.progress + 0.04 * cfg.growthBoost);
  this._updatePlotCropVisual(p);
  this.particles.spawnWaterSplash(new THREE.Vector3(p.x, 0.45, p.z));
  wateredAny = true;
  }
  });

  if (wateredAny) {
  this.farmerAnim.actionType = 'water';
  this.farmerAnim.actionTimer = 0.38;
  CPF.audio.playWater();
  this.refreshHUD();
  this._saveGame();
  }
  }

  _harvestPlot(plot) {
  const gearLvl = this.state.upgrades.harvestGear;
  const gearCfg = CPF.UPGRADES.harvestGear.levels[gearLvl - 1];
  const bonusRange = gearCfg.interactBonus;
  const yieldPerPlot = gearCfg.yield;

  // Harvest target plot plus any adjacent ripe plots if basket upgraded!
  const targets = [plot];
  if (bonusRange > 0) {
  this.plots.forEach((p) => {
  if (p !== plot && p.unlocked && p.cropId && p.progress >= 1) {
  if (Math.hypot(p.x - plot.x, p.z - plot.z) <= 2.35 + bonusRange) {
  targets.push(p);
  }
  }
  });
  }

  targets.forEach((p) => {
  const crop = CPF.CROP_BY_ID[p.cropId];
  this.state.inventory[p.cropId] = (this.state.inventory[p.cropId] || 0) + yieldPerPlot;
  this.particles.burst(new THREE.Vector3(p.x, 0.5, p.z), crop.color, 11, { speed: 2.8, upBoost: 3.8 });
  this.particles.spawnFloatingText(
  new THREE.Vector3(p.x, 1.15, p.z),
  `+${yieldPerPlot} ${crop.emoji}`,
  '#2e7a37',
  1.1
  );
  this._setPlotCrop(p, null, 0, false);
  });

  this.farmerAnim.actionType = 'harvest';
  this.farmerAnim.actionTimer = 0.25;
  CPF.audio.playHarvest();
  this._updateFarmerHeldItem();
  this.refreshHUD();
  this._saveGame();
  }

  throwVeggie(targetWorldPos = null, forcePigId = null) {
  CPF.audio.init();

  // Choose selected crop, or auto-pick any crop available in basket
  let cropId = this.state.selectedCropId;
  if ((this.state.inventory[cropId] || 0) <= 0) {
  const fallback = CPF.CROPS.find((c) => (this.state.inventory[c.id] || 0) > 0);
  if (!fallback) {
  this.showToast('ตะกร้าว่างเปล่า! เดินไปปลูกและเก็บผักที่แปลงก่อนนะ 🥕', 'info');
  return false;
  }
  cropId = fallback.id;
  this.state.selectedCropId = cropId;
  }

  const activePigs = this.pigs.filter((p) => p.state !== 'boarding' && p.state !== 'onTruck');
  if (activePigs.length === 0) {
  this.showToast('ยังไม่มีหมูในคอกเลย! ซื้อลูกหมูตัวใหม่ในร้านค้าก่อนนะ 🐷', 'warn');
  return false;
  }

  let dest = null;
  if (forcePigId) {
  const tp = activePigs.find((p) => p.id === forcePigId);
  if (tp) {
  dest = new THREE.Vector3(
  tp.x + (Math.random() - 0.5) * 0.7,
  0.25,
  tp.z + (Math.random() - 0.5) * 0.7
  );
  }
  } else if (targetWorldPos) {
  dest = new THREE.Vector3(
  THREE.MathUtils.clamp(targetWorldPos.x, 3.3, 12.6),
  0.25,
  THREE.MathUtils.clamp(targetWorldPos.z, -5.0, 5.0)
  );
  } else {
  // Aim near selected pig or nearest pig to farmer!
  let targetPig = activePigs.find((p) => p.id === this.selectedPigId);
  if (!targetPig) {
  let bestDist = Infinity;
  activePigs.forEach((p) => {
  const d = Math.hypot(p.x - this.farmerPos.x, p.z - this.farmerPos.z);
  if (d < bestDist) {
  bestDist = d;
  targetPig = p;
  }
  });
  }
  dest = new THREE.Vector3(
  THREE.MathUtils.clamp(targetPig.x + (Math.random() - 0.5) * 1.1, 3.4, 12.5),
  0.25,
  THREE.MathUtils.clamp(targetPig.z + (Math.random() - 0.5) * 1.1, -4.8, 4.8)
  );
  }

  // Deduct from inventory
  this.state.inventory[cropId]--;

  // Turn farmer toward throw target
  const dx = dest.x - this.farmerPos.x;
  const dz = dest.z - this.farmerPos.z;
  this.farmerYaw = Math.atan2(dx, dz);
  this.farmerAnim.actionType = 'throw';
  this.farmerAnim.actionTimer = 0.28;

  const startPos = new THREE.Vector3(
  this.farmerPos.x + Math.sin(this.farmerYaw) * 0.55,
  1.35,
  this.farmerPos.z + Math.cos(this.farmerYaw) * 0.55
  );

  const mesh = CPF.models.createCropMesh(cropId);
  mesh.position.copy(startPos);
  mesh.scale.setScalar(0.95);
  this.scene.add(mesh);

  const dist = startPos.distanceTo(dest);
  const flightDuration = THREE.MathUtils.clamp(0.42 + dist * 0.04, 0.45, 0.92);
  const peakHeight = 2.4 + dist * 0.14;

  this.thrownVeggies.push({
  cropId,
  mesh,
  startPos,
  endPos: dest,
  t: 0,
  duration: flightDuration,
  peakHeight,
  landed: false,
  bounceTimer: 0,
  claimedBy: null
  });

  CPF.audio.playThrow();
  this._updateFarmerHeldItem();
  this.refreshHUD();
  this._saveGame();
  return true;
  }

  _feedPig(pig, cropId) {
  const crop = CPF.CROP_BY_ID[cropId] || CPF.CROPS[0];
  const oldStage = CPF.getStageForWeight(pig.weight);

  pig.weight = Math.round((pig.weight + crop.weightGain) * 10) / 10;
  if (crop.goldenBonus) {
  pig.goldenAura = true;
  }
  pig.inflateBounce = 1.0;
  pig.chompTimer = 0.36;
  this.state.stats.totalFed++;
  if (pig.weight > this.state.stats.biggestWeight) {
  this.state.stats.biggestWeight = pig.weight;
  }

  this._refreshPigVisual(pig);
  const newStage = CPF.getStageForWeight(pig.weight);

  const topY = pig.rig.rollPivot.position.y + pig.visualScale.sy + 0.55;
  const worldPos = new THREE.Vector3(pig.x, topY, pig.z);

  CPF.audio.playChomp();
  setTimeout(() => CPF.audio.playInflateBoing(pig.weight), 95);
  setTimeout(() => CPF.audio.playOink(pig.weight), 185);

  this.particles.burst(new THREE.Vector3(pig.x, pig.rig.rollPivot.position.y, pig.z), crop.color, 12, {
  speed: 3.2,
  upBoost: 3.5,
  size: 0.11
  });
  this.particles.spawnFloatingText(worldPos, `+${crop.weightGain} kg! ❤️`, '#e04f77', 1.12);

  if (newStage.id !== oldStage.id) {
  CPF.audio.playLevelUp();
  this.particles.spawnConfetti(new THREE.Vector3(pig.x, topY, pig.z));
  this.showToast(
  `🎉 ${pig.name} อ้วนขึ้นเป็นระดับ "${newStage.name}" แล้ว!${newStage.rolls ? ' (กลมจนกลิ้งได้แล้ว!! 🌀)' : ''}`,
  'celebrate'
  );
  }

  this.refreshHUD();
  this._saveGame();
  }

  // Sell pig -> Pig trots/rolls onto the clay Market Truck!
  sellPig(pigId) {
  if (this.truckState.mode !== 'parked') {
  this.showToast('รถตลาดกำลังไปส่งหมู รอรถวนกลับมาแป๊บนะ 🚚', 'info');
  return;
  }
  const pig = this.pigs.find((p) => p.id === pigId && p.state !== 'boarding' && p.state !== 'onTruck');
  if (!pig) return;

  CPF.audio.init();
  const price = CPF.getPigSellPrice(pig);
  pig.state = 'boarding';
  pig.boardStep = 0;

  this.truckState.mode = 'rampDown';
  this.truckState.timer = 0;
  this.truckState.sellingPig = pig;
  this.truckState.pendingPayout = price;

  if (this.selectedPigId === pig.id) {
  this.selectedPigId = null;
  }
  this.closeAllModals();
  this.showToast(`🚚 ${pig.name} (${pig.weight.toFixed(0)} kg) กำลังขึ้นรถไปตลาด ราคา ${price.toLocaleString()} 💰!`, 'celebrate');
  CPF.audio.playOink(pig.weight);
  this.refreshHUD();
  }

  buyPiglet(coatId = null) {
  CPF.audio.init();
  const maxPigs = this.getMaxPigs();
  const activeCount = this.pigs.filter((p) => p.state !== 'boarding' && p.state !== 'onTruck').length;
  if (activeCount >= maxPigs) {
  this.showToast(`คอกเต็มแล้ว (${activeCount}/${maxPigs} ตัว) ขายหมูหรืออัปเกรดขยายคอกก่อนนะ!`, 'warn');
  return;
  }
  const cost = this.pigs.length === 0 && this.state.coins < CPF.PIGLET_COST ? 0 : CPF.PIGLET_COST;
  if (this.state.coins < cost) {
  this.showToast(`เหรียญไม่พอซื้อลูกหมู (ต้องใช้ ${cost} 💰)`, 'warn');
  return;
  }
  this.state.coins -= cost;
  const pig = this.spawnPig({ coatId, weight: 10, x: 7.5 + (Math.random() - 0.5) * 3, z: (Math.random() - 0.5) * 3 });
  pig.inflateBounce = 0.8;
  this.particles.spawnConfetti(new THREE.Vector3(pig.x, 1.1, pig.z));
  CPF.audio.playBuy();
  setTimeout(() => CPF.audio.playOink(10), 120);
  this.showToast(`🐷 ยินดีต้อนรับ "${pig.name}" เข้าสู่คอก!`, 'celebrate');
  this.refreshHUD();
  this._renderShopContent();
  this._saveGame();
  }

  unlockCrop(cropId) {
  CPF.audio.init();
  const crop = CPF.CROP_BY_ID[cropId];
  if (!crop || this.state.unlockedCrops.includes(cropId)) return;
  if (this.state.coins < crop.unlockCost) {
  this.showToast(`เหรียญไม่พอปลดล็อก ${crop.name} (ต้องใช้ ${crop.unlockCost.toLocaleString()} 💰)`, 'warn');
  return;
  }
  this.state.coins -= crop.unlockCost;
  this.state.unlockedCrops.push(cropId);
  this.state.selectedCropId = cropId;
  // Bonus 2 starter harvested veggies so player can try throwing it right away!
  this.state.inventory[cropId] = (this.state.inventory[cropId] || 0) + 1;
  CPF.audio.playLevelUp();
  this.showToast(`🌱 ปลดล็อก "${crop.name}" สำเร็จ! แถมฟรี 1 หัวในตะกร้าด้วยนะ`, 'celebrate');
  this._updateFarmerHeldItem();
  this.refreshHUD();
  this._renderShopContent();
  this._saveGame();
  }

  buyUpgrade(upgradeKey) {
  CPF.audio.init();
  const def = CPF.UPGRADES[upgradeKey];
  if (!def) return;
  const curLvl = this.state.upgrades[upgradeKey];
  const nextCfg = def.levels[curLvl];
  if (!nextCfg) return;
  if (this.state.coins < nextCfg.cost) {
  this.showToast(`เหรียญไม่พออัปเกรด ${def.name} (ต้องใช้ ${nextCfg.cost.toLocaleString()} 💰)`, 'warn');
  return;
  }
  this.state.coins -= nextCfg.cost;
  this.state.upgrades[upgradeKey] = curLvl + 1;
  if (upgradeKey === 'gardenSize') {
  this._syncGardenUnlocks();
  }
  if (upgradeKey === 'wateringCan') {
  this.farmerAnim.heldKey = '';
  this._updateFarmerHeldItem();
  }
  CPF.audio.playLevelUp();
  this.particles.spawnConfetti(new THREE.Vector3(this.farmerPos.x, 1.6, this.farmerPos.z));
  this.showToast(`⭐ อัปเกรด ${def.name} เป็น Lv.${curLvl + 1} แล้ว!`, 'celebrate');
  this.refreshHUD();
  this._renderShopContent();
  this._saveGame();
  }

  buyHat(hatId) {
  CPF.audio.init();
  const hat = CPF.HAT_BY_ID[hatId];
  if (!hat || this.state.ownedHats.includes(hatId)) return;
  if (this.state.coins < hat.cost) {
  this.showToast(`เหรียญไม่พอซื้อ ${hat.name} (ต้องใช้ ${hat.cost.toLocaleString()} 💰)`, 'warn');
  return;
  }
  this.state.coins -= hat.cost;
  this.state.ownedHats.push(hatId);
  // Auto-equip onto selected pig or first pig if none selected!
  const targetPig =
  this.pigs.find((p) => p.id === this.selectedPigId) ||
  this.pigs.find((p) => p.state !== 'boarding' && p.state !== 'onTruck');
  if (targetPig) {
  this.equipHatOnPig(targetPig.id, hatId);
  }
  CPF.audio.playBuy();
  this.showToast(`🎩 ซื้อ "${hat.name}" แล้ว! ใส่ให้หมูทุกตัวในฟาร์มได้เลย`, 'celebrate');
  this.refreshHUD();
  this._renderShopContent();
  this._saveGame();
  }

  equipHatOnPig(pigId, hatId) {
  const pig = this.pigs.find((p) => p.id === pigId);
  if (!pig || !this.state.ownedHats.includes(hatId)) return;
  pig.hatId = hatId;
  pig.rig.setHat(hatId);
  pig.inflateBounce = 0.6;
  CPF.audio.playClick();
  this.particles.burst(new THREE.Vector3(pig.x, pig.rig.rollPivot.position.y + pig.visualScale.sy, pig.z), 0xffe066, 8, {
  speed: 2.2,
  upBoost: 3.0
  });
  this.refreshHUD();
  this._saveGame();
  }

  cyclePigHat(pigId) {
  const pig = this.pigs.find((p) => p.id === pigId);
  if (!pig) return;
  if (this.state.ownedHats.length <= 1) {
  this.showToast('ยังไม่มีหมวกในตู้เลย ลองไปซื้อหมวกน่ารักๆ ในร้านค้าก่อนนะ! 🎩', 'info');
  this.openShop('hats');
  return;
  }
  const curIdx = this.state.ownedHats.indexOf(pig.hatId);
  const nextHatId = this.state.ownedHats[(curIdx + 1) % this.state.ownedHats.length];
  this.equipHatOnPig(pigId, nextHatId);
  }

  // Main Simulation Update
  _animate() {
  requestAnimationFrame(this._animate);
  const dt = Math.min(this.clock.getDelta(), 0.05);
  this.elapsed += dt;

  if (this.actionCooldown > 0) this.actionCooldown -= dt;

  this._updateWorldAmbience(dt);
  this._updateFarmer(dt);
  this._updateGardenCrops(dt);
  this._updateThrownVeggies(dt);
  this._updatePigs(dt);
  this._updateTruck(dt);
  this._updateCamera(dt);
  this.particles.update(dt, this.camera, this.renderer);

  this.saveTimer += dt;
  if (this.saveTimer >= 15) {
  this.saveTimer = 0;
  this._saveGame();
  }

  this.renderer.render(this.scene, this.camera);
  }

  _updateWorldAmbience(dt) {
  if (this.worldAnim.windmillBlades) {
  this.worldAnim.windmillBlades.rotation.z -= dt * 0.65;
  }
  this.worldAnim.clouds.forEach((c) => {
  c.position.x += c.userData.speed * dt;
  if (c.position.x > 46) c.position.x = -46;
  c.position.y = c.userData.baseY + Math.sin(this.elapsed * 0.6 + c.userData.phase) * 0.35;
  });
  if (this.worldAnim.butterflies) {
  this.worldAnim.butterflies.forEach((bf) => {
  const ud = bf.userData;
  const a = this.elapsed * ud.speed + ud.phase;
  const nx = ud.center.x + Math.cos(a) * ud.radius;
  const nz = ud.center.z + Math.sin(a * 1.4) * (ud.radius * 0.72);
  const ny = ud.center.y + Math.sin(a * 2.8) * 0.32;
  const dx = nx - bf.position.x;
  const dz = nz - bf.position.z;
  bf.position.set(nx, ny, nz);
  if (Math.hypot(dx, dz) > 0.001) {
  bf.rotation.y = Math.atan2(dx, dz);
  }
  const flap = Math.sin(this.elapsed * 18 + ud.phase) * 0.75;
  ud.leftWing.rotation.z = flap;
  ud.rightWing.rotation.z = -flap;
  });
  }
  }

  _updateFarmer(dt) {
  // Camera rotation with Q / E
  if (this.keys['KeyQ']) this.cameraYaw -= 1.65 * dt;
  if (this.keys['KeyE']) this.cameraYaw += 1.65 * dt;

  let moveX = 0;
  let moveZ = 0;
  if (this.keys['KeyW'] || this.keys['ArrowUp']) moveZ -= 1;
  if (this.keys['KeyS'] || this.keys['ArrowDown']) moveZ += 1;
  if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;
  if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1;

  // Hold Space to smoothly farm / throw continuously
  if (this.started && this.keys['Space']) {
  this.performContextAction();
  }

  const gearLvl = this.state.upgrades.harvestGear;
  const speedMult = CPF.UPGRADES.harvestGear.levels[gearLvl - 1].speedMult;
  const moveSpeed = 6.4 * speedMult;

  let isMoving = false;
  if (this.started && (moveX !== 0 || moveZ !== 0)) {
  isMoving = true;
  const len = Math.hypot(moveX, moveZ);
  moveX /= len;
  moveZ /= len;

  // Rotate input relative to camera yaw
  const sinY = Math.sin(this.cameraYaw);
  const cosY = Math.cos(this.cameraYaw);
  const wx = moveX * cosY + moveZ * sinY;
  const wz = -moveX * sinY + moveZ * cosY;

  const nextX = THREE.MathUtils.clamp(this.farmerPos.x + wx * moveSpeed * dt, -14.2, 16.0);
  const nextZ = THREE.MathUtils.clamp(this.farmerPos.z + wz * moveSpeed * dt, -9.8, 12.2);

  // Smooth sliding collision with Pig Pen fences (open west archway z∈[-1.7,1.7], open south gate x∈[7.4,10.6])
  const resolved = this._resolveFenceCollision(this.farmerPos.x, this.farmerPos.z, nextX, nextZ, 0.5);
  this.farmerPos.x = resolved.x;
  this.farmerPos.z = resolved.z;

  const targetYaw = Math.atan2(wx, wz);
  let diff = targetYaw - this.farmerYaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  this.farmerYaw += diff * Math.min(1, dt * 13);
  }

  this.farmerRig.root.position.copy(this.farmerPos);
  this.farmerRig.root.rotation.y = this.farmerYaw;

  // Bouncy stop-motion walk animation
  if (isMoving) {
  this.farmerAnim.walkPhase += dt * 12.5 * speedMult;
  const swing = Math.sin(this.farmerAnim.walkPhase) * 0.65;
  this.farmerRig.leftLeg.rotation.x = swing;
  this.farmerRig.rightLeg.rotation.x = -swing;
  this.farmerRig.leftArm.rotation.x = -swing * 0.7;
  this.farmerRig.rightArm.rotation.x = swing * 0.55;
  this.farmerRig.bodyGroup.position.y = Math.abs(Math.sin(this.farmerAnim.walkPhase)) * 0.12;
  this.farmerRig.bodyGroup.rotation.z = Math.sin(this.farmerAnim.walkPhase) * 0.05;
  } else {
  this.farmerRig.leftLeg.rotation.x *= 0.82;
  this.farmerRig.rightLeg.rotation.x *= 0.82;
  this.farmerRig.leftArm.rotation.x *= 0.82;
  this.farmerRig.rightArm.rotation.x *= 0.82;
  this.farmerRig.bodyGroup.position.y = Math.sin(this.elapsed * 2.5) * 0.025;
  this.farmerRig.bodyGroup.rotation.z *= 0.82;
  }

  // Action poses (watering tilt, throw fling, harvest bounce)
  if (this.farmerAnim.actionTimer > 0) {
  this.farmerAnim.actionTimer -= dt;
  const t = Math.max(0, this.farmerAnim.actionTimer);
  if (this.farmerAnim.actionType === 'water') {
  this.farmerRig.rightArm.rotation.x = -0.95 - Math.sin(t * 20) * 0.18;
  } else if (this.farmerAnim.actionType === 'throw') {
  this.farmerRig.rightArm.rotation.x = -1.65 * Math.sin(t * 11);
  } else {
  this.farmerRig.bodyGroup.scale.set(1.06, 0.94, 1.06);
  }
  } else {
  this.farmerRig.bodyGroup.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 12));
  }

  // Detect nearest unlocked garden plot
  let bestPlot = null;
  let bestDist = 1.85;
  this.plots.forEach((p) => {
  p.meshObj.ringMat.opacity = 0;
  if (!p.unlocked) return;
  const d = Math.hypot(p.x - this.farmerPos.x, p.z - this.farmerPos.z);
  if (d < bestDist) {
  bestDist = d;
  bestPlot = p;
  }
  });
  this.nearestPlot = bestPlot;
  if (bestPlot) {
  bestPlot.meshObj.ringMat.opacity = 0.72 + Math.sin(this.elapsed * 6) * 0.18;
  }
  this._updateFarmerHeldItem();
  this._updateContextButton();
  }

  _resolveFenceCollision(oldX, oldZ, newX, newZ, r) {
  let x = newX;
  let z = newZ;
  // Fence wall segments: [x1, z1, x2, z2]
  const segments = [
  [2.2, -6.1, 13.8, -6.1], // North
  [13.8, -6.1, 13.8, 6.1], // East
  [2.2, -6.1, 2.2, -1.75], // West top
  [2.2, 1.75, 2.2, 6.1],   // West bottom
  [2.2, 6.1, 7.35, 6.1],   // South left
  [10.65, 6.1, 13.8, 6.1]  // South right
  ];
  for (let i = 0; i < segments.length; i++) {
  const [x1, z1, x2, z2] = segments[i];
  const minX = Math.min(x1, x2) - r;
  const maxX = Math.max(x1, x2) + r;
  const minZ = Math.min(z1, z2) - r;
  const maxZ = Math.max(z1, z2) + r;
  if (x > minX && x < maxX && z > minZ && z < maxZ) {
  // Push out along axis of least penetration
  const isVertical = Math.abs(x1 - x2) < 0.1;
  if (isVertical) {
  x = oldX < x1 ? minX : maxX;
  } else {
  z = oldZ < z1 ? minZ : maxZ;
  }
  }
  }
  return { x, z };
  }

  _updateGardenCrops(dt) {
  const soilCfg = CPF.UPGRADES.richSoil.levels[this.state.upgrades.richSoil - 1];
  const wcCfg = CPF.UPGRADES.wateringCan.levels[this.state.upgrades.wateringCan - 1];

  this.plots.forEach((p) => {
  if (!p.unlocked || !p.cropId) {
  p.meshObj.ripeRingMat.opacity = 0;
  return;
  }
  const crop = CPF.CROP_BY_ID[p.cropId];
  if (p.progress < 1.0) {
  const rate = p.watered ? soilCfg.speedMult * wcCfg.growthBoost : soilCfg.dryGrowth;
  p.progress = Math.min(1.0, p.progress + (dt / crop.growTime) * rate);
  this._updatePlotCropVisual(p);
  p.meshObj.ripeRingMat.opacity = 0;
  if (p.progress >= 1.0) {
  // Pop ready sparkle!
  this.particles.burst(new THREE.Vector3(p.x, 0.7, p.z), 0xffe46b, 6, { speed: 1.8, upBoost: 2.5, size: 0.08 });
  }
  } else {
  // Gentle bouncy ripe wobble!
  p.meshObj.ripeRingMat.opacity = 0.45 + Math.sin(this.elapsed * 5 + p.index) * 0.25;
  if (p.cropMesh) {
  const pulse = 1.08 + Math.sin(this.elapsed * 4.5 + p.index) * 0.06;
  p.cropMesh.scale.set(pulse, 1.12 / Math.sqrt(pulse), pulse);
  p.cropMesh.rotation.y += dt * 0.55;
  }
  }
  });
  }

  _updateThrownVeggies(dt) {
  for (let i = this.thrownVeggies.length - 1; i >= 0; i--) {
  const tv = this.thrownVeggies[i];
  if (!tv.landed) {
  tv.t += dt / tv.duration;
  if (tv.t >= 1) {
  tv.t = 1;
  tv.landed = true;
  tv.bounceTimer = 0.35;
  tv.mesh.position.copy(tv.endPos);
  this.particles.burst(tv.endPos, 0xd9be94, 5, { speed: 1.6, upBoost: 1.6, size: 0.08 });
  } else {
  const p = tv.t;
  tv.mesh.position.lerpVectors(tv.startPos, tv.endPos, p);
  tv.mesh.position.y += Math.sin(p * Math.PI) * tv.peakHeight;
  tv.mesh.rotation.x += dt * 7.5;
  tv.mesh.rotation.z += dt * 4.5;
  }
  } else {
  if (tv.bounceTimer > 0) {
  tv.bounceTimer -= dt;
  tv.mesh.position.y = tv.endPos.y + Math.abs(Math.sin(tv.bounceTimer * 18)) * 0.28;
  } else {
  tv.mesh.position.y = tv.endPos.y + Math.sin(this.elapsed * 5) * 0.04;
  tv.mesh.rotation.y += dt * 1.4;
  }
  }
  }
  }

  _updatePigs(dt) {
  const landedVeggies = this.thrownVeggies.filter((v) => v.landed);

  for (let i = 0; i < this.pigs.length; i++) {
  const pig = this.pigs[i];
  const stage = CPF.getStageForWeight(pig.weight);
  const sc = pig.visualScale;

  // Selection ring pulse
  if (pig.id === this.selectedPigId) {
  pig.rig.selMat.opacity = 0.78 + Math.sin(this.elapsed * 6) * 0.2;
  } else {
  pig.rig.selMat.opacity = 0;
  }

  // Golden aura orbit
  if (pig.rig.auraGroup.visible) {
  pig.rig.auraGroup.rotation.y += dt * 1.3;
  pig.rig.auraGroup.position.y = sc.sy + 0.35 + Math.sin(this.elapsed * 3 + pig.id) * 0.1;
  }

  // Handle Pig riding on truck
  if (pig.state === 'onTruck') {
  pig.rig.rollPivot.rotation.z = Math.sin(this.elapsed * 8) * 0.05;
  continue;
  }

  // Handle Pig boarding the Market Truck!
  if (pig.state === 'boarding') {
  const waypoints = [
  { x: 9.0, z: 5.5 },
  { x: 8.8, z: 10.6 },
  { x: 10.75, z: 10.6 }
  ];
  const wp = waypoints[pig.boardStep];
  const dx = wp.x - pig.x;
  const dz = wp.z - pig.z;
  const dist = Math.hypot(dx, dz);
  const speed = 4.2;

  if (dist < 0.28) {
  pig.boardStep++;
  if (pig.boardStep >= waypoints.length) {
  // Mount pig onto truck cargo bed!
  pig.state = 'onTruck';
  this.scene.remove(pig.rig.root);
  pig.rig.root.position.set(0, 0, 0);
  pig.rig.root.rotation.y = Math.PI * 0.5;
  pig.rig.rollPivot.rotation.x = 0;
  // Scale down slightly only if insanely giant so it fits cutely on the truck bed
  const fitScale = sc.sx > 1.25 ? 1.25 / sc.sx : 1.0;
  pig.rig.root.scale.setScalar(fitScale);
  this.truck.cargoMount.add(pig.rig.root);
  this.truckState.mode = 'rampUp';
  this.truckState.timer = 0;
  CPF.audio.playOink(pig.weight);
  continue;
  }
  } else {
  const step = Math.min(dist, speed * dt);
  pig.x += (dx / dist) * step;
  pig.z += (dz / dist) * step;
  pig.yaw = Math.atan2(dx, dz);
  pig.rig.root.position.set(pig.x, pig.boardStep === 2 ? (1 - dist / 2.2) * 0.94 : 0, pig.z);
  pig.rig.root.rotation.y = pig.yaw;
  if (stage.rolls) {
  pig.rollAngle += step / Math.max(0.55, sc.sy);
  pig.rig.rollPivot.rotation.x = pig.rollAngle;
  } else {
  pig.walkPhase += dt * 11;
  pig.rig.rollPivot.position.y = sc.sy + 0.24 + Math.abs(Math.sin(pig.walkPhase)) * 0.14;
  }
  }
  continue;
  }

  // Normal Pen AI: Chase nearest landed veggie OR wander cutely!
  let nearestVeg = null;
  let nearestVegDist = Infinity;
  for (let v = 0; v < landedVeggies.length; v++) {
  const veg = landedVeggies[v];
  const d = Math.hypot(veg.endPos.x - pig.x, veg.endPos.z - pig.z);
  if (d < nearestVegDist) {
  nearestVegDist = d;
  nearestVeg = veg;
  }
  }

  let targetX = pig.targetX;
  let targetZ = pig.targetZ;
  let desiredSpeed = 0;

  if (nearestVeg) {
  targetX = nearestVeg.endPos.x;
  targetZ = nearestVeg.endPos.z;
  // Chasing food! Roly-poly pigs roll faster and hilariously enthusiastically!
  desiredSpeed = stage.rolls ? 3.55 : 2.95;
  pig.state = 'chase';

  // Check eat collision
  const eatRange = Math.max(0.85, sc.sz * 0.95 + 0.35);
  if (nearestVegDist <= eatRange) {
  const vegIdx = this.thrownVeggies.indexOf(nearestVeg);
  if (vegIdx !== -1) {
  this.scene.remove(nearestVeg.mesh);
  this.thrownVeggies.splice(vegIdx, 1);
  this._feedPig(pig, nearestVeg.cropId);
  }
  }
  } else {
  pig.state = 'wander';
  const dTarget = Math.hypot(targetX - pig.x, targetZ - pig.z);
  if (dTarget < 0.45) {
  pig.wanderWait -= dt;
  if (pig.wanderWait <= 0) {
  const pad = Math.min(2.2, sc.sx + 0.8);
  // Occasionally visit mud puddle (10.4, -2.5)!
  if (Math.random() < 0.22) {
  pig.targetX = 10.4 + (Math.random() - 0.5) * 1.6;
  pig.targetZ = -2.5 + (Math.random() - 0.5) * 1.4;
  } else {
  pig.targetX = THREE.MathUtils.clamp(3.1 + Math.random() * 9.6, 2.8 + pad, 13.2 - pad);
  pig.targetZ = THREE.MathUtils.clamp(-5.0 + Math.random() * 10.0, -5.5 + pad, 5.5 - pad);
  }
  pig.wanderWait = 1.6 + Math.random() * 3.2;
  }
  } else {
  desiredSpeed = stage.rolls ? 1.85 : 1.55;
  }
  }

  // Move toward target
  let moveDist = 0;
  if (desiredSpeed > 0) {
  const dx = targetX - pig.x;
  const dz = targetZ - pig.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 0.05) {
  const step = Math.min(dist, desiredSpeed * dt);
  pig.x += (dx / dist) * step;
  pig.z += (dz / dist) * step;
  moveDist = step;

  const goalYaw = Math.atan2(dx, dz);
  let diff = goalYaw - pig.yaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  pig.yaw += diff * Math.min(1, dt * 8);
  }
  }

  // Keep strictly inside pen bounds adjusted for belly radius!
  const pad = Math.min(2.3, sc.sx + 0.45);
  pig.x = THREE.MathUtils.clamp(pig.x, 2.45 + pad, 13.55 - pad);
  pig.z = THREE.MathUtils.clamp(pig.z, -5.85 + pad, 5.85 - pad);

  // Soft bouncy pig-to-pig collisions
  for (let j = i + 1; j < this.pigs.length; j++) {
  const other = this.pigs[j];
  if (other.state === 'boarding' || other.state === 'onTruck') continue;
  const dx = other.x - pig.x;
  const dz = other.z - pig.z;
  const dist = Math.hypot(dx, dz);
  const minDist = (pig.visualScale.sx + other.visualScale.sx) * 1.02;
  if (dist > 0.001 && dist < minDist) {
  const push = (minDist - dist) * 0.5;
  const nx = dx / dist;
  const nz = dz / dist;
  pig.x -= nx * push;
  pig.z -= nz * push;
  other.x += nx * push;
  other.z += nz * push;
  }
  }

  // Random cute ambient oink & mud puddle splash!
  pig.oinkTimer -= dt;
  if (pig.oinkTimer <= 0) {
  pig.oinkTimer = 7 + Math.random() * 11;
  if (Math.hypot(pig.x - 10.4, pig.z + 2.5) < 2.2) {
  this.particles.burst(new THREE.Vector3(pig.x, 0.25, pig.z), 0xa87c5a, 5, { speed: 1.5, upBoost: 1.8, size: 0.09 });
  }
  }

  // Apply Locomotion Visuals: Waddle vs ROLY-POLY ROLLING!
  const baseCenterY = sc.sy + (stage.rolls ? 0.04 : 0.24);
  if (stage.rolls) {
  if (moveDist > 0.002) {
  // Physically roll forward like a round clay ball!!
  pig.rollAngle += moveDist / Math.max(0.5, sc.sy);
  pig.rig.rollPivot.rotation.x = pig.rollAngle;
  pig.rig.rollPivot.rotation.z = Math.sin(pig.rollAngle * 2) * 0.08;
  pig.rig.rollPivot.position.y = baseCenterY + Math.abs(Math.sin(pig.rollAngle * 2)) * 0.12;
  // Stubby legs wiggle adorably while rolling!
  pig.walkPhase += dt * 15;
  pig.rig.legs.forEach((leg, idx) => {
  leg.rotation.x = Math.sin(pig.walkPhase + idx * 1.5) * 0.55;
  });
  } else {
  // Gently self-right with cute roly-poly wobble when stopped!
  const mod = ((pig.rollAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const nearestZero = mod > Math.PI ? pig.rollAngle + (Math.PI * 2 - mod) : pig.rollAngle - mod;
  pig.rollAngle += (nearestZero - pig.rollAngle) * Math.min(1, dt * 4.5);
  pig.rig.rollPivot.rotation.x = pig.rollAngle;
  pig.rig.rollPivot.rotation.z = Math.sin(this.elapsed * 3.2 + pig.id) * 0.06;
  pig.rig.rollPivot.position.y = baseCenterY;
  }
  } else {
  // Cute bouncy waddle for piglets & chubby pigs
  pig.rig.rollPivot.rotation.x *= 0.85;
  if (moveDist > 0.002) {
  pig.walkPhase += dt * 11.5;
  pig.rig.rollPivot.position.y = baseCenterY + Math.abs(Math.sin(pig.walkPhase)) * 0.13;
  pig.rig.rollPivot.rotation.z = Math.sin(pig.walkPhase) * 0.1;
  pig.rig.legs.forEach((leg, idx) => {
  const phase = idx % 2 === 0 ? pig.walkPhase : pig.walkPhase + Math.PI;
  leg.rotation.x = Math.sin(phase) * 0.65;
  });
  } else {
  pig.rig.rollPivot.position.y = baseCenterY + Math.sin(this.elapsed * 2.8 + pig.id) * 0.025;
  pig.rig.rollPivot.rotation.z *= 0.85;
  pig.rig.legs.forEach((leg) => {
  leg.rotation.x *= 0.82;
  });
  }
  }

  // Ear & tail bounce + Chomp animation
  pig.rig.tailGroup.rotation.z = Math.sin(this.elapsed * (pig.state === 'chase' ? 16 : 6) + pig.id) * 0.35;
  pig.rig.ears.forEach((ear, idx) => {
  ear.rotation.z = Math.sin(this.elapsed * 6 + pig.id + idx) * 0.12;
  });

  // Jelly squash-and-stretch bounce on inflation!
  if (pig.inflateBounce > 0.01) {
  pig.inflateBounce *= Math.exp(-dt * 4.2);
  const osc = Math.sin(this.elapsed * 26) * 0.24 * pig.inflateBounce;
  pig.rig.rollPivot.scale.set(1 + osc, 1 - osc * 0.85, 1 + osc);
  } else {
  pig.rig.rollPivot.scale.set(1, 1, 1);
  }

  pig.rig.root.position.set(pig.x, 0, pig.z);
  pig.rig.root.rotation.y = pig.yaw;
  }
  }

  _updateTruck(dt) {
  const ts = this.truckState;
  const tr = this.truck;

  // Idle cute engine bounce + periodic exhaust cloud puffs
  const engineVib = ts.mode === 'leaving' || ts.mode === 'returning' ? 0.045 : 0.018;
  tr.chassis.position.y = Math.sin(this.elapsed * 18) * engineVib;

  ts.exhaustTimer -= dt;
  if (ts.exhaustTimer <= 0) {
  ts.exhaustTimer = ts.mode === 'leaving' || ts.mode === 'returning' ? 0.12 : 0.85;
  const puffPos = tr.exhaustPos.clone().add(tr.root.position);
  this.particles.spawnPuff(puffPos, 0xfff8ee, ts.mode === 'leaving' ? 0.28 : 0.16);
  }

  if (ts.mode === 'rampDown') {
  ts.rampAngle = Math.min(0.4, ts.rampAngle + dt * 1.4);
  tr.rampPivot.rotation.z = ts.rampAngle;
  if (ts.rampAngle >= 0.39) {
  ts.mode = 'waitingPig';
  }
  } else if (ts.mode === 'rampUp') {
  ts.rampAngle = Math.max(-1.35, ts.rampAngle - dt * 2.6);
  tr.rampPivot.rotation.z = ts.rampAngle;
  if (ts.rampAngle <= -1.3) {
  // Payout & celebrate as truck honks and departs!
  const payout = ts.pendingPayout;
  this.state.coins += payout;
  this.state.stats.totalSold++;
  ts.pendingPayout = 0;

  CPF.audio.playTruckHorn();
  setTimeout(() => CPF.audio.playCoinJingle(), 240);
  const coinPos = new THREE.Vector3(tr.root.position.x - 0.5, 2.4, tr.root.position.z);
  this.particles.spawnCoins(coinPos, 18);
  this.particles.spawnFloatingText(coinPos, `+${payout.toLocaleString()} 💰`, '#d18700', 1.38);

  ts.mode = 'leaving';
  this.refreshHUD();
  this._saveGame();
  }
  } else if (ts.mode === 'leaving') {
  const speed = 11.5;
  tr.root.position.x += speed * dt;
  tr.wheels.forEach((w) => (w.rotation.z -= speed * dt * 1.6));
  if (tr.root.position.x > 34) {
  // Clear sold pig from truck cargo & remove from pigs array
  if (ts.sellingPig) {
  tr.cargoMount.remove(ts.sellingPig.rig.root);
  const idx = this.pigs.indexOf(ts.sellingPig);
  if (idx !== -1) this.pigs.splice(idx, 1);
  ts.sellingPig = null;
  }
  ts.mode = 'returning';
  this.refreshHUD();
  this._saveGame();
  }
  } else if (ts.mode === 'returning') {
  const speed = 10.5;
  tr.root.position.x -= speed * dt;
  tr.wheels.forEach((w) => (w.rotation.z += speed * dt * 1.6));
  if (tr.root.position.x <= this.truckHomeX) {
  tr.root.position.x = this.truckHomeX;
  ts.mode = 'parked';
  }
  } else if (ts.mode === 'parked') {
  // Keep tailgate neatly folded up when parked
  ts.rampAngle += (-1.3 - ts.rampAngle) * Math.min(1, dt * 6);
  tr.rampPivot.rotation.z = ts.rampAngle;
  }
  }

  _updateCamera(dt) {
  // Smooth third-person follow behind farmer
  const desiredTarget = new THREE.Vector3(
  this.farmerPos.x * 0.72 + 1.2,
  1.25,
  this.farmerPos.z * 0.72
  );
  this.cameraTarget.lerp(desiredTarget, Math.min(1, dt * 6.5));

  const horiz = Math.cos(this.cameraPitch) * this.cameraDist;
  const camX = this.cameraTarget.x + Math.sin(this.cameraYaw) * horiz;
  const camY = this.cameraTarget.y + Math.sin(this.cameraPitch) * this.cameraDist;
  const camZ = this.cameraTarget.z + Math.cos(this.cameraYaw) * horiz;

  this.camera.position.set(camX, camY, camZ);
  this.camera.lookAt(this.cameraTarget);
  }

  // Input & Pointer Orbit / Raycast Handling
  _bindInputs() {
  window.addEventListener('resize', () => {
  this.camera.aspect = window.innerWidth / window.innerHeight;
  this.camera.updateProjectionMatrix();
  this.renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.addEventListener('keydown', (e) => {
  if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
  this.keys[e.code] = true;

  if (!this.started) return;
  if (e.code === 'Space') {
  e.preventDefault();
  this.performContextAction();
  } else if (e.code === 'KeyF') {
  e.preventDefault();
  this.throwVeggie();
  } else if (e.code === 'Escape') {
  this.closeAllModals();
  this.selectedPigId = null;
  this.refreshHUD();
  } else if (e.code.startsWith('Digit')) {
  const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
  if (idx >= 0 && idx < CPF.CROPS.length) {
  const crop = CPF.CROPS[idx];
  if (this.state.unlockedCrops.includes(crop.id)) {
  this.state.selectedCropId = crop.id;
  CPF.audio.playClick();
  this._updateFarmerHeldItem();
  this.refreshHUD();
  } else {
  this.openShop('crops');
  }
  }
  }
  });

  window.addEventListener('keyup', (e) => {
  this.keys[e.code] = false;
  });

  // Mouse / Pointer drag to orbit camera + click to interact with world
  this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  this.canvas.addEventListener('pointerdown', (e) => {
  CPF.audio.init();
  this.isDragging = true;
  this.dragMoved = false;
  this.dragStart = { x: e.clientX, y: e.clientY };
  this.lastPointer = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointermove', (e) => {
  if (!this.isDragging) return;
  const dx = e.clientX - this.lastPointer.x;
  const dy = e.clientY - this.lastPointer.y;
  if (Math.hypot(e.clientX - this.dragStart.x, e.clientY - this.dragStart.y) > 6) {
  this.dragMoved = true;
  }
  if (this.dragMoved) {
  this.cameraYaw -= dx * 0.0072;
  this.cameraPitch = THREE.MathUtils.clamp(this.cameraPitch + dy * 0.0058, 0.36, 1.08);
  }
  this.lastPointer = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointerup', (e) => {
  if (!this.isDragging) return;
  this.isDragging = false;
  if (!this.dragMoved && this.started) {
  this._handleCanvasClick(e.clientX, e.clientY);
  }
  });

  this.canvas.addEventListener(
  'wheel',
  (e) => {
  e.preventDefault();
  this.cameraDist = THREE.MathUtils.clamp(this.cameraDist + e.deltaY * 0.012, 9.5, 25.5);
  },
  { passive: false }
  );
  }

  _handleCanvasClick(clientX, clientY) {
  const rect = this.canvas.getBoundingClientRect();
  this.mouseNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  this.mouseNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  this.raycaster.setFromCamera(this.mouseNDC, this.camera);

  // 1. Check if clicked any Pig!
  const pigRoots = this.pigs.filter((p) => p.state !== 'onTruck').map((p) => p.rig.root);
  const pigHits = this.raycaster.intersectObjects(pigRoots, true);
  if (pigHits.length > 0) {
  const hitPigId = pigHits[0].object.userData.pigId;
  if (hitPigId) {
  this.selectedPigId = hitPigId;
  const pig = this.pigs.find((p) => p.id === hitPigId);
  if (pig) {
  pig.inflateBounce = 0.45;
  CPF.audio.playOink(pig.weight);
  }
  this.refreshHUD();
  return;
  }
  }

  // 2. Check if clicked Market Truck -> Open Pig Roster to sell!
  const truckHits = this.raycaster.intersectObject(this.truck.root, true);
  if (truckHits.length > 0) {
  CPF.audio.playClick();
  this.openRoster();
  return;
  }

  // 3. Intersect ground plane to check Pen click (throw veggie!) or Plot click or Shop Stall click
  const groundPt = new THREE.Vector3();
  if (this.raycaster.ray.intersectPlane(this.penFloorPlane, groundPt)) {
  // Clicked inside Pig Pen -> throw veggie right there!
  if (groundPt.x >= 2.3 && groundPt.x <= 13.7 && groundPt.z >= -6.0 && groundPt.z <= 6.0) {
  this.throwVeggie(groundPt);
  return;
  }

  // Clicked Shop Stall area -> open shop!
  if (Math.hypot(groundPt.x - 1.6, groundPt.z + 10.8) < 2.6) {
  CPF.audio.playClick();
  this.openShop('pigs');
  return;
  }

  // Clicked an unlocked Garden Plot nearby -> plant/water/harvest directly!
  const clickedPlot = this.plots.find(
  (p) => p.unlocked && Math.abs(p.x - groundPt.x) < 1.0 && Math.abs(p.z - groundPt.z) < 1.0
  );
  if (clickedPlot) {
  const distToFarmer = Math.hypot(clickedPlot.x - this.farmerPos.x, clickedPlot.z - this.farmerPos.z);
  if (distToFarmer <= 4.5) {
  if (clickedPlot.cropId && clickedPlot.progress >= 1.0) {
  this._harvestPlot(clickedPlot);
  } else if (clickedPlot.cropId && !clickedPlot.watered) {
  this._waterAround(clickedPlot.x, clickedPlot.z);
  } else if (!clickedPlot.cropId) {
  this._plantPlot(clickedPlot);
  }
  } else {
  this.showToast('เดินชาวนา (WASD) เข้ามาใกล้แปลงผักอีกนิดนะ! 🌱', 'info');
  }
  return;
  }

  // Deselect pig on clicking empty grass
  if (this.selectedPigId !== null) {
  this.selectedPigId = null;
  this.refreshHUD();
  }
  }
  }

  // UI Bindings & Rendering
  _bindUI(hadSave) {
  const startBtn = document.getElementById('btn-start');
  const welcome = document.getElementById('welcome-overlay');
  if (hadSave) {
  startBtn.textContent = 'เล่นต่อจากฟาร์มเดิม 🐷';
  }
  startBtn.addEventListener('click', () => {
  CPF.audio.init();
  CPF.audio.playLevelUp();
  this.started = true;
  welcome.classList.add('hidden');
  this.showToast('ยินดีต้อนรับสู่ฟาร์มหมูตุ้ยนุ้ย! กด WASD เดินเก็บแครอทแล้วโยนให้หมูเลย 🥕🐷', 'celebrate');
  });

  document.getElementById('btn-open-shop').addEventListener('click', () => {
  CPF.audio.init();
  CPF.audio.playClick();
  this.openShop(this.activeShopTab);
  });
  document.getElementById('btn-open-roster').addEventListener('click', () => {
  CPF.audio.init();
  CPF.audio.playClick();
  this.openRoster();
  });
  document.getElementById('btn-open-help').addEventListener('click', () => {
  CPF.audio.init();
  CPF.audio.playClick();
  this.closeAllModals();
  document.getElementById('help-modal').classList.remove('hidden');
  });

  // Audio toggles
  const bgmBtn = document.getElementById('btn-toggle-bgm');
  bgmBtn.addEventListener('click', () => {
  CPF.audio.init();
  const next = !CPF.audio.bgmEnabled;
  CPF.audio.setBgmEnabled(next);
  bgmBtn.textContent = next ? '🎵 เพลง: เปิด' : '🔇 เพลง: ปิด';
  CPF.audio.playClick();
  });

  const sfxBtn = document.getElementById('btn-toggle-sfx');
  sfxBtn.addEventListener('click', () => {
  CPF.audio.init();
  const next = !CPF.audio.sfxEnabled;
  CPF.audio.setSfxEnabled(next);
  sfxBtn.textContent = next ? '🔊 เสียง: เปิด' : '🔈 เสียง: ปิด';
  if (next) CPF.audio.playClick();
  });

  // Modal close buttons
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
  CPF.audio.playClick();
  this.closeAllModals();
  });
  });

  // Shop tabs
  document.querySelectorAll('.shop-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
  CPF.audio.playClick();
  this.activeShopTab = tab.dataset.tab;
  document.querySelectorAll('.shop-tab').forEach((t) => t.classList.toggle('active', t === tab));
  this._renderShopContent();
  });
  });

  // Contextual Action Button & Throw Button
  document.getElementById('btn-context-action').addEventListener('click', () => {
  this.performContextAction();
  });
  document.getElementById('btn-throw-quick').addEventListener('click', () => {
  this.throwVeggie();
  });
  document.getElementById('btn-truck-quick').addEventListener('click', () => {
  CPF.audio.init();
  CPF.audio.playClick();
  this.openRoster();
  });

  // Pig Inspector Card buttons
  document.getElementById('pig-card-close').addEventListener('click', () => {
  this.selectedPigId = null;
  this.refreshHUD();
  });
  document.getElementById('pig-btn-feed').addEventListener('click', () => {
  if (this.selectedPigId) this.throwVeggie(null, this.selectedPigId);
  });
  document.getElementById('pig-btn-hat').addEventListener('click', () => {
  if (this.selectedPigId) this.cyclePigHat(this.selectedPigId);
  });
  document.getElementById('pig-btn-sell').addEventListener('click', () => {
  if (this.selectedPigId) this.sellPig(this.selectedPigId);
  });

  // Reset save button inside Help modal
  document.getElementById('btn-reset-save').addEventListener('click', () => {
  if (window.confirm('ต้องการล้างเซฟและเริ่มฟาร์มใหม่ตั้งแต่ต้นใช่ไหมครับ?')) {
  localStorage.removeItem(SAVE_KEY);
  window.location.reload();
  }
  });
  }

  closeAllModals() {
  document.getElementById('shop-modal').classList.add('hidden');
  document.getElementById('roster-modal').classList.add('hidden');
  document.getElementById('help-modal').classList.add('hidden');
  }

  openShop(tabName = 'pigs') {
  this.closeAllModals();
  this.activeShopTab = tabName;
  document.querySelectorAll('.shop-tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tabName));
  this._renderShopContent();
  document.getElementById('shop-modal').classList.remove('hidden');
  }

  openRoster() {
  this.closeAllModals();
  this._renderRosterContent();
  document.getElementById('roster-modal').classList.remove('hidden');
  }

  _updateContextButton() {
  const btn = document.getElementById('btn-context-action');
  const hint = document.getElementById('context-hint');
  const crop = CPF.CROP_BY_ID[this.state.selectedCropId] || CPF.CROPS[0];
  const invCount = this.state.inventory[crop.id] || 0;

  if (this.nearestPlot && this.nearestPlot.unlocked) {
  const p = this.nearestPlot;
  if (p.cropId && p.progress >= 1) {
  const pc = CPF.CROP_BY_ID[p.cropId];
  btn.textContent = `🧺 เก็บ${pc.name} [Space]`;
  hint.textContent = `${pc.emoji} ${pc.name} สุกพร้อมเก็บแล้ว!`;
  return;
  }
  if (p.cropId && !p.watered) {
  const pc = CPF.CROP_BY_ID[p.cropId];
  btn.textContent = `💧 รดน้ำ${pc.name} [Space]`;
  hint.textContent = `รดน้ำให้${pc.name}โตไวๆ!`;
  return;
  }
  if (p.cropId && p.watered) {
  const pc = CPF.CROP_BY_ID[p.cropId];
  const pct = Math.round(p.progress * 100);
  btn.textContent = `🌱 กำลังโต ${pct}%`;
  hint.textContent = `${pc.emoji} ${pc.name} กำลังโต (${pct}%)`;
  return;
  }
  btn.textContent = `🌱 ปลูก${crop.name} (${crop.seedCost}💰) [Space]`;
  hint.textContent = `กด Space เพื่อปลูก${crop.name}`;
  return;
  }

  if (this.farmerPos.x > -1.5 && Math.abs(this.farmerPos.z) < 8.5) {
  if (invCount > 0) {
  btn.textContent = `${crop.emoji} โยน${crop.name}ให้หมู [Space]`;
  hint.textContent = `คลิกพื้นคอก หรือกด Space / F โยน${crop.name}ให้หมูกิน!`;
  } else {
  btn.textContent = `🥕 ไปเก็บผักในแปลงก่อนนะ`;
  hint.textContent = `เดินไปฝั่งซ้ายเพื่อปลูกและเก็บผักมาป้อนหมู`;
  }
  return;
  }

  btn.textContent = `✨ ทำฟาร์ม [Space]`;
  hint.textContent = `เดิน WASD • ลากเมาส์หมุนกล้อง • คลิกหมูดูข้อมูล`;
  }

  refreshHUD() {
  // Top Stats
  document.getElementById('hud-coins').textContent = Math.floor(this.state.coins).toLocaleString();
  const activePigs = this.pigs.filter((p) => p.state !== 'boarding' && p.state !== 'onTruck');
  document.getElementById('hud-pigs').textContent = `${activePigs.length}/${this.getMaxPigs()}`;
  document.getElementById('hud-sold').textContent = this.state.stats.totalSold.toLocaleString();
  document.getElementById('hud-record').textContent = `${this.state.stats.biggestWeight.toFixed(0)} kg`;

  // Bottom Crop Hotbar
  const dock = document.getElementById('crop-dock');
  dock.innerHTML = '';
  CPF.CROPS.forEach((crop, idx) => {
  const unlocked = this.state.unlockedCrops.includes(crop.id);
  const count = this.state.inventory[crop.id] || 0;
  const selected = this.state.selectedCropId === crop.id;

  const slot = document.createElement('button');
  slot.className = `crop-slot${selected ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
  slot.title = unlocked
  ? `${crop.name} (+${crop.weightGain} kg) | ปลูก ${crop.seedCost} เหรียญ`
  : `ปลดล็อก ${crop.name} ในร้านค้า (${crop.unlockCost} เหรียญ)`;
  slot.innerHTML = `
  <span class="slot-key">${idx + 1}</span>
  <span class="slot-emoji">${unlocked ? crop.emoji : '🔒'}</span>
  <span class="slot-name">${crop.name}</span>
  ${
  unlocked
  ? `<span class="slot-meta">+${crop.weightGain}kg • ${crop.seedCost}💰</span>
  <span class="slot-count${count > 0 ? ' has-stock' : ''}">${count}</span>`
  : `<span class="slot-meta">${crop.unlockCost}💰</span>`
  }
  `;
  slot.addEventListener('click', () => {
  CPF.audio.init();
  CPF.audio.playClick();
  if (unlocked) {
  this.state.selectedCropId = crop.id;
  this._updateFarmerHeldItem();
  this.refreshHUD();
  } else {
  this.openShop('crops');
  }
  });
  dock.appendChild(slot);
  });

  // Selected Pig Card
  const card = document.getElementById('pig-card');
  const selPig = this.pigs.find((p) => p.id === this.selectedPigId && p.state !== 'boarding' && p.state !== 'onTruck');
  if (selPig) {
  card.classList.remove('hidden');
  const stage = CPF.getStageForWeight(selPig.weight);
  const nextStage = CPF.getNextStageForWeight(selPig.weight);
  const price = CPF.getPigSellPrice(selPig);
  const hat = CPF.HAT_BY_ID[selPig.hatId] || CPF.HATS[0];

  document.getElementById('pig-card-name').textContent = selPig.name;
  const badge = document.getElementById('pig-card-stage');
  badge.textContent = stage.name + (selPig.goldenAura ? ' ✨ทองคำ' : '');
  badge.style.background = stage.badgeColor;
  badge.style.color = stage.textColor;

  document.getElementById('pig-card-weight').textContent = `${selPig.weight.toFixed(1)} kg`;
  document.getElementById('pig-card-hat').textContent = `${hat.emoji} ${hat.name}${hat.bonus ? ` (+${Math.round(hat.bonus * 100)}%)` : ''}`;
  document.getElementById('pig-card-price').textContent = `${price.toLocaleString()} 💰`;

  const fill = document.getElementById('pig-card-progress-fill');
  const nextTxt = document.getElementById('pig-card-next');
  if (nextStage) {
  const pct = Math.min(100, Math.max(4, ((selPig.weight - stage.minWeight) / (nextStage.minWeight - stage.minWeight)) * 100));
  fill.style.width = `${pct}%`;
  nextTxt.textContent = `อีก ${(nextStage.minWeight - selPig.weight).toFixed(0)} kg -> ${nextStage.name}`;
  } else {
  fill.style.width = '100%';
  nextTxt.textContent = '👑 ระดับสูงสุดแล้ว! กลมกลิ้งมหาจักรพรรดิ!';
  }
  } else {
  card.classList.add('hidden');
  }

  this._updateContextButton();
  }

  _renderShopContent() {
  const body = document.getElementById('shop-body');
  const coinsEl = document.getElementById('shop-coins-display');
  if (coinsEl) coinsEl.textContent = `${Math.floor(this.state.coins).toLocaleString()} 💰`;
  body.innerHTML = '';

  if (this.activeShopTab === 'pigs') {
  const activeCount = this.pigs.filter((p) => p.state !== 'boarding' && p.state !== 'onTruck').length;
  const maxPigs = this.getMaxPigs();
  const intro = document.createElement('div');
  intro.className = 'shop-banner';
  intro.innerHTML = `<span>🐷 หมูในคอกตอนนี้: <b>${activeCount} / ${maxPigs} ตัว</b></span><span>เลือกลายลูกหมูดินน้ำมันที่ชอบได้เลย!</span>`;
  body.appendChild(intro);

  const grid = document.createElement('div');
  grid.className = 'shop-grid';
  CPF.PIG_COATS.forEach((coat) => {
  const cost = this.pigs.length === 0 && this.state.coins < CPF.PIGLET_COST ? 0 : CPF.PIGLET_COST;
  const canBuy = activeCount < maxPigs && this.state.coins >= cost;
  const swatch = `#${coat.body.toString(16).padStart(6, '0')}`;
  const item = document.createElement('div');
  item.className = 'shop-item';
  item.innerHTML = `
  <div class="shop-item-head">
  <span class="coat-dot" style="background:${swatch}"></span>
  <div>
  <div class="shop-item-title">ลูกหมู${coat.name}</div>
  <div class="shop-item-sub">น้ำหนักเริ่มต้น 10 kg • ยิ่งกินยิ่งกลม!</div>
  </div>
  </div>
  <button class="clay-btn primary small" ${canBuy ? '' : 'disabled'}>
  ${activeCount >= maxPigs ? 'คอกเต็มแล้ว' : cost === 0 ? 'รับฟรี! 🎁' : `ซื้อ ${cost} 💰`}
  </button>
  `;
  item.querySelector('button').addEventListener('click', () => this.buyPiglet(coat.id));
  grid.appendChild(item);
  });
  body.appendChild(grid);
  } else if (this.activeShopTab === 'crops') {
  const grid = document.createElement('div');
  grid.className = 'shop-grid';
  CPF.CROPS.forEach((crop) => {
  const unlocked = this.state.unlockedCrops.includes(crop.id);
  const canBuy = !unlocked && this.state.coins >= crop.unlockCost;
  const item = document.createElement('div');
  item.className = `shop-item${unlocked ? ' owned' : ''}`;
  item.innerHTML = `
  <div class="shop-item-head">
  <span class="shop-emoji">${crop.emoji}</span>
  <div>
  <div class="shop-item-title">${crop.name} <span class="tag-pill">+${crop.weightGain} kg</span></div>
  <div class="shop-item-sub">${crop.description}</div>
  <div class="shop-item-meta">ค่าเมล็ด ${crop.seedCost}💰 • โตใน ${crop.growTime} วินาที</div>
  </div>
  </div>
  <button class="clay-btn ${unlocked ? 'soft' : 'primary'} small" ${unlocked || !canBuy ? 'disabled' : ''}>
  ${unlocked ? 'ปลดล็อกแล้ว ✓' : `ปลดล็อก ${crop.unlockCost.toLocaleString()} 💰`}
  </button>
  `;
  if (!unlocked) {
  item.querySelector('button').addEventListener('click', () => this.unlockCrop(crop.id));
  }
  grid.appendChild(item);
  });
  body.appendChild(grid);
  } else if (this.activeShopTab === 'upgrades') {
  const grid = document.createElement('div');
  grid.className = 'shop-grid';
  Object.keys(CPF.UPGRADES).forEach((key) => {
  const def = CPF.UPGRADES[key];
  const curLvl = this.state.upgrades[key];
  const curCfg = def.levels[curLvl - 1];
  const nextCfg = def.levels[curLvl];
  const isMax = !nextCfg;
  const canBuy = !isMax && this.state.coins >= nextCfg.cost;

  const item = document.createElement('div');
  item.className = `shop-item${isMax ? ' owned' : ''}`;
  item.innerHTML = `
  <div class="shop-item-head">
  <span class="shop-emoji">${def.emoji}</span>
  <div>
  <div class="shop-item-title">${def.name} <span class="tag-pill">Lv.${curLvl}/${def.levels.length}</span></div>
  <div class="shop-item-sub">ปัจจุบัน: ${curCfg.title}</div>
  ${nextCfg ? `<div class="shop-item-next">ถัดไป: ${nextCfg.title}</div>` : `<div class="shop-item-next">อัปเกรดสูงสุดแล้ว! ⭐</div>`}
  </div>
  </div>
  <button class="clay-btn ${isMax ? 'soft' : 'primary'} small" ${isMax || !canBuy ? 'disabled' : ''}>
  ${isMax ? 'เต็มระดับ ✓' : `อัปเกรด ${nextCfg.cost.toLocaleString()} 💰`}
  </button>
  `;
  if (!isMax) {
  item.querySelector('button').addEventListener('click', () => this.buyUpgrade(key));
  }
  grid.appendChild(item);
  });
  body.appendChild(grid);
  } else if (this.activeShopTab === 'hats') {
  const intro = document.createElement('div');
  intro.className = 'shop-banner';
  intro.innerHTML = `<span>🎩 ซื้อครั้งเดียวใส่ให้หมูได้ทุกตัว แถมช่วยเพิ่มราคาขายหมูด้วย!</span>`;
  body.appendChild(intro);

  const grid = document.createElement('div');
  grid.className = 'shop-grid';
  CPF.HATS.filter((h) => h.id !== 'none').forEach((hat) => {
  const owned = this.state.ownedHats.includes(hat.id);
  const canBuy = !owned && this.state.coins >= hat.cost;
  const item = document.createElement('div');
  item.className = `shop-item${owned ? ' owned' : ''}`;
  item.innerHTML = `
  <div class="shop-item-head">
  <span class="shop-emoji">${hat.emoji}</span>
  <div>
  <div class="shop-item-title">${hat.name}</div>
  <div class="shop-item-sub">${hat.description}</div>
  </div>
  </div>
  <button class="clay-btn ${owned ? 'accent' : 'primary'} small" ${!owned && !canBuy ? 'disabled' : ''}>
  ${owned ? 'ใส่ให้หมูทุกตัว 🐷' : `ซื้อ ${hat.cost.toLocaleString()} 💰`}
  </button>
  `;
  item.querySelector('button').addEventListener('click', () => {
  if (owned) {
  this.pigs.forEach((p) => {
  if (p.state !== 'boarding' && p.state !== 'onTruck') {
  this.equipHatOnPig(p.id, hat.id);
  }
  });
  this.showToast(`🎩 ใส่ "${hat.name}" ให้หมูทุกตัวในคอกแล้ว! น่ารักสุดๆ`, 'celebrate');
  } else {
  this.buyHat(hat.id);
  }
  });
  grid.appendChild(item);
  });
  body.appendChild(grid);
  }
  }

  _renderRosterContent() {
  const list = document.getElementById('roster-list');
  list.innerHTML = '';
  const activePigs = this.pigs.filter((p) => p.state !== 'boarding' && p.state !== 'onTruck');

  if (activePigs.length === 0) {
  list.innerHTML = `<div class="empty-msg">ยังไม่มีหมูในคอกเลย ไปซื้อลูกหมูตัวใหม่ในร้านค้ากันเถอะ! 🐷</div>`;
  return;
  }

  activePigs.forEach((pig) => {
  const stage = CPF.getStageForWeight(pig.weight);
  const price = CPF.getPigSellPrice(pig);
  const hat = CPF.HAT_BY_ID[pig.hatId] || CPF.HATS[0];

  const row = document.createElement('div');
  row.className = 'roster-card';
  row.innerHTML = `
  <div class="roster-info">
  <div class="roster-name">${hat.emoji} ${pig.name} ${pig.goldenAura ? '✨' : ''}</div>
  <div class="roster-meta">
  <span class="stage-pill" style="background:${stage.badgeColor};color:${stage.textColor}">${stage.name}</span>
  <span>⚖️ ${pig.weight.toFixed(1)} kg</span>
  <span>💰 ราคาขาย ${price.toLocaleString()}</span>
  </div>
  </div>
  <div class="roster-actions">
  <button class="clay-btn soft small btn-hat">🎩 เปลี่ยนหมวก</button>
  <button class="clay-btn accent small btn-feed">🥕 ป้อนผัก</button>
  <button class="clay-btn sell small btn-sell">🚚 ขาย ${price.toLocaleString()}💰</button>
  </div>
  `;
  row.querySelector('.btn-hat').addEventListener('click', () => {
  this.cyclePigHat(pig.id);
  this._renderRosterContent();
  });
  row.querySelector('.btn-feed').addEventListener('click', () => {
  this.selectedPigId = pig.id;
  this.closeAllModals();
  this.throwVeggie(null, pig.id);
  });
  row.querySelector('.btn-sell').addEventListener('click', () => {
  this.sellPig(pig.id);
  });
  list.appendChild(row);
  });
  }

  showToast(message, tone = 'info') {
  const host = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast toast-${tone}`;
  el.textContent = message;
  host.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
  el.classList.remove('show');
  setTimeout(() => el.remove(), 350);
  }, 3200);
  }

  // Save & Load
  _saveGame() {
  try {
  const data = {
  state: this.state,
  plots: this.plots.map((p) => ({
  cropId: p.cropId,
  progress: p.progress,
  watered: p.watered
  })),
  pigs: this.pigs
  .filter((p) => p.state !== 'boarding' && p.state !== 'onTruck')
  .map((p) => ({
  name: p.name,
  weight: p.weight,
  coatId: p.coatId,
  hatId: p.hatId,
  goldenAura: p.goldenAura,
  x: p.x,
  z: p.z
  }))
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (err) {
  // Ignore storage errors in restricted environments
  }
  }

  _tryLoadSave() {
  try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return false;
  const data = JSON.parse(raw);
  if (!data || !data.state) return false;

  this.state = Object.assign(this._createInitialState(), data.state);
  this.state.upgrades = Object.assign(this._createInitialState().upgrades, data.state.upgrades || {});
  this.state.stats = Object.assign(this._createInitialState().stats, data.state.stats || {});
  this._syncGardenUnlocks();

  if (Array.isArray(data.plots)) {
  data.plots.forEach((pd, i) => {
  if (this.plots[i] && pd.cropId) {
  this._setPlotCrop(this.plots[i], pd.cropId, pd.progress || 0, !!pd.watered);
  }
  });
  }
  if (Array.isArray(data.pigs) && data.pigs.length > 0) {
  data.pigs.forEach((p) => this.spawnPig(p));
  } else {
  this.spawnPig({ name: 'น้องหมูเด้ง', weight: 10, coatId: 'blush' });
  }
  return true;
  } catch (err) {
  return false;
  }
  }
  }

  function bootClayPigFarm() {
  if (!CPF.game) CPF.game = new ClayPigFarmGame();
  }
  if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", bootClayPigFarm);
  } else {
  bootClayPigFarm();
  }
  })(window);