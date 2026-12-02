/**
 * PulseChain Ecosystem — Deep User Survey (builder)
 * -------------------------------------------------
 * HOW TO USE
 * 1. Go to https://script.google.com → New project
 * 2. Delete the stub code, paste THIS entire file
 * 3. Run buildPulseChainSurvey (Authorize when asked)
 * 4. Check Executions / Logger — it prints the Form URL
 * 5. Share that link (Settings: anyone with link; do NOT require sign-in)
 *
 * OR bind to an empty Form: Form → ⋮ → Script editor → paste → run buildIntoActiveForm
 *
 * Design:
 * - Optional email / contact (never required)
 * - Priority order: gold first, soft last
 * - Early “Price expectations” block (multiples + USD targets + base/bull/bear essays)
 * - Many paragraph “thoughts” boxes in every section + big open dump at end
 * - Exit ramps after each major block → Submit with answers so far
 * - Progress bar on
 *
 * Re-run tip: if you already created a Form, paste into that Form’s script editor
 * and run buildIntoActiveForm() to wipe + rebuild.
 */

// ─── Entry points ───────────────────────────────────────────────────────────

function buildPulseChainSurvey() {
  var form = FormApp.create('PulseChain Ecosystem User Survey (2026)');
  configureForm_(form);
  buildAllSections_(form);
  Logger.log('Form URL: ' + form.getPublishedUrl());
  Logger.log('Edit URL:  ' + form.getEditUrl());
  return form.getPublishedUrl();
}

function buildIntoActiveForm() {
  var form = FormApp.getActiveForm();
  if (!form) throw new Error('No active Form. Use buildPulseChainSurvey() instead.');
  // Wipe existing items so re-runs are clean
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) form.deleteItem(items[i]);
  configureForm_(form);
  buildAllSections_(form);
  Logger.log('Rebuilt: ' + form.getPublishedUrl());
}

function configureForm_(form) {
  form.setTitle('PulseChain Ecosystem User Survey (2026)');
  form.setDescription(
    'Anonymous-friendly survey for PulseChain / HEX / PulseX users.\n\n' +
      '• Email and contact info are OPTIONAL — leave blank if you want.\n' +
      '• You can stop after any major section and still submit what you answered.\n' +
      '• No seed phrases, private keys, or exact wallet balances — ever.\n' +
      '• Ranges and habits help more than doxxing yourself.\n\n' +
      'Thank you for taking the time. This helps build better tools for the ecosystem.'
  );
  form.setCollectEmail(false); // do not force Google account email
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage(
    'Submitted. If you left contact info, someone may follow up. Otherwise — thank you, stay anonymous, stay Pulse.'
  );
  try {
    form.setRequireLogin(false);
  } catch (e) {
    // Workspace-managed forms may ignore this; fine.
  }
}

// ─── Build (pages in order: content → exit ramp → next page…) ───────────────

function buildAllSections_(form) {
  // Pattern per Google: add ramp item → add next pageBreak → setChoices on ramp
  // so the checkpoint stays on the current page.

  section1_Intro_(form);
  endSection_(form, '2 · Who you are on Pulse', 'Continue to profile →');

  section2_Identity_(form);
  endSection_(form, '3 · Size, bags & activity', 'Continue to size / activity →');

  section3_SizeActivity_(form);
  endSection_(form, '4 · Price expectations', 'Continue to price expectations →');

  section4_Prices_(form);
  endSection_(form, '5 · HEX', 'Continue to HEX →');

  section5_Hex_(form);
  endSection_(form, '6 · PulseChain & PulseX', 'Continue to PulseChain / PulseX →');

  section6_Pulse_(form);
  endSection_(form, '7 · Apps, tools & products', 'Continue to apps / tools →');

  section7_Apps_(form);
  endSection_(form, '8 · Memecoins, Pump Tires & culture', 'Continue to memes / culture →');

  section8_Memes_(form);
  endSection_(form, '9 · Richard Heart, narrative & trust', 'Continue to RH / narrative →');

  section9_Rh_(form);
  endSection_(form, '10 · Wishlist & pain', 'Continue to wishlist →');

  section10_Wishlist_(form);
  endSection_(form, '11 · Demographics & soft context', 'Continue to demographics (optional) →');

  section11_Demo_(form);
  endSection_(form, '12 · Open thoughts dump', 'Continue to final open thoughts →');

  section12_Open_(form);
  endSection_(form, 'Submit', null);

  sectionDone_(form);
}

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Checkpoint on current page, then page break into the next section title. */
function endSection_(form, nextTitle, continueLabel) {
  var ramp = form
    .addMultipleChoiceItem()
    .setTitle('Checkpoint — keep going or submit what you have?')
    .setHelpText(
      'Google Forms only saves when you Submit. “Submit what I have” skips the rest and finishes now.'
    )
    .setRequired(true);

  var nextPage = form.addPageBreakItem().setTitle(nextTitle);

  if (continueLabel) {
    ramp.setChoices([
      ramp.createChoice(continueLabel, nextPage),
      ramp.createChoice('I’m done — submit what I answered', FormApp.PageNavigationType.SUBMIT),
    ]);
  } else {
    // Final content → thank-you page only
    ramp.setChoices([
      ramp.createChoice('Go to final thank-you / Submit', nextPage),
      ramp.createChoice('Submit now', FormApp.PageNavigationType.SUBMIT),
    ]);
  }
}

function h_(form, title, help) {
  var s = form.addSectionHeaderItem().setTitle(title);
  if (help) s.setHelpText(help);
  return s;
}

function mc_(form, title, choices, required, other) {
  var item = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(!!required);
  if (other) item.showOtherOption(true);
  return item;
}

function cb_(form, title, choices, required) {
  return form.addCheckboxItem().setTitle(title).setChoiceValues(choices).setRequired(!!required).showOtherOption(true);
}

function scale_(form, title, low, high, lowLabel, highLabel, required) {
  return form
    .addScaleItem()
    .setTitle(title)
    .setBounds(low || 1, high || 5)
    .setLabels(lowLabel || '', highLabel || '')
    .setRequired(!!required);
}

function text_(form, title, required, help) {
  var item = form.addTextItem().setTitle(title).setRequired(!!required);
  if (help) item.setHelpText(help);
  return item;
}

function para_(form, title, required, help) {
  var item = form.addParagraphTextItem().setTitle(title).setRequired(!!required);
  if (help) item.setHelpText(help);
  return item;
}

function grid_(form, title, rows, cols, required) {
  return form
    .addGridItem()
    .setTitle(title)
    .setRows(rows)
    .setColumns(cols)
    .setRequired(!!required);
}

var YES_NO = ['Yes', 'No', 'Not sure / prefer not to say'];
var FREQ = ['Daily', 'A few times a week', 'Weekly', 'Monthly', 'Rarely', 'Never'];
var AGREE = ['Strongly agree', 'Agree', 'Neutral', 'Disagree', 'Strongly disagree', 'N/A'];
var SIZE_USD = [
  'Prefer not to say',
  'Under $1k',
  '$1k–$10k',
  '$10k–$50k',
  '$50k–$250k',
  '$250k–$1M',
  '$1M+',
  'Not applicable',
];
var MULT = [
  'Down a lot / under current',
  'About flat',
  '2×',
  '5×',
  '10×',
  '50×',
  '100×',
  '1,000×+',
  'No idea / prefer not to say',
];
var HORIZON = ['<1 year', '1–2 years', '3–5 years', '5–10 years', '10+ years', 'Never / not price-driven', 'Unsure'];

// ─── Sections (priority order) ──────────────────────────────────────────────

function section1_Intro_(form) {
  h_(
    form,
    '1 · Start here (highest priority)',
    'Contact is optional. Profile questions next are the most valuable if you quit early.'
  );

  mc_(
    form,
    'Do you consent to anonymous research use of these answers? (No selling your identity. Aggregates + product insight.)',
    ['Yes — use my answers for research / product', 'Yes — but do not quote me publicly', 'No — I want to leave'],
    true,
    false
  );

  mc_(
    form,
    'How did you get this survey link?',
    ['X / Twitter', 'Telegram', 'Discord', 'YouTube', 'Friend / DM', 'HEX / Pulse community site', 'Other'],
    true,
    true
  );

  h_(form, 'Optional contact (skip entirely if you want)', 'Never required. Only if you want follow-up or prizes later.');

  text_(form, 'Email (optional)', false, 'Personal or burn email — your choice. Leave blank to stay anonymous.');
  text_(form, 'X / Twitter handle (optional)', false, 'e.g. @name — no @ needed either way');
  text_(form, 'Telegram handle (optional)', false, '');
  text_(form, 'Discord handle (optional)', false, '');
  mc_(
    form,
    'If you left contact info, OK to message you about…',
    [
      'Nothing — contact is just in case',
      'Follow-up questions only',
      'Product / tool beta invites',
      'Anything Pulse-related you think I’d care about',
      'I left no contact info',
    ],
    false,
    false
  );

  mc_(
    form,
    'Preferred language for products / research follow-ups',
    ['English', 'Spanish', 'German', 'French', 'Portuguese', 'Other'],
    false,
    true
  );

  para_(
    form,
    'In your own words: why are you filling this out / what do you hope comes from surveys like this?',
    false,
    'Thoughts welcome — skip if you want.'
  );
}

function section2_Identity_(form) {
  h_(form, 'Identity on-chain / in-community', 'Who you are in the ecosystem — not your legal name.');

  mc_(
    form,
    'Which best describes you?',
    [
      'Mostly HEX (Hexican)',
      'Mostly PulseChain / PLS',
      'Mostly PulseX / trading',
      'Equal HEX + Pulse',
      'Mostly memecoins on Pulse',
      'Builder / developer',
      'Content / educator',
      'Mostly watching, small bag',
      'Other',
    ],
    true,
    true
  );

  mc_(
    form,
    'When did you first get involved with HEX or Pulse?',
    [
      'Before HEX launch (or very early HEX)',
      'HEX era, before PulseChain launch',
      'Around PulseChain launch / sacrifice',
      '2023',
      '2024',
      '2025',
      '2026',
      'Just looking / not involved yet',
    ],
    true,
    false
  );

  para_(form, 'How did you first hear about HEX or PulseChain? (story in a few sentences)', false, '');

  cb_(
    form,
    'What do you currently hold or actively use? (check all)',
    [
      'HEX (Ethereum)',
      'HEX (PulseChain)',
      'PLS',
      'PLSX',
      'INC',
      'eHEX',
      'PulseX LP tokens',
      'Liquid Loans / stable / borrow products',
      'Memecoins on Pulse',
      'Other Pulse app tokens',
      'Mostly stables bridged over',
      'None right now',
    ],
    true
  );

  mc_(form, 'Do you run or have you run a PulseChain validator / node?', YES_NO, false, false);
  para_(form, 'If you run (or ran) a node/validator: what was that experience like?', false, 'Skip if N/A.');

  mc_(
    form,
    'Primary wallet type you use for Pulse',
    ['Browser extension (MetaMask / Rabby / etc.)', 'Hardware wallet', 'Mobile wallet', 'Multisig', 'Mix', 'Prefer not to say'],
    false,
    true
  );

  mc_(
    form,
    'How “all-in” do you feel on this ecosystem vs other chains?',
    ['Almost everything is here', 'Majority here', 'Balanced with ETH/BTC/other', 'Mostly elsewhere, small Pulse bag', 'Just curious'],
    true,
    false
  );

  para_(form, 'What would have to be true for you to move MORE of your net worth onto Pulse?', false, '');
  para_(form, 'What would make you leave / shrink Pulse exposure a lot?', false, '');

  scale_(form, 'How active are you in Pulse/HEX communities day to day?', 1, 5, 'Lurk only', 'Very active', false);

  cb_(
    form,
    'Where do you get most of your Pulse/HEX information?',
    [
      'Richard Heart streams / talks',
      'X / Twitter',
      'Telegram',
      'Discord',
      'YouTube (non-RH)',
      'Dashboards / on-chain data',
      'Friends',
      'Official docs / sites',
      'AI chat tools',
      'Other',
    ],
    false
  );

  para_(form, 'Who (or what) shaped your Pulse/HEX worldview the most — and why?', false, 'People, podcasts, docs, pain, whatever.');
  para_(form, 'How would you describe this community to a smart skeptical friend?', false, '');
}

function section3_SizeActivity_(form) {
  h_(
    form,
    'Size & activity (ranges)',
    'Approximate is perfect. Prefer not to say is always OK. Do not paste addresses unless you want to.'
  );

  mc_(form, 'Rough total Pulse ecosystem exposure (USD equivalent, all Pulse/HEX-related)', SIZE_USD, true, false);
  mc_(form, 'Rough HEX exposure only (eHEX + pHEX combined, USD)', SIZE_USD, false, false);
  mc_(form, 'Rough PLS + PLSX exposure (USD)', SIZE_USD, false, false);

  mc_(
    form,
    'In the last 30 days, how often did you do an on-chain tx on PulseChain?',
    FREQ,
    true,
    false
  );

  mc_(
    form,
    'In the last 30 days, how often did you swap on PulseX (or similar Pulse DEX)?',
    FREQ,
    true,
    false
  );

  mc_(
    form,
    'Net flow last 12 months on Pulse/HEX exposure',
    ['Added a lot', 'Added some', 'Flat / rebalanced', 'Reduced some', 'Reduced a lot', 'Mostly inactive', 'Prefer not to say'],
    false,
    false
  );

  mc_(
    form,
    'Have you ever bridged value onto PulseChain?',
    ['Yes — multiple times', 'Yes — once or twice', 'Tried and failed / painful', 'No — sacrifice / origin only', 'No — not yet', 'Unsure'],
    false,
    false
  );

  mc_(
    form,
    'Have you ever bridged value off PulseChain?',
    ['Yes — often', 'Yes — occasionally', 'Rarely', 'Never', 'Tried and failed', 'Unsure'],
    false,
    false
  );

  text_(
    form,
    'Optional: public address or ENS-style name you are OK associating with answers',
    false,
    'Totally optional. Leave blank to stay private. Never ask for a seed phrase.'
  );

  mc_(
    form,
    'Are you primarily…',
    ['Long-term holder / staker', 'Active trader', 'Both', 'LP / yield focused', 'Builder', 'Spectator'],
    true,
    false
  );

  para_(form, 'How do you decide when to add vs sit on your hands?', false, 'Rules, vibes, RH, charts — whatever is true.');
  para_(form, 'Biggest money mistake you’ve made in HEX/Pulse (lesson, not a flex)', false, 'Optional but gold.');
  para_(form, 'Biggest win you’ve had in HEX/Pulse — what actually drove it?', false, '');
}

/** NEW high-priority block: price expectations + lots of free thought */
function section4_Prices_(form) {
  h_(
    form,
    '4 · Price expectations',
    'Ranges + free text. No one will grade you. “No idea” is a valid answer. Thoughts boxes are the point.'
  );

  mc_(form, 'Time horizon that matters most for YOUR thesis', HORIZON, true, false);

  mc_(
    form,
    'From today, your BASE-CASE multiple on HEX (your main HEX) over that horizon',
    MULT,
    true,
    false
  );
  mc_(form, 'BASE-CASE multiple on PLS over that horizon', MULT, false, false);
  mc_(form, 'BASE-CASE multiple on PLSX over that horizon', MULT, false, false);
  mc_(form, 'BASE-CASE multiple on INC over that horizon', MULT, false, false);

  mc_(form, 'BULL-CASE multiple on HEX (if things go right)', MULT, false, false);
  mc_(form, 'BEAR-CASE on HEX (if things go wrong) — closest', MULT, false, false);

  text_(
    form,
    'Optional: your ballpark HEX USD price target (base case) — write a number or range',
    false,
    'e.g. 0.05–0.20 or “no USD target, only relative to BTC”'
  );
  text_(form, 'Optional: HEX USD price — bull case', false, '');
  text_(form, 'Optional: HEX USD price — bear case', false, '');
  text_(form, 'Optional: PLS USD price target (base) — number or range', false, '');
  text_(form, 'Optional: PLSX USD price target (base) — number or range', false, '');
  text_(form, 'Optional: INC USD price target (base) — number or range', false, '');

  mc_(
    form,
    'Do you think HEX will make a new all-time high (in USD) in the next 5 years?',
    ['Yes — likely', 'Yes — possible', 'Coin-flip', 'Unlikely', 'No', 'Don’t care about USD ATH', 'Unsure'],
    false,
    false
  );
  mc_(
    form,
    'Do you think PLS will make a new all-time high (in USD) in the next 5 years?',
    ['Yes — likely', 'Yes — possible', 'Coin-flip', 'Unlikely', 'No', 'Don’t care about USD ATH', 'Unsure'],
    false,
    false
  );

  mc_(
    form,
    'Vs Bitcoin over the next 5 years, HEX will…',
    ['Outperform a lot', 'Outperform some', 'About match', 'Underperform', 'No opinion / not how I think'],
    false,
    false
  );
  mc_(
    form,
    'Vs Ethereum over the next 5 years, Pulse ecosystem (PLS/HEX/PLSX basket) will…',
    ['Outperform a lot', 'Outperform some', 'About match', 'Underperform', 'No opinion'],
    false,
    false
  );

  scale_(form, 'How confident are you in your price views?', 1, 5, 'Wild guess', 'Very confident', false);

  mc_(
    form,
    'What mostly drives your price expectations?',
    [
      'HEX mechanics / supply schedule',
      'PulseChain adoption / fees / users',
      'Richard Heart / narrative',
      'Macro liquidity / BTC cycle',
      'Listings / bridges / on-ramps',
      'Memes / attention',
      'Gut / community vibes',
      'Mix',
      'Other',
    ],
    false,
    true
  );

  para_(
    form,
    'Walk me through your BASE case in plain English (what has to happen for your target)',
    false,
    'This is one of the most valuable boxes on the whole form.'
  );
  para_(form, 'Walk me through your BULL case — what would have to go surprisingly right?', false, '');
  para_(form, 'Walk me through your BEAR case — what kills or crushes the thesis?', false, '');
  para_(form, 'What would make you RAISE your price targets?', false, '');
  para_(form, 'What would make you CUT your price targets hard?', false, '');
  para_(form, 'When (if ever) do you expect “life-changing” money from Pulse/HEX — and what does that mean to you?', false, '');
  para_(form, 'Are you waiting for a specific price, event, or date before selling a lot? Explain.', false, 'Or say you don’t sell / don’t know.');
  para_(form, 'How do you think about sacrifice-era cost basis vs today’s spot? Does it change your behavior?', false, '');
  para_(form, 'Anything about valuation / FDV / liquidity / “dead chart” narratives you want to get off your chest?', false, '');
  para_(form, 'Price-related hot take you’re slightly embarrassed to admit', false, 'Anonymous-friendly. Skip if nothing.');
}

function section5_Hex_(form) {
  h_(form, 'HEX', 'Stake behavior, beliefs, and open thoughts.');

  mc_(
    form,
    'Do you currently have open HEX stakes?',
    ['Yes — PulseChain HEX', 'Yes — Ethereum HEX', 'Yes — both chains', 'No open stakes now', 'Never staked', 'Unsure'],
    true,
    false
  );

  mc_(
    form,
    'Typical stake length you prefer',
    ['Max / very long (near 5555)', 'Long (years)', 'Medium', 'Short', 'Ladder mix', 'N/A'],
    false,
    false
  );

  mc_(
    form,
    'How many open stakes do you roughly have?',
    ['0', '1', '2–5', '6–20', '21–100', '100+', 'Prefer not to say', 'N/A'],
    false,
    false
  );

  cb_(
    form,
    'Which HEX-related actions have you done?',
    [
      'Stake',
      'End stake early',
      'Good ending on time',
      'Auto-stake / stake-it-to-make-it style habit',
      'Use a HEX stake UI other than official',
      'Track stakes with a dashboard / bot',
      'Participate in HEX sacrifice eras historically',
      'None of these',
    ],
    false
  );

  scale_(form, 'Confidence that HEX mechanics will matter long-term', 1, 5, 'No confidence', 'Extremely confident', false);
  scale_(form, 'How well do you feel you understand HEX (shares, BPs, penalties, payout)?', 1, 5, 'Confused', 'Expert', false);

  mc_(form, 'Have you ever used HEX as collateral or in a lending-style product?', YES_NO, false, false);

  mc_(
    form,
    'Compared to when you first bought HEX, your conviction now is…',
    ['Much higher', 'Higher', 'Same', 'Lower', 'Much lower', 'N/A'],
    false,
    false
  );

  para_(form, 'Biggest frustration with HEX UX or education today', false, '');
  para_(form, 'What would make you stake more HEX (or stake at all)?', false, '');
  para_(form, 'Explain HEX to a sharp beginner in your own words (no copy-paste)', false, 'Shows what the community actually believes.');
  para_(form, 'What part of HEX do you still find confusing or poorly explained?', false, '');
  para_(form, 'Should HEX “do more” beyond being HEX — or is purity the point? Your take.', false, '');
  para_(form, 'eHEX vs pHEX — how do you think about them, and which do you prefer why?', false, '');
  para_(form, 'Any HEX stake story (good or bad) worth telling?', false, '');
}

function section6_Pulse_(form) {
  h_(form, 'PulseChain & PulseX', 'Chain + DEX reality check.');

  scale_(form, 'Satisfaction with PulseChain as a place to transact', 1, 5, 'Hate it', 'Love it', false);
  scale_(form, 'Satisfaction with PulseX specifically', 1, 5, 'Hate it', 'Love it', true);

  cb_(
    form,
    'Which Pulse DEXes / swap UIs have you used?',
    ['PulseX V1', 'PulseX V2', 'Piteas', '9inch', 'Other Pulse DEX', 'Aggregators', 'None yet'],
    false
  );

  mc_(form, 'Have you provided liquidity (LP) on PulseX?', ['Yes — currently', 'Yes — in the past', 'No', 'Unsure'], false, false);

  mc_(
    form,
    'Biggest pain when using PulseChain',
    [
      'Bridging / on-ramping',
      'RPC / wallet errors',
      'Finding trustworthy tokens',
      'Liquidity / slippage',
      'UX of apps',
      'Scams / phishing',
      'Taxes / tracking',
      'Social stigma / “dead chain” narrative',
      'Other',
    ],
    false,
    true
  );

  mc_(
    form,
    'How do you usually price Pulse assets?',
    ['PulseX / DEX UI', 'DexScreener', 'Custom dashboards', 'Twitter calls', 'Don’t really mark to market', 'Other'],
    false,
    true
  );

  cb_(
    form,
    'RPC / infra — what do you use?',
    [
      'Public Pulse RPC endpoints',
      'Private / paid RPC',
      'Own node',
      'Whatever the wallet defaulted to',
      'Unsure',
    ],
    false
  );

  mc_(form, 'Have you used the official or community Pulse bridges?', ['Often', 'Sometimes', 'Once', 'Never', 'Unsure'], false, false);

  scale_(form, 'How safe do you feel bridging to/from Pulse?', 1, 5, 'Unsafe', 'Very safe', false);

  para_(form, 'One PulseChain or PulseX bug / UX fail that burned you', false, 'Optional story.');
  para_(form, 'What does PulseChain do better than other chains you’ve used?', false, '');
  para_(form, 'What does PulseChain do worse — be blunt', false, '');
  para_(form, 'If you LP: what’s your real experience (fees, IL, UI, fear)?', false, 'Skip if you don’t LP.');
  para_(form, 'Bridge rant / praise — anything teams should hear', false, '');
  para_(form, 'How should Pulse win the next wave of users? Your strategy pitch.', false, '');
}

function section7_Apps_(form) {
  h_(form, 'Apps & tools', 'What you open > what you heard of. Lots of room for opinions.');

  grid_(
    form,
    'For each, how often do you use it? (pick closest)',
    [
      'PulseX',
      'HEX staking UI / stake tools',
      'Block explorer (scan.pulsechain etc.)',
      'DexScreener (Pulse pairs)',
      'Bridge UI',
      'Liquid Loans (or similar)',
      'Phiat / lending-style apps',
      'Portfolio tracker',
      'Tax / CSV tools',
      'Telegram trading bots',
    ],
    ['Never heard of', 'Heard of, never used', 'Tried once', 'Sometimes', 'Often'],
    false
  );

  cb_(
    form,
    'Which of these have you used on Pulse? (check all that apply)',
    [
      'Pump Tires',
      'Internet Money / related',
      'Comfy / community front-ends',
      'Pulse browser dashboards',
      'NFT markets on Pulse',
      'GameFi / play apps on Pulse',
      'Analytics / safety scanners',
      'None of these',
    ],
    false
  );

  mc_(form, 'Have you used Pump Tires?', ['Yes — often', 'Yes — a few times', 'Tried once', 'No but interested', 'No / don’t care', 'What is that?'], false, false);

  para_(form, 'If you use Pump Tires (or tried it): what did you like or hate?', false, '');

  mc_(
    form,
    'Would you pay for a better Pulse portfolio / stake / safety dashboard?',
    ['Already pay for something', 'Would pay monthly', 'Would pay one-time', 'Only if free', 'No', 'Unsure'],
    true,
    false
  );

  mc_(
    form,
    'Comfortable monthly budget for Pulse-specific tools (USD)',
    ['$0', '$1–5', '$5–15', '$15–50', '$50+', 'Prefer not to say'],
    false,
    false
  );

  cb_(
    form,
    'Features you want most in a Pulse tool',
    [
      'HEX stake tracker / reminders',
      'PnL across Pulse bags',
      'Scam / honeypot warnings',
      'Smart-money / whale feeds',
      'Bridge status + cost estimator',
      'Tax lots / export',
      'Mobile-first',
      'AI that knows HEX/Pulse docs',
      'Telegram / Discord alerts',
      'Other',
    ],
    false
  );

  para_(form, 'Favorite Pulse/HEX-related app or site — name it and say why', false, '');
  para_(form, 'App you stopped using — and why (be specific)', false, '');
  para_(form, 'Describe your dream Pulse dashboard in a short paragraph', false, 'Screens, alerts, data — paint it.');
  para_(form, 'What’s missing that other chains take for granted?', false, '');
  para_(form, 'Any builder / team on Pulse you respect — and what they get right?', false, '');
  para_(form, 'If Pump Tires (or meme launchpads) disappeared tomorrow, what would you miss or not miss?', false, '');
}

function section8_Memes_(form) {
  h_(form, 'Memecoins & culture', 'Useful, but after capital + tools. Say the quiet parts.');

  mc_(
    form,
    'How involved are you in Pulse memecoins?',
    ['Very — frequent trades', 'Sometimes ape', 'Mostly hold a few', 'Avoid memes', 'Used to, not now'],
    false,
    false
  );

  scale_(form, 'How often do memecoins dominate your attention vs HEX/PLS?', 1, 5, 'Never', 'Almost always', false);

  mc_(
    form,
    'Do you create content (posts, videos, memes) about Pulse/HEX?',
    ['Often', 'Sometimes', 'Rarely', 'Never'],
    false,
    false
  );

  cb_(
    form,
    'Culture signals you identify with',
    [
      'Hexican',
      'Pulse train / sacrifice OG',
      'RH maximalist',
      'Trader first',
      'Builder first',
      'Meme lord',
      'Skeptical / show me numbers',
      'Other',
    ],
    false
  );

  para_(form, 'Best Pulse meme / community moment you remember', false, '');
  para_(form, 'Worst rug / scam experience on Pulse (no need for tx dox)', false, '');
  para_(form, 'Are Pulse memecoins net good or net bad for HEX/PLS — and why?', false, '');
  para_(form, 'What would a “healthy” meme culture on Pulse look like to you?', false, '');
  para_(form, 'Any ticker / community you’re proud of supporting — tell the story', false, '');
  para_(form, 'Culture rant: what’s toxic, what’s underrated, what should stop', false, '');
}

function section9_Rh_(form) {
  h_(form, 'Richard Heart & narrative', 'Belief and attention — not a loyalty test. Write freely.');

  mc_(
    form,
    'How closely do you follow Richard Heart?',
    ['Every stream / talk', 'Most big ones', 'Highlights only', 'Rarely', 'Not at all', 'Actively avoid'],
    false,
    false
  );

  scale_(form, 'How much do RH communications affect your portfolio decisions?', 1, 5, 'Not at all', 'Decisively', false);

  mc_(
    form,
    'After major news / legal / market shocks involving RH or HEX/Pulse, you usually…',
    ['Buy dips', 'Hold / ignore noise', 'Reduce risk', 'Leave socials', 'Depends', 'Prefer not to say'],
    false,
    false
  );

  grid_(
    form,
    'Agreement',
    [
      'HEX is undervalued long-term',
      'PulseChain will gain serious mindshare again',
      'The community is stronger than the price chart',
      'We need better non-RH education funnels',
      'Outside crypto still thinks this ecosystem is a scam',
    ],
    AGREE,
    false
  );

  para_(form, 'What should people OUTSIDE the community understand that they don’t?', false, '');
  para_(form, 'What does the INSIDE community get wrong or cope about?', false, '');
  para_(form, 'What has Richard Heart gotten most right, in your view?', false, '');
  para_(form, 'What has RH (or the RH-centric culture) gotten wrong or overdone?', false, 'Critique is allowed.');
  para_(form, 'If RH went silent for a year, what happens to you / the ecosystem?', false, '');
  para_(form, 'Favorite RH idea, line, or lecture bit — and why it stuck', false, '');
  para_(form, 'How do you personally handle FUD / media / legal narratives?', false, '');
}

function section10_Wishlist_(form) {
  h_(form, 'Wishlist & pain', 'Product gold — what to build. Dump ideas.');

  para_(form, 'If you could snap your fingers and ship one Pulse/HEX product, what is it?', true, 'Be specific.');
  para_(form, 'Second product you’d ship if you had two wishes', false, '');
  para_(form, 'What almost made you quit Pulse/HEX for good?', false, '');
  para_(form, 'What brought you back (or keeps you here)?', false, '');
  para_(form, 'Describe a day-in-the-life of a new user you wish existed (onboarding fantasy)', false, '');
  para_(form, 'What’s the #1 educational gap for newcomers?', false, '');
  para_(form, 'If you had a $100k grants budget for Pulse, what do you fund first?', false, '');

  cb_(
    form,
    'On-ramps you wish were easier',
    [
      'Fiat → Pulse directly',
      'CEX listings',
      'Cheaper / clearer bridging',
      'Mobile UX',
      'Accounting / taxes',
      'Explaining it to family',
      'Finding real utility apps',
      'Other',
    ],
    false
  );

  mc_(
    form,
    'Would you use an AI assistant trained on HEX/Pulse docs + chain data?',
    ['Already want this badly', 'Yes if accurate', 'Maybe', 'No — don’t trust AI', 'Unsure'],
    false,
    false
  );

  scale_(form, 'How badly do you want better scam protection tools on Pulse?', 1, 5, 'Meh', 'Urgent', false);

  para_(form, 'Name 1–3 people / accounts whose Pulse takes you trust — and why', false, '');
  para_(form, 'Wild idea that might be stupid but you still want someone to try', false, '');
}

function section11_Demo_(form) {
  h_(form, 'Demographics (optional, lowest priority)', 'Skip any or use the exit ramp next time.');

  mc_(
    form,
    'Age range',
    ['Prefer not to say', 'Under 18', '18–24', '25–34', '35–44', '45–54', '55–64', '65+'],
    false,
    false
  );

  mc_(
    form,
    'Region',
    [
      'Prefer not to say',
      'USA / Canada',
      'UK / Ireland',
      'EU',
      'LatAm',
      'Africa',
      'Middle East',
      'India / South Asia',
      'East / SE Asia',
      'Australia / NZ',
      'Other',
    ],
    false,
    true
  );

  mc_(
    form,
    'Occupation vibe',
    ['Prefer not to say', 'Tech', 'Trades / physical work', 'Finance', 'Healthcare', 'Business owner', 'Student', 'Retired', 'Other'],
    false,
    true
  );

  mc_(form, 'Crypto experience overall', ['<1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years'], false, false);

  mc_(
    form,
    'Hours per week on Pulse/HEX (trading, reading, chatting)',
    ['<1', '1–3', '3–7', '7–15', '15+'],
    false,
    false
  );

  mc_(form, 'Do you invest / trade with money you cannot afford to lose?', YES_NO, false, false);

  para_(form, 'How does Pulse/HEX fit into the rest of your life (work, family, stress, identity)?', false, 'Optional; be as personal as you want.');
  para_(form, 'Anything about your situation that helps interpret your price / risk answers?', false, 'e.g. time horizon, dependents, other bags — no need for private details.');
}

function section12_Open_(form) {
  h_(form, '12 · Open thoughts dump', 'As many free-text boxes as we could fit. Skip any. Length unlimited.');

  para_(form, 'What question should we have asked but didn’t?', false, '');
  para_(form, 'Unfinished thought from earlier in the survey — finish it here', false, '');
  para_(form, 'Your honest one-paragraph thesis for HEX', false, '');
  para_(form, 'Your honest one-paragraph thesis for PulseChain', false, '');
  para_(form, 'Your honest one-paragraph thesis for PLSX', false, '');
  para_(form, 'If price does nothing for 3 more years, what do you do?', false, '');
  para_(form, 'If price 50× next year, what do you do differently?', false, '');
  para_(form, 'Letter to a future Pulse user in 2030', false, 'Tone whatever you want.');
  para_(form, 'Letter to yourself on the day you first bought HEX or sacrificed', false, '');
  para_(form, 'Warning you’d give every new Pulse user', false, '');
  para_(form, 'Opportunity you think almost nobody is positioned for', false, '');
  para_(form, 'Something unpopular you’ll say anyway', false, '');
  para_(form, 'Anything else — rant, idea, warning, win, sketch, links, whatever', false, 'Last catch-all. Go long.');

  mc_(
    form,
    'May we email you a summary of aggregate results if you left an email?',
    ['Yes', 'No', 'No email left'],
    false,
    false
  );

  para_(form, 'Any last price note you didn’t put in the price section?', false, 'Targets, dates, scenarios…');
}

function sectionDone_(form) {
  h_(form, 'Thank you', 'Press Submit. Optional last line.');
  text_(form, 'Final optional contact (only if you skipped earlier and changed your mind)', false, 'Email or @handle');
  para_(form, 'One-sentence takeaway you want researchers to remember from YOUR answers', false, '');
  scale_(form, 'How worthwhile was this survey?', 1, 5, 'Waste of time', 'Glad I did it', false);
}
