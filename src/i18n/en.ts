/**
 * English translations — the source-of-truth dictionary.
 * Keys are flat, dot-separated strings. zh.ts and ms.ts mirror these keys.
 */

export const en: Record<string, string | string[]> = {
  /* meta & chrome */
  'meta.title': 'Duomi | Smart cleaning, better living',
  'meta.description':
    'Duomi — Smart cleaning, better living. Three robot vacuums, from RM499. Compare models, find your match in five questions and shop with confidence.',
  'skipLink': 'Skip to main content',
  'lang.label': 'Language',

  /* nav */
  'nav.home': 'Home',
  'nav.products': 'Our products',
  'nav.compare': 'Compare models',
  'nav.technology': 'Smart technology',
  'nav.reviews': 'Recommendations and reviews',
  'nav.support': 'Support',
  'nav.about': 'About us and contact',
  'nav.cart': 'Open shopping cart, {count} items',
  'nav.cartOne': 'Open shopping cart, 1 item',
  'nav.menuOpen': 'Open menu',
  'nav.menuClose': 'Close menu',
  'nav.main': 'Main navigation',
  'nav.mobile': 'Mobile navigation',
  'brand.home': 'Duomi home',

  /* footer */
  'footer.shop': 'Shop',
  'footer.learn': 'Learn',
  'footer.help': 'Get help',
  'footer.faq': 'Questions and answers',
  'footer.guide': 'User guide',
  'footer.warranty': 'Warranty',
  'footer.contact': 'Contact us',
  'footer.follow': 'Follow Duomi',
  'footer.blurb':
    'Duomi helps Malaysian homes pick the right robot vacuum — with honest comparisons, plain-language technology guides and a smart matcher that takes the guesswork out of choosing.',
  'footer.rights': '© 2026 Duomi. All rights reserved.',
  'footer.deliveryNote':
    'Prices are in Malaysian ringgit. Delivery costs RM12 — free when you spend RM200 or more.',
  'social.facebook': 'Duomi on Facebook',
  'social.instagram': 'Duomi on Instagram',
  'social.tiktok': 'Duomi on TikTok',
  'social.youtube': 'Duomi on YouTube',

  /* home */
  'home.hero.kicker': 'Clean floors. Free evenings.',
  'home.hero.title': 'A smarter home starts with Duomi.',
  'home.hero.lede': 'Find the model that fits your home and your budget.',
  'home.hero.ctaProducts': 'Our products',
  'home.hero.ctaCompare': 'Compare models',
  'home.hero.trust1': 'Three robot vacuums, from RM499',
  'home.hero.trust2': 'Find yours in five questions',
  'home.stats.1n': '3',
  'home.stats.1t': 'robot vacuums',
  'home.stats.2n': '5',
  'home.stats.2t': 'questions to your match',
  'home.stats.3n': '7',
  'home.stats.3t': 'features explained',
  'home.stats.4n': '0',
  'home.stats.4t': 'subscriptions or hidden fees',
  'home.nohw.kicker': 'No homework needed.',
  'home.nohw.title': 'Smart cleaning, made simple.',
  'home.nohw.lede':
    'We do the research so you do not have to — and we keep every explanation short.',
  'home.nohw.1t': 'LiDAR, in a few words.',
  'home.nohw.1p':
    'The smart parts, explained in plain language — so you know what you are paying for.',
  'home.nohw.2t': 'One table.',
  'home.nohw.2p': 'Every model, every spec, side by side. No tabs, no hunting, no fine print.',
  'home.nohw.3t': 'Five questions.',
  'home.nohw.3p': 'Answer five quick questions and get a clear recommendation, with the reasoning.',
  'home.lineup.kicker': 'The line-up',
  'home.lineup.title': 'How much help would you like?',
  'home.lineup.lede': 'Three models, three levels of hands-off. Pick the one that fits your week.',
  'home.seeAll': 'See all products',
  'home.steps.kicker': 'Three steps to the right one.',
  'home.steps.title': 'Comparing should be the easy part.',
  'home.steps.lede': 'No jargon, no guesswork — just three simple steps.',
  'home.steps.1t': 'See every model in one table.',
  'home.steps.1p': 'Prices, features and what each model does best — all in one place.',
  'home.steps.2t': 'Compare side by side.',
  'home.steps.2p': 'The details that matter, next to each other, so nothing is missed.',
  'home.steps.3t': 'Choose with confidence.',
  'home.steps.3p': 'A clear pick for your home and budget — then straight to the cart.',
  'home.steps.cta': 'Compare models',
  'home.promo.longDay.title': 'Long day?',
  'home.promo.longDay.text':
    'Set a schedule and let Duomi clean while you are out. You come home to tidy floors.',
  'home.promo.longDay.cta': 'See the user guide',
  'home.promo.owner.title': 'Already have a Duomi?',
  'home.promo.owner.text':
    'Find the user guide, a maintenance schedule, fault codes and warranty answers.',
  'home.promo.owner.cta': 'Get help',
  'home.reviews.kicker': 'What people say',
  'home.reviews.title': 'Homes like yours',
  'home.reviews.lede': 'Real households, real routines — here is how Duomi fits into them.',
  'home.seeAllReviews': 'See all recommendations and reviews',
  'home.cta.title': 'Not sure which Duomi fits your home?',
  'home.cta.text':
    'Answer five quick questions and get a clear recommendation — with the reasoning behind it.',
  'home.cta.match': 'Get my recommendation',
  'home.cta.browse': 'Browse all products',

  /* products page */
  'products.kicker': 'Our products',
  'products.title': 'Three robot vacuums, from RM499',
  'products.lede':
    'Search, filter by price or feature, and read every spec before you decide. Simple to advanced — pick the model that fits your home.',
  'products.filters': 'Filters',
  'products.clearAll': 'Clear all ({count})',
  'products.search': 'Search',
  'products.searchPlaceholder': 'e.g. LiDAR, mop, budget…',
  'products.budget': 'Budget',
  'products.mustHave': 'Must-have',
  'products.showing': 'Showing {shown} of {total} models',
  'products.showingFiltered': 'Showing {shown} of {total} models with your filters',
  'products.emptyTitle': 'No models match those filters',
  'products.emptyText':
    'Try a different keyword, relax the price range, or untick a feature or two.',
  'products.reset': 'Reset all filters',
  'products.delivery':
    'Prices are in Malaysian ringgit. Delivery costs RM12 — it is free when you spend RM200 or more.',
  'price.all': 'All prices',
  'price.under500': 'Below RM500',
  'price.mid': 'RM500 – RM1,000',
  'price.over1000': 'Above RM1,000',
  'feature.app': 'App control',
  'feature.lidar': 'Maps my rooms (LiDAR)',
  'feature.avoid': 'Avoids obstacles',
  'feature.mop': 'Washes its own mop',
  'feature.dust': 'Empties its own dust',

  /* product cards & modal */
  'card.viewDetails': 'View Details',
  'detail.backToProducts': 'Back to products',
  'card.addToCart': 'Add to Cart',
  'card.added': 'Added',
  'card.announce': '{name} added to your cart.',
  'modal.close': 'Close product details',
  'modal.price': 'Price',
  'modal.keyFeatures': 'Key features',
  'modal.atAGlance': 'At a glance',
  'modal.delivery': 'Delivery costs RM12 — free when you spend RM200 or more.',
  'modal.qtyDecrease': 'Decrease quantity for {name}',
  'modal.qtyIncrease': 'Increase quantity for {name}',
  'rating.label': 'Rated {value} out of 5',

  /* compare page */
  'compare.kicker': 'Compare models',
  'compare.title': 'Answer five questions, or go straight to the table',
  'compare.lede':
    'Smart Model Matching recommends the right Duomi for your home — then the side-by-side table lets you check every detail for yourself.',
  'matcher.title': 'Smart Model Matching',
  'matcher.intro': 'Answer a few questions and we will recommend the best robot vacuum for you.',
  'matcher.progress': '{answered} of {total} questions answered',
  'matcher.submit': 'Get my recommendation',
  'matcher.hint': 'Answer all five questions to see your personal match.',
  'q.budget': 'What is your budget?',
  'q.budget.hint': 'Pick the range that feels comfortable for you.',
  'q.budget.below500': 'Below RM500',
  'q.budget.mid': 'RM500 – RM1,000',
  'q.budget.above1000': 'Above RM1,000',
  'q.frequency': 'How often will you use it?',
  'q.frequency.hint': 'Be honest — cleaning habits shape the right model.',
  'q.frequency.occasionally': 'Occasionally',
  'q.frequency.weekly': 'Several times a week',
  'q.frequency.daily': 'Every day',
  'q.area': 'How large is your cleaning area?',
  'q.area.hint': 'Roughly the total floor space you want cleaned.',
  'q.area.small': 'Small',
  'q.area.medium': 'Medium',
  'q.area.large': 'Large',
  'q.need': 'What is your main need?',
  'q.need.hint': 'If you had to pick one thing, what matters most?',
  'q.need.basic': 'Basic cleaning',
  'q.need.navigation': 'Smarter navigation',
  'q.need.fullAuto': 'Full automatic cleaning',
  'q.selfClean': 'Do you want self-cleaning features?',
  'q.selfClean.hint': 'Automatic dust collection and mop cleaning (ULTRA only).',
  'q.selfClean.yes': 'Yes',
  'q.selfClean.no': 'No',
  'rec.empty.title': 'Your recommendation will appear here',
  'rec.empty.text':
    'Answer the five questions on the left and press Get my recommendation. You will see the best model for you, why it matches, and a more affordable alternative — plus a side-by-side comparison below.',
  'rec.empty.s1': 'Tell us your budget',
  'rec.empty.s2': 'Share your cleaning habits',
  'rec.empty.s3': 'Get a clear, explained pick',
  'rec.title': 'Your recommendation',
  'rec.bestMatch': 'Best Match for You',
  'rec.overBudget': 'Above your budget — see the note below.',
  'rec.altTitle': 'More affordable alternative',
  'rec.altTitleNormal': 'Alternative pick',
  'rec.howMatched': 'How your answers matched',
  'rec.tableQuestion': 'Question',
  'rec.tableAnswer': 'Your answer',
  'rec.tablePoints': 'Points towards',
  'rec.noLean': 'No strong lean',
  'rec.howNote':
    'We first set aside every model above your budget. Each remaining answer adds points to the models it suits (for example, “self-cleaning: yes” only helps the ULTRA, because it is the only model with that feature). The model with the highest total is recommended.',
  'rec.startOver': 'Start over',
  'rec.noteFit':
    '{top} is the best overall match for your answers at {price}. If you want a second option, {alt} is our alternative pick.',
  'rec.noteFitSolo':
    '{top} is the best match for your answers at {price} — and the only Duomi that fits this budget.',
  'rec.noteOver':
    '{top} is the best feature match for your answers, but at {price} it exceeds your budget. {alt} is our more affordable alternative — and the table below shows how they compare.',
  'rec.budgetFit': 'Your budget is below RM500 and the {model} costs RM499 — it fits without stretching.',
  'rec.budgetOver': 'The {model} at RM999 goes above your budget of below RM500 — worth it if smarter navigation matters more than the price cap.',
  'rec.budgetFarOver':
    'You asked for features only the {model} offers, but at RM1,999 it is far above your budget of below RM500.',
  'rec.budgetMidLow':
    'At RM499, the {model} sits comfortably inside your RM500 – RM1,000 budget, leaving you room to spare.',
  'rec.budgetMidFit': 'The {model} costs RM999 — right inside your RM500 – RM1,000 budget.',
  'rec.budgetMidOver':
    'You asked for features only the {model} offers, but at RM1,999 it is above your RM500 – RM1,000 budget.',
  'rec.budgetHighLow':
    'At RM499, the {model} is a smart, economical pick that stays far below your budget.',
  'rec.budgetHighFit': 'At RM999, the {model} is comfortably within your budget.',
  'rec.budgetHighTop': 'At RM1,999, the {model} fits within your budget of above RM1,000.',
  'rec.needBasic.lite':
    'You need basic, dependable cleaning — the LITE is built for exactly that, with app control included.',
  'rec.needBasic.pro':
    'The PRO covers basic cleaning easily, and gives you room to grow into smarter navigation.',
  'rec.needBasic.ultra':
    'The ULTRA covers everyday cleaning and adds the self-cleaning features you asked about.',
  'rec.needNav.lite': 'The LITE keeps basic cleaning simple, though it does not include LiDAR navigation.',
  'rec.needNav.pro':
    'You asked for smarter navigation — the PRO\u2019s LiDAR mapping and obstacle avoidance are built for it.',
  'rec.needNav.ultra':
    'You asked for smarter navigation — the ULTRA pairs AI with LiDAR for the most precise routes.',
  'rec.needFull.lite': 'The LITE handles everyday cleaning, though it does not include the self-cleaning features.',
  'rec.needFull.pro':
    'The PRO brings LiDAR navigation and obstacle avoidance, but not automatic self-cleaning.',
  'rec.needFull.ultra':
    'You asked for full automatic cleaning — the ULTRA empties its own dust and cleans its own mop.',
  'rec.areaSmall.lite': 'The LITE is right-sized for small spaces such as apartments and condos.',
  'rec.areaSmall.pro': 'A small home is easy territory for the PRO\u2019s precise LiDAR mapping.',
  'rec.areaSmall.ultra':
    'Even in a small space, the ULTRA keeps daily upkeep effortless with its self-cleaning station.',
  'rec.areaMid.lite': 'The LITE covers a medium space well when you run it on a regular schedule.',
  'rec.areaMid.pro': 'A medium home is where the PRO\u2019s efficient LiDAR routes really shine.',
  'rec.areaMid.ultra':
    'In a medium home, the ULTRA\u2019s auto-emptying station keeps daily cleaning hands-off.',
  'rec.areaLarge.lite': 'The LITE can cover a large home, though you may want to split cleaning into zones.',
  'rec.areaLarge.pro': 'The PRO maps a large home efficiently with LiDAR navigation.',
  'rec.areaLarge.ultra':
    'A large home benefits most from the ULTRA — it cleans, empties and maintains itself.',
  'rec.selfYes.lite':
    'You asked for self-cleaning — only the ULTRA offers it, so the LITE cannot cover this request.',
  'rec.selfYes.pro':
    'You asked for self-cleaning — only the ULTRA offers it, so the PRO cannot cover this request.',
  'rec.selfYes.ultra':
    'Only the ULTRA offers the self-cleaning you asked for: automatic dust collection and mop cleaning.',
  'rec.selfNo.lite':
    'You don\u2019t need self-cleaning, so you are not paying for features you will not use.',
  'rec.selfNo.pro': 'You don\u2019t need self-cleaning — the PRO focuses your money on navigation instead.',
  'rec.selfNo.ultra':
    'You don\u2019t need self-cleaning, though the ULTRA includes it for a fully hands-off routine.',
  'rec.alt.ultraPro':
    'The PRO is a more affordable step up — LiDAR navigation and obstacle avoidance at RM999.',
  'rec.alt.ultraLite':
    'The LITE covers everyday basic cleaning at RM499 if you want to stay well under budget.',
  'rec.alt.proLite': 'The LITE fits your budget at RM499 and covers basic cleaning with app control.',
  'rec.alt.proUltra':
    'If you want to go fully hands-off, the ULTRA adds automatic dust collection and mop cleaning for RM1,999.',
  'rec.alt.litePro':
    'If your space grows or you want smarter routes, the PRO adds LiDAR navigation and obstacle avoidance for RM999.',
  'rec.alt.liteUltra':
    'If you ever want a fully automatic routine, the ULTRA adds self-cleaning for RM1,999.',
  'rec.alt.noteBelow500':
    'Note: at RM999 it is still above your below-RM500 budget — the LITE at RM499 is the only model under RM500.',
  'cmp.kicker': 'Side by side',
  'cmp.title': 'Side by side',
  'cmp.lede': 'Every spec that matters, in one honest table. Answer the questions above to highlight your match.',
  'cmp.ledeWithMatch': 'Your best match is highlighted so you can spot the differences at a glance.',
  'cmp.feature': 'Feature',
  'cmp.caption': 'Side-by-side comparison of the Duomi LITE, PRO and ULTRA models',
  'cmp.price': 'Price',
  'cmp.navigation': 'Navigation',
  'cmp.obstacle': 'Obstacle avoidance',
  'cmp.app': 'App control',
  'cmp.dust': 'Automatic dust collection',
  'cmp.mop': 'Automatic mop cleaning',
  'cmp.included': 'Included',
  'cmp.notIncluded': 'Not included',
  'cmp.hint': 'Tip: on a phone, swipe the table sideways to see all three models.',
  'method.kicker': 'Transparency',
  'method.title': 'How the matching works',
  'method.lede': 'Here is exactly how your answers become a recommendation.',
  'method.1t': 'Your budget sets the limit',
  'method.1p':
    'Your budget is a hard limit: we only recommend models within the range you picked, never one above it.',
  'method.2t': 'Every answer adds points',
  'method.2p':
    'Each choice adds points to the models it suits. “Self-cleaning: yes”, for example, only helps the ULTRA.',
  'method.3t': 'The highest score wins',
  'method.3p':
    'Among the models that fit your budget, the one with the most points becomes your recommendation — with the in-budget runner-up shown as the alternative.',
  'method.4t': 'On a tie, we suggest the cheaper model',
  'method.4p':
    'If two models score the same, the more affordable one wins — no surprise prices, ever.',

  /* technology page */
  'tech.kicker': 'Smart technology',
  'tech.title': 'See what each feature does, and what it does for you',
  'tech.lede':
    'Every technology explained in plain words — what it is, why it helps, and which models have it.',
  'tech.why': 'Why it matters to you',
  'tech.available': 'Available on',
  'tech.ai.kicker': 'AI navigation',
  'tech.ai.title': 'Draws its own floor plan.',
  'tech.ai.explain':
    'The robot scans each room and draws a map you can see in the app. It knows where it has cleaned, where the furniture is, and the quickest way to cover the rest of the floor.',
  'tech.ai.b1': 'Builds a live map of your home in the app',
  'tech.ai.b2': 'Cleans methodically instead of wandering',
  'tech.ai.b3': 'Finds its own way back to the dock to recharge',
  'tech.lidar.kicker': 'LiDAR',
  'tech.lidar.title': 'LiDAR, in a few words.',
  'tech.lidar.explain':
    'A spinning laser measures the distance to your walls and furniture, and turns those measurements into an accurate map. The robot then cleans in neat rows — even in low light.',
  'tech.lidar.b1': 'Maps your home accurately in a single run',
  'tech.lidar.b2': 'Cleans in tidy rows and misses fewer spots',
  'tech.lidar.b3': 'Works reliably when the lights are off',
  'tech.avoid.kicker': 'Obstacle avoidance',
  'tech.avoid.title': 'Sees the toy. Skips the sock.',
  'tech.avoid.explain':
    'Cameras and sensors spot everyday objects on the floor and steer around them instead of pushing them along. Fewer rescues, fewer scratches, and one less thing to tidy before every run.',
  'tech.avoid.b1': 'Avoids toys, shoes and cables without getting stuck',
  'tech.avoid.b2': 'Protects furniture legs from repeated bumps',
  'tech.avoid.b3': 'Keeps cleaning even when the floor is a little busy',
  'tech.voice.kicker': 'App and voice control',
  'tech.voice.title': 'Say it or tap it.',
  'tech.voice.explain':
    'Start a clean from the app, set a schedule, or just ask your voice assistant. Send the robot to one room after dinner, or check the cleaning map while you are out.',
  'tech.voice.b1': 'Start, pause and schedule cleaning from anywhere',
  'tech.voice.b2': 'Send the robot to a specific room or zone',
  'tech.voice.b3': 'Works with your voice assistant',
  'tech.floor.kicker': 'Multi-surface adaptability',
  'tech.floor.title': 'Changes with your floor.',
  'tech.floor.explain':
    'Tiles, hardwood, laminate or a low rug — Duomi adjusts as it goes, boosting power on rugs and keeping the mop up where it should stay dry.',
  'tech.floor.b1': 'Moves between hard floors and rugs without help',
  'tech.floor.b2': 'Adds extra suction where the floor needs it',
  'tech.floor.b3': 'Keeps rugs dry while it mops',
  'tech.dust.kicker': 'Self-cleaning dock',
  'tech.dust.title': 'Empties itself for up to 60 days.',
  'tech.dust.explain':
    'After each run, the ULTRA docks and empties its own dust into a sealed bag inside the station. You change a bag every couple of months instead of emptying a bin every day.',
  'tech.dust.b1': 'No more emptying the dust bin after every run',
  'tech.dust.b2': 'Dust stays sealed in a bag — less mess',
  'tech.dust.b3': 'Only occasional maintenance instead of daily upkeep',
  'tech.mop.kicker': 'Automatic mop cleaning',
  'tech.mop.title': 'A fresh mop for every clean.',
  'tech.mop.explain':
    'Mopping with a dirty pad just spreads dirt around. The ULTRA\u2019s dock rinses the mop pad with clean water as it works and washes it when the job is done.',
  'tech.mop.b1': 'Washes and dries the mop pad automatically',
  'tech.mop.b2': 'Cleans with fresh water, not dirty water',
  'tech.mop.b3': 'No handling of dirty mop pads after cleaning',
  'tech.glossary.title': 'Technical words, made simple',
  'tech.glossary.pa.term': 'Pa (pascal)',
  'tech.glossary.pa':
    'A unit of suction power. More pascals mean stronger pick-up — the ULTRA reaches 8,000 Pa.',
  'tech.glossary.mah.term': 'mAh (milliamp hour)',
  'tech.glossary.mah': 'A measure of battery capacity. More mAh means a longer run between charges.',
  'tech.glossary.zone.term': 'No-go zones',
  'tech.glossary.zone':
    'Areas you mark in the app — pet bowls, cables, a kid\u2019s play corner — that the robot will skip.',
  'tech.cta.title': 'Know what you need?',
  'tech.cta.text': 'See every model side by side, or let five questions point you to the right one.',
  'tech.cta.button': 'Compare the models',

  /* reviews page */
  'reviews.kicker': 'Recommendations and reviews',
  'reviews.title': 'Find a home like yours, and see which model fits it',
  'reviews.lede':
    'Three quick recommendations for three kinds of home — then what owners say about living with each model.',
  'reviews.recs.kicker': 'Recommended for you',
  'reviews.recs.title': 'Find a home like yours',
  'reviews.recs.lede': 'Not a ranking — a shortcut. Each Duomi wins its own kind of home.',
  'reviews.homes.lite.label': 'Small flat. Small budget.',
  'reviews.homes.lite.reason':
    'You keep the floor clear and want it cleaned while you are at work. The LITE starts on schedule and covers up to 750 sq ft.',
  'reviews.homes.pro.label': 'Shoes here. Toys there.',
  'reviews.homes.pro.reason':
    'You have several rooms, and there is always something on the floor. The PRO maps your home and steers around it all.',
  'reviews.homes.ultra.label': 'Lots of tiles. No free evenings.',
  'reviews.homes.ultra.reason':
    'You want the mopping done too, with as little effort as possible. The ULTRA vacuums, mops and cleans up after itself.',
  'reviews.ratings.kicker': 'At a glance',
  'reviews.ratings.title': 'Product ratings',
  'reviews.ratings.lede': 'Averages across all customer reviews.',
  'reviews.ratings.basedOn': 'Based on {count} reviews',
  'reviews.ratings.view': 'View product',
  'reviews.ratings.viewAria': 'View product: {name}',
  'reviews.cards.kicker': 'Customer reviews',
  'reviews.cards.title': 'Homes that already run on Duomi',
  'reviews.cards.lede': 'Different floors, different routines — one robot per home.',
  'reviews.owns': 'Owns:',
  'reviews.cta.title': 'Seen enough?',
  'reviews.cta.text': 'Add a model to your cart, or let Smart Model Matching double-check your choice.',
  'reviews.cta.browse': 'Browse products',
  'reviews.cta.match': 'Get my recommendation',

  /* support page */
  'support.kicker': 'Support',
  'support.title': 'We are here to help',
  'support.lede':
    'A six-step setup, a maintenance-friendly guide, answers to common questions and a warranty that is easy to understand.',
  'support.steps.kicker': 'Set it up',
  'support.steps.title': 'Get started in six steps',
  'support.steps.lede': 'From unboxing to the first scheduled clean — about fifteen minutes.',
  'support.steps.1t': 'Place the dock.',
  'support.steps.1p': 'Find a spot against a wall, with open space on both sides.',
  'support.steps.2t': 'Charge the robot.',
  'support.steps.2p': 'Plug in the dock and park your Duomi on it to charge.',
  'support.steps.3t': 'Clear the floor.',
  'support.steps.3p': 'Move cables, socks and small objects out of the way.',
  'support.steps.4t': 'Connect the app.',
  'support.steps.4p': 'Download the Duomi app and pair it over your home Wi-Fi.',
  'support.steps.5t': 'Run the first clean.',
  'support.steps.5p': 'Let the robot explore and learn the layout of your home.',
  'support.steps.6t': 'Set a schedule.',
  'support.steps.6p': 'Pick the days and times that suit your week — Duomi starts by itself.',
  'support.photos.label': 'Real Duomis, up close',
  'support.photos.dock': 'A robot vacuum on its charging dock. Photo:',
  'support.photos.underside': 'The brushes and filter area under a robot vacuum. Photo:',
  'support.photos.via': 'via Wikimedia Commons',
  'support.faq.kicker': 'Questions and answers',
  'support.faq.title': 'Questions we hear the most',
  'support.faq.lede':
    'Tap a question to open the answer. Still stuck? Use the contact form on the About us and contact page.',
  'support.warranty.kicker': 'Warranty',
  'support.warranty.title': 'Covered, in plain words',
  'support.warranty.lede': 'Coverage starts on the day of delivery.',
  'support.warranty.robot': '24 months — robot',
  'support.warranty.robotP':
    'The robot is covered against manufacturing defects for 24 months from the day of delivery.',
  'support.warranty.battery': '12 months — battery',
  'support.warranty.batteryP': 'The battery is covered for 12 months from the day of delivery.',
  'support.warranty.parts': '30 days — wear parts',
  'support.warranty.partsP': 'Mop pads, brushes and other wear parts are covered for 30 days.',
  'support.warranty.claim': 'How to claim',
  'support.warranty.claimP':
    'Contact us with your model number and proof of purchase, and we will arrange a repair, replacement or refund.',
  'support.warranty.rights': 'Your rights',
  'support.warranty.rightsP':
    'These terms add to — and never reduce — your rights under consumer law.',
  'support.stuck': 'Still stuck?',
  'support.stuck.cta': 'Contact us',

  /* about page */
  'about.kicker': 'About us and contact',
  'about.title': 'Who we are, and how to reach us',
  'about.lede': 'One simple place to browse, compare and shop for robot vacuum cleaners.',
  'about.about.kicker': 'About Duomi',
  'about.about.title': 'Choosing should be easy too.',
  'about.about.lede':
    'Duomi is an online shop for robot vacuum cleaners. Many people find it hard to choose one — the technology is new to them, prices are hard to compare, and searching takes time. So we put everything in one simple place. Browse the products, check the specifications and shop with confidence.',
  'about.story.title': 'Why we do it',
  'about.story.p1':
    'Buying smart-home tech should not feel like homework. We keep every page short, honest and useful: real prices, real specifications, and clear comparisons.',
  'about.story.p2':
    'And when you own a Duomi, we stay useful — with a user guide, a maintenance schedule, fault codes and a warranty written in plain words.',
  'about.audiences.kicker': 'Made for you',
  'about.audiences.title': 'Made for busy homes and curious minds',
  'about.audiences.lede': 'Whoever you are, we start from your questions.',
  'about.audiences.busy': 'Busy homes',
  'about.audiences.busyP':
    'Your days are full. You want clean floors at a fair price, without hours of research. We start with the price and explain the rest in plain words.',
  'about.audiences.curious': 'Curious minds',
  'about.audiences.curiousP':
    'You love the details. You already own a robot, or you follow smart-home technology. We give you full specifications, clear steps and a maintenance schedule.',
  'about.contact.kicker': 'Talk to us',
  'about.contact.title': 'Tell us what you need, and we will point you to the right person',
  'about.contact.lede': 'Questions about a model, an order or a spare part? Send us a message.',
  'about.address': 'Level 8, Menara Duomi, Jalan Contoh, 50000 Kuala Lumpur, Malaysia',
  'about.email': 'hello@duomi.com',
  'about.phone': '+60 3-0123 4567',
  'form.name': 'Your name',
  'form.namePlaceholder': 'e.g. Nurul Aisyah',
  'form.email': 'Email address',
  'form.emailPlaceholder': 'you@example.com',
  'form.model': 'Your model (optional)',
  'form.modelChoose': 'Choose a model…',
  'form.model.unsure': 'Not sure yet',
  'form.topic': 'What is it about?',
  'form.topicChoose': 'Choose a topic…',
  'form.topic.choosing': 'Choosing a model',
  'form.topic.order': 'Order and delivery',
  'form.topic.parts': 'Spare parts',
  'form.topic.warranty': 'Warranty',
  'form.topic.other': 'Something else',
  'form.message': 'Your message',
  'form.messagePlaceholder': 'Tell us what you would like to know…',
  'form.send': 'Send message',
  'form.error.name': 'Please enter your name (at least 2 characters).',
  'form.error.email': 'Please enter a valid email address, e.g. you@example.com.',
  'form.error.topic': 'Please choose what your message is about.',
  'form.error.message': 'Please tell us a little more (at least 10 characters).',
  'form.success.title': 'Message sent!',
  'form.success.body': 'Thanks, {name}. Your message is on its way — we will get back to you within two working days.',
  'form.success.again': 'Send another message',

  /* cart & checkout */
  'cart.title': 'Your cart',
  'cart.count': '({count})',
  'cart.empty': 'Your cart is empty.',
  'cart.emptySub': 'Head to Our products and pick the Duomi that fits your home.',
  'cart.subtotal': 'Subtotal',
  'cart.delivery': 'Delivery RM12 — free when you spend RM200 or more.',
  'cart.checkout': 'Checkout',
  'cart.clear': 'Clear cart',
  'cart.remove': 'Remove',
  'cart.removeAria': 'Remove {name} from cart',
  'cart.qtyDecrease': 'Decrease quantity of {name}',
  'cart.qtyIncrease': 'Increase quantity of {name}',
  'cart.close': 'Close cart',
  'cart.aria': 'Shopping cart',
  'checkout.title': 'Checkout',
  'checkout.intro':
    'Where should we deliver your Duomi? Delivery costs RM12, and it is free when you spend RM200 or more.',
  'checkout.total': 'Total',
  'checkout.name': 'Full name',
  'checkout.address': 'Delivery address',
  'checkout.note': 'Delivery note (optional)',
  'checkout.notePlaceholder': 'e.g. leave with security if nobody is home',
  'checkout.placeOrder': 'Place order',
  'checkout.back': 'Back to cart',
  'checkout.error.name': 'Please enter your full name (at least 2 characters).',
  'checkout.error.address': 'Please enter a delivery address (at least 5 characters).',
  'success.title': 'Order confirmed',
  'success.thanks': 'Thank you, {name}!',
  'success.body':
    'Your order {orderRef} is confirmed. We have sent the receipt to your email and will let you know as soon as your Duomi ships.',
  'success.continue': 'Continue browsing',

  /* 404 */
  'notfound.title': '404 — this room has already been cleaned',
  'notfound.text': 'The page you are looking for rolled under the sofa. Let us guide you back to solid ground.',
  'notfound.home': 'Back to home',
  'notfound.products': 'Browse products',

  /* product data */
  'product.lite.tagline': 'Dust, done.',
  'product.lite.short':
    'App control and schedules. Cleans in straight rows, up to 750 sq ft per charge.',
  'product.lite.description':
    'The Duomi LITE keeps everyday dust and crumbs under control without any fuss. Set a schedule in the app, let it clean while you are out, and come home to tidier floors. It is the most affordable way to bring a Duomi into your home, and it is happiest in apartments, condos and compact homes.',
  'product.lite.features': [
    'App control and schedules',
    'Cleans in straight rows',
    'Up to 750 sq ft per charge',
  ],
  'product.pro.tagline': 'Knows its way around.',
  'product.pro.short':
    'A LiDAR map of your home. Avoids shoes, toys and cables, up to 1,400 sq ft per charge.',
  'product.pro.description':
    'The Duomi PRO maps your home with LiDAR and plans its route instead of wandering. It cleans in tidy rows, avoids furniture and cables, and learns the layout of every room. If you want dependable, efficient cleaning across a whole home — without upgrading to self-cleaning extras — the PRO is the sweet spot.',
  'product.pro.features': [
    'LiDAR map of your home',
    'Avoids shoes, toys and cables',
    'Up to 1,400 sq ft per charge',
  ],
  'product.ultra.tagline': 'Cleans up after itself.',
  'product.ultra.short':
    'Vacuums and mops. Empties its dust and washes its mop, up to 2,150 sq ft per charge.',
  'product.ultra.description':
    'The Duomi ULTRA is our flagship. AI plus LiDAR navigation builds a precise map of your home and learns to avoid everyday obstacles. When it finishes, it returns to its dock to empty its own dust and wash its own mop — so you only touch it once in a while, not after every run. Built for large homes, busy families and anyone who wants cleaning to simply happen.',
  'product.ultra.features': [
    'Vacuums and mops',
    'Empties its dust and washes its mop',
    'Up to 2,150 sq ft per charge',
  ],

  /* reviews data */
  'review.r1.title': 'Does the dust.',
  'review.r1.text':
    'It starts after we leave for work, and the floor is clear when we get back. It misses the corner behind the TV cabinet now and then.',
  'review.r1.author': 'Working couple',
  'review.r1.location': '680 sq ft flat',
  'review.r2.title': 'One button and a schedule.',
  'review.r2.text':
    'That was all we wanted. Our son set it up on his phone, and we haven\u2019t touched the settings since.',
  'review.r2.author': 'Retired couple',
  'review.r2.location': '700 sq ft flat',
  'review.r3.title': 'Pick up your cables first.',
  'review.r3.text':
    'It cleans well when the floor is clear. Ours rarely gets stuck, though it did stop on a phone charger twice in the first week.',
  'review.r3.author': 'Four students',
  'review.r3.location': 'Shared flat',
  'review.r4.title': 'Steers around the toys.',
  'review.r4.text':
    'It slows down near the building blocks and goes round them. We still pick up the tiny pieces — it can miss those.',
  'review.r4.author': 'Family with two children',
  'review.r4.location': '1,200 sq ft',
  'review.r5.title': 'Room by room is the best part.',
  'review.r5.text':
    'I send it to the kitchen after dinner and leave the bedroom for Saturday. I do wish it could mop.',
  'review.r5.author': 'Working adult',
  'review.r5.location': '950 sq ft condominium',
  'review.r6.title': 'Learned the house in one evening.',
  'review.r6.text':
    'The map was right after the first run. I drew a no-go zone around the pet bowls, and it stays out.',
  'review.r6.author': 'Homeowner',
  'review.r6.location': '1,350 sq ft terrace house',
  'review.r7.title': 'I stopped thinking about the floor.',
  'review.r7.text':
    'The dock empties it, so I change the bag every couple of months. Cat hair no longer collects under the sofa.',
  'review.r7.author': 'Couple with a cat',
  'review.r7.location': '1,500 sq ft',
  'review.r8.title': 'Good on spills, but a large dock.',
  'review.r8.text':
    'It lifted dried juice from the tiles in two passes. Measure your space first, because the dock needs a proper corner.',
  'review.r8.author': 'Family of five',
  'review.r8.location': '1,900 sq ft',
  'review.r9.title': 'Worth it if you hate mopping.',
  'review.r9.text':
    'Emptying is loud for about fifteen seconds. I set it to do that after nine in the morning, and the problem went away.',
  'review.r9.author': 'Homeowner',
  'review.r9.location': '1,600 sq ft',

  /* FAQs */
  'faq.what-is-duomi.q': 'What is Duomi?',
  'faq.what-is-duomi.a':
    'Duomi is an online shop for robot vacuum cleaners. We put the products, the specifications and the comparison tools in one simple place, so you can browse, compare and shop with confidence.',
  'faq.first-setup.q': 'How do I set up my Duomi for the first time?',
  'faq.first-setup.a':
    'Follow the six steps in the user guide on this page: place the dock, charge the robot, clear the floor, connect the app, run the first clean and set a schedule. It takes about fifteen minutes from unboxing to the first run.',
  'faq.connect-app.q': 'How do I connect my Duomi to the app?',
  'faq.connect-app.a':
    'Download the Duomi app, create an account and tap "Add a device". Keep your phone on the same Wi-Fi network as the robot and follow the on-screen steps. Once paired, you can start and pause cleaning, set schedules and watch the map fill in from anywhere.',
  'faq.which-model.q': 'Which Duomi is best for me?',
  'faq.which-model.a':
    'It depends on your home and how hands-off you want to be. The LITE (RM499) covers the basics with app control and schedules. The PRO (RM999) adds a LiDAR map and obstacle avoidance. The ULTRA (RM1,999) vacuums and mops, then empties its own dust and washes its own mop. For a personalised answer, try Smart Model Matching on the Compare models page.',
  'faq.wifi.q': 'Can I use it without Wi-Fi?',
  'faq.wifi.a':
    'You can start a quick clean from the button on the robot without Wi-Fi. App control — schedules, room selection, maps and voice control — needs a home Wi-Fi connection.',
  'faq.obstacles.q': 'Will it avoid my cables, shoes and pet bowls?',
  'faq.obstacles.a':
    'The PRO and ULTRA see everyday objects and steer around them, and the ULTRA adds AI recognition. The LITE is a basic cleaner, so it does best on a reasonably tidy floor — a quick pick-up of loose cables before a run helps any robot do its best work.',
  'faq.filter-care.q': 'When should I replace the filters and brushes?',
  'faq.filter-care.a':
    'As a general guide: side brushes every 3–6 months, the main brush every 6–12 months, washable filters every 6 months, mop pads every 3 months, and dock dust bags about every 60 days. The maintenance schedule in the user guide keeps track of it for you.',
  'faq.spare-parts.q': 'Can I order spare parts?',
  'faq.spare-parts.a':
    'Yes. Our spare parts range covers every model: side brushes, the main brush, washable filters, dock dust bags and mop pads. Each part lists which models it fits and how often to replace it.',
  'faq.delivery.q': 'How much is delivery?',
  'faq.delivery.a':
    'Delivery costs RM12, and it is free when you spend RM200 or more. We deliver across Peninsular and East Malaysia.',
  'faq.payment.q': 'Can I pay by card?',
  'faq.payment.a':
    'Yes. At checkout you can pay by credit or debit card, online banking or e-wallet. Payment is collected securely when you place your order.',
  'faq.warranty.q': 'What warranty does Duomi offer?',
  'faq.warranty.a':
    'The robot is covered for 24 months and the battery for 12 months. Mop pads, brushes and other wear parts are covered for 30 days. Coverage starts on the day of delivery, and the warranty section on this page explains how to claim and your rights.',
  'faq.how-often.q': 'How often should I run my Duomi?',
  'faq.how-often.a':
    'That is up to you. Most people set a schedule — daily for busy homes with pets, or a few times a week for quieter ones. Pick the days and times in the app, and Duomi starts by itself.',
};
