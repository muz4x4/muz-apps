// Every app on the page. The words and pictures of an entry come from that app's own help: see CLAUDE.md.
export const CATEGORIES = ['Music', 'Money', 'Games', 'Work'] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Shot {
  file: string; // in public/shots
  text: string;
}

export interface App {
  id: string; // the end of this page's link to the app, such as #page-turner
  name: string;
  category: Category;
  path: string; // after https://muz4x4.github.io/
  status: 'Beta' | 'Released'; // Beta until the app reaches version 1.0
  line: string;
  about: string;
  shots: [Shot, ...Shot[]];
  benefits: string[];
  features: string[];
  /** Something to do before using it, always in view. */
  warning?: string;
  goodToKnow: string;
}

export const APPS: App[] = [
  {
    id: 'page-turner',
    name: 'Muz Page Turner',
    category: 'Music',
    path: 'muz-page-turner/',
    status: 'Released',
    line: 'Your band’s songbook on iPad and iPhone',
    about: 'Pick a set, press the pedal, play. The pages turn all the way through the set, with no internet needed.',
    shots: [
      { file: 'page-turner-play.jpg', text: 'Play' },
      { file: 'page-turner-sets.jpg', text: 'Sets' },
      { file: 'page-turner-library.jpg', text: 'Library' },
      { file: 'page-turner-youtube.jpg', text: 'YouTube' },
    ],
    benefits: [
      'Hands free on stage: the pedal turns pages and goes straight into the next song.',
      'Never let down by Wi-Fi: songs, notes and sets live on your device.',
      'Practise smarter: play any set as YouTube videos, slow them down and jump back.',
    ],
    features: [
      'Works with a Bluetooth pedal, a tap or a swipe',
      'Draw and type notes on a song',
      'Change the key of a song',
      'Each gig has its own sets and Run Sheet',
      'Back up on one device and restore on another',
    ],
    goodToKnow: 'Each device keeps its own songs. YouTube and Google Drive backups need internet.',
  },
  {
    id: 'bass-trainer',
    name: 'Muz Bass Trainer',
    category: 'Music',
    path: 'muz-simple-apps/bass-trainer.html',
    status: 'Released',
    line: 'Scales, modes and fingering',
    about: 'Shows scales, modes and chord tones on a bass neck, with fingering.',
    shots: [{ file: 'bass-trainer.jpg', text: 'A minor pentatonic with fingering' }],
    benefits: [
      'See the whole neck at once.',
      'Learn which finger to use, not only the notes.',
      'Works with no internet once you have opened it.',
    ],
    features: [
      'All twelve keys, on a 4 or 5-string bass',
      'Scales, modes and arpeggios',
      'A second scale laid over the first',
      'The seven modes side by side',
    ],
    goodToKnow: 'There is nothing to set up.',
  },
  {
    id: 'spend-analyser',
    name: 'Muz Spend Analyser',
    category: 'Money',
    path: 'muz-spend-analyser/',
    status: 'Beta',
    line: 'See where your money goes',
    about: 'Shows where your money goes, using the statements your bank already gives you. It runs entirely on your own device.',
    shots: [
      { file: 'spend-overview.jpg', text: 'Overview: spending by group' },
      { file: 'spend-budget.jpg', text: 'Budget: how the month is tracking' },
    ],
    benefits: [
      'Private: your data is encrypted on your device with your passphrase and never sent anywhere.',
      'Checked: it reads every transaction and makes sure the balances add up.',
      'Clear: transfers between your own accounts aren’t counted twice.',
    ],
    features: [
      'Statements from any bank or card, as PDF or CSV',
      'Budget and tracking',
      'Recurring payments',
      'Trips',
      'Spreadsheet for your accountant',
      'Business accounts',
      'Works offline',
      'Demo with made-up data',
    ],
    goodToKnow: 'Nobody can recover your data if you forget your passphrase.',
  },
  {
    id: 'portfolio',
    name: 'Muz Portfolio',
    category: 'Money',
    path: 'muz-portfolio/',
    status: 'Beta',
    line: 'Watch your stocks, cash and other assets',
    about: 'Watches your stocks, cash and other assets in Australian dollars. It never trades. Tested with IG Australia share trading accounts.',
    warning:
      'Google Drive backup, sync and Insights only work once Muz has added your Google account. Ask Muz to add you, and give the address of that account. It must be a Google account: usually Gmail, or another email you already sign in to Google with. A plain Outlook or iCloud address won’t work. Everything else works without it, including backups to a file.',
    shots: [
      { file: 'portfolio.jpg', text: 'On an iPad: the total and every holding, beside a stock’s graph' },
      { file: 'portfolio-home.jpg', text: 'Home: the total, and each holding' },
      { file: 'portfolio-insights.jpg', text: 'Insights: how your shares went, and the biggest moves' },
      { file: 'portfolio-trends.jpg', text: 'Trends: why each share has been moving' },
      { file: 'portfolio-risk.jpg', text: 'Risk: how long your money could last' },
      { file: 'portfolio-cash-and-shares.jpg', text: 'Cash and shares: which shares to sell for cash' },
      { file: 'portfolio-asset.jpg', text: 'An asset: its value over time, and each valuation' },
      { file: 'portfolio-indicators.jpg', text: 'Further down Home: assets, watchlist and indicators' },
      { file: 'portfolio-graph.jpg', text: 'A year’s value, with money in and out marked' },
      { file: 'portfolio-analyse.jpg', text: 'Analyse: a full-screen chart with bands and RSI' },
      { file: 'portfolio-ticker.jpg', text: 'Ticker display: one price, full screen' },
    ],
    benefits: [
      'Private: no ads, no tracking and no account with us. What you hold stays on your device.',
      'The real figure: see what you’ve made or lost in Australian dollars, with the stocks you’ve sold and the exchange rate included.',
      'Insights: why your shares moved. Your own Claude writes a short read on the market, the biggest moves in what you hold and watch, and the reasons, at the times you choose. It’s optional. It needs a paid Claude account, some setup, and Google Drive connected, where a list of what you hold is kept for Claude to read.',
      'Everything on one screen: your total, then each stock, largest first, over any time from a day to all of it.',
      'Your other assets too: add a home, a car or anything else, and see how its value and your total change over time.',
      'Little typing: load your files, statements and screenshots from IG. What’s already there is skipped.',
      'Works offline, with the last known prices.',
    ],
    features: [
      'Live US stock, Bitcoin, gold and exchange rate prices',
      'A watchlist, apart from what you hold',
      'Indicators: market levels such as the S&P 500 at the bottom of Home, each with its graph',
      'Graphs of your portfolio, your profit, your cash and each stock',
      'Any number of assets, each with its own graph, dated valuations and comments',
      'Total assets, always on Home, with its own graph',
      'A full-screen chart with averages, Bollinger Bands, RSI and comparisons',
      'A ticker display that keeps your screen on',
      'Cash to the cent, and all the money you’ve put in and taken out',
      'A slider that works out which shares to sell for cash, or to buy with it, and why',
      'Stocks you’ve sold, with their final profit',
      'A check of your holdings against IG’s own figures',
      'Undo for every change',
      'Locked backups to a file. Google Drive backup and sync between devices too, once Muz has added your Google account',
      'Insights: a short market summary each trading morning, written by your own Claude',
      'Trends, in Insights: once a week, your own Claude writes what has been building over the past months, and why your shares have been moving',
      'Risk, in Insights: how long your money could last at what you take out each month, your biggest holdings, and which shares fall together',
      'A demo with made-up data',
    ],
    goodToKnow:
      'Prices can be wrong or late, and nothing here is financial advice. Live prices need free keys from Finnhub and Twelve Data, and indicators need one from Financial Modeling Prep. With another broker, load a Yahoo Finance file or add trades by hand. Tax and debts are left out, and dividends never count in a stock’s gain. Insights needs your own paid Claude account, and Google Drive connected. Google Drive needs Muz to add your Google account first, and Google asks you to sign in again at least every 7 days.',
  },
  {
    id: 'btc-board',
    name: 'BTC Board',
    category: 'Money',
    path: 'muz-simple-apps/btc-board.html',
    status: 'Released',
    line: 'Bitcoin price, full screen',
    about: 'Full-screen Bitcoin price and chart, in US or Australian dollars.',
    shots: [{ file: 'btc-board.jpg', text: 'The last 24 hours, with made-up prices' }],
    benefits: [
      'Easy to read from across the room.',
      'Keeps itself up to date, and asks the device to keep its screen on.',
    ],
    features: [
      'US or Australian dollars',
      'Charts from one hour to one year, with the high and low marked',
      'Can go dark overnight',
      'An LED sign look',
    ],
    goodToKnow: 'Needs internet. Prices come from CoinGecko.',
  },
  {
    id: 'muz-4x4',
    name: 'Muz 4x4',
    category: 'Games',
    path: 'muz-simple-apps/muz-4x4.html',
    status: 'Released',
    line: 'Learn four-wheel driving, then go wild',
    about: 'A 3D driving game that teaches the four-wheel-drive controls and the reasons for them, then lets you break things.',
    shots: [
      { file: 'muz-4x4-diggers.jpg', text: 'Bulldozers and excavators try to stop you before the spiral' },
      { file: 'muz-4x4-bush.jpg', text: 'Adventure bikes and four-wheel drives racing in the bush' },
      { file: 'muz-4x4-mud.jpg', text: 'Flat out through a bog hole' },
      { file: 'muz-4x4-mines.jpg', text: 'Through the minefield, with the rock crusher next' },
      { file: 'muz-4x4-spiral.jpg', text: 'Over the bridge on the spiral, with the fuel dump on fire behind' },
      { file: 'muz-4x4-road.jpg', text: 'The road bike on the Winding road' },
      { file: 'muz-4x4-loop.jpg', text: 'Loop the loop, if you are fast enough' },
    ],
    benefits: [
      'Learn which control to use, in what order and why.',
      'Crash as much as you like: the car bends, drops parts and keeps driving.',
      'Race up to seven computer drivers with no internet.',
    ],
    features: [
      '4WD test track with 31 obstacles, each with an easy way round',
      'Coaching you can turn on or off',
      'Ten terrains to join into your own scenes',
      'Eight vehicles: four 4WDs, two road cars, an adventure bike and a road bike',
      'Car toughness from normal to indestructible',
      'Up to six people can race on their own phones',
    ],
    goodToKnow:
      'The physics is an approximation, so never use it to judge whether a real slope, river or recovery is safe. Animals and people are never hurt. Racing friends needs a free race server.',
  },
  {
    id: 'holdem-trainer',
    name: 'Muz Hold’em Trainer',
    category: 'Games',
    path: 'muz-simple-apps/holdem-trainer.html',
    status: 'Released',
    line: 'Poker practice with coaching',
    about: 'Practise Texas hold’em against three computer players, with coaching.',
    shots: [{ file: 'holdem.jpg', text: 'Fold, call or raise' }],
    benefits: [
      'Learn without losing money. It uses play chips only.',
      'Ask for advice only when you want it.',
      'Works with no internet once you have opened it.',
    ],
    features: [
      'Three computer players',
      'Advice and starting-hand tiers',
      'Warnings about hands that could beat yours',
      'Look back at the last hand',
      'Easy or Intermediate, or your own mix',
    ],
    goodToKnow: 'Chips and scores are not saved when you close it.',
  },
  {
    id: 'pickle',
    name: 'Pickle',
    category: 'Games',
    path: 'muz-pickle/',
    status: 'Beta',
    line: 'Can’t decide what to do? Let Pickle pick',
    about: 'Put things to do in a list. Pickle picks one for you, with a bit of a show.',
    shots: [
      { file: 'pickle-winner.jpg', text: 'The winner is celebrated' },
      { file: 'pickle-race.jpg', text: 'Animal race: the first one home wins' },
      { file: 'pickle-birds.jpg', text: 'Last bird in the tree: the others fly off' },
      { file: 'pickle-globe.jpg', text: 'Snow globe: when the snow settles, one job still shows' },
      { file: 'pickle-bowling.jpg', text: 'Bowling: the last pin standing wins' },
      { file: 'pickle-pickers.jpg', text: 'Choose a picker, or be surprised' },
    ],
    benefits: [
      'Do it, tap Done, and pick again.',
      'Fair: every item left has the same chance.',
      'Your lists are kept on your device only. Nothing is sent anywhere.',
    ],
    features: [
      'Eleven pickers, from an animal race to a champagne tower',
      'Start with a button, or shake the phone',
      'Several lists, each with its own picture and colour',
      'Finished items are ticked off or taken away',
      'Undo, redo and backups',
      'Demo with made-up data',
    ],
    goodToKnow: 'This is a trial version, so please don’t rely on it for anything important yet. It works without the internet once it has opened fully.',
  },
  {
    id: 'cadence',
    name: 'Cadence',
    category: 'Work',
    path: 'Cadence/',
    status: 'Beta',
    line: 'Multi-campus communications management',
    about: 'Plan posts, emails, events and projects on one timeline, for any organisation with more than one campus.',
    shots: [{ file: 'cadence.jpg', text: 'Three weeks across two campuses' }],
    benefits: [
      'See every campus on one timeline.',
      'Change it on one device and your others pick it up within seconds.',
      'Keep working offline: changes are joined up when you reconnect.',
    ],
    features: [
      'Day, week, month and year views',
      'Rows by campus, channel or project',
      'Sync through your own Google Drive',
      'Share a view-only plan',
      'Automatic backups',
      'Demo with made-up data',
    ],
    goodToKnow: 'It plans and schedules. It does not send posts or emails.',
  },
];
