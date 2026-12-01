// Generated at build time from the user's real production files in
// ~/workspace/your_files/ (scripts, corrected scene plans, bilingual SRT
// captions) by /tmp/gen-seed.ts. Do not hand-edit; regenerate instead.

export interface SeedLine { n: number; start: number; end: number; words: number; summary: string; text: string }
export interface SeedWindow { n: number; start: number; end: number; lineRef: string; kind: "existing" | "new"; clipIdx: number | null; desc: string }
export interface SeedCaption { start: number; end: number; ar: string; en: string }
export interface SeedProject {
  key: string; title: string; character: string; clipCount: number;
  voiceoverFile: string; voiceoverDuration: number; planSource: string;
  lines: SeedLine[]; windows: SeedWindow[]; captions: SeedCaption[];
  clipLabels: Record<number, string>;
}

export const SEED_PROJECTS: SeedProject[] = [
 {
  "key": "garlic",
  "title": "What Happens Inside Your Body When You Eat Raw Garlic Every Day?",
  "character": "Garry",
  "clipCount": 51,
  "voiceoverFile": "garry-garlic-full-voiceover-slow.mp3",
  "voiceoverDuration": 509.664,
  "planSource": "word-timing estimate from the script (montage skill method)",
  "lines": [
   {
    "n": 1,
    "start": 0,
    "end": 17.3,
    "words": 44,
    "summary": "If you eat garlic every day, something strange happens inside yo",
    "text": "If you eat garlic every day, something strange happens inside your body. But here's the catch — if you swallow it whole, you're wasting it. And if you cook it the wrong way, you destroy the one compound that does almost all the work."
   },
   {
    "n": 2,
    "start": 17.3,
    "end": 29.8,
    "words": 32,
    "summary": "Most people eat garlic completely wrong. In the next eight minut",
    "text": "Most people eat garlic completely wrong. In the next eight minutes, I'll show you what really happens, hour by hour, organ by organ — and the one 10-minute trick that changes everything."
   },
   {
    "n": 3,
    "start": 29.8,
    "end": 33.7,
    "words": 10,
    "summary": "Garlic doesn't actually contain allicin. Not until you crush it.",
    "text": "Garlic doesn't actually contain allicin. Not until you crush it."
   },
   {
    "n": 4,
    "start": 33.7,
    "end": 54.1,
    "words": 52,
    "summary": "Inside a whole clove, two things sit in separate rooms: a compou",
    "text": "Inside a whole clove, two things sit in separate rooms: a compound called alliin, and an enzyme called alliinase. The second you crush, chop, or chew garlic, the walls break, they meet, and in seconds they create allicin — the sulfur compound behind garlic's smell, its bite, and most of its effects."
   },
   {
    "n": 5,
    "start": 54.1,
    "end": 67,
    "words": 33,
    "summary": "But allicin is fragile. Heat kills the enzyme that makes it. So ",
    "text": "But allicin is fragile. Heat kills the enzyme that makes it. So if you throw whole garlic straight into a hot pan, you get the flavour, but you lose most of the allicin."
   },
   {
    "n": 6,
    "start": 67,
    "end": 85.9,
    "words": 48,
    "summary": "The fix is simple, and this is the most important 10 minutes in ",
    "text": "The fix is simple, and this is the most important 10 minutes in this video: crush the garlic first, then wait 10 minutes before you cook it or eat it. In those 10 minutes, the allicin forms and becomes much more stable. Then heat does far less damage."
   },
   {
    "n": 7,
    "start": 85.9,
    "end": 91.7,
    "words": 15,
    "summary": "That one habit is the difference between eating garlic, and actu",
    "text": "That one habit is the difference between eating garlic, and actually getting something from garlic."
   },
   {
    "n": 8,
    "start": 91.7,
    "end": 96.1,
    "words": 11,
    "summary": "So, you eat a clove of raw garlic. What happens first?",
    "text": "So, you eat a clove of raw garlic. What happens first?"
   },
   {
    "n": 9,
    "start": 96.1,
    "end": 110.2,
    "words": 36,
    "summary": "In your stomach, within minutes, allicin starts working as a nat",
    "text": "In your stomach, within minutes, allicin starts working as a natural antimicrobial. That sounds good, and it can be — it helps keep certain harmful bacteria in check. But it's also why raw garlic can burn."
   },
   {
    "n": 10,
    "start": 110.2,
    "end": 129.4,
    "words": 49,
    "summary": "If you eat it on an empty stomach, or you eat too much at once, ",
    "text": "If you eat it on an empty stomach, or you eat too much at once, that same power irritates your stomach lining. That's the heartburn, the nausea, the garlic burps people complain about. It's not a sign it's working better. It's a sign you took too much, too fast."
   },
   {
    "n": 11,
    "start": 129.4,
    "end": 146.6,
    "words": 44,
    "summary": "Down in your gut, garlic acts a little differently. It contains ",
    "text": "Down in your gut, garlic acts a little differently. It contains compounds that feed your good gut bacteria — the ones linked to digestion and immune health. Think of it less like a medicine, and more like fertiliser for the bacteria you actually want."
   },
   {
    "n": 12,
    "start": 146.6,
    "end": 163.1,
    "words": 42,
    "summary": "The key is dose. One to two small cloves a day, with food, is wh",
    "text": "The key is dose. One to two small cloves a day, with food, is where most people get the benefits without the burn. Five cloves on an empty stomach is not five times better. It's just five times more likely to hurt."
   },
   {
    "n": 13,
    "start": 163.1,
    "end": 165.8,
    "words": 7,
    "summary": "Now let's follow it into your blood.",
    "text": "Now let's follow it into your blood."
   },
   {
    "n": 14,
    "start": 165.8,
    "end": 183.5,
    "words": 45,
    "summary": "This is where the research on garlic is strongest. Garlic helps ",
    "text": "This is where the research on garlic is strongest. Garlic helps your blood vessels relax and widen, partly by supporting nitric oxide — the same molecule your body uses to keep blood flowing easily. Wider vessels means your heart doesn't have to push as hard."
   },
   {
    "n": 15,
    "start": 183.5,
    "end": 199.9,
    "words": 42,
    "summary": "In studies, people with high blood pressure who took garlic regu",
    "text": "In studies, people with high blood pressure who took garlic regularly often saw a small but real drop — a few points on their blood pressure reading. Not a miracle. Not a replacement for medicine. But enough that scientists keep studying it."
   },
   {
    "n": 16,
    "start": 199.9,
    "end": 216.8,
    "words": 43,
    "summary": "It also helps with cholesterol in a similar, modest way. Garlic ",
    "text": "It also helps with cholesterol in a similar, modest way. Garlic seems to slightly lower LDL, the so-called bad cholesterol, and total cholesterol, while leaving the good cholesterol mostly alone. Again, small effect, but real, and it adds up over months, not days."
   },
   {
    "n": 17,
    "start": 216.8,
    "end": 238.4,
    "words": 55,
    "summary": "And there's one more thing your blood does with garlic: it thins",
    "text": "And there's one more thing your blood does with garlic: it thins slightly. Allicin and related compounds make platelets — the tiny cells that form clots — a little less sticky. For most people, that's good for circulation. For some people, as we'll see at the end, that's exactly why they need to be careful."
   },
   {
    "n": 18,
    "start": 238.4,
    "end": 242.7,
    "words": 11,
    "summary": "Now, the claim everyone has heard: garlic boosts your immune sys",
    "text": "Now, the claim everyone has heard: garlic boosts your immune system."
   },
   {
    "n": 19,
    "start": 242.7,
    "end": 259.9,
    "words": 44,
    "summary": "Here's the honest version. Garlic doesn't make you invincible, a",
    "text": "Here's the honest version. Garlic doesn't make you invincible, and it doesn't cure a cold. What the research suggests is more subtle: people who eat garlic regularly tend to get fewer colds, and when they do get sick, they often recover a little faster."
   },
   {
    "n": 20,
    "start": 259.9,
    "end": 275.2,
    "words": 39,
    "summary": "Why? Because garlic supports the immune cells that act as first ",
    "text": "Why? Because garlic supports the immune cells that act as first responders — the ones that spot invaders early and call for backup. Allicin and other sulfur compounds seem to help those cells respond a bit faster and stronger."
   },
   {
    "n": 21,
    "start": 275.2,
    "end": 289.7,
    "words": 37,
    "summary": "It's not a shield. It's a slightly faster alarm system. And in w",
    "text": "It's not a shield. It's a slightly faster alarm system. And in winter, when you're exposed to viruses every day, a faster alarm can be the difference between fighting something off and spending a week in bed."
   },
   {
    "n": 22,
    "start": 289.7,
    "end": 292.9,
    "words": 8,
    "summary": "Two more systems garlic touches, and they're connected.",
    "text": "Two more systems garlic touches, and they're connected."
   },
   {
    "n": 23,
    "start": 292.9,
    "end": 313.2,
    "words": 52,
    "summary": "First, blood sugar. Garlic seems to help your body use insulin a",
    "text": "First, blood sugar. Garlic seems to help your body use insulin a little more efficiently, which can help keep blood sugar steadier after a meal. Again, we're talking about support, not treatment. If you have diabetes, garlic doesn't replace your medicine — but as a food, it points in the right direction."
   },
   {
    "n": 24,
    "start": 313.2,
    "end": 330.9,
    "words": 45,
    "summary": "Second, inflammation. Chronic, low-level inflammation is linked ",
    "text": "Second, inflammation. Chronic, low-level inflammation is linked to heart disease, joint pain, and faster ageing. Garlic's sulfur compounds have a mild anti-inflammatory effect. It's not as strong as medicine, but it's one reason garlic keeps showing up in studies about long-term heart and brain health."
   },
   {
    "n": 25,
    "start": 330.9,
    "end": 354.8,
    "words": 61,
    "summary": "This is the pattern with garlic: no single effect is huge. But i",
    "text": "This is the pattern with garlic: no single effect is huge. But it's doing a little bit in your stomach, a little bit in your blood, a little bit in your immune system — all at the same time, every day. That's why researchers call it interesting. Not because one effect is dramatic, but because so many small ones stack up."
   },
   {
    "n": 26,
    "start": 354.8,
    "end": 357.5,
    "words": 7,
    "summary": "So, how should you actually eat it?",
    "text": "So, how should you actually eat it?"
   },
   {
    "n": 27,
    "start": 357.5,
    "end": 368.9,
    "words": 29,
    "summary": "Raw gives you the most allicin. Cooked gives you the flavour and",
    "text": "Raw gives you the most allicin. Cooked gives you the flavour and is much gentler on your stomach. Here's how to get most of the benefit without the burn:"
   },
   {
    "n": 28,
    "start": 368.9,
    "end": 397.5,
    "words": 73,
    "summary": "One, crush it and wait 10 minutes. Always. Two, eat one to two c",
    "text": "One, crush it and wait 10 minutes. Always. Two, eat one to two cloves a day, with food — never on a totally empty stomach if you're sensitive. Three, if raw is too strong for you, swallow the crushed pieces with a spoonful of honey or yoghurt, or mix them into food after cooking. Four, you can let cooked garlic cool a little — allicin keeps working for a while after it forms."
   },
   {
    "n": 29,
    "start": 397.5,
    "end": 418.7,
    "words": 54,
    "summary": "And what about garlic supplements, garlic water, or black garlic",
    "text": "And what about garlic supplements, garlic water, or black garlic? They can work, but they're not the same as fresh garlic. Aged garlic extract is the most studied supplement form, and black garlic is gentler and sweeter, but it has less allicin. If you eat fresh garlic regularly, you already have the simplest version."
   },
   {
    "n": 30,
    "start": 418.7,
    "end": 421.5,
    "words": 7,
    "summary": "Now, the part most garlic videos skip.",
    "text": "Now, the part most garlic videos skip."
   },
   {
    "n": 31,
    "start": 421.5,
    "end": 429.3,
    "words": 20,
    "summary": "Garlic is a food, not a drug — but it can interact with medicine",
    "text": "Garlic is a food, not a drug — but it can interact with medicine precisely because it affects your blood."
   },
   {
    "n": 32,
    "start": 429.3,
    "end": 446.9,
    "words": 45,
    "summary": "If you take blood thinners, if you have surgery coming up, or if",
    "text": "If you take blood thinners, if you have surgery coming up, or if you have very low blood pressure, talk to your doctor before you start eating raw garlic every day. The blood-thinning effect we talked about is usually a good thing, until it isn't."
   },
   {
    "n": 33,
    "start": 446.9,
    "end": 455.6,
    "words": 22,
    "summary": "And if you get heartburn, stomach pain, or bad reactions every t",
    "text": "And if you get heartburn, stomach pain, or bad reactions every time you eat garlic, listen to that. More is not better."
   },
   {
    "n": 34,
    "start": 455.6,
    "end": 462.6,
    "words": 18,
    "summary": "One to two cloves is plenty. Your body doesn't need a heroic dos",
    "text": "One to two cloves is plenty. Your body doesn't need a heroic dose. It needs a consistent one."
   },
   {
    "n": 35,
    "start": 462.6,
    "end": 482.6,
    "words": 51,
    "summary": "So, here's the summary: crush it, wait 10 minutes, eat one to tw",
    "text": "So, here's the summary: crush it, wait 10 minutes, eat one to two cloves with food. Your stomach gets support, your blood flows a little easier, your immune system responds a little faster — and you're not expecting a miracle, you're just giving your body a small push, every single day."
   },
   {
    "n": 36,
    "start": 482.6,
    "end": 494.8,
    "words": 31,
    "summary": "If you found this useful, tell me in the comments: do you eat ga",
    "text": "If you found this useful, tell me in the comments: do you eat garlic raw, cooked, or not at all? And what food should I do next — ginger, or beetroot?"
   },
   {
    "n": 37,
    "start": 494.8,
    "end": 505,
    "words": 26,
    "summary": "This video is for general education only, and it's not medical a",
    "text": "This video is for general education only, and it's not medical advice. If you take medication or have a health condition, check with your doctor first."
   },
   {
    "n": 38,
    "start": 505,
    "end": 509.7,
    "words": 12,
    "summary": "I'm Inside The Body, and I'll see you in the next one.",
    "text": "I'm Inside The Body, and I'll see you in the next one."
   }
  ],
  "windows": [],
  "captions": [
   {
    "start": 0,
    "end": 30,
    "ar": "ما تبلعوش سليم.",
    "en": "Don't swallow it whole."
   },
   {
    "start": 30,
    "end": 90,
    "ar": "اسحق الثوم… واستنى 10 دقايق.",
    "en": "Crush it. Wait 10 minutes."
   },
   {
    "start": 90,
    "end": 180,
    "ar": "فص أو فصين، مع الأكل.",
    "en": "1–2 cloves, with food."
   },
   {
    "start": 180,
    "end": 270,
    "ar": "الأوعية بتوسع، والدم بيمشي أسهل.",
    "en": "Wider vessels. Easier flow."
   },
   {
    "start": 270,
    "end": 345,
    "ar": "إنذار أسرع، مش درع.",
    "en": "A faster alarm, not a shield."
   },
   {
    "start": 345,
    "end": 405,
    "ar": "سكر أثبت، والتهاب أقل.",
    "en": "Steadier sugar, less inflammation."
   },
   {
    "start": 405,
    "end": 465,
    "ar": "الني فيه أليسين أكتر، والمطبوخ أخف على المعدة.",
    "en": "Raw = most allicin. Cooked = gentler."
   },
   {
    "start": 465,
    "end": 500,
    "ar": "بتاخد أدوية سيولة؟ اسأل دكتورك الأول.",
    "en": "On blood thinners? Ask your doctor."
   },
   {
    "start": 500,
    "end": 509,
    "ar": "اسحق، استنى 10، وكُل مع الأكل.",
    "en": "Crush. Wait 10. Eat with food."
   }
  ],
  "clipLabels": {}
 },
 {
  "key": "ginger",
  "title": "What Happens Inside Your Body When You Eat Ginger Every Day?",
  "character": "Ginny",
  "clipCount": 53,
  "voiceoverFile": "ginny-ginger-full-voiceover-slow.mp3",
  "voiceoverDuration": 532.8,
  "planSource": "ginny-ginger-corrected-scene-plan.md",
  "lines": [
   {
    "n": 1,
    "start": 0,
    "end": 19,
    "words": 51,
    "summary": "Hook: something warm happens if you eat ginger every day",
    "text": "If you eat ginger every day, something warm happens inside your body. But here's the catch — if you only drink it once when you're already sick, you're missing most of it. And if you eat it the wrong way, you lose the one compound that does almost all the work."
   },
   {
    "n": 2,
    "start": 19,
    "end": 30,
    "words": 32,
    "summary": "Most people use ginger completely wrong; next eight minutes",
    "text": "Most people use ginger completely wrong. In the next eight minutes, I'll show you what really happens, hour by hour, organ by organ — and the one simple habit that changes everything."
   },
   {
    "n": 3,
    "start": 30,
    "end": 46,
    "words": 42,
    "summary": "Ginger doesn't contain gingerol in its strong form until cut/chewed",
    "text": "Ginger doesn't actually contain gingerol in its strongest form until you use it fresh. Inside a fresh piece of ginger root sits a compound called gingerol. It is the spicy, warming compound behind ginger's smell, its bite, and most of its effects."
   },
   {
    "n": 4,
    "start": 46,
    "end": 64,
    "words": 51,
    "summary": "Drying / cooking a long time turns gingerol into shogaol",
    "text": "When you dry ginger, or cook it for a long time, gingerol slowly changes into another compound called shogaol. Shogaol is even spicier, and it still helps, but it is not the same. Fresh ginger gives you the most gingerol. Dried ginger and ginger tea give you a different, warmer mix."
   },
   {
    "n": 5,
    "start": 64,
    "end": 85,
    "words": 58,
    "summary": "The fix: fresh, every day, in a small amount",
    "text": "The fix is simple, and this is the most important habit in this video: use fresh ginger, every day, in a small amount. A thumb-sized piece, about one to two grams, is enough. Grate it, slice it, or chew a small piece with food. In those first minutes, the gingerol starts working, and your body feels the warmth."
   },
   {
    "n": 6,
    "start": 85,
    "end": 92,
    "words": 19,
    "summary": "Once in a while vs actually getting something",
    "text": "That one habit is the difference between drinking ginger once in a while, and actually getting something from ginger."
   },
   {
    "n": 7,
    "start": 92,
    "end": 97,
    "words": 12,
    "summary": "So, you eat a small piece. What happens first?",
    "text": "So, you eat a small piece of fresh ginger. What happens first?"
   },
   {
    "n": 8,
    "start": 97,
    "end": 112,
    "words": 41,
    "summary": "Stomach, within minutes: empties a little faster",
    "text": "In your stomach, within minutes, ginger starts working as a natural helper for digestion. It helps your stomach empty a little faster, and it helps move food along smoothly. That is why ginger has been used for centuries after heavy meals."
   },
   {
    "n": 9,
    "start": 112,
    "end": 128,
    "words": 43,
    "summary": "Nausea: calms the signals between stomach and brain",
    "text": "It also helps with nausea. Ginger seems to calm the signals in your stomach and brain that make you feel sick. That is why so many people use it for motion sickness, morning sickness, and the nausea that comes after eating too much."
   },
   {
    "n": 10,
    "start": 128,
    "end": 146,
    "words": 52,
    "summary": "Too much at once turns warmth into heartburn",
    "text": "If you eat too much at once, that same warmth can turn into heartburn. A small piece with food is gentle. A large piece on an empty stomach can burn, just like garlic. It is not a sign it is working better. It is a sign you took too much, too fast."
   },
   {
    "n": 11,
    "start": 146,
    "end": 161,
    "words": 39,
    "summary": "Gut: good bacteria, less gas/bloating",
    "text": "Down in your gut, ginger acts a little differently. It contains compounds that help your good gut bacteria and calm gas and bloating. Think of it less like a medicine, and more like a warm-up for your digestive system."
   },
   {
    "n": 12,
    "start": 161,
    "end": 176,
    "words": 43,
    "summary": "Dose: one small thumb-sized piece a day, with food",
    "text": "The key is dose. One small thumb-sized piece a day, with food, is where most people get the benefits without the burn. Five large pieces on an empty stomach is not five times better. It is just five times more likely to hurt."
   },
   {
    "n": 13,
    "start": 176,
    "end": 179,
    "words": 7,
    "summary": "Now let's follow it into your blood",
    "text": "Now let's follow it into your blood."
   },
   {
    "n": 14,
    "start": 179,
    "end": 196,
    "words": 45,
    "summary": "Blood flows easier, vessels relax, hands/feet warmer",
    "text": "This is where the research on ginger is very interesting. Ginger helps your blood flow a little easier, partly by supporting circulation and relaxing blood vessels. Better flow means your heart does not have to push as hard, and your hands and feet feel warmer."
   },
   {
    "n": 15,
    "start": 196,
    "end": 213,
    "words": 47,
    "summary": "Cholesterol: a little less LDL",
    "text": "In studies, people who took ginger regularly often saw a small but real improvement in their cholesterol — a little less LDL, the so-called bad cholesterol, and a little less total cholesterol. Not a miracle. Not a replacement for medicine. But enough that scientists keep studying it."
   },
   {
    "n": 16,
    "start": 213,
    "end": 235,
    "words": 62,
    "summary": "Blood sugar steadier, insulin a little more efficient",
    "text": "It also helps with blood sugar in a similar, modest way. Ginger seems to help your body use insulin a little more efficiently, which can help keep blood sugar steadier after a meal. Again, we are talking about support, not treatment. If you have diabetes, ginger does not replace your medicine — but as a food, it points in the right direction."
   },
   {
    "n": 17,
    "start": 235,
    "end": 256,
    "words": 59,
    "summary": "Blood thins slightly, platelets less sticky",
    "text": "And there is one more thing your blood does with ginger: it thins slightly. Gingerol and related compounds make platelets — the tiny cells that form clots — a little less sticky. For most people, that is good for circulation. For some people, as we will see at the end, that is exactly why they need to be careful."
   },
   {
    "n": 18,
    "start": 256,
    "end": 261,
    "words": 11,
    "summary": "The claim: ginger boosts your immune system",
    "text": "Now, the claim everyone has heard: ginger boosts your immune system."
   },
   {
    "n": 19,
    "start": 261,
    "end": 278,
    "words": 47,
    "summary": "Honest version: not invincible, doesn't cure a cold",
    "text": "Here is the honest version. Ginger does not make you invincible, and it does not cure a cold. What the research suggests is more subtle: people who eat ginger regularly tend to get fewer colds, and when they do get sick, they often recover a little faster."
   },
   {
    "n": 20,
    "start": 278,
    "end": 298,
    "words": 55,
    "summary": "Immune first responders spot invaders early; warmth, sweat",
    "text": "Why? Because ginger supports the immune cells that act as first responders — the ones that spot invaders early and call for backup. Gingerol and other compounds seem to help those cells respond a bit faster and stronger, and the warmth helps you sweat a little, which can feel good when you have a cold."
   },
   {
    "n": 21,
    "start": 298,
    "end": 312,
    "words": 40,
    "summary": "Not a shield — a slightly faster alarm system; winter",
    "text": "It is not a shield. It is a slightly faster alarm system. And in winter, when you are exposed to viruses every day, a faster alarm can be the difference between fighting something off and spending a week in bed."
   },
   {
    "n": 22,
    "start": 312,
    "end": 316,
    "words": 9,
    "summary": "Two more systems, connected",
    "text": "Two more systems ginger touches, and they are connected."
   },
   {
    "n": 23,
    "start": 316,
    "end": 339,
    "words": 63,
    "summary": "Inflammation: sore joints/muscles, a little less pain",
    "text": "First, inflammation. Chronic, low-level inflammation is linked to heart disease, joint pain, and faster ageing. Ginger's compounds have a mild anti-inflammatory effect. In studies, people with sore joints and muscles who took ginger regularly often felt a little less pain and stiffness. It is not as strong as medicine, but it is one reason ginger keeps showing up in studies about long-term health."
   },
   {
    "n": 24,
    "start": 339,
    "end": 355,
    "words": 45,
    "summary": "Brain: protect brain cells, support memory",
    "text": "Second, your brain. Some research suggests ginger may help protect brain cells and support memory as we age, partly because of that same anti-inflammatory effect. The evidence is still early, and it is not a cure for anything. But it points in a hopeful direction."
   },
   {
    "n": 25,
    "start": 355,
    "end": 378,
    "words": 63,
    "summary": "The pattern: a little everywhere, all at once, stacking up",
    "text": "This is the pattern with ginger: no single effect is huge. But it is doing a little bit in your stomach, a little bit in your blood, a little bit in your immune system — all at the same time, every day. That is why researchers call it interesting. Not because one effect is dramatic, but because so many small ones stack up."
   },
   {
    "n": 26,
    "start": 378,
    "end": 381,
    "words": 7,
    "summary": "So, how should you actually eat it?",
    "text": "So, how should you actually eat it?"
   },
   {
    "n": 27,
    "start": 381,
    "end": 391,
    "words": 29,
    "summary": "Fresh = most gingerol; tea = warmth, gentler on stomach",
    "text": "Fresh gives you the most gingerol. Tea gives you warmth and is much gentler on your stomach. Here is how to get most of the benefit without the burn:"
   },
   {
    "n": 28,
    "start": 391,
    "end": 418,
    "words": 73,
    "summary": "Four steps: thumb piece a day, grate into food/tea, lemon+honey, powder half a teaspoon",
    "text": "One, use fresh ginger, a thumb-sized piece a day, with food. Two, grate it into tea, soup, or food, or chew a small slice after a meal. Three, if fresh is too strong for you, make ginger tea with hot water, a little lemon, and a spoonful of honey. Four, dried ginger powder works too, but use a smaller amount — about half a teaspoon — because it is more concentrated and spicier."
   },
   {
    "n": 29,
    "start": 418,
    "end": 436,
    "words": 50,
    "summary": "Supplements, candy, ginger ale: mostly sugar, little real ginger",
    "text": "And what about ginger supplements, ginger candy, or ginger ale? They can help, but they are not the same as fresh ginger. Most ginger candy and ginger ale have very little real ginger and a lot of sugar. If you eat fresh ginger regularly, you already have the simplest version."
   },
   {
    "n": 30,
    "start": 436,
    "end": 439,
    "words": 7,
    "summary": "The part most ginger videos skip",
    "text": "Now, the part most ginger videos skip."
   },
   {
    "n": 31,
    "start": 439,
    "end": 446,
    "words": 20,
    "summary": "Food, not a drug — but it can interact with medicine",
    "text": "Ginger is a food, not a drug — but it can interact with medicine precisely because it affects your blood."
   },
   {
    "n": 32,
    "start": 446,
    "end": 471,
    "words": 67,
    "summary": "Blood thinners, surgery, diabetes medicine, gallstones, pregnancy",
    "text": "If you take blood thinners, if you have surgery coming up, if you take diabetes medicine, or if you have gallstones, talk to your doctor before you start eating ginger every day. The blood-thinning effect we talked about is usually a good thing, until it is not. And if you are pregnant, small amounts of ginger are often used for nausea, but check with your doctor first."
   },
   {
    "n": 33,
    "start": 471,
    "end": 479,
    "words": 22,
    "summary": "Heartburn / stomach pain means listen to your body",
    "text": "And if you get heartburn, stomach pain, or bad reactions every time you eat ginger, listen to that. More is not better."
   },
   {
    "n": 34,
    "start": 479,
    "end": 485,
    "words": 18,
    "summary": "One small piece is plenty; consistent, not heroic",
    "text": "One small piece is plenty. Your body does not need a heroic dose. It needs a consistent one."
   },
   {
    "n": 35,
    "start": 485,
    "end": 506,
    "words": 58,
    "summary": "Summary: fresh, thumb-sized, with food or as tea; stomach, blood, immune",
    "text": "So, here is the summary: use fresh ginger, one thumb-sized piece a day, with food or as tea. Your stomach moves a little smoother, your blood flows a little easier, your immune system responds a little faster — and you are not expecting a miracle, you are just giving your body a small warm push, every single day."
   },
   {
    "n": 36,
    "start": 506,
    "end": 518,
    "words": 32,
    "summary": "Comments: fresh, tea, or not at all? Beetroot or avocado next?",
    "text": "If you found this useful, tell me in the comments: do you eat ginger fresh, as tea, or not at all? And what food should I do next — beetroot, or avocado?"
   },
   {
    "n": 37,
    "start": 518,
    "end": 528,
    "words": 27,
    "summary": "Disclaimer: general education only, not medical advice",
    "text": "This video is for general education only, and it is not medical advice. If you take medication or have a health condition, check with your doctor first."
   },
   {
    "n": 38,
    "start": 528,
    "end": 533,
    "words": 12,
    "summary": "Goodbye: \"I'm Inside The Body, and I'll see you in the next one\"",
    "text": "I'm Inside The Body, and I'll see you in the next one."
   }
  ],
  "windows": [
   {
    "n": 1,
    "start": 0,
    "end": 10,
    "lineRef": "line 1",
    "kind": "existing",
    "clipIdx": 1,
    "desc": "hook"
   },
   {
    "n": 2,
    "start": 10,
    "end": 20,
    "lineRef": "line 1",
    "kind": "new",
    "clipIdx": null,
    "desc": "Ginny arriving in the glowing body world with fresh ginger, golden sparkles"
   },
   {
    "n": 3,
    "start": 20,
    "end": 30,
    "lineRef": "line 2",
    "kind": "existing",
    "clipIdx": 2,
    "desc": "sick tea"
   },
   {
    "n": 4,
    "start": 30,
    "end": 40,
    "lineRef": "line 3",
    "kind": "existing",
    "clipIdx": 4,
    "desc": "gingerol molecules"
   },
   {
    "n": 5,
    "start": 40,
    "end": 50,
    "lineRef": "lines 3-4",
    "kind": "existing",
    "clipIdx": 3,
    "desc": "wrong way, overcooking — transition clip, line 4 starts mid-window"
   },
   {
    "n": 6,
    "start": 50,
    "end": 60,
    "lineRef": "line 4",
    "kind": "existing",
    "clipIdx": 5,
    "desc": "dry vs fresh split screen"
   },
   {
    "n": 7,
    "start": 60,
    "end": 70,
    "lineRef": "lines 4-5",
    "kind": "existing",
    "clipIdx": 6,
    "desc": "thumb piece grated into food — transition clip, line 5 starts at 1:04"
   },
   {
    "n": 8,
    "start": 70,
    "end": 80,
    "lineRef": "line 5",
    "kind": "existing",
    "clipIdx": 41,
    "desc": "market, fresh ginger — second angle for the daily habit"
   },
   {
    "n": 9,
    "start": 80,
    "end": 90,
    "lineRef": "lines 5-6",
    "kind": "new",
    "clipIdx": null,
    "desc": "Ginny grating ginger into a bowl, then into tea, daily calendar tick"
   },
   {
    "n": 10,
    "start": 90,
    "end": 100,
    "lineRef": "lines 6-8",
    "kind": "existing",
    "clipIdx": 38,
    "desc": "digestion tunnel — transition clip, Ginny sliding toward the stomach as line 7 lands"
   },
   {
    "n": 11,
    "start": 100,
    "end": 110,
    "lineRef": "line 8",
    "kind": "existing",
    "clipIdx": 7,
    "desc": "stomach emptying smoothly"
   },
   {
    "n": 12,
    "start": 110,
    "end": 120,
    "lineRef": "lines 8-9",
    "kind": "existing",
    "clipIdx": 8,
    "desc": "nausea calming"
   },
   {
    "n": 13,
    "start": 120,
    "end": 130,
    "lineRef": "lines 9-10",
    "kind": "new",
    "clipIdx": null,
    "desc": "three quick vignettes — a boat, a morning sun, a full plate — all calming (nausea, motion / morning sickness)"
   },
   {
    "n": 14,
    "start": 130,
    "end": 140,
    "lineRef": "line 10",
    "kind": "existing",
    "clipIdx": 9,
    "desc": "too much = heartburn"
   },
   {
    "n": 15,
    "start": 140,
    "end": 150,
    "lineRef": "lines 10-11",
    "kind": "existing",
    "clipIdx": 46,
    "desc": "one piece vs too much — transition clip into the gut"
   },
   {
    "n": 16,
    "start": 150,
    "end": 160,
    "lineRef": "line 11",
    "kind": "existing",
    "clipIdx": 10,
    "desc": "gut bacteria garden"
   },
   {
    "n": 17,
    "start": 160,
    "end": 170,
    "lineRef": "lines 11-12",
    "kind": "existing",
    "clipIdx": 11,
    "desc": "dose, one thumb-sized piece with food"
   },
   {
    "n": 18,
    "start": 170,
    "end": 180,
    "lineRef": "lines 12-14",
    "kind": "new",
    "clipIdx": null,
    "desc": "thumb-sized piece next to a plate with a tick mark, then Ginny hopping onto a red blood cell"
   },
   {
    "n": 19,
    "start": 180,
    "end": 190,
    "lineRef": "line 14",
    "kind": "existing",
    "clipIdx": 12,
    "desc": "blood surfing"
   },
   {
    "n": 20,
    "start": 190,
    "end": 200,
    "lineRef": "lines 14-15",
    "kind": "existing",
    "clipIdx": 44,
    "desc": "circulation race"
   },
   {
    "n": 21,
    "start": 200,
    "end": 210,
    "lineRef": "line 15",
    "kind": "existing",
    "clipIdx": 13,
    "desc": "cholesterol sweeping"
   },
   {
    "n": 22,
    "start": 210,
    "end": 220,
    "lineRef": "lines 15-16",
    "kind": "existing",
    "clipIdx": 14,
    "desc": "blood sugar steady line"
   },
   {
    "n": 23,
    "start": 220,
    "end": 230,
    "lineRef": "line 16",
    "kind": "new",
    "clipIdx": null,
    "desc": "steady sugar line after a meal, Ginny balancing on it calmly"
   },
   {
    "n": 24,
    "start": 230,
    "end": 240,
    "lineRef": "lines 16-17",
    "kind": "new",
    "clipIdx": null,
    "desc": "insulin working a little more efficiently, sugar curve staying flat after a meal"
   },
   {
    "n": 25,
    "start": 240,
    "end": 250,
    "lineRef": "line 17",
    "kind": "existing",
    "clipIdx": 15,
    "desc": "platelets less sticky"
   },
   {
    "n": 26,
    "start": 250,
    "end": 260,
    "lineRef": "lines 17-18",
    "kind": "new",
    "clipIdx": null,
    "desc": "platelets gliding apart smoothly instead of clumping, gentle flow"
   },
   {
    "n": 27,
    "start": 260,
    "end": 270,
    "lineRef": "lines 18-19",
    "kind": "existing",
    "clipIdx": 16,
    "desc": "cold virus running away — transition clip, the claim lands mid-window"
   },
   {
    "n": 28,
    "start": 270,
    "end": 280,
    "lineRef": "line 19",
    "kind": "new",
    "clipIdx": null,
    "desc": "Ginny with a small cold cloud, not a superhero cape; fewer colds, faster recovery"
   },
   {
    "n": 29,
    "start": 280,
    "end": 290,
    "lineRef": "line 20",
    "kind": "existing",
    "clipIdx": 17,
    "desc": "immune first responders"
   },
   {
    "n": 30,
    "start": 290,
    "end": 300,
    "lineRef": "line 20",
    "kind": "existing",
    "clipIdx": 40,
    "desc": "immune training"
   },
   {
    "n": 31,
    "start": 300,
    "end": 310,
    "lineRef": "line 21",
    "kind": "existing",
    "clipIdx": 18,
    "desc": "winter alarm bell"
   },
   {
    "n": 32,
    "start": 310,
    "end": 320,
    "lineRef": "lines 21-23",
    "kind": "existing",
    "clipIdx": 19,
    "desc": "joints, inflammation calming — transition clip, line 23 starts mid-window"
   },
   {
    "n": 33,
    "start": 320,
    "end": 330,
    "lineRef": "line 23",
    "kind": "new",
    "clipIdx": null,
    "desc": "a stiff joint loosening, golden calm washing over it"
   },
   {
    "n": 34,
    "start": 330,
    "end": 340,
    "lineRef": "line 23",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 19 again (joints) — return to the main angle after the second angle"
   },
   {
    "n": 35,
    "start": 340,
    "end": 350,
    "lineRef": "line 24",
    "kind": "existing",
    "clipIdx": 20,
    "desc": "brain"
   },
   {
    "n": 36,
    "start": 350,
    "end": 360,
    "lineRef": "lines 24-25",
    "kind": "existing",
    "clipIdx": 21,
    "desc": "small effects stacking up"
   },
   {
    "n": 37,
    "start": 360,
    "end": 370,
    "lineRef": "line 25",
    "kind": "new",
    "clipIdx": null,
    "desc": "three small glowing piles (stomach, blood, immune) stacking into one tower"
   },
   {
    "n": 38,
    "start": 370,
    "end": 380,
    "lineRef": "line 25",
    "kind": "new",
    "clipIdx": null,
    "desc": "the same tower glowing brighter, small daily push adding up"
   },
   {
    "n": 39,
    "start": 380,
    "end": 390,
    "lineRef": "lines 26-27",
    "kind": "existing",
    "clipIdx": 22,
    "desc": "fresh ginger and ginger tea"
   },
   {
    "n": 40,
    "start": 390,
    "end": 400,
    "lineRef": "lines 27-28",
    "kind": "existing",
    "clipIdx": 23,
    "desc": "how to eat it: grate into soup, chew a slice"
   },
   {
    "n": 41,
    "start": 400,
    "end": 410,
    "lineRef": "line 28",
    "kind": "new",
    "clipIdx": null,
    "desc": "steps 3-4 — lemon and honey swirling into tea; a small spoon of powder, \"half a teaspoon\" glow"
   },
   {
    "n": 42,
    "start": 410,
    "end": 420,
    "lineRef": "line 28",
    "kind": "existing",
    "clipIdx": 37,
    "desc": "morning ginger tea"
   },
   {
    "n": 43,
    "start": 420,
    "end": 430,
    "lineRef": "line 29",
    "kind": "existing",
    "clipIdx": 24,
    "desc": "candy / ale vs fresh ginger"
   },
   {
    "n": 44,
    "start": 430,
    "end": 440,
    "lineRef": "lines 29-31",
    "kind": "new",
    "clipIdx": null,
    "desc": "fresh ginger regularly, the simplest version, check mark — then Ginny lifting a curtain on the warning"
   },
   {
    "n": 45,
    "start": 440,
    "end": 450,
    "lineRef": "line 31",
    "kind": "existing",
    "clipIdx": 25,
    "desc": "warning sign / food, not a drug"
   },
   {
    "n": 46,
    "start": 450,
    "end": 460,
    "lineRef": "line 32",
    "kind": "existing",
    "clipIdx": 26,
    "desc": "doctor / blood thinners"
   },
   {
    "n": 47,
    "start": 460,
    "end": 470,
    "lineRef": "line 32",
    "kind": "existing",
    "clipIdx": 27,
    "desc": "checklist: surgery / diabetes / gallstones"
   },
   {
    "n": 48,
    "start": 470,
    "end": 480,
    "lineRef": "lines 32-33",
    "kind": "existing",
    "clipIdx": 28,
    "desc": "listen to your stomach"
   },
   {
    "n": 49,
    "start": 480,
    "end": 490,
    "lineRef": "lines 33-34",
    "kind": "existing",
    "clipIdx": 29,
    "desc": "daily calendar, consistent dose"
   },
   {
    "n": 50,
    "start": 490,
    "end": 500,
    "lineRef": "line 35",
    "kind": "existing",
    "clipIdx": 31,
    "desc": "summary: stomach smoother"
   },
   {
    "n": 51,
    "start": 500,
    "end": 510,
    "lineRef": "line 35",
    "kind": "existing",
    "clipIdx": 32,
    "desc": "summary: heart calm — cut in clip 33 (summary: immune faster) at ~8:26 for the immune part of the summary"
   },
   {
    "n": 52,
    "start": 510,
    "end": 520,
    "lineRef": "line 36",
    "kind": "existing",
    "clipIdx": 50,
    "desc": "comments question, final53s version"
   },
   {
    "n": 53,
    "start": 520,
    "end": 533,
    "lineRef": "lines 37-38",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 36 (disclaimer) for 8:40-8:48, then EXISTING clip 53 (final goodbye) held ~3 seconds to reach 8:53 and fade"
   }
  ],
  "captions": [
   {
    "start": 0,
    "end": 30,
    "ar": "ما تشربهوش مرة وخلاص لما تتعب.",
    "en": "Don't drink it once when you're already sick."
   },
   {
    "start": 30,
    "end": 92,
    "ar": "الطازة فيه جينجيرول أكتر.",
    "en": "Fresh gives you the most gingerol."
   },
   {
    "start": 92,
    "end": 176,
    "ar": "حتة قد عقلة الصباع، مع الأكل.",
    "en": "A thumb-sized piece, with food."
   },
   {
    "start": 176,
    "end": 256,
    "ar": "الدم بيمشي أسهل، وإيدك ورجلك بيدفوا.",
    "en": "Easier flow, warmer hands and feet."
   },
   {
    "start": 256,
    "end": 312,
    "ar": "إنذار أسرع، مش درع.",
    "en": "A faster alarm, not a shield."
   },
   {
    "start": 312,
    "end": 378,
    "ar": "التهاب أقل، ومفاصل أخف.",
    "en": "Less inflammation, lighter joints."
   },
   {
    "start": 378,
    "end": 436,
    "ar": "طازة أو شاي بالليمون والعسل.",
    "en": "Fresh, or tea with lemon and honey."
   },
   {
    "start": 436,
    "end": 485,
    "ar": "بتاخد أدوية سيولة؟ اسأل دكتورك الأول.",
    "en": "On blood thinners? Ask your doctor."
   },
   {
    "start": 485,
    "end": 533,
    "ar": "طازة، حتة صغيرة، كل يوم.",
    "en": "Fresh, one small piece, every day."
   }
  ],
  "clipLabels": {
   "1": "hook",
   "2": "sick tea",
   "3": "wrong way, overcooking",
   "4": "gingerol molecules",
   "5": "dry vs fresh split screen",
   "6": "thumb piece grated into food",
   "7": "stomach emptying smoothly",
   "8": "nausea calming",
   "9": "too much = heartburn",
   "10": "gut bacteria garden",
   "11": "dose, one thumb-sized piece with food",
   "12": "blood surfing",
   "13": "cholesterol sweeping",
   "14": "blood sugar steady line",
   "15": "platelets less sticky",
   "16": "cold virus running away",
   "17": "immune first responders",
   "18": "winter alarm bell",
   "19": "joints, inflammation calming",
   "20": "brain",
   "21": "small effects stacking up",
   "22": "fresh ginger and ginger tea",
   "23": "how to eat it: grate into soup, chew a slice",
   "24": "candy / ale vs fresh ginger",
   "25": "warning sign / food, not a drug",
   "26": "doctor / blood thinners",
   "27": "checklist: surgery / diabetes / gallstones",
   "28": "listen to your stomach",
   "29": "daily calendar, consistent dose",
   "30": "summary: three steps",
   "31": "summary: stomach smoother",
   "32": "summary: heart calm",
   "33": "summary: immune faster",
   "34": "comments, minute-6 version",
   "35": "next food, minute-6 version",
   "36": "disclaimer",
   "37": "morning ginger tea",
   "38": "digestion tunnel",
   "39": "vessel cleaning",
   "40": "immune training",
   "41": "market, fresh ginger",
   "42": "goodbye in the body",
   "43": "garden",
   "44": "circulation race",
   "45": "immune shield",
   "46": "one piece vs too much",
   "48": "see you next one",
   "49": "final summary",
   "50": "comments question, final53s version",
   "51": "next food, final53s version",
   "52": "subscribe",
   "53": "final goodbye"
  }
 },
 {
  "key": "strawberry",
  "title": "What Happens Inside Your Body When You Eat Strawberries Every Day?",
  "character": "Strawby",
  "clipCount": 52,
  "voiceoverFile": "strawby-strawberry-full-voiceover.mp3",
  "voiceoverDuration": 518.736,
  "planSource": "strawby-strawberry-corrected-scene-plan.md",
  "lines": [
   {
    "n": 1,
    "start": 0,
    "end": 18,
    "words": 49,
    "summary": "Hook: something sweet happens — but sugar and cream hide most of it",
    "text": "If you eat strawberries every day, something sweet happens inside your body. But here's the catch — if you only eat them covered in sugar and cream, you're missing most of it. And if you eat them the wrong way, you lose the one thing that makes them special."
   },
   {
    "n": 2,
    "start": 18,
    "end": 29,
    "words": 32,
    "summary": "Most people eat strawberries completely wrong; next eight minutes",
    "text": "Most people eat strawberries completely wrong. In the next eight minutes, I'll show you what really happens, hour by hour, organ by organ — and the one simple habit that changes everything."
   },
   {
    "n": 3,
    "start": 29,
    "end": 46,
    "words": 45,
    "summary": "Not a berry; red colour comes from anthocyanins",
    "text": "A strawberry is not actually a berry. It is a red, juicy fruit covered in tiny seeds, and its red colour comes from compounds called anthocyanins. Anthocyanins are the antioxidants behind the red colour, and most of the effects we are about to talk about."
   },
   {
    "n": 4,
    "start": 46,
    "end": 62,
    "words": 45,
    "summary": "Rich in vitamin C; more than an orange; collagen and immune cells",
    "text": "Strawberries are also one of the richest fruits in vitamin C. Just a small bowl gives you more vitamin C than an orange. Vitamin C helps your body make collagen, the protein that keeps your skin firm, and it helps your immune cells work properly."
   },
   {
    "n": 5,
    "start": 62,
    "end": 84,
    "words": 62,
    "summary": "The fix: fresh, every day, one small bowl, about 8 strawberries",
    "text": "The fix is simple, and this is the most important habit in this video: eat fresh strawberries, every day, in a small bowl. About eight medium strawberries, around 150 grams, is enough. Eat them fresh, with breakfast or as a snack, not covered in sugar. In those first minutes, the vitamin C and anthocyanins start working, and your body feels the freshness."
   },
   {
    "n": 6,
    "start": 84,
    "end": 92,
    "words": 22,
    "summary": "Daily habit vs once in a while as a dessert",
    "text": "That one habit is the difference between eating strawberries once in a while as a dessert, and actually getting something from strawberries."
   },
   {
    "n": 7,
    "start": 92,
    "end": 96,
    "words": 12,
    "summary": "So, you eat a small bowl. What happens first?",
    "text": "So, you eat a small bowl of fresh strawberries. What happens first?"
   },
   {
    "n": 8,
    "start": 96,
    "end": 112,
    "words": 44,
    "summary": "Stomach: fibre, food moves smoothly, feeds good gut bacteria",
    "text": "In your stomach, within minutes, strawberries start working as a gentle helper for digestion. They contain fibre, which helps food move along smoothly, and they help feed your good gut bacteria. That is why strawberries feel light and fresh after a meal, not heavy."
   },
   {
    "n": 9,
    "start": 112,
    "end": 134,
    "words": 59,
    "summary": "Blood sugar: low glycemic index, steadier, insulin a little more efficient",
    "text": "They also help with blood sugar in a surprising way. Even though strawberries taste sweet, they have a low glycemic index, which means they raise your blood sugar slowly, not in a spike. The fibre and the anthocyanins seem to help your body use insulin a little more efficiently, which can help keep blood sugar steadier after a meal."
   },
   {
    "n": 10,
    "start": 134,
    "end": 153,
    "words": 54,
    "summary": "Sugar and cream wipe out that benefit",
    "text": "If you eat them with a lot of sugar and cream, that same benefit disappears. A bowl of fresh strawberries is gentle. A bowl of strawberries drowned in sugar is just sugar with a strawberry flavour. It is not a sign it is working better. It is a sign you added too much sugar."
   },
   {
    "n": 11,
    "start": 153,
    "end": 169,
    "words": 44,
    "summary": "Gut: fibre and polyphenols feed the good bacteria",
    "text": "Down in your gut, strawberries act a little differently. Their fibre and polyphenols help your good gut bacteria grow, the ones linked to digestion and immune health. Think of it less like a medicine, and more like food for the bacteria you actually want."
   },
   {
    "n": 12,
    "start": 169,
    "end": 182,
    "words": 37,
    "summary": "Dose: one small bowl a day, fresh",
    "text": "The key is dose. One small bowl a day, fresh, is where most people get the benefits without any trouble. A huge bowl with sugar on an empty stomach is not better. It is just more sugar."
   },
   {
    "n": 13,
    "start": 182,
    "end": 185,
    "words": 7,
    "summary": "Now let's follow it into your blood",
    "text": "Now let's follow it into your blood."
   },
   {
    "n": 14,
    "start": 185,
    "end": 203,
    "words": 51,
    "summary": "Blood vessels work a little better, relax, heart pushes less hard",
    "text": "This is where the research on strawberries is very interesting. Strawberries help your blood vessels work a little better, partly because anthocyanins support the lining of your blood vessels and help them relax. Better vessels mean your heart does not have to push as hard, and blood flows a little easier."
   },
   {
    "n": 15,
    "start": 203,
    "end": 220,
    "words": 47,
    "summary": "Cholesterol: a little less LDL and total cholesterol",
    "text": "In studies, people who ate strawberries regularly often saw a small but real improvement in their cholesterol — a little less LDL, the so-called bad cholesterol, and a little less total cholesterol. Not a miracle. Not a replacement for medicine. But enough that scientists keep studying it."
   },
   {
    "n": 16,
    "start": 220,
    "end": 242,
    "words": 59,
    "summary": "Blood pressure: potassium + anthocyanins, a little steadier",
    "text": "It also helps with blood pressure in a similar, modest way. The potassium in strawberries, together with the anthocyanins, seems to help keep blood pressure a little steadier. Again, we are talking about support, not treatment. If you have high blood pressure, strawberries do not replace your medicine — but as a food, they point in the right direction."
   },
   {
    "n": 17,
    "start": 242,
    "end": 257,
    "words": 44,
    "summary": "Antioxidants protect blood cells from daily damage",
    "text": "And there is one more thing your blood does with strawberries: the antioxidants help protect your blood cells from damage. Anthocyanins and vitamin C help fight the tiny damage that happens every day inside your body, the kind linked to ageing and heart disease."
   },
   {
    "n": 18,
    "start": 257,
    "end": 262,
    "words": 12,
    "summary": "The claim: strawberries are good for your skin",
    "text": "Now, the claim everyone has heard: strawberries are good for your skin."
   },
   {
    "n": 19,
    "start": 262,
    "end": 281,
    "words": 54,
    "summary": "Honest version: no overnight miracle; vitamin C makes collagen",
    "text": "Here is the honest version. Strawberries do not make your skin perfect overnight, and they do not erase wrinkles. What the research suggests is more subtle: vitamin C helps your body make collagen, and collagen keeps your skin firm and elastic. The antioxidants also help protect your skin from sun damage, from the inside."
   },
   {
    "n": 20,
    "start": 281,
    "end": 295,
    "words": 38,
    "summary": "Skin needs vitamin C to build collagen and heal",
    "text": "Why? Because your skin needs vitamin C to build collagen, and without enough of it, your skin gets weaker and slower to heal. Eating strawberries regularly gives your skin a steady supply of the building blocks it needs."
   },
   {
    "n": 21,
    "start": 295,
    "end": 307,
    "words": 33,
    "summary": "Not a face cream — a slow, daily supply of vitamin C",
    "text": "It is not a face cream. It is a slow, daily supply of vitamin C. And over months, that steady supply can make a real difference to how your skin looks and feels."
   },
   {
    "n": 22,
    "start": 307,
    "end": 310,
    "words": 9,
    "summary": "Two more systems, connected",
    "text": "Two more systems strawberries touch, and they are connected."
   },
   {
    "n": 23,
    "start": 310,
    "end": 327,
    "words": 48,
    "summary": "Immune first responders spot invaders early, fewer colds",
    "text": "First, your immune system. Vitamin C supports the immune cells that act as first responders — the ones that spot invaders early and call for backup. People who eat strawberries regularly tend to get fewer colds, and when they do get sick, they often recover a little faster."
   },
   {
    "n": 24,
    "start": 327,
    "end": 346,
    "words": 51,
    "summary": "Brain: anthocyanins may protect brain cells and memory",
    "text": "Second, your brain. Some research suggests the anthocyanins in strawberries may help protect brain cells and support memory as we age. The evidence is still early, and it is not a cure for anything. But in studies, people who ate berries regularly often kept their memory a little sharper for longer."
   },
   {
    "n": 25,
    "start": 346,
    "end": 369,
    "words": 64,
    "summary": "The pattern: a little everywhere, all at once, stacking up",
    "text": "This is the pattern with strawberries: no single effect is huge. But it is doing a little bit in your stomach, a little bit in your blood, a little bit in your skin and brain — all at the same time, every day. That is why researchers call it interesting. Not because one effect is dramatic, but because so many small ones stack up."
   },
   {
    "n": 26,
    "start": 369,
    "end": 372,
    "words": 7,
    "summary": "So, how should you actually eat them?",
    "text": "So, how should you actually eat them?"
   },
   {
    "n": 27,
    "start": 372,
    "end": 383,
    "words": 31,
    "summary": "Fresh most vitamin C; frozen almost as much, perfect for smoothies",
    "text": "Fresh gives you the most vitamin C. Frozen gives you almost as much, and it is perfect for smoothies. Here is how to get most of the benefit without the sugar:"
   },
   {
    "n": 28,
    "start": 383,
    "end": 408,
    "words": 69,
    "summary": "Four steps: small bowl a day, wash and eat whole not juice, yoghurt/honey not sugar, frozen with no added sugar",
    "text": "One, eat a small bowl of fresh strawberries a day, about eight medium ones, with breakfast or as a snack. Two, wash them well, and eat them whole, not as juice — juice loses the fibre. Three, if you want them sweeter, add a little yoghurt or a few drops of honey, not a pile of sugar. Four, frozen strawberries work too, just check there is no added sugar."
   },
   {
    "n": 29,
    "start": 408,
    "end": 425,
    "words": 48,
    "summary": "Jam, milk, candy: mostly sugar, very little real strawberry",
    "text": "And what about strawberry jam, strawberry milk, or strawberry candy? They can taste nice, but they are not the same as fresh strawberries. Most of them have very little real strawberry and a lot of sugar. If you eat fresh strawberries regularly, you already have the simplest version."
   },
   {
    "n": 30,
    "start": 425,
    "end": 427,
    "words": 7,
    "summary": "The part most strawberry videos skip",
    "text": "Now, the part most strawberry videos skip."
   },
   {
    "n": 31,
    "start": 427,
    "end": 434,
    "words": 17,
    "summary": "Food, not a drug — but some people need to be careful",
    "text": "Strawberries are a food, not a drug — but some people need to be careful with them."
   },
   {
    "n": 32,
    "start": 434,
    "end": 456,
    "words": 62,
    "summary": "Allergy, blood thinners (salicylates), kidney / potassium — ask your doctor",
    "text": "If you are allergic to strawberries, do not eat them, even a small amount. Strawberry allergy is common, and it can cause itching, swelling, or stomach pain. If you take blood thinners, talk to your doctor, because strawberries contain small amounts of natural salicylates. And if you have kidney problems, check with your doctor about how much potassium is right for you."
   },
   {
    "n": 33,
    "start": 456,
    "end": 464,
    "words": 22,
    "summary": "Stomach pain or itching every time? Listen to that",
    "text": "And if you get stomach pain, itching, or bad reactions every time you eat strawberries, listen to that. More is not better."
   },
   {
    "n": 34,
    "start": 464,
    "end": 470,
    "words": 18,
    "summary": "One small bowl is plenty; consistent, not heroic",
    "text": "One small bowl is plenty. Your body does not need a heroic dose. It needs a consistent one."
   },
   {
    "n": 35,
    "start": 470,
    "end": 494,
    "words": 64,
    "summary": "Summary: fresh, whole, one small bowl a day, not juice, not drowned in sugar",
    "text": "So, here is the summary: eat fresh strawberries, one small bowl a day, whole, not as juice, not drowned in sugar. Your stomach gets fibre, your blood flows a little easier, your skin gets vitamin C, your immune system responds a little faster — and you are not expecting a miracle, you are just giving your body a small sweet push, every single day."
   },
   {
    "n": 36,
    "start": 494,
    "end": 505,
    "words": 31,
    "summary": "Comments: fresh, frozen, or not at all? Beetroot or avocado next?",
    "text": "If you found this useful, tell me in the comments: do you eat strawberries fresh, frozen, or not at all? And what food should I do next — beetroot, or avocado?"
   },
   {
    "n": 37,
    "start": 505,
    "end": 514,
    "words": 27,
    "summary": "Disclaimer: general education only, not medical advice",
    "text": "This video is for general education only, and it is not medical advice. If you take medication or have a health condition, check with your doctor first."
   },
   {
    "n": 38,
    "start": 514,
    "end": 519,
    "words": 12,
    "summary": "Goodbye: \"I'm Inside The Body, and I'll see you in the next one\"",
    "text": "I'm Inside The Body, and I'll see you in the next one."
   }
  ],
  "windows": [
   {
    "n": 1,
    "start": 0,
    "end": 10,
    "lineRef": "line 1",
    "kind": "existing",
    "clipIdx": 1,
    "desc": "hook"
   },
   {
    "n": 2,
    "start": 10,
    "end": 20,
    "lineRef": "line 1",
    "kind": "new",
    "clipIdx": null,
    "desc": "Strawby arriving in the glowing body world with fresh strawberries, red sparkles"
   },
   {
    "n": 3,
    "start": 20,
    "end": 30,
    "lineRef": "line 2",
    "kind": "existing",
    "clipIdx": 2,
    "desc": "sugar and cream, the wrong way"
   },
   {
    "n": 4,
    "start": 30,
    "end": 40,
    "lineRef": "line 3",
    "kind": "existing",
    "clipIdx": 3,
    "desc": "anthocyanins, red colour"
   },
   {
    "n": 5,
    "start": 40,
    "end": 50,
    "lineRef": "lines 3-4",
    "kind": "existing",
    "clipIdx": 4,
    "desc": "vitamin C bowl vs orange — transition clip, line 4 starts mid-window"
   },
   {
    "n": 6,
    "start": 50,
    "end": 60,
    "lineRef": "line 4",
    "kind": "new",
    "clipIdx": null,
    "desc": "vitamin C bowl next to an orange, collagen building, skin glowing"
   },
   {
    "n": 7,
    "start": 60,
    "end": 70,
    "lineRef": "line 5",
    "kind": "existing",
    "clipIdx": 5,
    "desc": "small bowl of 8 strawberries"
   },
   {
    "n": 8,
    "start": 70,
    "end": 80,
    "lineRef": "line 5",
    "kind": "existing",
    "clipIdx": 39,
    "desc": "garden strawberry plant — second angle for the fresh daily habit"
   },
   {
    "n": 9,
    "start": 80,
    "end": 90,
    "lineRef": "lines 5-6",
    "kind": "existing",
    "clipIdx": 6,
    "desc": "daily habit vs dessert once in a while"
   },
   {
    "n": 10,
    "start": 90,
    "end": 100,
    "lineRef": "lines 6-8",
    "kind": "existing",
    "clipIdx": 35,
    "desc": "digestion tunnel — transition clip, Strawby sliding toward the stomach as line 7 lands"
   },
   {
    "n": 11,
    "start": 100,
    "end": 110,
    "lineRef": "line 8",
    "kind": "existing",
    "clipIdx": 7,
    "desc": "stomach digestion smooth with fibre"
   },
   {
    "n": 12,
    "start": 110,
    "end": 120,
    "lineRef": "lines 8-9",
    "kind": "new",
    "clipIdx": null,
    "desc": "fibre helping food move smoothly, then the sugar line staying steady after a meal"
   },
   {
    "n": 13,
    "start": 120,
    "end": 130,
    "lineRef": "line 9",
    "kind": "existing",
    "clipIdx": 8,
    "desc": "blood sugar steady line"
   },
   {
    "n": 14,
    "start": 130,
    "end": 140,
    "lineRef": "lines 9-10",
    "kind": "existing",
    "clipIdx": 9,
    "desc": "sugar and cream benefit disappearing — transition clip, line 10 starts mid-window"
   },
   {
    "n": 15,
    "start": 140,
    "end": 150,
    "lineRef": "line 10",
    "kind": "existing",
    "clipIdx": 47,
    "desc": "one bowl vs sugar — second angle for the sugar warning"
   },
   {
    "n": 16,
    "start": 150,
    "end": 160,
    "lineRef": "lines 10-11",
    "kind": "existing",
    "clipIdx": 10,
    "desc": "gut bacteria garden"
   },
   {
    "n": 17,
    "start": 160,
    "end": 170,
    "lineRef": "line 11",
    "kind": "new",
    "clipIdx": null,
    "desc": "happy gut bacteria waving, fibre and polyphenols feeding the good bacteria"
   },
   {
    "n": 18,
    "start": 170,
    "end": 180,
    "lineRef": "lines 12-14",
    "kind": "existing",
    "clipIdx": 11,
    "desc": "dose, one small bowl a day — transition clip, line 13 lands at 3:02, then clip 12 takes over in window 19"
   },
   {
    "n": 19,
    "start": 180,
    "end": 190,
    "lineRef": "lines 13-14",
    "kind": "existing",
    "clipIdx": 12,
    "desc": "blood surfing — transition clip, line 14 starts mid-window"
   },
   {
    "n": 20,
    "start": 190,
    "end": 200,
    "lineRef": "line 14",
    "kind": "existing",
    "clipIdx": 13,
    "desc": "blood vessels relaxing"
   },
   {
    "n": 21,
    "start": 200,
    "end": 210,
    "lineRef": "lines 14-15",
    "kind": "existing",
    "clipIdx": 14,
    "desc": "cholesterol sweeping — transition clip, line 15 starts mid-window"
   },
   {
    "n": 22,
    "start": 210,
    "end": 220,
    "lineRef": "line 15",
    "kind": "new",
    "clipIdx": null,
    "desc": "golden broom sweeping LDL dots away, total cholesterol easing down a little"
   },
   {
    "n": 23,
    "start": 220,
    "end": 230,
    "lineRef": "line 16",
    "kind": "existing",
    "clipIdx": 15,
    "desc": "blood pressure steady"
   },
   {
    "n": 24,
    "start": 230,
    "end": 240,
    "lineRef": "line 16",
    "kind": "existing",
    "clipIdx": 45,
    "desc": "blood pressure cuff — second angle for the pressure line"
   },
   {
    "n": 25,
    "start": 240,
    "end": 250,
    "lineRef": "lines 16-17",
    "kind": "existing",
    "clipIdx": 16,
    "desc": "antioxidants protecting blood cells"
   },
   {
    "n": 26,
    "start": 250,
    "end": 260,
    "lineRef": "lines 17-19",
    "kind": "existing",
    "clipIdx": 17,
    "desc": "skin collagen building — transition clip, the skin claim lands mid-window"
   },
   {
    "n": 27,
    "start": 260,
    "end": 270,
    "lineRef": "line 19",
    "kind": "new",
    "clipIdx": null,
    "desc": "vitamin C building collagen, skin firm and glowing, no overnight miracle"
   },
   {
    "n": 28,
    "start": 270,
    "end": 280,
    "lineRef": "lines 19-20",
    "kind": "existing",
    "clipIdx": 18,
    "desc": "skin needing vitamin C to heal"
   },
   {
    "n": 29,
    "start": 280,
    "end": 290,
    "lineRef": "line 20",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 18 again (skin healing) — return to the main angle after the second angle"
   },
   {
    "n": 30,
    "start": 290,
    "end": 300,
    "lineRef": "lines 20-21",
    "kind": "existing",
    "clipIdx": 21,
    "desc": "small effects stacking up — transition clip, line 21 starts mid-window; keep it short here, it returns in window 36"
   },
   {
    "n": 31,
    "start": 300,
    "end": 310,
    "lineRef": "line 21",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 21 again (small effects stacking up) — the slow daily supply"
   },
   {
    "n": 32,
    "start": 310,
    "end": 320,
    "lineRef": "line 23",
    "kind": "existing",
    "clipIdx": 19,
    "desc": "immune first responders"
   },
   {
    "n": 33,
    "start": 320,
    "end": 330,
    "lineRef": "line 23",
    "kind": "existing",
    "clipIdx": 37,
    "desc": "immune training — second angle"
   },
   {
    "n": 34,
    "start": 330,
    "end": 340,
    "lineRef": "line 24",
    "kind": "existing",
    "clipIdx": 20,
    "desc": "brain and memory"
   },
   {
    "n": 35,
    "start": 340,
    "end": 350,
    "lineRef": "lines 24-25",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 20 again (brain) — return to the main angle"
   },
   {
    "n": 36,
    "start": 350,
    "end": 360,
    "lineRef": "line 25",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 21 again (small effects stacking up) — the pattern lands here"
   },
   {
    "n": 37,
    "start": 360,
    "end": 370,
    "lineRef": "line 25",
    "kind": "new",
    "clipIdx": null,
    "desc": "three small glowing piles (stomach, blood, skin) stacking into one tower"
   },
   {
    "n": 38,
    "start": 370,
    "end": 380,
    "lineRef": "lines 25-27",
    "kind": "existing",
    "clipIdx": 22,
    "desc": "fresh vs frozen split screen — transition clip, line 27 starts mid-window"
   },
   {
    "n": 39,
    "start": 380,
    "end": 390,
    "lineRef": "lines 27-28",
    "kind": "existing",
    "clipIdx": 43,
    "desc": "smoothie with frozen strawberries — transition clip, line 28 starts mid-window"
   },
   {
    "n": 40,
    "start": 390,
    "end": 400,
    "lineRef": "line 28",
    "kind": "existing",
    "clipIdx": 23,
    "desc": "how to eat it: wash, whole, yoghurt and honey"
   },
   {
    "n": 41,
    "start": 400,
    "end": 410,
    "lineRef": "line 28",
    "kind": "existing",
    "clipIdx": 44,
    "desc": "yoghurt bowl with honey — second angle for step three"
   },
   {
    "n": 42,
    "start": 410,
    "end": 420,
    "lineRef": "lines 28-29",
    "kind": "existing",
    "clipIdx": 24,
    "desc": "jam / milk / candy vs fresh — transition clip, line 29 starts mid-window"
   },
   {
    "n": 43,
    "start": 420,
    "end": 430,
    "lineRef": "lines 29-31",
    "kind": "existing",
    "clipIdx": 25,
    "desc": "warning sign / part most videos skip — transition clip, lines 30-31 land mid-window"
   },
   {
    "n": 44,
    "start": 430,
    "end": 440,
    "lineRef": "lines 31-32",
    "kind": "existing",
    "clipIdx": 26,
    "desc": "doctor / allergy / blood thinners / kidney — transition clip, line 32 starts mid-window"
   },
   {
    "n": 45,
    "start": 440,
    "end": 450,
    "lineRef": "line 32",
    "kind": "new",
    "clipIdx": null,
    "desc": "allergy, blood thinners and kidney checklist, gentle doctor's check mark, not scary"
   },
   {
    "n": 46,
    "start": 450,
    "end": 460,
    "lineRef": "lines 32-33",
    "kind": "existing",
    "clipIdx": 27,
    "desc": "listen to your body — transition clip, line 33 starts mid-window"
   },
   {
    "n": 47,
    "start": 460,
    "end": 470,
    "lineRef": "lines 33-34",
    "kind": "existing",
    "clipIdx": 28,
    "desc": "one small bowl is plenty — transition clip, line 34 starts mid-window"
   },
   {
    "n": 48,
    "start": 470,
    "end": 480,
    "lineRef": "line 35",
    "kind": "existing",
    "clipIdx": 29,
    "desc": "summary: rule — fresh, whole, not juice, no sugar"
   },
   {
    "n": 49,
    "start": 480,
    "end": 490,
    "lineRef": "line 35",
    "kind": "existing",
    "clipIdx": 30,
    "desc": "summary: effects — stomach, blood, skin, immune"
   },
   {
    "n": 50,
    "start": 490,
    "end": 500,
    "lineRef": "line 35",
    "kind": "existing",
    "clipIdx": 49,
    "desc": "final summary — second angle for the summary"
   },
   {
    "n": 51,
    "start": 500,
    "end": 510,
    "lineRef": "lines 35-36",
    "kind": "existing",
    "clipIdx": 50,
    "desc": "comments question, final38s version — transition clip, line 36 starts mid-window"
   },
   {
    "n": 52,
    "start": 510,
    "end": 518,
    "lineRef": "lines 37-38",
    "kind": "new",
    "clipIdx": null,
    "desc": "EXISTING clip 33 (disclaimer) for 8:30-8:34, then EXISTING clip 52 (subscribe and final goodbye) held to 8:38; trim the last clip ~2 seconds so picture and voiceover end together at 8:38"
   }
  ],
  "captions": [
   {
    "start": 0,
    "end": 29,
    "ar": "السكر والكريمة بيضيعوا الفايدة.",
    "en": "Sugar and cream hide the benefit."
   },
   {
    "start": 29,
    "end": 61,
    "ar": "اللون الأحمر من الأنثوسيانين، وفيتامين سي.",
    "en": "Anthocyanins and vitamin C."
   },
   {
    "start": 61,
    "end": 96,
    "ar": "طبق صغير طازة كل يوم، 8 فراولات.",
    "en": "One small bowl, fresh, every day."
   },
   {
    "start": 96,
    "end": 184,
    "ar": "معدة أهدى، سكر ثابت، وأمعاء مرتاحة.",
    "en": "Stomach, blood sugar and gut — gentle and steady."
   },
   {
    "start": 184,
    "end": 256,
    "ar": "أوعية أريح، وكوليسترول وضغط أهدى.",
    "en": "Blood vessels relax, cholesterol and pressure steadier."
   },
   {
    "start": 256,
    "end": 309,
    "ar": "فيتامين سي بيبني الكولاجين للبشرة.",
    "en": "Vitamin C builds collagen for your skin."
   },
   {
    "start": 309,
    "end": 367,
    "ar": "مناعة أسرع، وذاكرة أحسن، وتأثيرات صغيرة بتتجمع.",
    "en": "Faster immune response, sharper memory — small effects stack up."
   },
   {
    "start": 367,
    "end": 423,
    "ar": "طازة أو مجمدة، كاملة مش عصير.",
    "en": "Fresh or frozen — whole, not juice."
   },
   {
    "start": 423,
    "end": 469,
    "ar": "حساسية أو سيولة أو كلى؟ اسأل دكتورك الأول.",
    "en": "Allergy, blood thinners or kidneys? Ask your doctor first."
   },
   {
    "start": 469,
    "end": 518,
    "ar": "طازة، كاملة، طبق صغير كل يوم.",
    "en": "Fresh, whole, one small bowl every day."
   }
  ],
  "clipLabels": {
   "1": "hook",
   "2": "sugar and cream, the wrong way",
   "3": "anthocyanins, red colour",
   "4": "vitamin C bowl vs orange",
   "5": "small bowl of 8 strawberries",
   "6": "daily habit vs dessert once in a while",
   "7": "stomach digestion smooth with fibre",
   "8": "blood sugar steady line",
   "9": "sugar and cream benefit disappearing",
   "10": "gut bacteria garden",
   "11": "dose, one small bowl a day",
   "12": "blood surfing",
   "13": "blood vessels relaxing",
   "14": "cholesterol sweeping",
   "15": "blood pressure steady",
   "16": "antioxidants protecting blood cells",
   "17": "skin collagen building",
   "18": "skin needing vitamin C to heal",
   "19": "immune first responders",
   "20": "brain and memory",
   "21": "small effects stacking up",
   "22": "fresh vs frozen split screen",
   "23": "how to eat it: wash, whole, yoghurt and honey",
   "24": "jam / milk / candy vs fresh",
   "25": "warning sign / part most videos skip",
   "26": "doctor / allergy / blood thinners / kidney",
   "27": "listen to your body",
   "28": "one small bowl is plenty",
   "29": "summary: rule — fresh, whole, not juice, no sugar",
   "30": "summary: effects — stomach, blood, skin, immune",
   "31": "comments, minute-6 version",
   "32": "next food, minute-6 version",
   "33": "disclaimer",
   "34": "morning breakfast bowl",
   "35": "digestion tunnel",
   "36": "vessel cleaning",
   "37": "immune training",
   "38": "market, fresh strawberries",
   "39": "garden strawberry plant",
   "40": "circulation race",
   "41": "immune shield",
   "42": "goodbye in the body",
   "43": "smoothie with frozen strawberries",
   "44": "yoghurt bowl with honey",
   "45": "blood pressure cuff",
   "46": "winter immune",
   "47": "one bowl vs sugar",
   "48": "see you next one",
   "49": "final summary",
   "50": "comments question, final38s version",
   "51": "next food, final38s version",
   "52": "subscribe and final goodbye"
  }
 },
 {
  "key": "broccoli",
  "title": "What Happens Inside Your Body When You Eat Broccoli Every Day?",
  "character": "Broccy",
  "clipCount": 36,
  "voiceoverFile": "broccy-broccoli-full-voiceover-slow.mp3",
  "voiceoverDuration": 503.784,
  "planSource": "broccy-broccoli-scene-plan.md",
  "lines": [
   {
    "n": 1,
    "start": 0,
    "end": 17,
    "words": 51,
    "summary": "Hook: something green happens; boiled grey loses most of it",
    "text": "If you eat broccoli every day, something green happens inside your body. But here's the catch — if you only eat it boiled until it is grey and soft, you're missing most of it. And if you eat it the wrong way, you lose the one compound that makes it special."
   },
   {
    "n": 2,
    "start": 17,
    "end": 28,
    "words": 32,
    "summary": "Most people cook it completely wrong; next eight minutes",
    "text": "Most people cook broccoli completely wrong. In the next eight minutes, I'll show you what really happens, hour by hour, organ by organ — and the one simple habit that changes everything."
   },
   {
    "n": 3,
    "start": 28,
    "end": 44,
    "words": 47,
    "summary": "Broccoli family; sulforaphane, made when you cut or chew",
    "text": "Broccoli is a green vegetable from the same family as cabbage and cauliflower, and its power comes from a compound called sulforaphane. Sulforaphane is made when you cut or chew broccoli, and it is the compound behind most of the effects we are about to talk about."
   },
   {
    "n": 4,
    "start": 44,
    "end": 58,
    "words": 43,
    "summary": "Vitamin C and K; more vitamin C than an orange",
    "text": "Broccoli is also one of the richest vegetables in vitamin C and vitamin K. Just a small bowl gives you more vitamin C than an orange, and a lot of vitamin K, which helps your blood clot normally and keeps your bones strong."
   },
   {
    "n": 5,
    "start": 58,
    "end": 80,
    "words": 68,
    "summary": "The fix: fresh, small bowl, lightly steamed 3-5 minutes",
    "text": "The fix is simple, and this is the most important habit in this video: eat fresh broccoli, every day, in a small bowl, lightly steamed. About one cup, around 150 grams, is enough. Steam it for three to five minutes, until it is bright green and still a little crunchy, not grey and soft. In those first minutes, the sulforaphane starts working, and your body feels the freshness."
   },
   {
    "n": 6,
    "start": 80,
    "end": 88,
    "words": 23,
    "summary": "Daily habit vs once in a while",
    "text": "That one habit is the difference between eating broccoli once in a while as a side dish, and actually getting something from broccoli."
   },
   {
    "n": 7,
    "start": 88,
    "end": 93,
    "words": 13,
    "summary": "What happens first?",
    "text": "So, you eat a small bowl of lightly steamed broccoli. What happens first?"
   },
   {
    "n": 8,
    "start": 93,
    "end": 108,
    "words": 44,
    "summary": "Stomach: fibre, digestion, good gut bacteria",
    "text": "In your stomach, within minutes, broccoli starts working as a gentle helper for digestion. It contains fibre, which helps food move along smoothly, and it helps feed your good gut bacteria. That is why broccoli feels light and fresh after a meal, not heavy."
   },
   {
    "n": 9,
    "start": 108,
    "end": 124,
    "words": 48,
    "summary": "Gut lining protection, less bloating",
    "text": "It also helps with gut health in a special way. Sulforaphane seems to help protect the lining of your gut, the barrier that keeps the good things in and the bad things out. A strong gut lining means less irritation, less bloating, and a calmer stomach over time."
   },
   {
    "n": 10,
    "start": 124,
    "end": 144,
    "words": 61,
    "summary": "Too much raw = gas; small steamed bowl is gentle",
    "text": "If you eat a huge amount of raw broccoli at once, that same fibre can turn into gas and bloating. A small bowl, lightly steamed, with food, is gentle. A giant plate of raw broccoli on an empty stomach can be uncomfortable. It is not a sign it is working better. It is a sign you took too much, too fast."
   },
   {
    "n": 11,
    "start": 144,
    "end": 159,
    "words": 44,
    "summary": "Gut bacteria garden",
    "text": "Down in your gut, broccoli acts a little differently. Its fibre and sulforaphane help your good gut bacteria grow, the ones linked to digestion and immune health. Think of it less like a medicine, and more like food for the bacteria you actually want."
   },
   {
    "n": 12,
    "start": 159,
    "end": 171,
    "words": 38,
    "summary": "Dose: one small bowl a day",
    "text": "The key is dose. One small bowl a day, lightly steamed, is where most people get the benefits without any trouble. A huge bowl every meal is not better. It is just more likely to make you gassy."
   },
   {
    "n": 13,
    "start": 171,
    "end": 174,
    "words": 7,
    "summary": "Now let's follow it into your blood",
    "text": "Now let's follow it into your blood."
   },
   {
    "n": 14,
    "start": 174,
    "end": 191,
    "words": 52,
    "summary": "Blood vessels flexible, heart doesn't push as hard",
    "text": "This is where the research on broccoli is very interesting. Broccoli helps your blood vessels work a little better, partly because sulforaphane supports the lining of your blood vessels and helps them stay flexible. Better vessels mean your heart does not have to push as hard, and blood flows a little easier."
   },
   {
    "n": 15,
    "start": 191,
    "end": 208,
    "words": 51,
    "summary": "Cholesterol: a little less LDL",
    "text": "In studies, people who ate broccoli and other cruciferous vegetables regularly often saw a small but real improvement in their cholesterol — a little less LDL, the so-called bad cholesterol, and a little less total cholesterol. Not a miracle. Not a replacement for medicine. But enough that scientists keep studying it."
   },
   {
    "n": 16,
    "start": 208,
    "end": 229,
    "words": 62,
    "summary": "Blood sugar steadier after a meal",
    "text": "It also helps with blood sugar in a similar, modest way. The fibre in broccoli slows down how fast sugar enters your blood, which can help keep blood sugar steadier after a meal. Again, we are talking about support, not treatment. If you have diabetes, broccoli does not replace your medicine — but as a food, it points in the right direction."
   },
   {
    "n": 17,
    "start": 229,
    "end": 243,
    "words": 44,
    "summary": "Antioxidants protect blood cells",
    "text": "And there is one more thing your blood does with broccoli: the antioxidants help protect your blood cells from damage. Sulforaphane and vitamin C help fight the tiny damage that happens every day inside your body, the kind linked to ageing and heart disease."
   },
   {
    "n": 18,
    "start": 243,
    "end": 247,
    "words": 9,
    "summary": "The claim: broccoli fights cancer",
    "text": "Now, the claim everyone has heard: broccoli fights cancer."
   },
   {
    "n": 19,
    "start": 247,
    "end": 267,
    "words": 61,
    "summary": "Honest version: protective enzymes, not a cure",
    "text": "Here is the honest version. Broccoli does not cure cancer, and no single food can. What the research suggests is more subtle: people who eat broccoli and other cruciferous vegetables regularly tend to have a slightly lower risk of some cancers. Sulforaphane seems to help your body switch on its own protective enzymes, the ones that help clear out harmful compounds."
   },
   {
    "n": 20,
    "start": 267,
    "end": 284,
    "words": 50,
    "summary": "Nrf2 alarm bell",
    "text": "Why? Because sulforaphane activates a pathway in your cells called Nrf2, which turns on your body's own defence system. It is like a small alarm that tells your cells to protect themselves a little better. That is interesting, but it is not a treatment, and it is not a guarantee."
   },
   {
    "n": 21,
    "start": 284,
    "end": 295,
    "words": 34,
    "summary": "Slow daily supply over years",
    "text": "It is not a medicine. It is a slow, daily supply of sulforaphane. And over years, that steady supply is linked to a little less risk — not zero risk, just a little less."
   },
   {
    "n": 22,
    "start": 295,
    "end": 298,
    "words": 9,
    "summary": "Two more systems, connected",
    "text": "Two more systems broccoli touches, and they are connected."
   },
   {
    "n": 23,
    "start": 298,
    "end": 314,
    "words": 48,
    "summary": "Immune first responders",
    "text": "First, your immune system. Vitamin C supports the immune cells that act as first responders — the ones that spot invaders early and call for backup. People who eat broccoli regularly tend to get fewer colds, and when they do get sick, they often recover a little faster."
   },
   {
    "n": 24,
    "start": 314,
    "end": 336,
    "words": 66,
    "summary": "Brain and bones",
    "text": "Second, your brain and your bones. Some research suggests sulforaphane may help protect brain cells and support memory as we age. And vitamin K and calcium in broccoli help keep your bones strong. The evidence is still early, and it is not a cure for anything. But in studies, people who ate green vegetables regularly often kept their bones and memory a little stronger for longer."
   },
   {
    "n": 25,
    "start": 336,
    "end": 358,
    "words": 65,
    "summary": "Small effects stacking up",
    "text": "This is the pattern with broccoli: no single effect is huge. But it is doing a little bit in your stomach, a little bit in your blood, a little bit in your immune system and bones — all at the same time, every day. That is why researchers call it interesting. Not because one effect is dramatic, but because so many small ones stack up."
   },
   {
    "n": 26,
    "start": 358,
    "end": 360,
    "words": 7,
    "summary": "So, how should you actually eat it?",
    "text": "So, how should you actually eat it?"
   },
   {
    "n": 27,
    "start": 360,
    "end": 372,
    "words": 33,
    "summary": "Lightly steamed vs raw",
    "text": "Lightly steamed gives you the most sulforaphane. Raw gives you a lot too, but it can be harder on your stomach. Here is how to get most of the benefit without the trouble:"
   },
   {
    "n": 28,
    "start": 372,
    "end": 394,
    "words": 68,
    "summary": "Four steps",
    "text": "One, eat a small bowl of broccoli a day, about one cup, lightly steamed for three to five minutes. Two, cut it and wait ten minutes before cooking — just like garlic, the waiting helps the sulforaphane form. Three, add a little olive oil and lemon, not a pile of cheese sauce. Four, frozen broccoli works too, just steam it lightly, don't boil it for a long time."
   },
   {
    "n": 29,
    "start": 394,
    "end": 414,
    "words": 61,
    "summary": "Soup, cheese, pills vs fresh",
    "text": "And what about broccoli soup, broccoli cheese, or broccoli pills? They can taste nice, but they are not the same as fresh broccoli. Most soups and sauces have very little real broccoli and a lot of salt and fat. And supplements are not a replacement for the real vegetable. If you eat fresh broccoli regularly, you already have the simplest version."
   },
   {
    "n": 30,
    "start": 414,
    "end": 417,
    "words": 7,
    "summary": "The part most videos skip",
    "text": "Now, the part most broccoli videos skip."
   },
   {
    "n": 31,
    "start": 417,
    "end": 423,
    "words": 17,
    "summary": "Food, not a drug — but be careful",
    "text": "Broccoli is a food, not a drug — but some people need to be careful with it."
   },
   {
    "n": 32,
    "start": 423,
    "end": 452,
    "words": 87,
    "summary": "Blood thinners, thyroid, listen to your stomach",
    "text": "If you take blood thinners like warfarin, talk to your doctor, because broccoli is very rich in vitamin K, and vitamin K affects how your blood clots. A sudden big change in how much broccoli you eat can change how your medicine works. And if you have thyroid problems, check with your doctor about eating very large amounts of raw broccoli every day. And if you get a lot of gas, bloating, or stomach pain every time you eat broccoli, listen to that. More is not better."
   },
   {
    "n": 33,
    "start": 452,
    "end": 458,
    "words": 18,
    "summary": "One small bowl is plenty",
    "text": "One small bowl is plenty. Your body does not need a heroic dose. It needs a consistent one."
   },
   {
    "n": 34,
    "start": 458,
    "end": 480,
    "words": 67,
    "summary": "Summary",
    "text": "So, here is the summary: eat fresh broccoli, one small bowl a day, lightly steamed, bright green and a little crunchy, not boiled grey. Your stomach gets fibre, your blood flows a little easier, your immune system responds a little faster, your bones get vitamin K — and you are not expecting a miracle, you are just giving your body a small green push, every single day."
   },
   {
    "n": 35,
    "start": 480,
    "end": 490,
    "words": 31,
    "summary": "Comments question: steamed, raw, or not at all? Beetroot or avocado next?",
    "text": "If you found this useful, tell me in the comments: do you eat broccoli steamed, raw, or not at all? And what food should I do next — beetroot, or avocado?"
   },
   {
    "n": 36,
    "start": 490,
    "end": 500,
    "words": 27,
    "summary": "Disclaimer: general education, not medical advice",
    "text": "This video is for general education only, and it is not medical advice. If you take medication or have a health condition, check with your doctor first."
   },
   {
    "n": 37,
    "start": 500,
    "end": 504,
    "words": 12,
    "summary": "Goodbye: \"I'm Inside The Body, and I'll see you in the next one\"",
    "text": "I'm Inside The Body, and I'll see you in the next one."
   }
  ],
  "windows": [
   {
    "n": 1,
    "start": 0,
    "end": 10,
    "lineRef": "line 1",
    "kind": "existing",
    "clipIdx": 1,
    "desc": "hook"
   },
   {
    "n": 2,
    "start": 10,
    "end": 20,
    "lineRef": "line 1",
    "kind": "new",
    "clipIdx": null,
    "desc": "wide glowing body world, Broccy arriving with a fresh broccoli, green sparkles everywhere"
   },
   {
    "n": 3,
    "start": 20,
    "end": 30,
    "lineRef": "line 2",
    "kind": "existing",
    "clipIdx": 2,
    "desc": "boiled grey"
   },
   {
    "n": 4,
    "start": 30,
    "end": 40,
    "lineRef": "line 3",
    "kind": "existing",
    "clipIdx": 3,
    "desc": "sulforaphane"
   },
   {
    "n": 5,
    "start": 40,
    "end": 50,
    "lineRef": "lines 3-4",
    "kind": "existing",
    "clipIdx": 4,
    "desc": "vitamin C and K"
   },
   {
    "n": 6,
    "start": 50,
    "end": 60,
    "lineRef": "line 4",
    "kind": "new",
    "clipIdx": null,
    "desc": "vitamin C bowl next to an orange, vitamin K helping bones, bright and clean"
   },
   {
    "n": 7,
    "start": 60,
    "end": 70,
    "lineRef": "line 5",
    "kind": "existing",
    "clipIdx": 5,
    "desc": "steamed 3-5 minutes"
   },
   {
    "n": 8,
    "start": 70,
    "end": 80,
    "lineRef": "line 5",
    "kind": "new",
    "clipIdx": null,
    "desc": "steaming timer 3-5 minutes, bowl staying bright green and a little crunchy"
   },
   {
    "n": 9,
    "start": 80,
    "end": 90,
    "lineRef": "line 6",
    "kind": "existing",
    "clipIdx": 6,
    "desc": "daily habit"
   },
   {
    "n": 10,
    "start": 90,
    "end": 100,
    "lineRef": "lines 7-8",
    "kind": "existing",
    "clipIdx": 8,
    "desc": "stomach, fibre digestion"
   },
   {
    "n": 11,
    "start": 100,
    "end": 110,
    "lineRef": "line 8",
    "kind": "new",
    "clipIdx": null,
    "desc": "fibre moving food smoothly along a glowing stomach path"
   },
   {
    "n": 12,
    "start": 110,
    "end": 120,
    "lineRef": "line 9",
    "kind": "existing",
    "clipIdx": 9,
    "desc": "gut lining protection"
   },
   {
    "n": 13,
    "start": 120,
    "end": 130,
    "lineRef": "lines 9-10",
    "kind": "existing",
    "clipIdx": 10,
    "desc": "too much raw"
   },
   {
    "n": 14,
    "start": 130,
    "end": 140,
    "lineRef": "line 10",
    "kind": "new",
    "clipIdx": null,
    "desc": "giant raw plate vs small steamed bowl, gentle warning glow, not scary"
   },
   {
    "n": 15,
    "start": 140,
    "end": 150,
    "lineRef": "line 11",
    "kind": "existing",
    "clipIdx": 11,
    "desc": "gut bacteria garden"
   },
   {
    "n": 16,
    "start": 150,
    "end": 160,
    "lineRef": "line 11",
    "kind": "new",
    "clipIdx": null,
    "desc": "happy gut bacteria waving, fibre feeding the good bacteria"
   },
   {
    "n": 17,
    "start": 160,
    "end": 170,
    "lineRef": "line 12",
    "kind": "existing",
    "clipIdx": 12,
    "desc": "dose, one small bowl"
   },
   {
    "n": 18,
    "start": 170,
    "end": 180,
    "lineRef": "lines 12-14",
    "kind": "existing",
    "clipIdx": 14,
    "desc": "blood vessels"
   },
   {
    "n": 19,
    "start": 180,
    "end": 190,
    "lineRef": "line 14",
    "kind": "new",
    "clipIdx": null,
    "desc": "blood vessel staying flexible, heart beating calmly, smooth golden flow"
   },
   {
    "n": 20,
    "start": 190,
    "end": 200,
    "lineRef": "line 15",
    "kind": "existing",
    "clipIdx": 15,
    "desc": "cholesterol"
   },
   {
    "n": 21,
    "start": 200,
    "end": 210,
    "lineRef": "line 15",
    "kind": "new",
    "clipIdx": null,
    "desc": "golden broom sweeping LDL dots away, total cholesterol easing down a little"
   },
   {
    "n": 22,
    "start": 210,
    "end": 220,
    "lineRef": "line 16",
    "kind": "existing",
    "clipIdx": 16,
    "desc": "blood sugar"
   },
   {
    "n": 23,
    "start": 220,
    "end": 230,
    "lineRef": "line 16",
    "kind": "new",
    "clipIdx": null,
    "desc": "steady blood-sugar line after a meal, Broccy balancing on it calmly"
   },
   {
    "n": 24,
    "start": 230,
    "end": 240,
    "lineRef": "line 17",
    "kind": "existing",
    "clipIdx": 17,
    "desc": "antioxidants"
   },
   {
    "n": 25,
    "start": 240,
    "end": 250,
    "lineRef": "lines 17-19",
    "kind": "existing",
    "clipIdx": 18,
    "desc": "cancer claim — transition clip, the claim lands mid-window"
   },
   {
    "n": 26,
    "start": 250,
    "end": 260,
    "lineRef": "line 19",
    "kind": "existing",
    "clipIdx": 19,
    "desc": "honest cancer"
   },
   {
    "n": 27,
    "start": 260,
    "end": 270,
    "lineRef": "line 19",
    "kind": "new",
    "clipIdx": null,
    "desc": "protective enzymes switching on, gentle glow clearing harmful compounds"
   },
   {
    "n": 28,
    "start": 270,
    "end": 280,
    "lineRef": "line 20",
    "kind": "existing",
    "clipIdx": 20,
    "desc": "Nrf2 alarm bell"
   },
   {
    "n": 29,
    "start": 280,
    "end": 290,
    "lineRef": "line 21",
    "kind": "existing",
    "clipIdx": 21,
    "desc": "slow daily supply"
   },
   {
    "n": 30,
    "start": 290,
    "end": 300,
    "lineRef": "lines 21-23",
    "kind": "existing",
    "clipIdx": 22,
    "desc": "two connected systems — transition clip"
   },
   {
    "n": 31,
    "start": 300,
    "end": 310,
    "lineRef": "line 23",
    "kind": "existing",
    "clipIdx": 23,
    "desc": "immune first responders"
   },
   {
    "n": 32,
    "start": 310,
    "end": 320,
    "lineRef": "lines 23-24",
    "kind": "existing",
    "clipIdx": 24,
    "desc": "brain and bones"
   },
   {
    "n": 33,
    "start": 320,
    "end": 330,
    "lineRef": "line 24",
    "kind": "new",
    "clipIdx": null,
    "desc": "glowing brain with sparkles and strong bones, memory lightbulb"
   },
   {
    "n": 34,
    "start": 330,
    "end": 340,
    "lineRef": "line 24",
    "kind": "new",
    "clipIdx": null,
    "desc": "green vegetables over the years, bones and memory a little stronger for longer"
   },
   {
    "n": 35,
    "start": 340,
    "end": 350,
    "lineRef": "line 25",
    "kind": "existing",
    "clipIdx": 25,
    "desc": "small effects stacking up"
   },
   {
    "n": 36,
    "start": 350,
    "end": 360,
    "lineRef": "line 25",
    "kind": "new",
    "clipIdx": null,
    "desc": "small glowing piles from stomach, blood, immune and bones stacking into one tower"
   },
   {
    "n": 37,
    "start": 360,
    "end": 370,
    "lineRef": "lines 26-27",
    "kind": "existing",
    "clipIdx": 27,
    "desc": "steamed vs raw"
   },
   {
    "n": 38,
    "start": 370,
    "end": 380,
    "lineRef": "line 28",
    "kind": "existing",
    "clipIdx": 28,
    "desc": "four steps"
   },
   {
    "n": 39,
    "start": 380,
    "end": 390,
    "lineRef": "line 28",
    "kind": "new",
    "clipIdx": null,
    "desc": "steps 3-4, olive oil and lemon swirling, frozen broccoli steamed lightly"
   },
   {
    "n": 40,
    "start": 390,
    "end": 400,
    "lineRef": "line 29",
    "kind": "existing",
    "clipIdx": 29,
    "desc": "soup, cheese, pills"
   },
   {
    "n": 41,
    "start": 400,
    "end": 410,
    "lineRef": "line 29",
    "kind": "new",
    "clipIdx": null,
    "desc": "soup and cheese with very little real broccoli, supplements are not the real vegetable"
   },
   {
    "n": 42,
    "start": 410,
    "end": 420,
    "lineRef": "lines 29-31",
    "kind": "existing",
    "clipIdx": 30,
    "desc": "the part most videos skip — transition clip"
   },
   {
    "n": 43,
    "start": 420,
    "end": 430,
    "lineRef": "lines 31-32",
    "kind": "existing",
    "clipIdx": 32,
    "desc": "warning: blood thinners, thyroid"
   },
   {
    "n": 44,
    "start": 430,
    "end": 440,
    "lineRef": "line 32",
    "kind": "new",
    "clipIdx": null,
    "desc": "thyroid check and listening to your stomach, gentle doctor's check mark"
   },
   {
    "n": 45,
    "start": 440,
    "end": 450,
    "lineRef": "line 32",
    "kind": "new",
    "clipIdx": null,
    "desc": "warfarin and vitamin K, a calm pill bottle beside a small steady bowl"
   },
   {
    "n": 46,
    "start": 450,
    "end": 460,
    "lineRef": "line 33",
    "kind": "existing",
    "clipIdx": 33,
    "desc": "one small bowl is plenty"
   },
   {
    "n": 47,
    "start": 460,
    "end": 470,
    "lineRef": "line 34",
    "kind": "existing",
    "clipIdx": 34,
    "desc": "summary"
   },
   {
    "n": 48,
    "start": 470,
    "end": 480,
    "lineRef": "line 34",
    "kind": "new",
    "clipIdx": null,
    "desc": "recap montage, stomach, blood, immune, bones glowing in turn"
   },
   {
    "n": 49,
    "start": 480,
    "end": 490,
    "lineRef": "line 35",
    "kind": "existing",
    "clipIdx": 35,
    "desc": "comments question"
   },
   {
    "n": 50,
    "start": 490,
    "end": 500,
    "lineRef": "line 36",
    "kind": "existing",
    "clipIdx": 36,
    "desc": "disclaimer"
   },
   {
    "n": 51,
    "start": 500,
    "end": 504,
    "lineRef": "line 37",
    "kind": "new",
    "clipIdx": null,
    "desc": "goodbye: Broccy waving goodbye in the glowing body world, channel name glow; trim this clip to ~4 seconds so picture and voiceover end together at 8:23"
   }
  ],
  "captions": [
   {
    "start": 0,
    "end": 29,
    "ar": "السلق الغلط بيضيع فايدة البروكلي",
    "en": "Boiled grey? You lose most of it."
   },
   {
    "start": 29,
    "end": 61,
    "ar": "السلفورافان وفيتامين سي وكي",
    "en": "Sulforaphane, vitamin C and vitamin K"
   },
   {
    "start": 61,
    "end": 96,
    "ar": "طبق صغير طازة كل يوم",
    "en": "One small bowl fresh every day"
   },
   {
    "start": 96,
    "end": 176,
    "ar": "المعدة والأمعاء والبكتيريا النافعة",
    "en": "Stomach, gut lining and good bacteria"
   },
   {
    "start": 176,
    "end": 256,
    "ar": "الأوعية والكوليسترول وسكر الدم",
    "en": "Blood vessels, cholesterol and blood sugar"
   },
   {
    "start": 256,
    "end": 309,
    "ar": "السرطان بصراحة، والمناعة والمخ والعظام",
    "en": "Cancer, honestly — plus immune, brain and bones"
   },
   {
    "start": 309,
    "end": 367,
    "ar": "إزاي تاكله صح؟ أربع خطوات",
    "en": "How to eat it right — four steps"
   },
   {
    "start": 367,
    "end": 423,
    "ar": "مين يخلي باله؟ أدوية السيولة والغدة",
    "en": "Who should be careful? Blood thinners and thyroid"
   },
   {
    "start": 423,
    "end": 469,
    "ar": "الملخص: طبق صغير، بخار خفيف، كل يوم",
    "en": "Summary: one small bowl, lightly steamed, every day"
   },
   {
    "start": 469,
    "end": 503,
    "ar": "مسلوق، ني، ولا مش بتاكله خالص؟",
    "en": "Steamed, raw, or not at all? Tell me below."
   }
  ],
  "clipLabels": {
   "1": "hook",
   "2": "boiled grey",
   "3": "sulforaphane",
   "4": "vitamin C and K",
   "5": "steamed 3-5 minutes",
   "6": "daily habit",
   "7": "line 7, \"What happens first?\"",
   "8": "stomach, fibre digestion",
   "9": "gut lining protection",
   "10": "too much raw",
   "11": "gut bacteria garden",
   "12": "dose, one small bowl",
   "13": "line 13, \"Now let's follow it into your blood\"",
   "14": "blood vessels",
   "15": "cholesterol",
   "16": "blood sugar",
   "17": "antioxidants",
   "18": "cancer claim",
   "19": "honest cancer",
   "20": "Nrf2 alarm bell",
   "21": "slow daily supply",
   "22": "two connected systems",
   "23": "immune first responders",
   "24": "brain and bones",
   "25": "small effects stacking up",
   "26": "line 26, \"So, how should you actually eat it?\"",
   "27": "steamed vs raw",
   "28": "four steps",
   "29": "soup, cheese, pills",
   "30": "the part most videos skip",
   "31": "line 31, \"Broccoli is a food, not a drug\"",
   "32": "warning: blood thinners, thyroid",
   "33": "one small bowl is plenty",
   "34": "summary",
   "35": "comments question",
   "36": "disclaimer"
  }
 }
];
