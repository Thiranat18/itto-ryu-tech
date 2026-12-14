import type { Lang } from '../i18n';
import thText from './indicators.th.json';

export const TV_PROFILE = 'https://www.tradingview.com/u/ITTO-RYU/';

export type Indicator = {
  slug: string;
  name: string;
  /** Title as it appears on TradingView (legacy titles are locked). */
  tvTitle: string;
  category: string;
  summary: string;
  howItWorks: string;
  howToUse: string;
  access: 'Open-source' | 'Protected';
  /** TradingView script page. Left out while the script is not yet published. */
  url?: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** "What it draws" legend on the detail page, taken from the tool's own description. */
  legend?: {
    swatch:
      | 'zone'
      | 'zone2'
      | 'stop'
      | 'r'
      | 'flip'
      | 'blade'
      | 'kumo'
      | 'candles'
      | 'magK'
      | 'magB'
      | 'marks'
      | 'brk'
      | 'prot'
      | 'fib'
      | 'gold'
      | 'boS'
      | 'boC'
      | 'liq'
      | 'pb'
      | 'obD'
      | 'obS'
      | 'vp'
      | 'poc'
      | 'mfe'
      | 'mae'
      | 'leg'
      | 'rev'
      | 'last'
      | 'dash';
    label: string;
  }[];
  /** Date the guide was last checked against the published script (YYYY-MM-DD). */
  tended: string;
  /** Field guide: input titles and defaults exactly as in the TradingView settings dialog. */
  settings: { name: string; value: string; effect: string }[];
  notDo: string[];
  /** Questions worth asking: three at launch, later only real questions from TradingView. */
  questions: { q: string; a: string }[];
  /** Downloadable manual (PDF in public/guides) with a short web summary. */
  manual?: Manual;
};

export type Manual = {
  title: string;
  summary: string;
  pdf: string;
  pages: number;
  sizeKB: number;
  /** Top of the first page, 480×480. */
  cover: string;
  principles: string[];
  presets: { name: string; values: string }[];
  /** Heading over the presets list; defaults to the site's "The three presets". */
  presetsLabel?: string;
};

// Only scripts published publicly on TradingView. A tool added ahead of publication can leave url out; its page then
// shows a "Not on TradingView yet" note. No test status or performance figures (owner's decision).
export const indicators: Indicator[] = [
  {
    slug: 'ichimoku-itto',
    name: 'Ichimoku Itto',
    tvTitle: 'Ichimoku Itto by [Itto-Ryu]',
    category: 'Trend',
    summary: 'One glance, one cut: five Ichimoku checks read as one score.',
    howItWorks:
      'Keeps the classic Ichimoku maths, but sums five checks into one score from -100% to +100% instead of leaving five lines to be judged by eye. The checks are price against the Kumo, Tenkan against Kijun, the future Kumo colour, the Kijun slope, and a stricter Chikou test: the close must clear the high or low of the bar Chikou is plotted against. A built-in chop zone covers price inside the Kumo or a score near zero. Flat Kijun and Span B levels are drawn as dashed Equilibrium Magnets, Kumo thickness reads Thin, Normal or Thick, and a table shows four timeframes.',
    howToUse:
      'Read the score and the Trend row as context for your own analysis. The chop zone means no reading: neither Uptrend nor Downtrend. Many technicians read the daily chart as the main view and the weekly chart as context, and the table shows both by default. Marks, labels, magnets and alerts are set on closed bars only. The blade and candle colours on the live bar can change until it closes.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/ujoplFUL-Ichimoku-Itto-by-Itto-Ryu/',
    image: '/indicators/ujoplFUL.jpg',
    imageWidth: 1200,
    imageHeight: 645,
    tended: '2026-10-05',
    manual: {
      title: 'Timeframe & Preset Guide',
      summary:
        'Which preset and timeframes to use with Ichimoku Itto for each market and style: index futures, gold, US stocks and crypto, for swing and trend following. Four pages with a preset decision chart, a timeframe map, settings for each style and notes per market.',
      pdf: '/guides/ichimoku-itto-tf-preset-guide.pdf',
      pages: 4,
      sizeKB: 180,
      cover: '/guides/ichimoku-itto-tf-preset-guide.jpg',
      principles: [
        'Choose the preset by your Decision TF. The preset also drives every row of the MTF table.',
        'Intraday: Classic. Below Daily, periods count bars, not days, so no preset has calendar meaning.',
        'Daily and above: count the trading days. 5-day markets use Classic, 7-day markets use Crypto.',
        'Three timeframe layers: Direction, Decision and Timing, about 4–7x apart.',
        'Timeframes that disagree read as chop: no reading until they line up.',
      ],
      presets: [
        { name: 'Classic', values: '9 / 26 / 52 · disp 26' },
        { name: '5-Day Week', values: '7 / 22 / 44 · disp 22' },
        { name: 'Crypto', values: '20 / 60 / 120 · disp 30' },
      ],
    },
    settings: [
      {
        name: 'Preset',
        value: 'Classic',
        effect: 'Lengths and displacement: Classic 9/26/52/26, 5-Day Week or Crypto',
      },
      { name: 'Kijun slope lookback', value: '5', effect: 'Bars back the Kijun is compared with for the slope check' },
      { name: 'Strong threshold', value: '4', effect: 'Score for Strong marks and STRONG UP / DOWN (4 = 80%)' },
      { name: 'Chop score band', value: '1', effect: 'Scores within ±20% also read as chop (1 = 20%)' },
      {
        name: 'Flat bars',
        value: '8',
        effect: 'Bars in a row the Kijun or Span B must stay flat before a magnet is drawn',
      },
      {
        name: 'Color candles by trend',
        value: 'On',
        effect: 'Colours candles green or red by score, amber in the chop zone',
      },
    ],
    notDo: [
      'It does not place orders or know your position. STRONG UP, CHOP ZONE · NO ACTION and the marks are readings, not instructions.',
      'It does not forecast or give a probability. A score of +80% means four checks read up and one reads neutral. The Kumo is plotted forward by design, not as a forecast.',
      'It does not suit Heikin Ashi, Renko or other non-standard charts. Its readings assume standard candles or bars.',
    ],
    questions: [
      {
        q: 'Why can the Score row differ from the 1H row on a 1H chart?',
        a: "The TF rows show the latest closed bar of each timeframe, so they read the same on any chart timeframe. The Score and Trend rows show the chart's current bar, which may still be forming. On a 1H chart the two can differ until the bar closes. Different timeframes can also disagree, and that is normal. The table loads a moment after a timeframe switch.",
      },
      {
        q: 'Which timeframe was Ichimoku designed for, and what do the presets mean?',
        a: 'Ichimoku was designed for the daily chart. There, the Classic lengths 9, 26 and 52 match about 1.5 weeks, 1 month and 2 months of a 6-day trading week. On Daily and above, 5-day markets use Classic, with 5-Day Week (7/22/44) as an optional cross-check, and 24/7 markets use Crypto (20/60/120). Below Daily, every market uses Classic, and the lengths are plain bar counts. No timeframe is claimed to be more accurate.',
      },
      {
        q: 'What does CHOP ZONE · NO ACTION mean?',
        a: "It is the tool's label for no reading, not an instruction. It shows when price is inside the Kumo, whatever the score, or when the score is from -20% to +20%, the default band. The Zone row then reads Chop, the blade turns grey, candles turn amber and Strong marks do not print. 3/3 Aligned labels can still print, as they use only three of the five checks.",
      },
    ],
    legend: [
      { swatch: 'blade', label: 'Kijun blade, green to red by score, grey in the chop zone' },
      { swatch: 'kumo', label: 'Kumo, projected forward' },
      { swatch: 'candles', label: 'Candles green or red by score, amber in the chop zone' },
      { swatch: 'marks', label: 'Strong Up / Strong Down triangles and 3/3 Aligned labels' },
      { swatch: 'magK', label: 'Kijun magnet, dashed orange' },
      { swatch: 'magB', label: 'Span B magnet, dashed purple' },
    ],
  },
  {
    slug: 'auto-market-structure-liquidity',
    name: 'Auto Market Structure & Liquidity',
    tvTitle: 'Auto Market Structure & Liquidity by [Itto-Ryu]',
    category: 'Structure',
    summary: 'Structure, the level that would change it, how far the leg has retraced, and where it traded.',
    howItWorks:
      'Swings are confirmed once price reverses a set multiple of ATR(14), 2.0 by default, so swing highs and lows always alternate. A close beyond the last swing marks a BOS, and the swing on the other side becomes the Protected level. A close beyond the Protected level marks a CHoCH and turns the structure. A Fibonacci retracement is drawn on the same leg, from the Protected level (100%) to the extreme since it (0%), with 61.8% in gold. In a Bearish structure two Bottom-out areas are shaded on that leg as recovery-depth marks, measured up from the low: Stable at 23.6–38.2% and Confirm at 38.2–50% of the leg. They are depth marks, not Fibonacci support. Liquidity zones sit just beyond recent unswept pivot highs and lows. When the symbol has volume, three volume layers follow the same structure: order blocks mark the last opposite candle before each BOS or CHoCH move, with the volume traded inside it; the leg volume profile shows volume at price from the Protected level to the last bar, with its POC and 70% value area; and Smart POC levels keep the POC of each finished swing leg whose volume was at least the recent average. A dashboard reads the market state as TREND, READY or WAIT from momentum, path efficiency and volatility, each ranked against about one year of the same market.',
    howToUse:
      'Set Market first: Classic, Crypto, FX & Gold or Custom trading days per year. Leave Style on Auto unless slower or faster states are wanted, and check the Preset row. Read the Structure row together with the Protected level: while closes stay on its side, the structure is unchanged. On a down leg, the Bottom-out areas describe how much of the leg has been recovered from its low; they are depth marks, not Fibonacci support. The volume layers show where the leg traded most; they are reference levels, not turning points. States, BOS, CHoCH, sweeps and alerts are set on closed bars; the Fibonacci 0% level and the ✓ marks follow the live bar until it closes.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/K7rjO3XU-Auto-Market-Structure-Liquidity-by-Itto-Ryu/',
    image: '/indicators/jkU2PlM7.jpg',
    imageWidth: 1200,
    imageHeight: 648,
    tended: '2026-11-03',
    manual: {
      title: 'Setup & Reading Guide',
      summary:
        'How to set the Market preset and Style, then read the dashboard and its 12 states, the BOS / CHoCH structure with its Protected level, the Fibonacci leg with the Bottom-out areas, and the liquidity zones. Six pages with preset cards, a Market and Style chooser, a drawings legend and a Fibonacci diagram.',
      pdf: '/guides/auto-structure-guide.pdf',
      pages: 6,
      sizeKB: 520,
      cover: '/guides/auto-structure-guide.jpg',
      principles: [
        'Set Market first: it sets the one-year look-back behind every rank.',
        'Leave Style on Auto unless slower or faster states are wanted; the Preset row shows what is in use.',
        'Structure changes only at the Protected level, on a close. A wick beyond it is a sweep, not a break.',
        'Fibonacci lines and Bottom-out areas share the structure leg: 100% is the Protected level, 0% the extreme since it. The Bottom-out areas are recovery-depth marks, not Fibonacci support.',
        'Everything describes the chart now. Read it on closed bars; it forecasts no direction.',
      ],
      presetsLabel: 'Market presets',
      presets: [
        { name: 'Classic', values: '252 days · stocks, ETFs, indices' },
        { name: 'Crypto', values: '365 days · 7-day markets' },
        { name: 'FX & Gold', values: '260 days · forex, gold, silver' },
        { name: 'Custom', values: 'your days · e.g. TFEX ≈ 242' },
      ],
    },
    settings: [
      { name: 'Market', value: 'Classic', effect: 'One-year look-back: Classic 252, Crypto 365, FX & Gold 260 or Custom days' },
      { name: 'Style', value: 'Auto — follows chart TF', effect: 'Speed of states and swings: Scalp ≤ 15m, Swing 30m–4H, Position D+' },
      { name: 'Swing size (× ATR)', value: '2', effect: 'Reversal in ATR(14) that confirms a swing; larger = fewer swings' },
      { name: 'Fibonacci retracement', value: 'On', effect: 'Leg from the Protected level to the extreme since it, 61.8% in gold' },
      { name: 'Bottom-out areas', value: 'On', effect: 'Recovery depth of a down leg, measured up from its low: Stable 23.6–38.2%, Confirm 38.2–50%; Bearish structure only' },
      { name: 'Order blocks + volume', value: 'On', effect: 'Last opposite candle before a BOS or CHoCH move, with the volume traded in it; low-volume blocks hidden' },
      { name: 'Leg volume profile', value: 'On', effect: 'Volume at price from the Protected level to the last bar, with POC and 70% value area' },
      { name: 'Smart POC levels', value: 'On', effect: 'POC of each finished swing leg with at least the 20-leg average volume' },
      { name: 'Color candles by', value: 'Off', effect: 'Off keeps your chart colours; Structure or State colour the candles' },
    ],
    notDo: [
      'It does not give signals or place orders. TREND, READY, WAIT, BOS, CHoCH and the ✓ marks describe the chart, not what to do.',
      'It does not forecast. The Bottom-out areas are depth marks on the current down leg, not Fibonacci support, and neither they nor the golden ratio are tested signals. Order blocks, the POC and Smart POC levels show where price traded, not where it will turn.',
      'It does not suit Heikin Ashi, Renko or other non-standard charts. Swings, breaks and sweeps assume standard candles.',
    ],
    questions: [
      {
        q: 'What is the Protected level?',
        a: 'After a BOS up, it is the lowest low since the swing high that was broken: the Protected Low. After a BOS down, it is the highest high since the broken swing low: the Protected High. A close beyond it is a CHoCH, and the structure turns. Wicks beyond it do not count.',
      },
      {
        q: 'When do the Bottom-out areas get a ✓?',
        a: 'Only in a Bearish structure, on the structure leg from the Protected High to its low. Stable gets a ✓ when the last close is above 38.2% of the leg, Confirm when it is above 50%. The marks say how much of the leg has been recovered, not that a bottom is in. The last bar may still be forming, so the ✓ can change until it closes. The structure itself turns only at the Protected High.',
      },
      {
        q: 'Which Market preset fits which chart?',
        a: 'Classic (252 days) for stocks, ETFs and indices, Crypto (365) for markets open seven days a week, FX & Gold (260) for forex pairs and gold. Custom takes the trading days of any other calendar, about 242 for TFEX. The preset only sets the one-year look-back for the ranks; the dashboard Preset row shows what is in use.',
      },
    ],
    legend: [
      { swatch: 'brk', label: 'BOS and CHoCH, dashed from the broken swing to the break' },
      { swatch: 'prot', label: 'Protected High or Protected Low, dashed' },
      { swatch: 'fib', label: 'Fibonacci levels on the structure leg, grey dotted' },
      { swatch: 'gold', label: '61.8% golden ratio, solid gold' },
      { swatch: 'boS', label: 'Bottom-out Stable, 23.6–38.2% of a down leg' },
      { swatch: 'boC', label: 'Bottom-out Confirm, 38.2–50% of a down leg' },
      { swatch: 'liq', label: 'Liquidity zones beyond recent pivots, ◆ marks a sweep' },
      { swatch: 'pb', label: 'Pullback zone with its Floor or Ceiling' },
      { swatch: 'obD', label: 'Demand order block with its volume, low / mid / high' },
      { swatch: 'obS', label: 'Supply order block with its volume, low / mid / high' },
      { swatch: 'vp', label: 'Leg volume profile, rows right of price, value area dotted' },
      { swatch: 'poc', label: 'POC of the leg, and Smart POC levels of finished legs' },
    ],
  },
  {
    slug: 'mfe-mae-regime-distances',
    name: 'MFE MAE Regime Distances',
    tvTitle: 'MFE MAE Regime Distances by [Itto-Ryu]',
    category: 'Research',
    summary: 'How far price usually travelled from a swing point, and how far it usually came back, in ATR.',
    howItWorks:
      'MFE (Maximum Favorable Excursion) is the furthest price moved in the direction of a position while it was open; MAE (Maximum Adverse Excursion) is the furthest it moved against it. The idea comes from John Sweeney\'s work on adverse excursion. This tool measures both on the chart\'s own history. An ATR zigzag on closed bars confirms a swing once price comes back 2 ATR from the extreme. For every past swing of the same kind it takes the largest move in the leg\'s direction within the next H bars (10 by default), divided by ATR(14) of the swing bar, and draws the P25, P50, P75 and P90 of those distances from the swing point of the leg that is running now. A second set, the rebound / pullback guide, does the same for moves against the leg, measured from the leg\'s low or high. The regime comes from a standard ADX(14) and DMI: Trend up, Trend down or Sideways, read on the last closed bar. A dashboard repeats the reading for 30m, 1H, 4H, 1D and 1W, each calculated inside its own timeframe. All distances are in ATR, so the same settings can be used on any symbol.',
    howToUse:
      'Study the MFE and MAE concept first; the tool is written for people who already work with it. Decide direction and timing with your own method, then read the levels as a ruler for distance: how far similar moves went in the past, and where the running leg stands against that history. A label such as "MFE P50 · 50%" means half of past cases travelled at least that far within H bars; a ✓ marks a level already reached. A leg beyond P75 has gone further than three quarters of past cases, which describes the leg and does not say it is over. In the dashboard, compare rows to see whether a move on a small timeframe is still inside the usual rebound or pullback of a larger one. Swings, regime and statistics use closed bars; levels measured from the leg\'s extreme move when the leg makes a new extreme.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/gWy2wUqn-MFE-MAE-Regime-Distances-by-Itto-Ryu/',
    image: '/indicators/mfe-mae-regime-distances.jpg',
    imageWidth: 1600,
    imageHeight: 864,
    tended: '2026-11-27',
    manual: {
      title: 'User Guide',
      summary:
        'How to read the lines and labels, what changes when the leg runs against the regime, the MTF table and the detail table, every setting, the definitions behind the numbers, notes for other assets and the limitations. Ten pages with chart examples on SET50 futures and gold.',
      pdf: '/guides/mfe-mae-regime-distances-guide.pdf',
      pages: 10,
      size1787: 1787,
      cover: '/guides/mfe-mae-regime-distances-guide.jpg',
      principles: [
        'Know MFE and MAE first. The levels are a ruler for distance, not entries, targets or stops.',
        'Left column: levels in the direction of the leg, from its swing point. Right column: levels against it, from the leg low or high.',
        'P50 · 50% means half of past cases went at least that far within H bars. A share of past cases, not a probability.',
        'When the leg runs against the regime, only the names change: Rebound or Pullback (MAE) and Resume (MFE).',
        'Everything is read on closed bars, from the history loaded on the chart. Few cases give rough values.',
      ],
      presetsLabel: 'Reference levels from',
      presets: [
        { name: 'Swing point · MFE', values: 'default · moves from past swings within H bars' },
        { name: 'Swing point · leg end', values: 'where past legs of this length ended' },
        { name: 'Last close', values: 'classic MFE / MAE by regime' },
      ],
    },
    settings: [
      { name: 'Holding bars (H)', value: '10', effect: 'Window, in bars, in which every excursion is measured' },
      { name: 'ADX threshold', value: '25', effect: 'ADX above it with +DI or -DI leading is Trend up or Trend down; at or below it is Sideways' },
      { name: 'Regime shown', value: 'Auto', effect: 'Auto follows the regime of the last closed bar; or fix Trend up, Trend down, Sideways or All bars' },
      { name: 'Reversal size (x ATR)', value: '2', effect: 'ATR zigzag threshold that confirms a swing; smaller = more and shorter legs' },
      { name: 'Reference levels from', value: 'Swing point · MFE', effect: 'Levels from past swing points, from where past legs ended, or the classic form from the last close' },
      { name: 'Dashboard', value: 'Compact', effect: 'Compact: one table for 30m, 1H, 4H, 1D, 1W. Full adds a detail table. Off hides both' },
      { name: 'Text size', value: 'Normal', effect: 'Font size of the tables: Small, Normal or Large' },
    ],
    notDo: [
      'It does not give signals or alerts. The levels are not entries, exits, targets or stops, and no level should be the reason for a decision on its own.',
      'It does not forecast. The percentages are shares of past cases, not probabilities of the next move. In the author\'s tests on SET50 futures, leg-length statistics were close to those of a random walk.',
      'It does not include costs or a trading rule. It is a baseline of past swings and bars; neighbouring samples overlap, and the weekly row often rests on only a few dozen swings.',
      'It does not suit Heikin Ashi, Renko or other non-standard charts. The table shows a warning there and the values are not valid.',
    ],
    questions: [
      {
        q: 'What does "MFE P50 · 50%" mean?',
        a: 'P50 is the level: the median distance that past swings of the same kind travelled within H bars, drawn from the swing point of the running leg. 50% is the share of past cases that went at least that far. P25 · 75%, P75 · 25% and P90 · 10% read the same way. These are shares of past cases, not probabilities of future moves.',
      },
      {
        q: 'Why do some labels say Rebound (MAE) or Resume (MFE)?',
        a: 'When the running leg goes against the regime, for example an up leg while the regime is Trend down, the levels in the leg\'s direction are named Rebound (MAE) or Pullback (MAE) and the levels on the other side Resume (MFE). The numbers are the same; only the names and colours change, so the chart reads from the side of the regime.',
      },
      {
        q: 'Why can the same dashboard row differ between charts?',
        a: 'Each row is calculated inside its own timeframe from the history TradingView loads for the chart. A chart with more or less history gives slightly different percentiles. A percentile is shown only with more than 20 past cases; otherwise the cell shows "-".',
      },
    ],
    legend: [
      { swatch: 'mfe', label: 'MFE levels P25 / P50 / P75 / P90, from the swing point of the running leg' },
      { swatch: 'mae', label: 'Rebound / pullback guide (the MAE side), from the leg low or high' },
      { swatch: 'leg', label: 'Swing high or low, and the leg low or high with its length in ATR' },
      { swatch: 'rev', label: 'Reversal, where the running leg would end' },
      { swatch: 'last', label: 'Last close, the closed price the levels are checked against' },
      { swatch: 'dash', label: 'Dashboard: regime, leg, MFE and MAE levels for 30m, 1H, 4H, 1D, 1W' },
    ],
  },
  {
    slug: 'macd-trend-phase-mtf',
    name: 'MACD Trend Phase MTF',
    tvTitle: 'MACD Trend Phase MTF by [Itto Ryu]',
    category: 'Trend',
    summary: 'Which phase of the trend, across several timeframes.',
    howItWorks:
      'Reads a PPO-normalised MACD on several timeframes. A slow timeframe sets the regime, a middle one defines the phase that tints the pane, and the chart timeframe tracks timing. A table lists the phase on four grid timeframes and weighs them into one consensus reading, MAJOR. An asset preset (Index, Stock, Crypto, Gold, or Adaptive) sets the chop threshold for each timeframe, and the table shows the value in use on every row.',
    howToUse:
      'Read the phase first, as context for your own analysis. What you do with it is your own decision.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/osxqVQak-MACD-Trend-Phase-MTF-by-Itto-Ryu/',
    image: '/indicators/osxqVQak.jpg',
    imageWidth: 960,
    imageHeight: 1028,
    tended: '2026-12-14',
    settings: [
      {
        name: 'Asset preset',
        value: 'Auto',
        effect: 'Asset class that sets the chop threshold of each timeframe; Auto reads it from the symbol',
      },
      {
        name: 'Phase TF (mid)',
        value: '4 hours',
        effect: 'Timeframe whose phase sets the background colour and triangles',
      },
      { name: 'Regime TF (slow)', value: '1 day', effect: 'Slow layer, only its side of zero is used' },
      {
        name: 'Chop threshold (|PPO| %)',
        value: '0.1',
        effect: 'Custom preset only: PPO size below which every timeframe reads CHOP',
      },
      { name: 'Phase confirm bars', value: '2', effect: 'Chart bars a new phase must hold before changing' },
      { name: 'Major bias threshold (%)', value: '20', effect: 'Net score needed before MAJOR stops reading MIXED' },
      {
        name: 'Show timing signals on price chart',
        value: 'On',
        effect: 'Shows or hides the triangles on the price chart',
      },
    ],
    notDo: [
      'It does not place orders or know your position. Triangles and table dots are readings, not instructions.',
      'It does not forecast. A phase describes current MACD momentum, not where price goes next.',
      'It does not give a probability. The MAJOR percentage is a weighted vote across four timeframes.',
    ],
    questions: [
      {
        q: 'When does a triangle appear on the price chart?',
        a: 'Only while the phase on Phase TF (mid) is BULL PB or BEAR RALLY, and the chart timeframe histogram turns back towards the trend. It marks that momentum turn, and it can change until the chart bar closes.',
      },
      {
        q: 'What does the percentage in the MAJOR row mean?',
        a: 'It is a weighted vote. Each grid timeframe scores its phase, higher timeframes count for more by default, and the net is shown as a percentage. By default, under 20% either way reads MIXED, from 20% LEAN BULL or LEAN BEAR, from 50% BULL or BEAR.',
      },
      {
        q: 'Why does the table tell me to view a lower timeframe?',
        a: 'The phase is set on Phase TF (mid), 4 hours by default. When the chart timeframe is equal to or above it, a warning row appears. The layout expects a chart below that timeframe, for example 1 hour.',
      },
      {
        q: 'Why does the CHOP% column show a different number on each row?',
        a: 'PPO gets larger on slower timeframes and on more volatile assets, so one fixed threshold reads CHOP often on fast rows and almost never on the daily row. Each preset holds a threshold per timeframe, set so that about 15% of bars read CHOP on sample symbols of that class. With the Stock preset the grid is 30 minutes, 1 hour, 1 day and 1 week. Custom uses one value on every row.',
      },
    ],
  },
  {
    slug: 'ema-trend-dashboard',
    name: 'EMA Trend Dashboard',
    tvTitle: 'EMA Trend Dash Board by [Itto Ryu]',
    category: 'Trend',
    summary: 'Four trend stages from a five-EMA stack.',
    howItWorks:
      'Five exponential moving averages (10, 20, 50, 100, 200) are read for how well they stack and whether the gap between the 10 and the 50 is widening or narrowing. That places the market in one of four stages: Accel, Mature, Decel, or a broken stack, split by whether the earlier side still leads and how strongly. Up and down scores out of 100, EMA slopes, pullback and cross rows, and up to three higher timeframes add context, and a one-line verdict sums up the reading.',
    howToUse:
      'Use the stage as context for your own analysis, together with the higher-timeframe rows. It describes where a trend is in its life, not what to do about it.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/FvCmBVYO-EMA-Trend-Dash-Board-by-Itto-Ryu/',
    image: '/indicators/FvCmBVYO.jpg',
    imageWidth: 960,
    imageHeight: 516,
    tended: '2026-10-04',
    settings: [
      { name: 'EMA 3 (Trend)', value: '50', effect: 'Trend EMA behind the slope, gap and extension rows' },
      { name: 'Slope/Gap Lookback (bars)', value: '5', effect: 'Bars back for slope, gap change and score delta' },
      {
        name: 'Gap Momentum Threshold (%)',
        value: '0.05',
        effect: 'Gap change that separates Accel, Mature and Decel',
      },
      { name: 'Use closed HTF bars only', value: 'On', effect: 'Higher timeframe rows use only closed bars' },
      {
        name: 'Pullback: max bars from EMA2 touch to trigger',
        value: '5',
        effect: 'Bars allowed between an EMA 2 touch and a trigger',
      },
      {
        name: 'Extension Warning (ATR from Trend EMA)',
        value: '2',
        effect: 'ATR distance from the trend EMA that shows EXTENDED',
      },
    ],
    notDo: [
      'It does not know your position. HOLD, TRIM and EXIT label the stage, not your trade.',
      'It does not place orders. SIGNAL, VERDICT and chart markers are readings of the EMAs and scores.',
      'It does not forecast. Stages and scores describe the EMAs as they stand now.',
    ],
    questions: [
      {
        q: 'Why does the SIGNAL row say STRONG SHORT?',
        a: 'SIGNAL reads the bull and bear scores. STRONG SHORT means a bear score of 80 or more, with faster EMAs below slower ones in at least three of four pairs. VERDICT adds the stage: STRONG SETUP SHORT, or EASE SHORT at 3 DECEL.',
      },
      {
        q: 'What does the ENTRY TIMING section show?',
        a: 'Pullback shows TRIGGER when price touches the 20 EMA in an aligned stack, then closes back past the 10. Two cross rows count bars since the 10×20 and 50×200 crosses. X-Price is the close at which the 10 and 20 EMAs would meet next bar.',
      },
      {
        q: 'Why does an MTF row show n/a?',
        a: "Each row only reads a timeframe above your chart's. With the defaults of 1 hour, 4 hours and 1 day, a 1 hour chart shows n/a on the TF 60 row, and a daily chart shows n/a for all three. Unticking a row shows “off”.",
      },
    ],
  },
  {
    slug: 'auto-swing-trade-setup',
    name: 'Auto Swing Trade Setup',
    tvTitle: 'Auto Swing Trade Set Up v1.0 by [Itto-Ryu]',
    category: 'Planning',
    summary: 'Rule-based entry zones, an ATR stop and R-multiple reference levels. Levels, not forecasts.',
    howItWorks:
      'From your chosen direction, it sets a mid line from the 20-period averages, held close to price. Around it, it draws a primary and a secondary entry zone, an ATR-based stop, R-multiple reference levels and two flip lines, all redrawn from the latest close. The levels are arithmetic, not predictions.',
    howToUse:
      'Decide your bias first, from your own analysis. The tool then applies the same arithmetic every time. The levels are redrawn from the latest close on every update, live bar included, so they show where the rules sit now, not a plan fixed in advance.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/VJLIg6Ir-Auto-Swing-Trade-Set-Up-v1-0-by-Itto-Ryu/',
    image: '/indicators/VJLIg6Ir.jpg',
    imageWidth: 960,
    imageHeight: 799,
    tended: '2026-10-04',
    settings: [
      { name: 'Direction', value: 'Long', effect: 'Side every zone, stop and level is drawn for' },
      { name: 'SL = ATR x', value: '1.5', effect: 'Stop distance from the entry midpoint, in ATR' },
      { name: 'TP1 R:R', value: '1.5', effect: 'First reference level, as a multiple of the risk' },
      { name: 'TP2 R:R', value: '2.5', effect: 'Second reference level, as a multiple of the risk' },
      { name: 'Flip = ATR x', value: '2', effect: 'ATR distance of the flip line not tied to the stop' },
      { name: 'Zone 1 width (ATR x)', value: '0.3', effect: 'Depth of the primary entry zone, in ATR' },
    ],
    notDo: [
      'It does not choose a direction. You set the bias.',
      'It does not forecast price. The levels are arithmetic from your inputs (ATR,\u00a0R).',
      'It does not know your position or place orders. Switching Direction does not close a trade.',
    ],
    questions: [
      {
        q: 'Why does the badge say LONG before I have decided anything?',
        a: 'The badge repeats the Direction setting, which is Long by default. It is not a reading of the market, and the R:R figures beside it come from your settings. Set Direction to Short and every zone, stop and level is redrawn for that side.',
      },
      {
        q: 'How are the entry zones placed?',
        a: 'For Long the midpoint is the higher of the fast EMA and the Bollinger basis, both 20 periods by default. For Short it is the lower. It then keeps the midpoint within a set ATR distance of the close, and both zones are measured from it.',
      },
      {
        q: 'Why have the zones moved since I made my plan?',
        a: 'The levels recompute live on each bar from the current close, EMA, Bollinger basis and ATR. The tool keeps no record of the bar where you made your plan, so the drawn levels can move away from the ones you noted.',
      },
    ],
    legend: [
      { swatch: 'zone', label: 'Primary entry zone' },
      { swatch: 'zone2', label: 'Secondary entry zone' },
      { swatch: 'stop', label: 'ATR stop' },
      { swatch: 'r', label: 'Two R-multiple reference levels, 1.5R and 2.5R by default' },
      { swatch: 'flip', label: 'Long and short flip lines' },
    ],
  },
  {
    slug: 'esg-th-set50',
    name: 'ESG-TH SET50',
    tvTitle: 'ESG-TH SET50 [Itto-Ryu]',
    category: 'Research',
    summary: 'Published sustainability data beside the chart.',
    howItWorks:
      "Shows a SET50 company's published sustainability data (SET ESG Ratings, Thai IOD CG scores, the S&P Global Sustainability Yearbook and SBTi climate targets) in a small table in the corner of the chart, and tints the chart background by ESG grade. Grades and scores are stored, not live, and are reproduced as each source published them.",
    howToUse:
      'Read it as background about the company, alongside price. It is context for study, not a trading signal.',
    access: 'Open-source',
    url: 'https://www.tradingview.com/script/KLsQZB5i-ESG-TH-SET50-Itto-Ryu/',
    image: '/indicators/KLsQZB5i.jpg',
    imageWidth: 960,
    imageHeight: 516,
    tended: '2026-10-04',
    settings: [
      { name: 'Show table', value: 'On', effect: 'Shows or hides the table; the tint can stay' },
      { name: 'Background tint by grade', value: 'On', effect: 'Colours the chart background by the SET ESG grade' },
      { name: 'Language', value: 'EN', effect: 'Sets summary language and CE or Buddhist Era years' },
      { name: 'Table position', value: 'top_right', effect: 'Chooses which chart corner holds the table' },
      { name: 'Text size', value: 'small', effect: 'Sets the table font size: tiny, small or normal' },
    ],
    notDo: [
      'It does not give buy or sell signals or alerts. It shows published data beside price.',
      'It does not fetch new data. The data is a snapshot until the script is updated.',
      'It does not rate companies itself. Grades and scores come from the published sources.',
    ],
    questions: [
      {
        q: 'Why does the table show NR?',
        a: 'NR means the company has no grade in the latest SET ESG Ratings round. That can happen for eligibility reasons, not only low scores. A SET stock the tool does not cover also shows NR, because its data is not in this build.',
      },
      {
        q: 'How current is the data?',
        a: "It is a snapshot of each source's published data, built into the script. It changes only when the script is updated. The Source row shows the ratings announcement date, and the Valid until row shows how long the current ratings stay in use.",
      },
      {
        q: 'What do the markers in the History row mean?',
        a: 'The History row lists the grades from the last three SET ESG Ratings rounds, oldest first. The marker after them compares the latest grade with the year before: up, down or same. NR counts as the lowest step.',
      },
    ],
  },
];

type Text = Pick<Indicator, 'summary' | 'howItWorks' | 'howToUse' | 'notDo' | 'questions'> & {
  /** The effect of each setting, in order; names and values stay as in TradingView. */
  settings: string[];
  legend: string[];
  /** Title, summary and principles; the PDF, cover and size are the Thai file's. */
  manual?: Pick<Manual, 'title' | 'summary' | 'pdf' | 'sizeKB' | 'cover' | 'principles' | 'presetsLabel'>;
};
const translations: Record<string, Text> = thText;

/** The indicators with their guide text in the given language. Names, titles, settings and values stay as published. */
export function indicatorsIn(lang: Lang): Indicator[] {
  if (lang === 'en') return indicators;
  return indicators.map((t) => {
    const x = translations[t.slug];
    if (
      !x ||
      x.settings.length !== t.settings.length ||
      x.notDo.length !== t.notDo.length ||
      x.questions.length !== t.questions.length ||
      x.legend.length !== (t.legend?.length ?? 0) ||
      !t.manual !== !x.manual ||
      x.manual?.principles.length !== t.manual?.principles.length
    )
      throw new Error(`Thai text for ${t.slug} is missing or out of step with indicators.ts`);
    return {
      ...t,
      summary: x.summary,
      howItWorks: x.howItWorks,
      howToUse: x.howToUse,
      settings: t.settings.map((s, i) => ({ ...s, effect: x.settings[i] })),
      notDo: x.notDo,
      questions: x.questions,
      legend: t.legend?.map((item, i) => ({ ...item, label: x.legend[i] })),
      manual: t.manual && x.manual && { ...t.manual, ...x.manual },
    };
  });
}
