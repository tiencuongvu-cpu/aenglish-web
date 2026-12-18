/**
 * Word of the week (Vu, 18 Dec 2026: "the word of the week should change by itself").
 * One word for every week, in this order, starting on Monday 14 December 2026 and then going round again.
 * Useful words for Academic IELTS and the Core English B1–C1 levels, with UK pronunciation, a short meaning
 * and an original example sentence. The home page card, the ticker and the weekly email all use wordOfWeek().
 * cô An can show her own word instead in Admin > Site text > Word of the week.
 */
import type { Word } from "./settings";
import { vnWeek } from "../pig/engine";

type W = Omit<Word, "slug">;

export const WORD_LIST: W[] = [
  { word: "sustainable", ipa: "/səˈsteɪ.nə.bəl/", type: "adjective", level: "B2", meaning: "able to continue for a long time without harming the environment", example: "The city wants a more sustainable way to deal with its rubbish." },
  { word: "significant", ipa: "/sɪɡˈnɪf.ɪ.kənt/", type: "adjective", level: "B2", meaning: "large or important enough to be noticed", example: "There was a significant rise in the number of cyclists last year." },
  { word: "decline", ipa: "/dɪˈklaɪn/", type: "verb", level: "B2", meaning: "to become smaller, fewer or worse", example: "Sales of newspapers have declined steadily since 2010." },
  { word: "consequence", ipa: "/ˈkɒn.sɪ.kwəns/", type: "noun", level: "B2", meaning: "a result of an action or situation, often a bad one", example: "Poor sleep can have serious consequences for students' health." },
  { word: "approach", ipa: "/əˈprəʊtʃ/", type: "noun", level: "B2", meaning: "a way of dealing with something", example: "Our teacher uses a very practical approach to grammar." },
  { word: "evidence", ipa: "/ˈev.ɪ.dəns/", type: "noun", level: "B2", meaning: "facts or signs that show something is true", example: "There is strong evidence that exercise improves memory." },
  { word: "reluctant", ipa: "/rɪˈlʌk.tənt/", type: "adjective", level: "B2", meaning: "not willing to do something", example: "Many people are reluctant to give up their cars." },
  { word: "crucial", ipa: "/ˈkruː.ʃəl/", type: "adjective", level: "B2", meaning: "extremely important", example: "Good planning is crucial in the IELTS Writing test." },
  { word: "fluctuate", ipa: "/ˈflʌk.tʃu.eɪt/", type: "verb", level: "C1", meaning: "to keep going up and down", example: "The price of rice fluctuated throughout the year." },
  { word: "outweigh", ipa: "/ˌaʊtˈweɪ/", type: "verb", level: "C1", meaning: "to be more important than something else", example: "For most families, the benefits of the new park outweigh the costs." },
  { word: "access", ipa: "/ˈæk.ses/", type: "noun", level: "B1", meaning: "the chance or right to use or reach something", example: "Every student should have access to a good library." },
  { word: "efficient", ipa: "/ɪˈfɪʃ.ənt/", type: "adjective", level: "B2", meaning: "working well without wasting time or energy", example: "Trains are a more efficient way to move goods than lorries." },
  { word: "contribute", ipa: "/kənˈtrɪb.juːt/", type: "verb", level: "B2", meaning: "to help to cause or achieve something", example: "Tourism contributes a great deal to the local economy." },
  { word: "inevitable", ipa: "/ɪˈnev.ɪ.tə.bəl/", type: "adjective", level: "C1", meaning: "certain to happen and impossible to avoid", example: "Some mistakes are inevitable when you learn a new language." },
  { word: "priority", ipa: "/praɪˈɒr.ə.ti/", type: "noun", level: "B2", meaning: "something that is more important than other things", example: "Safety must be the first priority on any building site." },
  { word: "steady", ipa: "/ˈsted.i/", type: "adjective", level: "B1", meaning: "happening at an even, regular rate", example: "The graph shows a steady increase in online shopping." },
  { word: "predict", ipa: "/prɪˈdɪkt/", type: "verb", level: "B1", meaning: "to say what you think will happen in the future", example: "Experts predict that more people will work from home by 2030." },
  { word: "obstacle", ipa: "/ˈɒb.stə.kəl/", type: "noun", level: "B2", meaning: "something that makes it difficult to do something", example: "Cost is the main obstacle to studying abroad for many students." },
  { word: "beneficial", ipa: "/ˌben.ɪˈfɪʃ.əl/", type: "adjective", level: "B2", meaning: "helpful or good for someone or something", example: "Learning music can be beneficial for young children." },
  { word: "promote", ipa: "/prəˈməʊt/", type: "verb", level: "B2", meaning: "to help something happen, grow or become popular", example: "The campaign aims to promote healthy eating in schools." },
  { word: "rural", ipa: "/ˈrʊə.rəl/", type: "adjective", level: "B2", meaning: "connected with the countryside, not towns", example: "Internet speeds are still slow in many rural areas." },
  { word: "urban", ipa: "/ˈɜː.bən/", type: "adjective", level: "B2", meaning: "connected with towns and cities", example: "Urban gardens can help to cool hot cities." },
  { word: "demand", ipa: "/dɪˈmɑːnd/", type: "noun", level: "B2", meaning: "the need or wish that people have for goods or services", example: "Demand for electric cars has grown quickly in Asia." },
  { word: "acquire", ipa: "/əˈkwaɪər/", type: "verb", level: "C1", meaning: "to get or learn something, often over time", example: "Children acquire a second language faster when they use it every day." },
  { word: "gradual", ipa: "/ˈɡrædʒ.u.əl/", type: "adjective", level: "B2", meaning: "happening slowly over a long time", example: "The chart shows a gradual rise in house prices." },
  { word: "affordable", ipa: "/əˈfɔː.də.bəl/", type: "adjective", level: "B2", meaning: "cheap enough for most people to buy", example: "The government plans to build more affordable homes." },
  { word: "alternative", ipa: "/ɒlˈtɜː.nə.tɪv/", type: "noun", level: "B2", meaning: "another possible choice", example: "Cycling is a healthy alternative to driving to work." },
  { word: "compare", ipa: "/kəmˈpeər/", type: "verb", level: "B1", meaning: "to look at how two or more things are similar or different", example: "In Task 1 you need to compare the main figures." },
  { word: "assess", ipa: "/əˈses/", type: "verb", level: "C1", meaning: "to judge the quality, size or value of something", example: "Teachers assess each student's writing every month." },
  { word: "attitude", ipa: "/ˈæt.ɪ.tʃuːd/", type: "noun", level: "B1", meaning: "what you think and feel about something", example: "Attitudes to working from home have changed a lot." },
  { word: "budget", ipa: "/ˈbʌdʒ.ɪt/", type: "noun", level: "B2", meaning: "the amount of money you have to spend on something", example: "The school spends a third of its budget on books and computers." },
  { word: "challenge", ipa: "/ˈtʃæl.ɪndʒ/", type: "noun", level: "B1", meaning: "something difficult that tests your ability", example: "Writing a clear essay in 40 minutes is a real challenge." },
  { word: "concern", ipa: "/kənˈsɜːn/", type: "noun", level: "B2", meaning: "a feeling of worry about something important", example: "There is growing concern about plastic in the ocean." },
  { word: "considerable", ipa: "/kənˈsɪd.ər.ə.bəl/", type: "adjective", level: "B2", meaning: "large in size or amount", example: "The new metro line cost a considerable amount of money." },
  { word: "constant", ipa: "/ˈkɒn.stənt/", type: "adjective", level: "B2", meaning: "staying the same, or happening all the time", example: "The temperature in the cave stays constant all year." },
  { word: "convenient", ipa: "/kənˈviː.ni.ənt/", type: "adjective", level: "B1", meaning: "easy to use or suitable for your plans", example: "Online classes are convenient for students who work." },
  { word: "awareness", ipa: "/əˈweə.nəs/", type: "noun", level: "B2", meaning: "knowing that something exists or is important", example: "The film raised awareness of how much food we waste." },
  { word: "diverse", ipa: "/daɪˈvɜːs/", type: "adjective", level: "C1", meaning: "including many different types of people or things", example: "London has a very diverse population." },
  { word: "dramatic", ipa: "/drəˈmæt.ɪk/", type: "adjective", level: "B2", meaning: "sudden and very noticeable", example: "There was a dramatic fall in visitors after the storm." },
  { word: "encourage", ipa: "/ɪnˈkʌr.ɪdʒ/", type: "verb", level: "B1", meaning: "to make someone more likely to do something", example: "Lower prices encourage people to use public transport." },
  { word: "enhance", ipa: "/ɪnˈhɑːns/", type: "verb", level: "C1", meaning: "to improve the quality or value of something", example: "Good lighting can enhance the way a room looks." },
  { word: "essential", ipa: "/ɪˈsen.ʃəl/", type: "adjective", level: "B2", meaning: "necessary and extremely important", example: "Clean water is essential for good health." },
  { word: "expand", ipa: "/ɪkˈspænd/", type: "verb", level: "B2", meaning: "to become or make something bigger", example: "The company expanded into three new countries." },
  { word: "factor", ipa: "/ˈfæk.tər/", type: "noun", level: "B2", meaning: "one of the things that cause or influence something", example: "Price is the main factor when families choose a school." },
  { word: "flexible", ipa: "/ˈflek.sə.bəl/", type: "adjective", level: "B2", meaning: "able to change easily to suit new situations", example: "Flexible working hours help parents with young children." },
  { word: "generate", ipa: "/ˈdʒen.ə.reɪt/", type: "verb", level: "B2", meaning: "to produce or create something", example: "The wind farm generates electricity for 20,000 homes." },
  { word: "potential", ipa: "/pəˈten.ʃəl/", type: "adjective", level: "B2", meaning: "possible, but not yet real", example: "The report lists the potential risks of the new airport." },
  { word: "implement", ipa: "/ˈɪm.plɪ.ment/", type: "verb", level: "C1", meaning: "to start using a plan or system", example: "The school implemented a new reading programme in May." },
  { word: "indicate", ipa: "/ˈɪn.dɪ.keɪt/", type: "verb", level: "B2", meaning: "to show that something exists or is likely to be true", example: "The results indicate that the plan is working." },
  { word: "maintain", ipa: "/meɪnˈteɪn/", type: "verb", level: "B2", meaning: "to keep something at the same level or in good condition", example: "It is hard to maintain a good diet when you are busy." },
  { word: "minority", ipa: "/maɪˈnɒr.ə.ti/", type: "noun", level: "B2", meaning: "a smaller part of a group, less than half", example: "Only a minority of students walk to school." },
  { word: "objective", ipa: "/əbˈdʒek.tɪv/", type: "noun", level: "B2", meaning: "something you plan to achieve", example: "The main objective of the course is to reach Band 7." },
  { word: "obtain", ipa: "/əbˈteɪn/", type: "verb", level: "B2", meaning: "to get something, often with some effort", example: "You need to obtain a visa before you travel." },
  { word: "overall", ipa: "/ˌəʊ.vərˈɔːl/", type: "adverb", level: "B2", meaning: "in general, when everything is considered", example: "Overall, the number of tourists rose over the period." },
  { word: "participate", ipa: "/pɑːˈtɪs.ɪ.peɪt/", type: "verb", level: "B2", meaning: "to take part in an activity", example: "All students are invited to participate in the debate." },
  { word: "proportion", ipa: "/prəˈpɔː.ʃən/", type: "noun", level: "C1", meaning: "a part or share of a whole", example: "A large proportion of the budget goes on salaries." },
  { word: "reliable", ipa: "/rɪˈlaɪ.ə.bəl/", type: "adjective", level: "B2", meaning: "that you can trust to work well or be true", example: "It is important to use reliable sources in an essay." },
  { word: "resource", ipa: "/rɪˈzɔːs/", type: "noun", level: "B2", meaning: "something useful, such as money, materials or skills", example: "Water is a precious resource in dry countries." },
  { word: "substantial", ipa: "/səbˈstæn.ʃəl/", type: "adjective", level: "C1", meaning: "large in size, value or importance", example: "The new law led to a substantial drop in pollution." },
  { word: "tend", ipa: "/tend/", type: "verb", level: "B2", meaning: "to be likely to behave in a certain way", example: "Older people tend to read printed newspapers." },
  { word: "ensure", ipa: "/ɪnˈʃɔːr/", type: "verb", level: "B2", meaning: "to make certain that something happens", example: "Teachers check every essay to ensure that nothing is missed." },
  { word: "vulnerable", ipa: "/ˈvʌl.nər.ə.bəl/", type: "adjective", level: "C1", meaning: "easily hurt or harmed", example: "Coastal towns are vulnerable to rising sea levels." },
  { word: "widespread", ipa: "/ˈwaɪd.spred/", type: "adjective", level: "C1", meaning: "happening in many places or among many people", example: "The use of smartphones is now widespread in schools." },
  { word: "guarantee", ipa: "/ˌɡær.ənˈtiː/", type: "verb", level: "B2", meaning: "to make sure that something will happen", example: "Training alone may not be enough to guarantee good teaching." },
];

/**
 * The word the site shows now: the admin's own word while "custom" is ticked (and its last day hasn't passed),
 * otherwise the automatic word of the week. `gameWord` is the Word of the Week game's answer, never shown here.
 */
export function currentWord(saved: Word, gameWord?: string, now = new Date()): Word {
  const today = new Date(now.getTime() + 7 * 3600_000).toISOString().slice(0, 10);
  if (saved.custom && saved.word.trim() && (!saved.until || today <= saved.until)) return saved;
  return wordOfWeek(now, gameWord);
}

/** Week 1 of the list (a Monday, Vietnam time), the same start as the Word of the Week game. */
const FIRST_WEEK = "2026-12-14";
const DAY = 86_400_000;

/** The Monday (YYYY-MM-DD, Vietnam time) of the week, and the list's word for it. `skip` avoids one word (the game's answer). */
export function wordOfWeek(now = new Date(), skip?: string): Word & { week: string } {
  const week = vnWeek(now);
  const n = Math.round((Date.parse(`${week}T00:00:00Z`) - Date.parse(`${FIRST_WEEK}T00:00:00Z`)) / (7 * DAY));
  const len = WORD_LIST.length;
  let i = ((n % len) + len) % len;
  if (skip && WORD_LIST[i].word.toLowerCase() === skip.toLowerCase()) i = (i + 1) % len;
  return { ...WORD_LIST[i], slug: "", week };
}
