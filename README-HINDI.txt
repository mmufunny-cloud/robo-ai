ROBO AI COMPLETE — Hindi Setup Guide

Is ZIP mein kya hai?
1) AI Chat: Hindi aur English mein sawaal-jawaab.
2) Voice: Browser support hone par microphone se sawaal aur jawab ko awaaz mein sunna.
3) Photo understanding: image select karke uske baare mein poochhna.
4) YouTube Creator: title, description, tags aur hashtags ke liye shortcut.
5) Facebook Creator: caption, description aur hashtags ke liye shortcut.

ZAROORI:
- Yeh project frontend + Node.js backend hai. Sirf GitHub Pages par backend nahi chalega.
- Isse chalane ke liye Node.js hosting/server aur AI API key chahiye.
- API key sirf hosting provider ke server-side Environment Variables/Secrets mein rakhein.
- .env, API key, password ya OTP ko GitHub par upload na karein.
- API istemal karne par usage charges ho sakte hain. API account/billing setup kisi parent/guardian ki madad se karein.
- Kisi bhi public repository mein private key na daalein.

SETUP (computer ya Node.js hosting par):
1) ZIP extract karein.
2) Terminal mein project folder kholein.
3) npm install chalayein.
4) Hosting dashboard mein Environment Variables add karein:
   OPENAI_API_KEY = aapki secret key
   OPENAI_MODEL = gpt-6-luna
   PORT = hosting ke hisaab se (aksar hosting khud set karti hai)
5) npm start chalayein.
6) Hosting se mila HTTPS website URL kholein.

LOCAL TEST:
1) Node.js install hona chahiye.
2) Project folder mein npm install.
3) .env.example ki copy bana kar .env naam dein.
4) .env mein OPENAI_API_KEY ko secret rakhein.
5) npm start.
6) Browser mein http://localhost:3000 kholein.

MOBILE:
Android Chrome mein hosted HTTPS URL kholkar menu > Add to Home screen kar sakte hain.

NOTE:
GitHub Pages static hosting hai; server.js us par execute nahi hoga. Backend ko alag Node.js hosting par deploy karna hoga. GitHub repo ko public karne se pehle check karein ki .env ya koi secret file na ho.
