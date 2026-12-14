/* ==========================================================================
   CHATBOT ANSWERS
   Everything the chatbot can say. Only facts that are already on this site; prices and
   "which plan has it" come from PLANS and FEATURES in Pricing.jsx.

   One entry:
     id    short unique name
     q     the question, as shown on buttons
     k     when to use it: each string is a set of word groups from words.js that must ALL be in the
           visitor's message ("price yearly" = a price word and a yearly word). The fullest match wins.
     a     answer lines: plain text, { b, t } (bold name, then text) or { b, t, s } (price row)
     link  optional button { text, href }; DEMO opens the demo details form
     topic entries with the same topic are suggested together
     icon, color   only for the entries on the start screen

   TEAM lists questions the site does not answer yet. The chatbot says so and offers WhatsApp.
   Once you have the real answer, move the entry into ANSWERS and give it an `a`.
   ========================================================================== */
import { FEATURES, PLANS } from '@/components/Pricing/Pricing';
import { FYTSI_APP, waLink } from '@/lib/base';

const rupees = n => '₹' + n.toLocaleString('en-IN');
const lower = t => t.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase());   // "Fee tracking" -> "fee tracking", "UPI" stays
const and = list => list.join(', ').replace(/, ([^,]*)$/, ' and $1');

/* "Available in Pro and Premium." for a feature name exactly as written in FEATURES */
const plansWith = name => {
    const f = FEATURES.find(x => x.name === name);
    if (!f) { console.error(`ChatBot: no feature called "${name}" in Pricing.jsx`); return 'Ask our team which plan includes it.'; }
    const has = PLANS.filter(p => f[p.id]);
    return has.length === PLANS.length ? 'Included in every plan.' : `Available in ${and(has.map(p => p.name))}.`;
};

const PRICING = { text: 'See the plans', href: '#pricing' };
const SECURITY = { text: 'Read about security', href: '/security' };
const PRIVACY = { text: 'Read the privacy policy', href: '/privacy-policy' };
const TERMS = { text: 'Read the terms', href: '/terms' };
/* form: opens the demo details form (the popup in Extras.jsx) instead of WhatsApp */
const DEMO = { text: 'Book a free demo', form: true, href: waLink("Hi FYTSI! I'd like to book a free demo for my gym.") };
export const TEAM_LINK = { text: 'Talk to our team', href: waLink('Hi FYTSI! I have a question about your gym software.') };

const planAnswer = (p, i) => ({
    id: p.id, topic: 'plans', q: `What does ${p.name} include?`, k: [p.id, `plan ${p.id}`, `price ${p.id}`, `feature ${p.id}`, `price plan ${p.id}`],
    a: [`${p.name} is ${rupees(p.month)}/month or ${rupees(p.year)}/year, per gym.`,
        `${i ? `Everything in ${PLANS[i - 1].name}, plus ` : 'It covers '}${and(p.points.map(lower))}.`],
    link: { text: 'Compare the plans', href: '#pricing' },
});

const appAnswer = FYTSI_APP.android || FYTSI_APP.ios
    ? { a: [`The FYTSI app is on ${and([FYTSI_APP.android && 'Google Play', FYTSI_APP.ios && 'the App Store'].filter(Boolean))}.`], link: { text: 'Get the app', href: '#download' } }
    : { a: ['The FYTSI app is coming soon to Google Play and the App Store. Until then, our team can show it to you in a free demo.'], link: DEMO };

export const ANSWERS = [
    /* ---------- start screen ---------- */
    { id: 'price', topic: 'plans', q: 'What is the price?', icon: 'receipt', color: '#C2410C', k: ['price', 'price plan', 'price month', 'price fytsi', 'price app'],
        a: ['We have three plans, priced per gym:', ...PLANS.map(p => ({ b: p.name, t: `${rupees(p.month)}/month`, s: `or ${rupees(p.year)}/year` }))],
        link: PRICING },
    { id: 'plans', topic: 'plans', q: 'What is in each plan?', icon: 'list', color: '#7C3AED', k: ['plan', 'plan feature', 'plan difference', 'difference', 'basic pro', 'pro premium', 'basic premium', 'basic pro premium', 'basic pro difference', 'pro premium difference', 'basic premium difference'],
        a: PLANS.map((p, i) => ({ b: p.name, t: `${i ? `Everything in ${PLANS[i - 1].name}, plus ${p.points.map(lower).join(', ')}` : p.points.map((t, n) => (n ? lower(t) : t)).join(', ')}.` })),
        link: { text: 'Compare the plans', href: '#pricing' } },
    { id: 'setup', topic: 'start', q: 'Is setup included?', icon: 'building', color: '#047857', k: ['setup', 'setup price', 'setup free', 'training', 'setup support'],
        a: ['Yes. Setup and onboarding are included in the plan, and our team guides you through it.'], link: DEMO },
    { id: 'hardware', topic: 'checkin', q: 'Do I need special hardware?', icon: 'qr', color: '#0369A1', k: ['hardware', 'hardware qr', 'hardware attendance', 'hardware phone', 'qr phone', 'attendance phone'],
        a: ['No. QR check-in works with compatible smartphones or tablets and an internet connection. You don’t need a separate QR scanner.'] },
    { id: 'online', topic: 'money', q: 'Can I collect online payments?', icon: 'card', color: '#BE123C', k: ['upi', 'online', 'payment online', 'payment upi', 'due online', 'due upi', 'payment online upi'],
        a: ['Yes, with Pro and Premium you can collect UPI payments through PhonePe. Every plan keeps your fee and dues records.'], link: PRICING },
    { id: 'upgrade', topic: 'plans', q: 'Can I upgrade later?', icon: 'trend', color: '#A16207', k: ['upgrade', 'upgrade plan', 'upgrade price', 'upgrade basic', 'upgrade pro', 'upgrade premium', 'upgrade plan pro', 'upgrade plan premium', 'upgrade basic pro', 'upgrade pro premium', 'change plan', 'change basic', 'change pro', 'change premium', 'change plan pro', 'change plan premium', 'change basic pro', 'change pro premium'],
        a: ['Please talk to our team about changing your plan and the billing terms.'],
        link: { text: 'Ask on WhatsApp', href: waLink('Hi FYTSI! I have a question about upgrading my plan.') } },
    { id: 'demo', topic: 'start', q: 'Can I see a demo first?', icon: 'calendar', color: '#4338CA', k: ['demo', 'demo free', 'demo price', 'demo start', 'demo app', 'demo fytsi'],
        a: ['Yes, the demo is free, with no obligation. Our team will walk you through FYTSI.'], link: DEMO },

    /* ---------- plans and billing ---------- */
    ...PLANS.map(planAnswer),
    { id: 'best', topic: 'plans', q: 'Which plan should I choose?', k: ['best plan', 'best', 'best price', 'best basic pro', 'best pro premium', 'best basic pro premium'],
        a: [...PLANS.map(p => ({ b: p.name, t: p.tagline })), 'Not sure? Our team can help you choose in a free demo.'], link: DEMO },
    { id: 'yearly', topic: 'plans', q: 'Is there a yearly plan?', k: ['yearly', 'yearly plan', 'yearly price', 'yearly month', 'yearly discount', 'yearly price plan', 'yearly price month'],
        a: ['Yes. Yearly plans are billed upfront and cost less than paying month by month:', ...PLANS.map(p => ({ b: p.name, t: `${rupees(p.year)}/year`, s: `saves ${rupees(p.month * 12 - p.year)} a year` }))],
        link: PRICING },
    { id: 'offer', topic: 'plans', q: 'Is there a discount?', k: ['discount', 'discount price', 'discount plan', 'discount month'],
        a: ['Our plans are at offer prices right now:', ...PLANS.map(p => ({ b: p.name, t: `${rupees(p.month)}/month`, s: `instead of ${rupees(p.monthWas)}` }))],
        link: PRICING },
    { id: 'tax', topic: 'plans', q: 'Is tax extra?', k: ['tax', 'tax price', 'tax plan'],
        a: ['Prices are in Indian Rupees. Applicable taxes such as GST are added where required and confirmed at checkout.'], link: PRICING },
    { id: 'hidden', topic: 'plans', q: 'Are there hidden fees?', k: ['hidden', 'hidden price', 'hidden due'],
        a: ['No hidden fees, and the setup fee is ₹0. Applicable taxes are added where required.'], link: TERMS },
    { id: 'cancel', topic: 'plans', q: 'Can I cancel anytime?', k: ['cancel', 'cancel plan', 'cancel price', 'cancel membership plan'],
        a: ['Yes. You can cancel at any time, and you keep access until the end of the period you have paid for.'], link: TERMS },
    { id: 'autorenew', topic: 'plans', q: 'Does my plan renew automatically?', k: ['auto renewal', 'renewal plan', 'auto renewal plan', 'renewal fytsi'],
        a: ['Yes. Plans renew automatically at the end of each period unless you cancel before the renewal date.'], link: TERMS },

    /* ---------- getting started ---------- */
    { id: 'start', topic: 'start', q: 'How do I get started?', k: ['start', 'start fytsi', 'start app', 'start plan', 'buy', 'buy plan', 'buy fytsi', 'buy app'],
        a: ['Book a free demo, choose the plan that fits your gym, and our team will guide you through the setup.'], link: DEMO },
    { id: 'what', topic: 'start', q: 'What is FYTSI?', k: ['fytsi', 'fytsi app', 'about', 'about fytsi', 'about app'],
        a: ['FYTSI is a connected gym management platform. Owners, trainers, reception teams and members each get their own access to manage memberships, attendance, payments and workouts.'], link: { text: 'See the features', href: '#why' } },
    { id: 'features', topic: 'start', q: 'What features do you have?', k: ['feature', 'feature fytsi', 'feature app'],
        a: [{ b: 'Every day', t: 'Member profiles, attendance, fee and dues tracking, reminders and announcements.' },
            { b: 'Coaching', t: 'Trainers, workout plans, diet plans and progress tracking.' },
            { b: 'Business', t: 'Revenue, expenses, reports and leads.' },
            { b: 'AI', t: 'Performance reports, an AI coach and business insights.' }, 'What you get depends on your plan.'],
        link: { text: 'Compare the plans', href: '#pricing' } },
    { id: 'app', topic: 'start', q: 'Is the app available now?', k: ['app', 'download', 'download app', 'app phone', 'app iphone', 'iphone', 'android', 'app android', 'android iphone', 'app android iphone', 'download android', 'download iphone', 'member download app'], ...appAnswer },
    { id: 'internet', topic: 'checkin', q: 'Does it need internet?', k: ['internet', 'internet app', 'internet qr', 'offline', 'offline app', 'offline qr', 'offline attendance', 'internet attendance'],
        a: ['Yes, QR check-in needs an internet connection. If your gym’s internet is weak, please talk to our team first.'], link: TEAM_LINK },

    /* ---------- members and attendance ---------- */
    { id: 'attendance', topic: 'checkin', q: 'How does attendance work?', k: ['attendance', 'member attendance', 'attendance feature', 'attendance app'],
        a: ['Every plan has manual attendance. Pro and Premium add QR self-check-in with live attendance.', 'Owners and reception can review the records anytime.'], link: PRICING },
    { id: 'qr', topic: 'checkin', q: 'How does QR check-in work?', k: ['qr', 'qr attendance', 'qr member', 'qr feature', 'qr member attendance'],
        a: ['Members check in by scanning a QR code with a compatible phone or tablet, and the visit is recorded for reception and the owner.', plansWith('QR self-check-in and live attendance')], link: PRICING },
    { id: 'members', topic: 'checkin', q: 'Can I manage my members?', k: ['member', 'member manage', 'member feature', 'member start'],
        a: ['Yes. Reception can register members, and you can keep their profiles and membership details organised in one place.', plansWith('Member profiles and membership details')], link: PRICING },
    { id: 'memberships', topic: 'checkin', q: 'Can I set my own membership plans?', k: ['membership', 'membership plan', 'membership price', 'membership member', 'member plan', 'membership price plan'],
        a: ['Yes. You set your own membership plans and prices for your gym.', plansWith('Flexible membership plans and pricing')], link: PRICING },
    { id: 'memberapp', topic: 'checkin', q: 'What do members get in the app?', k: ['member app', 'member app feature', 'member phone'],
        a: ['Members can see their membership, check in with QR, view assigned workouts and follow their progress, based on what your gym enables.', `The full member app experience: ${lower(plansWith('Full-featured member app experience'))}`], link: PRICING },
    { id: 'renewals', topic: 'money', q: 'Can I see upcoming renewals?', k: ['renewal', 'renewal member', 'renewal membership', 'renewal reminder', 'renewal member membership'],
        a: ['Yes. The owner dashboard shows active memberships and the ones coming up for renewal, and FYTSI can send automatic payment reminders.'], link: PRICING },
    { id: 'classes', topic: 'checkin', q: 'Are there rewards or class bookings?', k: ['class', 'reward', 'class reward', 'class member', 'reward member'],
        a: ['Yes: rewards, badges and group class booking.', plansWith('Rewards, badges & group class booking')], link: PRICING },
    { id: 'waiver', topic: 'checkin', q: 'Can members sign consent forms?', k: ['waiver', 'waiver member'],
        a: ['Yes. FYTSI keeps digital member consent and waiver records.', plansWith('Digital member consent & waiver records')], link: PRICING },

    /* ---------- money ---------- */
    { id: 'dues', topic: 'money', q: 'Can I track fees and dues?', k: ['due', 'payment', 'member due', 'member payment', 'payment due', 'due feature', 'member payment due', 'payment feature', 'due price'],
        a: ['Yes. You can record collections, see pending dues and open the payment history of every member.', plansWith('Fee and dues tracking')], link: PRICING },
    { id: 'cash', topic: 'money', q: 'Can I record cash payments?', k: ['cash', 'cash payment', 'cash due', 'cash upi', 'cash payment upi'],
        a: ['Yes. Reception can record cash and UPI payments and check the payment history.'], link: PRICING },
    { id: 'reminders', topic: 'money', q: 'Does it send payment reminders?', k: ['reminder', 'payment reminder', 'due reminder', 'member reminder', 'auto reminder', 'auto payment reminder', 'auto due reminder', 'member due reminder', 'member payment reminder'],
        a: ['Yes, automatic payment reminders and smart notifications.', plansWith('Automatic payment reminders and smart notifications')], link: PRICING },
    { id: 'revenue', topic: 'money', q: 'Can I track revenue and expenses?', k: ['revenue', 'expense', 'revenue expense', 'revenue month', 'expense month', 'owner revenue'],
        a: ['Yes, you can manage both in one place.', plansWith('Revenue and expense management')], link: PRICING },
    { id: 'coupons', topic: 'money', q: 'Can I create coupon codes?', k: ['coupon', 'coupon member', 'coupon discount'],
        a: ['Yes, you can create coupon codes for your members.', plansWith('Coupon codes & member account activation')], link: PRICING },
    { id: 'sell', topic: 'money', q: 'Can I sell supplements in my gym?', k: ['product', 'product sell', 'sell', 'product sell member', 'sell member', 'product member'],
        a: ['Yes. The in-gym shop lets you sell supplements, gear and merchandise.', plansWith('In-gym shop — sell supplements, gear & merchandise')], link: PRICING },

    /* ---------- owner, staff, trainers ---------- */
    { id: 'owner', topic: 'team', q: 'What can the owner see?', k: ['owner', 'dashboard', 'owner dashboard', 'owner app', 'owner feature', 'owner access'],
        a: ['One dashboard with collections, active memberships, attendance, pending payments and upcoming renewals.'], link: { text: 'See each role', href: '#roles' } },
    { id: 'reports', topic: 'team', q: 'What reports do I get?', k: ['report', 'owner report', 'attendance report', 'revenue report', 'payment report', 'report month', 'report download', 'member report', 'revenue report month'],
        a: [{ b: 'Any date range', t: `Downloadable reports. ${plansWith('Downloadable reports for any date range')}` },
            { b: 'Weekly AI reports for owners', t: plansWith('Weekly AI performance reports for gym owners') },
            { b: 'Monthly AI reports for members and trainers', t: plansWith('Monthly AI performance reports for members and trainers') }], link: PRICING },
    { id: 'reception', topic: 'team', q: 'What can reception do?', k: ['reception', 'reception app', 'reception access', 'reception feature'],
        a: ['Register members, check membership details, record payments and manage attendance from one simple workflow.'], link: { text: 'See each role', href: '#roles' } },
    { id: 'staff', topic: 'team', q: 'Can I control what staff see?', k: ['staff', 'access', 'staff access', 'trainer access', 'staff revenue', 'trainer revenue', 'access revenue', 'staff access revenue', 'trainer access revenue'],
        a: ['Yes. Each role sees only what its job needs. Trainers and front desk staff can’t see your revenue, and you can remove someone’s access when they leave.', `Custom staff roles and permissions: ${lower(plansWith('Staff roles & access permissions'))}`], link: SECURITY },
    { id: 'trainers', topic: 'team', q: 'Can I manage trainers?', k: ['trainer', 'trainer member', 'trainer app', 'trainer feature'],
        a: ['Yes. Assign members to trainers, and trainers can plan workouts and follow progress.', plansWith('Trainer and client management')], link: PRICING },
    { id: 'pt', topic: 'team', q: 'Can I manage personal training?', k: ['pt', 'pt trainer', 'pt member', 'pt plan', 'pt price', 'pt trainer member'],
        a: ['Yes, with personal training packages and session tracking.', plansWith('Personal training packages and session tracking')], link: PRICING },
    { id: 'workouts', topic: 'team', q: 'Can trainers assign workouts?', k: ['workout', 'workout plan', 'workout trainer', 'workout member', 'workout app', 'workout trainer member', 'workout trainer plan', 'workout member plan'],
        a: ['Yes. Trainers create workout plans and members open them on their phones.', plansWith('Trainer-created workout plans'), `AI-made workout and meal plans: ${lower(plansWith('AI-generated workout and meal plans'))}`], link: PRICING },
    { id: 'diet', topic: 'team', q: 'Are diet plans included?', k: ['diet', 'diet plan', 'diet member', 'diet trainer', 'diet workout', 'diet workout plan', 'diet member plan'],
        a: ['Yes, personalised diet plans.', plansWith('Personalized diet plans'), `AI-made meal plans: ${lower(plansWith('AI-generated workout and meal plans'))}`], link: PRICING },
    { id: 'progress', topic: 'team', q: 'Can members track progress?', k: ['progress', 'progress member', 'progress trainer', 'progress workout', 'progress app'],
        a: ['Yes, with body measurements and progress over time.', plansWith('Body measurements and member progress tracking')], link: PRICING },

    /* ---------- growth and AI ---------- */
    { id: 'leads', topic: 'growth', q: 'Can I track enquiries?', k: ['lead', 'lead member', 'lead feature'],
        a: ['Yes, FYTSI tracks your leads and enquiries.', plansWith('Lead and enquiry tracking')], link: PRICING },
    { id: 'announce', topic: 'growth', q: 'Can I message all my members?', k: ['announce', 'announce member', 'message member', 'announce reminder'],
        a: ['Yes, you can send gym-wide announcements and reminders.', plansWith('Gym-wide announcements and reminders')], link: PRICING },
    { id: 'chat', topic: 'growth', q: 'Is there a chat inside FYTSI?', k: ['message', 'message staff', 'message trainer', 'message app', 'message trainer member'],
        a: ['Yes, built-in chat for owners, staff and members.', plansWith('Built-in FYTSI chat for owners, staff & members')], link: PRICING },
    { id: 'marketing', topic: 'growth', q: 'Can I run promotions?', k: ['marketing', 'marketing member', 'marketing app', 'marketing report', 'marketing discount'],
        a: ['Yes: in-app promotions and marketing campaigns, with campaign analytics.', plansWith('In-app promotions & marketing campaigns')], link: PRICING },
    { id: 'ai', topic: 'growth', q: 'What can the AI do?', k: ['ai', 'ai feature', 'ai fytsi', 'ai app', 'ai member', 'ai trainer', 'ai owner', 'ai plan'],
        a: [{ b: 'Performance reports', t: plansWith('Weekly AI performance reports for gym owners') },
            { b: 'AI coach for members', t: plansWith('AI coach for members') },
            { b: 'AI workout and meal plans', t: plansWith('AI-generated workout and meal plans') },
            { b: 'Business and revenue insights', t: plansWith('AI business and revenue insights for gym owners') }], link: PRICING },
    { id: 'aireports', topic: 'growth', q: 'What are the AI reports?', k: ['ai report', 'ai report member', 'ai report owner', 'ai report trainer', 'ai revenue'],
        a: [{ b: 'For owners', t: `Every week. ${plansWith('Weekly AI performance reports for gym owners')}` },
            { b: 'For members and trainers', t: `Every month. ${plansWith('Monthly AI performance reports for members and trainers')}` }], link: PRICING },
    { id: 'wearables', topic: 'growth', q: 'Does it connect to fitness trackers?', k: ['wearable', 'wearable app', 'wearable member'],
        a: ['Yes, FYTSI has wearable and fitness tracker integration. Our team can confirm which devices work.', plansWith('Wearable and fitness tracker integration')], link: TEAM_LINK },

    /* ---------- security and data (from /security, /privacy-policy and /terms) ---------- */
    { id: 'security', topic: 'data', q: 'Is my data safe?', k: ['security', 'data', 'data security', 'data member security', 'member data', 'member security', 'app security', 'payment security', 'payment security upi'],
        a: ['Your data is encrypted while it travels and while it is stored, opened only by role, and backed up every day.'], link: SECURITY },
    { id: 'sold', topic: 'data', q: 'Do you share or sell my data?', k: ['privacy', 'data sell', 'data share', 'data privacy', 'member data share', 'member data sell', 'privacy member'],
        a: ['We never sell your data and never share it with advertisers. A few service providers, such as cloud hosting and SMS, handle it only to run FYTSI.'], link: PRIVACY },
    { id: 'backup', topic: 'data', q: 'What if I lose my phone?', k: ['backup', 'data backup', 'phone lost', 'lost data', 'lost', 'lost phone data', 'change phone'],
        a: ['Your records don’t depend on one phone. They are backed up every day, so you can sign in on a new phone and carry on.'], link: SECURITY },
    { id: 'export', topic: 'data', q: 'Can I export my data?', k: ['export', 'data export', 'data download', 'export member', 'data member export'],
        a: ['Yes. Your data belongs to your gym. Ask for a full export at any time by writing to contact@fytsi.com.'], link: { text: 'Email us', href: 'mailto:contact@fytsi.com' } },
    { id: 'delete', topic: 'data', q: 'Can my data be deleted?', k: ['delete', 'data delete', 'delete fytsi', 'member delete data'],
        a: ['Yes. Write to contact@fytsi.com to close your account or delete your data. Gym members should ask their gym first. Some records may be kept where the law requires it.'], link: PRIVACY },
    { id: 'login', topic: 'data', q: 'How do I sign in?', k: ['login', 'login app', 'login member', 'login staff', 'login trainer', 'login phone'],
        a: ['With your verified mobile number and a one-time code, so there is no password to remember.'], link: SECURITY },

    /* ---------- company ---------- */
    { id: 'contact', topic: 'company', q: 'How can I contact you?', k: ['contact', 'contact phone', 'contact fytsi', 'support', 'contact support', 'support fytsi'],
        a: [{ b: 'Phone and WhatsApp', t: '+91 77940 64866' }, { b: 'Email', t: 'contact@fytsi.com' }], link: TEAM_LINK },
    { id: 'company', topic: 'company', q: 'Who makes FYTSI?', k: ['company', 'company fytsi', 'company about', 'company owner', 'fytsi owner'],
        a: ['FYTSI is a product of Ramagiri Essor Private Limited, a company registered in India.'], link: { text: 'Read our story', href: '#story' } },
    { id: 'store', topic: 'company', q: 'When does the FYTSI Store open?', k: ['store', 'store fytsi', 'store product', 'product fytsi', 'buy product'],
        a: ['The FYTSI Store is coming soon, with fitness essentials such as shakers, bands and apparel. Products can’t be ordered yet.'],
        link: { text: 'Notify me', href: waLink('Hi FYTSI! Please notify me when the FYTSI Shop launches.') } },

    /* ---------- small talk ---------- */
    { id: 'hi', quiet: true, q: 'Hello', k: ['hi'], a: ['Hello! Ask me about prices, features, attendance, payments or a free demo.'] },
    { id: 'thanks', quiet: true, q: 'Thank you', k: ['thanks', 'bye', 'thanks bye'], a: ['You’re welcome! If you need anything else, just ask.'] },
    { id: 'human', quiet: true, q: 'Talk to a person', k: ['human', 'human contact', 'human support'], a: ['Of course. Our team is on WhatsApp.'], link: TEAM_LINK },
    { id: 'bot', quiet: true, q: 'Are you a robot?', k: ['bot', 'bot ai', 'bot human'], a: ['Yes, I’m FYTSI’s chatbot. I give ready answers to common questions, and our team can help with the rest.'], link: TEAM_LINK },
];

/* Not answered anywhere on the site yet. `a` holds only the part that is known. */
const TEAM = [
    { id: 't-biometric', q: 'Does it work with biometric machines?', k: ['biometric', 'biometric attendance', 'biometric hardware', 'biometric attendance hardware'], a: 'FYTSI records attendance manually or by QR check-in.' },
    { id: 't-branches', q: 'Can I manage several branches?', k: ['branch', 'branch price', 'branch app', 'branch plan'], a: 'Yes, FYTSI has multi-branch support, and plans are priced per gym.' },
    { id: 't-trial', q: 'Is there a free trial?', k: ['trial', 'free', 'trial free', 'free app', 'free plan', 'trial basic', 'trial pro', 'trial premium', 'trial plan', 'trial app', 'free fytsi'], a: 'The demo is free.' },
    { id: 't-refund', q: 'Can I get a refund?', k: ['refund', 'refund payment', 'refund cancel', 'refund plan'] },
    { id: 't-limit', q: 'Is there a member limit?', k: ['limit', 'limit member', 'limit plan', 'limit basic', 'limit pro', 'limit premium', 'limit staff', 'limit trainer', 'limit plan member'] },
    { id: 't-import', q: 'Can I move my existing data?', k: ['import', 'import data', 'import member', 'import member data'] },
    { id: 't-whatsapp', q: 'Are reminders sent on WhatsApp or SMS?', k: ['whatsapp reminder', 'sms', 'sms reminder', 'whatsapp sms', 'whatsapp member', 'whatsapp payment reminder', 'whatsapp due reminder', 'whatsapp announce'], a: 'FYTSI sends automatic payment reminders and notifications.' },
    { id: 't-language', q: 'Which languages does the app support?', k: ['language', 'language app'] },
    { id: 't-payroll', q: 'Does it handle staff salaries?', k: ['payroll', 'payroll staff', 'payroll trainer'] },
    { id: 't-invoice', q: 'Can I create GST invoices?', k: ['invoice', 'invoice tax', 'invoice member', 'invoice payment'] },
    { id: 't-desktop', q: 'Can I use it on a computer?', k: ['desktop', 'desktop app', 'desktop fytsi'] },
    { id: 't-place', q: 'Where is your office?', k: ['place', 'place company', 'place fytsi', 'place contact'], a: 'We are a company registered in India.' },
    { id: 't-hours', q: 'What are your support hours?', k: ['hours', 'hours support', 'hours contact'] },
    { id: 't-datahome', q: 'Where is my data stored?', k: ['place data', 'server', 'server data', 'place data server'], a: 'Your data is stored encrypted and backed up every day.' },
    { id: 't-emi', q: 'Can I pay in instalments?', k: ['emi', 'emi payment', 'emi due', 'emi price'], a: 'You can pay monthly or yearly.' },
    { id: 't-integrate', q: 'Does it connect to other software?', k: ['integrate', 'integrate app'] },
];

ANSWERS.push(...TEAM.map(({ a, ...t }) => ({
    ...t, topic: 'team-only', quiet: true,
    a: [...(a ? [a] : []), `${a ? 'For the rest' : 'I don’t have a confirmed answer to that yet'}, please check with our team on WhatsApp.`],
    link: { text: 'Ask on WhatsApp', href: waLink(`Hi FYTSI! ${t.q}`) },
})));
