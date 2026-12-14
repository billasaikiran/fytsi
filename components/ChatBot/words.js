/* ==========================================================================
   CHATBOT WORDS
   How the chatbot understands a typed message (English, Telugu, and Telugu or Hindi in English letters).
   WORDS: group name -> words and phrases that mean the same thing (separated by commas).
   The groups are used in `k` in answers.js. If the chatbot misses a word, add it here.
   Word endings (dharalu, ధరలు, trainers) and small spelling mistakes are handled by the code below.
   ========================================================================== */
const WORDS = {
    // plans and billing
    price: 'price, prices, pricing, cost, costs, rate, rates, charge, charges, amount, how much, rupees, entha, enta, yentha, yenta, dhara, dharalu, dara, daralu, kharchu, karchu, kitna, kitne, daam, kimat, keemat, pric, prce, prise, ధర, ఖర్చు, ఎంత, రేటు, రేట్, ప్రైస్, కాస్ట్, రూపాయ',
    plan: 'plan, plans, package, packages, subscription, subscriptions, pack, ప్లాన్, ప్యాకేజ్, ప్యాకేజీ, సబ్‌స్క్రిప్షన్',
    basic: 'basic, బేసిక్',
    pro: 'pro, ప్రో',
    premium: 'premium, ప్రీమియం',
    month: 'month, months, monthly, nela, nelaki, nelaku, mahina, per month, నెల',
    yearly: 'year, years, yearly, annual, annually, yearly plan, samvatsaram, samvatsaraniki, saal, సంవత్సర, ఏడాది, ఇయర్',
    discount: 'discount, discounts, offer, offers, deal, thaggimpu, taggimpu, thaggistara, taggistara, less price, reduce price, డిస్కౌంట్, ఆఫర్, తగ్గింపు, తగ్గిస్తారా',
    tax: 'tax, taxes, gst, పన్ను, టాక్స్, ట్యాక్స్, జీఎస్టీ, జిఎస్టి',
    hidden: 'hidden, extra charge, extra charges, extra fee, extra fees, additional charges, additional cost',
    cancel: 'cancel, cancellation, cancelling, stop subscription, unsubscribe, quit, raddu, రద్దు, క్యాన్సిల్, క్యాన్సల్',
    refund: 'refund, refunds, refundable, money back, రీఫండ్',
    upgrade: 'upgrade, upgrading, downgrade, అప్‌గ్రేడ్',
    change: 'change, switch, marchu, marchachu, marchukovacha, మార్చ',
    difference: 'difference, differences, compare, comparison, vs, versus, theda, teda, తేడా',
    best: 'best, recommend, recommended, suggest, suitable, which plan, better, right plan, manchidi, manchi, మంచిది, మంచి, బెస్ట్',
    free: 'free, uchitham, uchitam, uchithanga, muft, ఉచిత, ఫ్రీ',
    trial: 'trial, trail, free trial, trial period, ట్రయల్',
    emi: 'emi, instalment, instalments, installment, installments, part payment, vayida, వాయిదా',
    limit: 'limit, limits, how many, maximum, unlimited, entha mandi, enta mandi, yentha mandi, ఎంత మంది, ఎంతమంది, లిమిట్',

    // getting started
    demo: 'demo, demos, demonstration, show me, walkthrough, book demo, free demo, dikhao, డెమో',
    setup: 'setup, set up, onboarding, install, installation, implementation, configure, సెటప్, ఇన్‌స్టాల్',
    training: 'training for staff, teach us, staff training, nerpistara, నేర్పిస్తారా',
    start: 'start, started, begin, get started, join, register, signup, sign up, create account, modalu, start cheyali, shuru, ప్రారంభ, మొదలు, స్టార్ట్',
    buy: 'buy, purchase, order, konali, konadam, konachu, kavali, tisukovali, teesukovali, kharidna, కొనాలి, కొనడం, కావాలి, తీసుకోవాలి',
    about: 'what is this, what do you do, about you, tell me about, explain, details, information, info, ante enti, idi enti, enti idi, vivaralu, అంటే ఏమిటి, అంటే ఏంటి, ఇది ఏమిటి, ఇదేంటి, వివరాలు',
    fytsi: 'fytsi, fitsi, fytsy, fitzy, fytzi, ఫిట్సీ, ఫిట్సి, ఫైట్సీ, ఫైట్సి',
    feature: 'feature, features, functions, modules, options, capabilities, services, what can it do, em untayi, emi untayi, ఫీచర్, సదుపాయ, ఆప్షన్',
    app: 'app, apps, application, software, యాప్, ఆప్, సాఫ్ట్‌వేర్',
    download: 'download, play store, playstore, google play, app store, appstore, డౌన్‌లోడ్, ప్లే స్టోర్',
    android: 'android, samsung, ఆండ్రాయిడ్',
    iphone: 'iphone, ios, apple, ipad, ఐఫోన్',
    phone: 'phone, phones, mobile, mobiles, smartphone, tablet, tablets, ఫోన్, మొబైల్',
    desktop: 'desktop, computer, laptop, pc, windows, web version, browser, కంప్యూటర్, ల్యాప్‌టాప్',
    internet: 'internet, wifi, network, net, data connection, ఇంటర్నెట్, వైఫై, నెట్',
    offline: 'offline, without internet, no internet, net lekunda, internet lekunda, ఆఫ్‌లైన్, నెట్ లేకుండా, ఇంటర్నెట్ లేకుండా',
    hardware: 'hardware, device, devices, machine, machines, scanner, equipment, parikaram, మెషిన్, స్కానర్, పరికర, హార్డ్‌వేర్, డివైస్',
    biometric: 'biometric, biometrics, fingerprint, finger print, thumb, face recognition, face id, turnstile, essl, బయోమెట్రిక్, వేలిముద్ర',
    language: 'language, languages, telugu, hindi, english, tamil, kannada, bhasha, basha, భాష, తెలుగు, హిందీ',
    import: 'import, migrate, migration, existing data, old data, excel, transfer data, move data, patha data, ఎక్సెల్, పాత డేటా',
    integrate: 'integrate, integration, integrations, api, tally, zapier, third party, connect with, connect to other, other software',

    // members and attendance
    member: 'member, members, client, clients, customer, customers, sabhyulu, sabhyudu, సభ్యు, మెంబర్, కస్టమర్',
    membership: 'membership, memberships, సభ్యత్వ, మెంబర్‌షిప్',
    manage: 'manage, managing, management, మేనేజ్',
    attendance: 'attendance, attendence, checkin, checkins, check in, check ins, hajaru, hajari, hazri, entry register, హాజరు, అటెండెన్స్, అటెండన్స్, చెకిన్, చెక్ ఇన్',
    qr: 'qr, qr code, scan, scanning, క్యూఆర్, క్యూ ఆర్, స్కాన్',
    renewal: 'renewal, renewals, renew, expiry, expire, expired, expiring, రెన్యువల్, గడువు, రెన్యూ',
    auto: 'automatic, automatically, auto, autopay, ఆటోమేటిక్',
    class: 'class, classes, zumba, yoga, batch, batches, slot, slots, booking, క్లాస్, బ్యాచ్, యోగా',
    reward: 'reward, rewards, badge, badges, points, loyalty, streak, gamification, రివార్డ్',
    waiver: 'waiver, waivers, consent, consent form, agreement form, సమ్మతి',

    // money
    payment: 'payment, payments, pay, paying, collection, collections, collect, chellimpu, chellinchali, kattali, paisa, paise, dabbu, dabbulu, చెల్లింపు, చెల్లించ, డబ్బు, పేమెంట్, కలెక్షన్, కట్టాలి',
    due: 'due, dues, fee, fees, pending, unpaid, balance, baki, bakaya, bakayi, బాకీ, బకాయి, ఫీజు, ఫీజ్, పెండింగ్',
    online: 'online, card, cards, credit card, debit card, netbanking, net banking, gateway, razorpay, ఆన్‌లైన్, కార్డ్',
    upi: 'upi, phonepe, phone pe, gpay, google pay, paytm, యూపీఐ, యుపిఐ, ఫోన్‌పే, ఫోన్ పే, గూగుల్ పే',
    cash: 'cash, nagadu, క్యాష్, నగదు',
    reminder: 'reminder, reminders, remind, notification, notifications, alert, alerts, gurthu, gurtu, గుర్తు, రిమైండర్, నోటిఫికేషన్',
    revenue: 'revenue, income, profit, sales, earnings, turnover, adayam, aadayam, labham, ఆదాయ, లాభ, రెవెన్యూ',
    expense: 'expense, expenses, spending, kharchulu, ఖర్చులు, ఎక్స్‌పెన్స్',
    invoice: 'invoice, invoices, bill, bills, receipt, receipts, billing invoice, బిల్, ఇన్వాయిస్, రసీదు',
    coupon: 'coupon, coupons, promo code, voucher, కూపన్',
    product: 'product, products, supplement, supplements, protein, merchandise, shaker, dumbbell, dumbbells, సప్లిమెంట్, ప్రోటీన్, ప్రొడక్ట్',
    sell: 'sell, selling, sold, resell, ammachu, ammukovacha, ammali, ammutara, అమ్మ, అమ్ముతారా, అమ్ముకోవ',
    store: 'store, shop, fytsi store, fytsi shop, స్టోర్, షాప్',

    // people and work
    owner: 'owner, owners, yajamani, proprietor, యజమాని, ఓనర్',
    dashboard: 'dashboard, overview, డాష్‌బోర్డ్, డ్యాష్‌బోర్డ్',
    report: 'report, reports, analytics, statistics, stats, రిపోర్ట్, నివేదిక',
    reception: 'reception, receptionist, front desk, frontdesk, రిసెప్షన్',
    staff: 'staff, employee, employees, team members, sibbandi, స్టాఫ్, సిబ్బంది, ఉద్యోగ',
    access: 'access, permission, permissions, role, roles, restrict, యాక్సెస్, అనుమతి',
    trainer: 'trainer, trainers, coach, coaches, instructor, ట్రైనర్, కోచ్, శిక్షకు',
    payroll: 'payroll, salary, salaries, wages, jeetham, jeetam, jeethalu, commission, జీతం, జీతాలు, శాలరీ',
    pt: 'pt, personal training, personal trainer, పర్సనల్ ట్రైనింగ్, పర్సనల్ ట్రైనర్',
    workout: 'workout, workouts, exercise, exercises, vyayamam, వ్యాయామ, వర్కౌట్',
    diet: 'diet, diets, meal, meals, nutrition, food, aaharam, aharam, ఆహార, డైట్',
    progress: 'progress, measurement, measurements, bmi, body measurements, transformation, purogathi, పురోగతి, ప్రోగ్రెస్',

    // growth and AI
    lead: 'lead, leads, enquiry, enquiries, inquiry, inquiries, prospects, crm, follow up, లీడ్, ఎంక్వైరీ',
    announce: 'announcement, announcements, announce, broadcast, notice, all members, prakatana, ప్రకటన',
    message: 'message, messages, chat, messaging, మెసేజ్, చాట్, సందేశ',
    sms: 'sms, text message, text messages, ఎస్ఎంఎస్',
    whatsapp: 'whatsapp, whats app, watsapp, వాట్సాప్, వాట్సప్',
    marketing: 'marketing, campaign, campaigns, promotion, promotions, advertise, advertising, ads, మార్కెటింగ్, ప్రమోషన్',
    ai: 'ai, artificial intelligence, ai coach, machine learning, ఏఐ, ఎఐ',
    wearable: 'wearable, wearables, smartwatch, smart watch, watch, fitbit, fitness tracker, fitness trackers, fitness band, apple watch, వాచ్',

    // security and data
    security: 'secure, security, safe, safety, encrypted, encryption, protected, hack, hacked, bhadratha, bhadrata, surakshitham, భద్ర, సురక్షిత, సేఫ్, సెక్యూరిటీ',
    data: 'data, records, details safe, samacharam, డేటా, సమాచార, రికార్డ్',
    privacy: 'privacy, private, confidential, dpdp, gopyatha, గోప్య, ప్రైవసీ',
    share: 'share, sharing, third parties, advertisers',
    backup: 'backup, backups, back up, బ్యాకప్',
    lost: 'lost, lose my phone, lose phone, stolen, broken, damaged, poyindi, pothe, పోయింది, పోతే',
    export: 'export, exporting, take my data, ఎక్స్‌పోర్ట్',
    delete: 'delete, deleted, erase, remove, close account, close my account, theseyali, తొలగించ, డిలీట్',
    login: 'login, log in, signin, sign in, password, otp, one time code, లాగిన్, పాస్‌వర్డ్, ఓటీపీ',
    server: 'server, servers, hosted, hosting, cloud, సర్వర్',

    // company and small talk
    contact: 'contact, contacts, phone number, mobile number, email, mail, call, call me, number, reach you, samparkinchali, సంప్రదించ, ఫోన్ నంబర్, ఫోన్ నెంబర్, నంబర్, నెంబర్, కాల్, ఈమెయిల్',
    support: 'support, help, helpline, assistance, issue, problem, complaint, not working, sahayam, samasya, సహాయ, సమస్య, సపోర్ట్',
    hours: 'hours, timing, timings, working hours, what time, opening time, samayam, టైమింగ్, సమయ',
    place: 'where, location, address, office, city, ekkada, yekkada, kahan, ఎక్కడ, ఆఫీస్, అడ్రస్, చిరునామా',
    branch: 'branch, branches, multi branch, multiple gyms, two gyms, 2 gyms, 3 gyms, many gyms, more than one gym, multiple locations, chain, franchise, బ్రాంచ్, రెండు జిమ్',
    company: 'company, founder, ceo, who made, who owns, who built, who created, who makes, our story, evaru chesaru, కంపెనీ, ఫౌండర్, ఎవరు',
    hi: 'hi, hii, hiii, hello, helo, hey, hai there, good morning, good afternoon, good evening, namaste, namaskaram, namaskar, vanakkam, హాయ్, హలో, నమస్తే, నమస్కార',
    thanks: 'thanks, thank you, thankyou, thank u, thx, tq, ok, okay, great, super, nice, dhanyavadalu, dhanyavadamulu, shukriya, ధన్యవాద, థాంక్స్, థ్యాంక్స్, సరే, ఓకే',
    bye: 'bye, goodbye, see you, బై',
    human: 'human, person, real person, agent, executive, talk to someone, talk to team, sales team, speak to, matladali, మాట్లాడాలి, మనిషి',
    bot: 'bot, robot, chatbot, are you real, who are you, your name, nuvvu evaru, meeru evaru, nee peru, రోబో, నువ్వు ఎవరు, మీరు ఎవరు, మీ పేరు',
};

/* Words that say little on their own, so they are ignored */
const SKIP = `a an the is are am was be been being do does did can could will would shall should may might must have has had i me my mine we us our you your it its this that these those he she they them their
    to of in on at by for from with without and or but if so as than then there here what which who whom when why how any some all every each more most much many very just also too only not no yes yeah please pls plz
    want need know get give take make use used using works work working see show tell say ask like looking look possible available provide provides include included includes including offer support supports
    sir madam mam bro anna boss ji gym gyms gymki fitness center centre studio business new now today one two thing things something system tool platform good track tracking keep add added adding run send sending sent stop personal personally
    ki ku lo la ga ni nu na nenu naku naaku maaku maku meeru meru mee mi nuvvu idi adi ee aa em emi enti ento ela yela unda undi undha unna unnaya unnayi untundi untunda vundi vunda undaa cheyyali cheyali cheyyacha cheyacha cheyochu cheyyochu chestara chestaru chestundi chestunda avuthunda avutunda kuda kooda inka leda ledu kani mari cheppandi cheppu ivvandi istara isthara ayithe aithe telusukovali chala andi garu oka daniki eppudu vastundi vastunda vastadi
    hai hain kya kaise ka ke ko se mein mera mere aap hum chahiye karna kar sakte sakta batao bhai nahi aur
    జిమ్ జిమ్‌కి మా మాకు నాకు నా నేను మీ మీరు మీకు ఇది అది ఈ ఆ ఏమి ఏమిటి ఏంటి ఎలా ఉంది ఉందా ఉన్నాయి ఉన్నాయా ఉంటుంది ఉంటుందా చేయాలి చేయవచ్చా చేయొచ్చా చేయగలనా చేస్తుందా చేస్తారా చేసుకోవచ్చా అవుతుందా కూడా ఇంకా లేదా లేదు కానీ మరి చెప్పండి చెప్పు ఇవ్వండి ఇస్తారా అయితే గురించి దయచేసి అండి గారు చాలా ఒక కు కి లో జిమ్‌లో జిమ్‌కు ఉన్నారు మంది ఏముంది ఏమున్నాయి వెళ్తుందా వస్తుందా పంపిస్తారా ఇవ్వొచ్చా చేయవచ్చు ట్రాక్ ఎప్పుడు`;

/* How much a group counts. Not listed = 1. Low = says little about what is being asked. */
const WEIGHT = { price: 1.1, plan: .5, member: .5, manage: .2, app: .5, phone: .5, fytsi: .2, month: .3, feature: .6, data: .7, owner: .6, staff: .8, start: .6, buy: .4, support: .7, free: .7, about: .5, auto: .4, hi: .1, thanks: .1, bye: .1, whatsapp: .6 };
const weight = g => WEIGHT[g] ?? 1;

/* lower case, no punctuation or invisible joiners: "Check-in?" -> "check in" */
const clean = t => t.normalize('NFC').toLowerCase().replace(/[​-‍﻿'’]/g, '').replace(/₹/g, ' rupees ').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
const isLatin = w => /^[a-z0-9]+$/.test(w);

const INDEX = new Map();   // cleaned word or phrase -> group
for (const [group, list] of Object.entries(WORDS)) for (const w of list.split(',')) if (!INDEX.has(clean(w))) INDEX.set(clean(w), group);
const SKIPPED = new Set(SKIP.split(/\s+/).map(clean));
const SINGLE = [...INDEX.keys()].filter(w => !w.includes(' '));

/* true if b can be made from a with at most `max` typing mistakes (a swapped pair counts as one) */
function close(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return false;
    let before = [], prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const row = [i];
        for (let j = 1; j <= b.length; j++) {
            row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
        }
        before = prev;
        prev = row;
    }
    return prev[b.length] <= max;
}

/* the group of one word: with an ending ("trainerlu", "ధరలు"), then with a spelling mistake ("attendnce") */
function groupOf(word) {
    const latin = isLatin(word);
    let best = '';
    for (const w of SINGLE) {
        if (w.length <= best.length || !word.startsWith(w) || isLatin(w) !== latin) continue;
        if (latin ? w.length >= 5 && word.length - w.length <= 4 : w.length >= 2) best = w;
    }
    if (best) return INDEX.get(best);
    if (!latin || word.length < 4) return null;
    for (const max of word.length >= 8 ? [1, 2] : [1]) {
        const hit = SINGLE.find(w => isLatin(w) && w[0] === word[0] && Math.max(w.length, word.length) >= 5 && w.length >= 4 && close(word, w, max));
        if (hit) return INDEX.get(hit);
    }
    return null;
}

/* message -> the word groups in it, and how many words were not understood */
export function understand(message) {
    const words = clean(message).split(' ').filter(Boolean);
    const groups = new Set();
    let unknown = 0;
    for (let i = 0; i < words.length; i++) {
        let n = Math.min(5, words.length - i);
        while (n > 0 && !INDEX.has(words.slice(i, i + n).join(' '))) n--;
        if (n) { groups.add(INDEX.get(words.slice(i, i + n).join(' '))); i += n - 1; continue; }
        if (SKIPPED.has(words[i]) || /^\d+$/.test(words[i])) continue;
        const g = groupOf(words[i]);
        if (g) groups.add(g); else unknown++;
    }
    return { groups, unknown };
}

/* Finds the answer to a typed message.
   hit: the matching entry, or null when not sure. near: other entries about the same words, best first. */
export function findAnswer(message, answers) {
    const { groups, unknown } = understand(message);
    const total = [...groups].reduce((s, g) => s + weight(g), 0) + Math.min(unknown, 4) * .5;
    const ranked = answers.map(entry => {
        let full = 0, part = 0;
        for (const rule of entry.k) {
            const need = rule.split(' ');
            const got = need.filter(g => groups.has(g)).reduce((s, g) => s + weight(g), 0);
            if (need.every(g => groups.has(g))) full = Math.max(full, got);
            part = Math.max(part, got);
        }
        return { entry, full, part };
    }).filter(r => r.part).sort((a, b) => b.full - a.full || b.part - a.part);
    const top = ranked[0];
    const hit = top && top.full && top.full / total >= .5 ? top.entry : null;
    return { hit, near: ranked.filter(r => r.entry !== hit && !r.entry.quiet && r.part >= .5).map(r => r.entry) };
}
