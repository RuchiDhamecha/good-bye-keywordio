export const TENURE = '2 years & 3 months'

/**
 * Everything in src/assets is picked up automatically:
 *  - <firstname>.jpg   -> that person's card (e.g. jayesh.jpg)
 *  - any other .jpg/.png -> memory wall (filename becomes the caption)
 *  - any .mp4          -> video section (filename becomes the title)
 * Just drop new files in and reload.
 */
const files = import.meta.glob('./assets/*.{jpg,jpeg,png,webp,mp4}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const images: Record<string, string> = {}
const clips: Record<string, string> = {}
for (const [path, src] of Object.entries(files)) {
  const m = path.match(/\/([^/]+)\.(\w+)$/)
  if (!m) continue
  const name = m[1].toLowerCase()
  if (m[2].toLowerCase() === 'mp4') clips[name] = src
  else images[name] = src
}

const RESERVED = ['react', 'vite', 'keywordio-logo-white']
// files named after a person are used on that person's card, not the memory wall
const personKeys = new Set([
  'morten', 'jonas', 'ashish', 'anup', 'prashant', 'ritul', 'dhiraj', 'sarthak',
  'shubham', 'darshana', 'prathamesh', 'rahul', 'karan', 'vishal', 'jayesh', 'vidushi', 'shreya',
  'trupti', 'varun',
])

const pretty = (n: string) => n.replace(/\b\w/g, (c) => c.toUpperCase())

/** Memory wall order + nicer captions. Files not listed here are added at the end. */
const WALL: [string, string][] = [
  ['all team', 'The whole Keywordio family'],
  ['monthly all hands meeting', 'Monthly all-hands meeting'],
  ['team mask', 'Masks on, team assembled'],
  ['team halloween', 'Incognito mode: Office edition 🥷'],
  ['dev team desk mask', 'Dev team, desk edition'],
  ['deewali 2025', 'Diwali 2025'],
  ['deewali 2026', 'Diwali 2026'],
  ['holi 2026', 'Holi 2026'],
  ['quaterly party', 'Quarterly party, Priorities sorted🍾'],
  ['secreat santa', "Plot twist: I was the boss's Santa! 🎅"],
  ['girivan outing june 2026', 'Girivan outing, June 2026'],
  ['boating', 'Boating day'],
  ['bike trpsy', 'Bike trip'],
  ['bailamos fun', 'Bailamos fun'],
  ['wedding', 'Wedding vibes'],
  ['lights camera action', 'Lights, camera, action'],
  ['fruty supremacy', 'Fruity supremacy'],
  ['commando', 'Commando mode'],
  ['vishal & commando', 'Vishal & Commando'],
  ['vishal jayesh mask', 'Vishal & Jayesh: Even ghosts have deadlines! 💀'],
  ['jonas and me', 'Me and Jonas'],
  ['girls', '💃'],
  ['yari', 'Yaari'],
]
// used in the memes section (and prathamesh's card), so keep them off the plain memory wall / video list
const MEME_CLIP = 'prathamesh rahul not leaving any cahnce to tease me'
const LUNCH_CLIP = 'lunch table fun conversation (video has many people missing)'
const MEME_IMG ='cows running behind us'
const isWall = (k: string) => !RESERVED.includes(k) && !personKeys.has(k) && k !== MEME_IMG && k !== 'prathamesh funny' && k !== 'bye'
const ordered = WALL.filter(([k]) => images[k])
const rest = Object.keys(images).filter((k) => isWall(k) && !WALL.some(([w]) => w === k))
export const photos: { src: string; title: string }[] = [
  ...ordered.map(([k, t]) => ({ src: images[k], title: t })),
  ...rest.map((k) => ({ src: images[k], title: pretty(k) })),
]

const CLIP_TITLES: Record<string, string> = {
  'amy villa dance': 'Skills nobody hired us for!🥱',
  'game': 'Skills outside the job description',
  'game 2': 'Zero work relevance, 100% dedication 🎯',
  'deewali 2026': 'Diwali 2026',
}

/** Videos in the order they should appear. Anything not listed is added at the end. */
const CLIP_ORDER = ['deewali 2026', 'amy villa dance', 'game', 'game 2']
const clipKeys = [
  ...CLIP_ORDER.filter((k) => clips[k]),
  ...Object.keys(clips).filter((k) => !CLIP_ORDER.includes(k) && k !== MEME_CLIP && k !== LUNCH_CLIP),
]
export const videos: { title: string; src: string }[] = clipKeys.map((k) => ({
  title: CLIP_TITLES[k] ?? pretty(k),
  src: clips[k],
}))

export const byePhoto: string | undefined = images['bye']
export const heroPhoto: string | undefined = images['all team'] ?? images['team mask']
export const imageByKey = (k: string): string | undefined => images[k.toLowerCase()]
export const photoOf = (p: { name: string; photo?: string }): string | undefined => {
  const k = (p.photo ?? p.name).toLowerCase()
  return RESERVED.includes(k) ? undefined : images[k]
}

export type Person = {
  name: string
  photo?: string
  extra?: string
  role: string
  emoji: string
  color: string
  message: string
}

export const people: Person[] = [
  {
    name: 'Morten',
    role: 'Leadership',
    emoji: '🌟',
    color: '#6d5dfc',
    message:
"Thank you for making my first interaction with the company so welcoming. That conversation left a lasting impression, and I'm glad I got the opportunity to be part of this journey. Wishing you and the team continued success!"  },
  {
    name: 'Jonas',
    extra: 'jonas and me',
    role: 'Senior Managing Director',
    emoji: '🧭',
    color: '#00b3a4',
    message:
      "The weekly roadmap meetings taught me so much about new ideas and thinking big. And the Della Resort outing? Unforgettable. Thank you for all the ideas, guidance, and support. It's genuinely been a pleasure working with you.",
  },
  {
    name: 'Ashish',
    role: 'Manager',
    emoji: '🤝',
    color: '#ff7a59',
    message:
"The most supportive manager one could ask for. You always had my back, guided me patiently, and made growing here feel safe. I genuinely appreciate the trust you placed in me, the patience you showed, and the way you encouraged me to take on new challenges. Thank you for making this journey so comfortable and memorable. "  },
  {
    name: 'Anup',
    role: 'Interviewer who hired me',
    emoji: '🚪',
    color: '#f5a524',
    message:
"You were the one who gave me my start here. Thank you for seeing potential in me and giving me the opportunity to be a part of this journey. It's amazing how one interview can turn into so many memories, learnings and friendships. Best 'selection' ever!"  },
  {
    name: 'Prashant',
    role: 'Designer, and my interviewer',
    emoji: '🎨',
    color: '#e84a9b',
    message:
"You and Anup were the ones who interviewed me and gave me this opportunity. You taught me so much about design, but honestly, your knowledge goes way beyond that you seem to know a little bit about everything! What I appreciate most is how you never make anyone feel small for not knowing something. You're always willing to explain, guide and encourage. Truly one of the easiest people to approach whenever anyone needs advice. Thank you for everything!"  },
  {
    name: 'Ritul',
    role: 'Best Senior Ever',
    emoji: '⚛️',
    color: '#2bb3f3',
    message:
"Learnt so many new things in React from you, and the vibe was always just right! You made learning feel easy, never hesitated to help, and always had a way of explaining things. One of the best seniors to learn from. Best senior ever, no debate!"  },
  {
    name: 'Dhiraj',
    role: 'Chief of Laughter',
    emoji: '🎢',
    color: '#ff5d5d',
    message:
"You're honestly a different character altogether! Sometimes a nonstop podcast, sometimes complete silence. 😂 Full-on entertainment, and never a dull moment around you. Stay this entertaining but not unpredictable!"  },
  {
    name: 'Sarthak',
    role: 'Teammate',
    emoji: '✨',
    color: '#8a63ff',
    message:
'Always calm, composed and someone who brings a sense of ease to the workplace. It was genuinely nice sharing the workspace and all those everyday moments with you. Keep that wonderful energy going. Wishing you lots of success and happiness ahead!'  },
  {
    name: 'Shubham',
    role: 'Teammate',
    emoji: '🚀',
    color: '#19b36b',
    message:
      'A genuinely good-hearted teammate with a positive attitude. Thanks for the support and good vibes. Go conquer everything!',
  },
  {
    name: 'Darshana',
    role: 'Colleague turned real friend',
    emoji: '👯',
    color: '#ff8fb1',
    message:
"We started this journey around the same time, and I'm so glad it brought me a friend like you. From being new joinees figuring things out to creating countless memories together, we've come a long way! All the random conversations, laughter and fun made these 2 years so much more special. Work gave me a colleague, but I'm leaving with a friend."  },
  {
    name: 'Prathamesh',
    extra: 'prathamesh funny',
    role: 'Colleague turned real friend',
    emoji: '🤜',
    color: '#6c8cff',
    message:
"From joining around the same time to becoming partners in pulling each other's legs, we've had our fair share of fun! 😂 The random banter, endless teasing and laughter made even ordinary workdays memorable. So glad this workplace gave me a friend like you."  },
  {
    name: 'Rahul',
    role: 'Laughter Machine',
    emoji: '😂',
    color: '#ffb020',
    message:
"Your laugh could probably be heard across the entire office, and your favourite hobby was clearly pulling my leg! 😂 So many fun moments, silly jokes and laughter. Workdays won't be quite the same without your daily dose of entertainment!"  },
  {
    name: 'Karan',
    role: 'Master Storyteller',
    emoji: '📖',
    color: '#4f8cff',
    message:
"Your stories made even the simplest lunch breaks memorable. Always something new, funny or completely unexpected to share!  but what stands out even more is your soft-hearted nature. Never a dull lunch break and never a shortage of laughs. Stay just the way you are!"  },
  {
    name: 'Vishal',
    role: 'Mentor & Money Guru',
    emoji: '💰',
    color: '#12a594',
    message:
"Thank you for always sharing your experiences, giving honest advice and encouraging me to do better. I genuinely value all those little lessons, financial tips and conversations that helped me look at things differently. From money matters to life lessons, some learnings go well beyond the workplace, and these are definitely ones I'll carry forward. Really grateful for it all!"  },
  {
    name: 'Jayesh',
    role: 'The Great Prankster',
    emoji: '🤡',
    color: '#ff6b3d',
    message:
"Amazing sense of humour and undoubtedly the best pranks in the building! I had so much fun, even when I was the one falling for them. You always knew how to turn an ordinary day into a memorable one. Keep the mischief alive!"  },
  {
    name: 'Vidushi',
    role: 'Sunshine',
    emoji: '☀️',
    color: '#ffc43d',
    message:
      'Always smiling, always positive. You brighten up any room you walk into. Never lose that smile!',
  },
  {
    name: 'Shreya',
    role: 'Keeper of the Modak',
    emoji: '🥟',
    color: '#d46bff',
    message:
"Always smiling, always positive and carrying an energy that's contagious! You have this lovely way of making people around you feel good just by being yourself. Keep that smile, that positivity and that wonderful spirit alive. The world needs more people like you!"  },
  {
    name: 'Trupti',
    role: 'Teammate',
    emoji: '🌸',
    color: '#ff6fae',
    message:
"Always so warm, approachable and easy to talk to. I've genuinely enjoyed our conversations and the positive vibe you bring to the workplace. Wishing you lots of happiness and wonderful things ahead!"  },
  {
    name: 'Varun',
    role: 'Teammate',
    emoji: '😊',
    color: '#f2603a',
    message:
"Quiet, simple and always carrying a calm presence. It's been nice sharing the workplace with you. Wishing you lots of happiness, success and good things ahead!"  },
]

/** A small personal "one more thing I want to tell you" line per person. */
const TELL: Record<string, string> = {
  Morten: 'Thank you for building a place where people feel heard. I will always be grateful I got to be part of it.',
  Jonas: 'It was an honour to learn from you, even from a distance. Thank you for your time and your kindness. Wishing you all the best, always.',
  Ashish: 'I never said it enough: your trust in me gave me confidence I did not know I had. It meant more than you know.',
  Anup: 'That first interview still feels like yesterday. I hope you remember that you changed my life with one yes.',
  Prashant: 'I will miss our random chats and your calm answers to everything. You made me feel like my questions mattered.',
  Ritul: 'I always felt safe asking you anything. That small comfort made hard days so much lighter. Thank you.',
  Dhiraj: 'Please never turn the volume down. The world needs your energy, and I will miss it every single day.',
  Sarthak: 'Sorry again about the cow run! Thank you for being there, even when things went wrong. Heal fast and stay awesome.',
  Shubham: 'Your quiet support did not go unnoticed. I just wanted you to know I noticed, and I am thankful.',
  Darshana: 'Wherever life takes us, you are my person from this place. Call me, even if it is just to complain about Mondays.',
  Prathamesh: 'Sorry for the cows, and thank you for the laughs. You are officially my friend for life, injuries and all.',
  Rahul: 'Your teasing made my days lighter more than you know. Please keep teasing me, even from far away.',
  Karan: 'I want to hear your next story, so promise me you will tell it when we meet. Do not make me wait for it.',
  Vishal: 'Your words stayed with me. I just wanted to say I am listening, and I will try to make you proud.',
  Jayesh: 'I will never forgive you for all the pranks, and I will miss every single one. Please do not stop.',
  Vidushi: 'Your smile made the office feel warm. Thank you for being the little sunshine in our long days.',
  Shreya: 'Thank you for feeding us with so much love. It was never just the food, it was you.',
  Trupti: 'I wish we had talked more. You always made the room kinder, and I wanted you to know that.',
  Varun: 'I am glad I got to work with you. Thank you for being easy, helpful and kind every time.',
}
export const tellOf = (name: string): string | undefined => TELL[name]

export const dialogues = [
  { text: 'Laptop return kar dungi, par memories ka backup nahi hai. 💻', who: 'Me' },
  { text: 'Goodbyes are difficult, especially when the people were this amazing. 🥹', who: 'Me' },
  { text: 'It\'s funny how cubicles slowly become home, and then one day you just leave. 🏠', who: 'Me, at 7 PM' },
  { text: 'I will check the group chat every morning, even if only to see who got teased today. So please keep the WhatsApp group alive! 😄📱', who: 'Me, from far away' },
  { text: 'Whenever you hear the lunch table laughing, know that I am laughing with you. 🍱', who: 'Me' },
  { text:  'Work friends: the reason Mondays are bearable.',who: 'Fact'},
  { text: 'Thank you for letting me be silly, scared, wrong and learning, all in front of you. 💜', who: 'Me' },
]

export const quotes = [
  { q: 'I came here to work, but I\'m leaving with so much more, friendships, learning, funny moments, a lot of experiences, and of course, countless memories.', by: 'Me, 2 years 3 months later' },
  { q: 'Some people come into your life as blessings. Some come as lessons. My team was both.', by: 'Grateful heart' },
  { q: 'Don\'t cry because it\'s over, smile because it happened.', by: 'Dr. Seuss' },
  { q: 'Goodbye is not forever. It\'s just "see you at the next lunch table".', by: 'Optimistic me' },
  { q: 'Today is less about saying things and more about letting them go.', by: 'Me, on my last day' },
  { q: 'Work friends: the reason Mondays are bearable.', by: 'Facts' },
  { q: 'The best part of any job is the people you laughed with.', by: 'Office wisdom' },
]

export const goodbyeMemes: { top: string; bottom: string; emoji: string; video?: string; img?: string }[] = [
  {
    top: 'PRATHAMESH + RAHUL',
    bottom: 'Their favourite hobby: Bullying me 🫠',
    emoji: '😂',
    video: clips[MEME_CLIP],
  },
  {
    top: 'Tea break turned into a wildlife documentary',
    bottom:
      'Zindagi na milegi dobara... especially after this 💀🏃‍♀️',
    emoji: '🐄',
    img: images[MEME_IMG],
  },
  {
    top: 'THIS TABLE HAD SO MANY FUN CONVERSATIONS',
    bottom: 'ME LEAVING: *now there is extra space on the table* 🪑😂',
    emoji: '🍱',
    video: clips[LUNCH_CLIP],
  },
]
