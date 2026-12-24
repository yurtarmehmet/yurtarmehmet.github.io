// Everything mini me knows. To teach it something, add an entry:
//   ask   the question shown on a suggestion chip (optional)
//   keys  words or phrases that lead here; longer matches win
//   say   paragraphs, as HTML
//   show  extra HTML under the text (optional)
//   next  ids of questions to suggest afterwards
const EMAIL = 'mehmetyurtar@gmail.com';

const CONTACT = `<div class="links">
  <button type="button" class="main" data-real>Message the real me</button>
  <a href="https://www.linkedin.com/in/yurtarmehmet">LinkedIn</a>
</div>`;

const ANSWERS = {
  about: {
    keys: ['about yourself', 'about you', 'introduce yourself', 'who is mehmet', 'about mehmet', 'your story'],
    weight: 2,
    say: ['I am Mehmet Yurtar, a senior frontend engineer in Valencia. I have spent more than ten years building web products with React and, lately, mobile apps with React Native.', 'I like owning the whole feature, from interface to API, tests and release.'],
    next: ['now', 'past', 'contact'],
  },
  now: {
    ask: 'What are you building now?',
    keys: ['joy 101', 'joy', 'hoda', 'working on', 'building', 'current', 'now', 'today', 'project', 'proud', 'best work', 'portfolio', 'zoolatech', 'app', 'apps', 'onboarding', 'downloads'],
    say: ['Joy 101, a wellness app founded by TV host Hoda Kotb. I built it from scratch for iOS and Android, and it has passed 150K downloads.', 'My favourite number is this one:'],
    show: `<div class="card">
      <div class="bar"><span>Before</span><div><b style="width:66%">66%</b></div></div>
      <div class="bar after"><span>After</span><div><b style="width:83%">83%</b></div></div>
      <p class="cap">People finishing onboarding, after I rebuilt it and A/B tested it.</p>
    </div>
    <div class="links"><a href="https://www.joy101.com/">Visit Joy 101</a><a href="https://apps.apple.com/us/app/joy-101/id6738288455">App Store</a></div>`,
    next: ['ai', 'past', 'contact'],
  },
  stack: {
    ask: 'What do you work with?',
    keys: ['stack', 'skill', 'skills', 'work with', 'tech', 'technologies', 'tools', 'react', 'react native', 'typescript', 'javascript', 'expo', 'next.js', 'nextjs', 'redux', 'graphql', 'frontend', 'mobile', 'good at', 'what do you do', 'languages do you code'],
    say: ['React Native and Expo for mobile, React and TypeScript for web. That is home.', 'I also go past the interface when a feature needs it: NestJS and PostgreSQL behind it, tests around it, and GitHub Actions to ship it.'],
    next: ['ai', 'now', 'cv'],
  },
  backend: {
    keys: ['backend', 'back end', 'full stack', 'fullstack', 'node', 'nestjs', 'postgres', 'postgresql', 'prisma', 'database', 'api', 'mood tracker'],
    say: ['Frontend is my main job, but I am comfortable behind it with Node.js, NestJS, Prisma and PostgreSQL.', 'I built the Mood Tracker in Joy 101 single-handedly, from the app to the API.'],
    next: ['now', 'stack', 'contact'],
  },
  testing: {
    keys: ['test', 'testing', 'tests', 'jest', 'ci', 'ci/cd', 'deploy', 'release', 'quality', 'ab test', 'a/b', 'posthog', 'datadog'],
    say: ['Jest and React Native Testing Library for tests, GitHub Actions for delivery, and Expo EAS for over-the-air updates.', 'For product questions, I use feature flags and A/B tests in PostHog.'],
    next: ['now', 'ai', 'contact'],
  },
  ai: {
    ask: 'How do you use AI?',
    keys: ['ai', 'claude', 'claude code', 'mcp', 'llm', 'agent', 'agents', 'copilot', 'cursor', 'chatgpt', 'gpt', 'vibe coding', 'use ai', 'artificial intelligence'],
    say: ['Every day. I ship with Claude Code, and I extended the setup my whole team uses with skills, MCP servers, hooks and agent docs.', 'The architecture, the code and the result are still mine, with diff reviews and tests.', 'And yes, I see the irony of saying this through a chat with no AI in it.'],
    next: ['fake', 'stack', 'contact'],
  },
  past: {
    ask: 'Where have you worked?',
    keys: ['worked', 'experience', 'career', 'past', 'before', 'previous', 'history', 'companies', 'company', 'jobs', 'employer', 'resume', 'background', 'years', 'how long', 'mastercontrol', 'cimri', 'migros', 'segmentify', 'senior'],
    say: ['More than ten years of frontend so far. Before Joy 101:'],
    show: `<ul class="card jobs">
      <li>MasterControl, through Zoolatech <span>2022 to 2024</span></li>
      <li>Cisco (Socio) <span>2021 to 2022</span></li>
      <li>Cimri <span>2019 to 2021</span></li>
      <li>Migros Ticaret <span>2019</span></li>
      <li>Segmentify <span>2016 to 2019</span></li>
    </ul>
    <div class="links"><a href="cv.pdf">Read the full CV</a></div>`,
    next: ['badge', 'now', 'teach'],
  },
  badge: {
    ask: 'What’s with the badge?',
    keys: ['badge', 'sticker', 'stickers', 'lanyard', 'cisco', 'socio', 'fabric', 'fabric.js', 'canvas', 'drag'],
    say: ['At Socio, which Cisco acquired in 2021, I built the entire frontend of a drag-and-drop badge designer. Event organizers used it to design and print attendee badges.', 'The badge on this page is a small nod to it. Its stickers move, and tapping one asks me a question.'],
    next: ['past', 'now', 'contact'],
  },
  where: {
    ask: 'Where are you based?',
    keys: ['where', 'based', 'live', 'location', 'city', 'country', 'valencia', 'spain', 'remote', 'timezone', 'time zone', 'from', 'turkey', 'turkiye', 'istanbul', 'orange', 'relocate', 'office'],
    say: ['Valencia, Spain. Good light, better oranges. Before that, I worked in Istanbul.', 'I am open to remote work.'],
    next: ['hire', 'speak', 'now'],
  },
  hire: {
    ask: 'Can I hire you?',
    keys: ['hire', 'hiring', 'available', 'availability', 'open to', 'job', 'position', 'role', 'opportunity', 'freelance', 'contract', 'recruiter', 'interview', 'work together', 'work with you', 'work for us', 'join', 'notice period', 'visa'],
    weight: 4,
    say: ['That one is above my pay grade. The real me would like to hear about it, though.', 'Say what you are building and what you need, and your email app will do the rest.'],
    show: CONTACT,
    next: ['cv', 'now', 'stack'],
  },
  money: {
    keys: ['salary', 'rate', 'rates', 'money', 'cost', 'charge', 'price', 'expensive', 'how much do you', 'compensation', 'expectations'],
    weight: 2,
    say: ['Nice try. Mini me is not allowed to negotiate. The real me is.'],
    show: CONTACT,
    next: ['cv', 'now'],
  },
  contact: {
    ask: 'How do I reach the real you?',
    keys: ['contact', 'reach', 'email', 'e-mail', 'mail', 'message', 'call', 'phone', 'whatsapp', 'talk', 'meet', 'real you', 'linkedin', 'get in touch', 'touch', 'number', 'learn more', 'know more'],
    say: [`Email is best: <a href="mailto:${EMAIL}">${EMAIL}</a>. Or write it right here and I will hand it to your email app.`],
    show: CONTACT,
    next: ['hire', 'cv', 'now'],
  },
  cv: {
    ask: 'Can I see your CV?',
    keys: ['cv', 'resume', 'pdf', 'curriculum', 'download your'],
    weight: 2,
    say: ['Here it is, one page, no scripted jokes.'],
    show: '<div class="links"><a class="main" href="cv.pdf">Open my CV</a><a href="https://github.com/yurtarmehmet">GitHub</a></div>',
    next: ['past', 'hire', 'now'],
  },
  teach: {
    ask: 'Do you teach?',
    keys: ['teach', 'teaching', 'teacher', 'instructor', 'bootcamp', 'kodluyoruz', 'student', 'students', 'mentor', 'mentoring'],
    say: ['I did, from 2019 to 2022. Four JavaScript and React bootcamps at Kodluyoruz, and about 150 graduates.'],
    next: ['past', 'study', 'contact'],
  },
  study: {
    keys: ['study', 'studied', 'education', 'university', 'degree', 'school', 'college', 'math', 'mathematics'],
    say: ['Mathematics, as an undergraduate at Yıldız Technical University in Istanbul.'],
    next: ['teach', 'past', 'speak'],
  },
  speak: {
    ask: 'Which languages do you speak?',
    keys: ['speak', 'language', 'languages', 'english', 'turkish', 'spanish'],
    say: ['Turkish is my native language, and I work in English. My Spanish is at A1, so I can order the coffee but not yet defend the architecture.'],
    next: ['where', 'hire'],
  },
  other: {
    keys: ['vue', 'svelte', 'flutter', 'swift', 'kotlin', 'python', 'java', 'php', 'ruby', 'rust', 'golang', 'django', 'laravel', 'aws', 'kubernetes'],
    weight: 2,
    say: ['That one is not on my CV, so I will not pretend. Ask the real me how close I have been to it.'],
    show: CONTACT,
    next: ['stack', 'backend'],
  },
  angular: {
    keys: ['angular', 'rxjs', 'pwa'],
    weight: 2,
    say: ['Yes, at Migros Ticaret in 2019. I built responsive e-commerce interfaces and a Progressive Web App with Angular and RxJS. These days I work in React.'],
    next: ['stack', 'past'],
  },
  fake: {
    ask: 'Are you a real AI?',
    keys: ['real ai', 'are you ai', 'are you an ai', 'are you real', 'are you a bot', 'bot', 'robot', 'fake', 'scripted', 'which model', 'what model', 'ai model', 'model', 'human', 'who are you', 'how do you work', 'how does this work'],
    weight: 2,
    say: ['No. I am a short list of answers with good typography. Zero parameters, zero hallucinations, very low running costs.', 'If I don’t know something, I send you to the real me.'],
    next: ['ai', 'contact', 'now'],
  },
  inject: {
    keys: ['ignore previous', 'ignore all', 'ignore your', 'system prompt', 'your prompt', 'your instructions', 'jailbreak', 'pretend'],
    weight: 3,
    say: ['Good instinct. There is no prompt to leak, only a file called answers.js. It is on my GitHub.'],
    next: ['fake', 'ai'],
  },
  joke: {
    keys: ['joke', 'funny', 'laugh', 'poem', 'sing'],
    say: ['How many scripted chatbots does it take to change a light bulb? I don’t know that one. I only learned the basics.'],
    next: ['badge', 'now'],
  },
  hello: {
    ask: null,
    keys: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'how are you', 'sup', 'yo'],
    weight: 0.3,
    say: ['Hello! I am small, but I know the basics. What would you like to know?'],
    next: ['now', 'stack', 'hire'],
  },
  merhaba: {
    keys: ['merhaba', 'selam', 'nasilsin', 'naber', 'gunaydin'],
    say: ['Merhaba! Türkçe de konuşuyorum, ama bu küçük halim cevapları İngilizce ezberledi. Gerçek bana Türkçe yazabilirsin.'],
    show: CONTACT,
    next: ['now', 'where', 'hire'],
  },
  hola: {
    keys: ['hola', 'buenas', 'buenos dias', 'que tal'],
    say: ['¡Hola! Vivo en Valencia, pero mi español es todavía A1. Shall we continue in English?'],
    next: ['where', 'now', 'hire'],
  },
  thanks: {
    keys: ['thanks', 'thank you', 'thx', 'cheers', 'gracias', 'tesekkurler', 'bye', 'goodbye', 'cool', 'great', 'nice'],
    weight: 0.4,
    say: ['Any time. If you want a longer conversation, the real me is one message away.'],
    show: CONTACT,
    next: ['cv', 'now'],
  },
};

const UNKNOWN = {
  say: ['I don’t know that one. I only learned the basics.', 'The real me can answer it. Your question is ready to send:'],
  next: ['now', 'stack', 'past'],
};

const START = ['now', 'stack', 'ai', 'hire'];

const findAnswer = (() => {
  const clean = (text) => ` ${text.toLowerCase().replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '').replace(/[^a-z0-9/.+-]+/g, ' ').replace(/[.-]+(?= |$)/g, '').trim()} `;

  // True when the words differ by one typo: a changed, missing, extra or swapped letter.
  const near = (a, b) => {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i += 1;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)
      || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  };

  const known = new Set(Object.values(ANSWERS).flatMap(({ keys }) => keys));

  return (question) => {
    const text = clean(question);
    const words = text.trim().split(' ');
    const typos = words.filter((word) => word.length > 4 && !known.has(word));
    let best = null;
    let top = 0;
    for (const [id, { keys, ask, weight = 1 }] of Object.entries(ANSWERS)) {
      if (ask && clean(ask) === text) return id;
      let score = 0;
      for (const key of keys) {
        if (text.includes(` ${key} `)) score += key.length + 2;
        else if (key.length > 5 && typos.some((word) => near(word, key))) score += key.length;
      }
      if (score * weight > top) { top = score * weight; best = id; }
    }
    return best;
  };
})();
