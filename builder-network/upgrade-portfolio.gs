/**
 * Portfolio one-shot — append revealed-pref + Tier C merges onto spine Forms.
 * Does NOT delete any Forms. Hub links stay valid.
 *
 * Run: upgradeAllPortfolio
 *
 * Targets: Demand · Talent · Projects · Unblock · Education
 * Pattern: strip contact permission → append missing → permission at bottom
 */

var NEWSLETTER_TITLE_ = 'Would you like to join the newsletter?';
var NEWSLETTER_CHOICES_ = ['Yes', 'No', 'Maybe later'];
var CONTACT_PERM_TITLE_ =
  'OK for Lena to contact you about what you shared on this form?';
var CONTACT_PERM_CHOICES_ = [
  'Yes — Lena only',
  'Yes — Lena or someone in the community',
  'No — do not contact me',
];

var PORTFOLIO_FORMS_ = {
  demand: '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU',
  talent: '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso',
  projects: '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww',
  unblock: '10t9aRJJ60tIQaxmSnUgCysNXbTVRnjet0zfd2dhMl10',
  education: '1LhpADvn419RDq_pjcY4rKCsdaYh83GIkb9lqJXaBcYA',
};

function upgradeAllPortfolio() {
  var out = [
    upgradeDemandPortfolio_(),
    upgradeTalentPortfolio_(),
    upgradeProjectsPortfolio_(),
    upgradeUnblockPortfolio_(),
    upgradeEducationPortfolio_(),
  ];
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeDemandPortfolio_() {
  return upgradeFormPortfolio_(PORTFOLIO_FORMS_.demand, 'demand', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Roles (interpret)');
    n += addCbIfMissing_(
      form,
      has,
      'Which roles fit you right now?',
      [
        'Validator / node',
        'Yield / staker',
        'Trader',
        'Meme launch/trade',
        'Builder',
        'Artist',
        'Educator',
        'Merchant',
        'Data',
        'Security-anxious',
        'Just exploring',
        'Other',
      ],
      true
    );

    n += addSectionIfMissing_(form, has, 'Demand ROI (revealed preference)');
    n += addCbIfMissing_(
      form,
      has,
      'What kind of tools do you want to see on Pulse?',
      [
        'Wallet / portfolio',
        'Swap / aggregator UX',
        'Bridge / on-off ramp helpers',
        'Tip / SuperChat / creator rails (Just the Tip)',
        'Analytics / dashboards / AI analysis',
        'Explorer helpers / tx explainers',
        'NFT / mint / gallery tools',
        'Education / class platforms',
        'Referral / affiliate dashboards',
        'Safety / scam checkers',
      ],
      true
    );
    n += addLongIfMissing_(
      form,
      has,
      'What do you already pay for regularly in crypto / Pulse / tools / education / community?',
      'Names + rough monthly band OK — not net worth'
    );
    n += addLongIfMissing_(
      form,
      has,
      'Last time you paid for something that disappointed you — what was it, and why did it fail?',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'If you could only get ONE tool built this year for Pulse, what is it?',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'Would you prepay, waitlist, or only buy after others use it first?',
      ['Prepay', 'Waitlist', 'Only after others use it', 'Not sure']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Who currently “owns” this problem badly (a person, a product, a void)?',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'Other coins/chains you use when Pulse cannot do the job yet — and what job that is',
      ''
    );

    n += addSectionIfMissing_(form, has, 'Cohort (merged from Reach)');
    n += addCbIfMissing_(
      form,
      has,
      'Where do you actually hang out for crypto / Pulse / HEX?',
      ['X', 'Telegram', 'Discord', 'YouTube', 'Discord voice', 'IRL', 'Forums'],
      true
    );
    n += addMcIfMissing_(
      form,
      has,
      'Favorite wallet to use day-to-day?',
      [
        'MetaMask',
        'Rabby',
        'Frame',
        'Trust',
        'Ledger',
        'Trezor',
        'Pulse-specific',
        'Mobile browser',
        'Other',
      ]
    );
    n += addShortIfMissing_(form, has, 'Why that wallet? (one line)', 'speed · safety · habit · features · friends');
    n += addCbIfMissing_(
      form,
      has,
      'Which chains or coins do you actively hold or use? (names only — no amounts)',
      [
        'HEX',
        'PLS',
        'PLSX',
        'ETH',
        'BTC',
        'stables',
        'Solana ecosystem',
        'other L1/L2',
        'mostly cash/fiat rails',
        'prefer not to say',
      ],
      true
    );
    n += addMcIfMissing_(
      form,
      has,
      'Are you the decision-maker for money moves in your household/entity?',
      ['Yes — I decide', 'Need someone else to say yes', 'Shared / depends', 'Prefer not to say']
    );

    n += addSectionIfMissing_(form, has, 'Motion (merged from Heartbeat)');
    n += addMcIfMissing_(
      form,
      has,
      'This month, where is most of your crypto attention?',
      ['Pulse / HEX', 'ETH', 'BTC', 'Solana', 'Other', 'Mostly off-chain']
    );
    n += addCbIfMissing_(
      form,
      has,
      'Did you buy, sell, stake, or bridge anything meaningful recently? (no amounts)',
      ['Buy', 'Sell', 'Stake', 'Bridge', 'None', 'Prefer not'],
      false
    );
    n += addLongIfMissing_(form, has, 'What almost made you quit or go quiet lately?', '');
    n += addLongIfMissing_(
      form,
      has,
      'What would make you go loud again (product, person, price, clarity)?',
      ''
    );

    n += addSectionIfMissing_(form, has, 'Merged extras');
    n += addMcIfMissing_(
      form,
      has,
      'Interested in a referral website / referring others?',
      ['Yes — refer others', 'Yes — want referrals to me', 'Both', 'Maybe', 'No']
    );
    n += addLongIfMissing_(
      form,
      has,
      'What data is unavailable (or too hard to get) that you wish existed?',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'Would you pay for a product that filled a data gap you care about?',
      ['Yes', 'Maybe', 'No', 'Already pay elsewhere']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Under what conditions would you deploy capital? (not net worth)',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'If you have an audience: followers vs real distribution power?',
      ['Mostly followers', 'Can convert some', 'Real distribution', 'No audience', 'Prefer not']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Recurring problem you hit that could be a product — what was already tried?',
      'Tried-and-failed preferred over pure wishlist'
    );
    n += addMcIfMissing_(
      form,
      has,
      'Do you run a node / validator?',
      ['Yes', 'Tried / paused', 'No', 'Curious']
    );
    n += addShortIfMissing_(form, has, 'If yes/tried: worst part of running a node?', '');
    n += addMcIfMissing_(
      form,
      has,
      'Would you buy Pulse / HEX merch?',
      ['Yes — already would', 'Maybe if design locked', 'Preorder only', 'No']
    );
    n += addShortIfMissing_(form, has, 'Merch type + price band you’d actually pay?', 'shirt · hat · sticker · other');
    n += addLongIfMissing_(
      form,
      has,
      'How do you talk crypto deals today — and what’s annoying about it?',
      'Indirect — no product names'
    );
    n += addMcIfMissing_(
      form,
      has,
      'Want a handle/number you own for crypto talk?',
      ['Yes', 'Maybe', 'No', 'Already have one']
    );
    n += addMcIfMissing_(
      form,
      has,
      'Would you pay for someone’s time to help with a crypto deal/setup?',
      ['Yes', 'Maybe', 'No']
    );
    n += addLongIfMissing_(form, has, 'Anything else?', '');
    return n;
  });
}

function upgradeTalentPortfolio_() {
  return upgradeFormPortfolio_(PORTFOLIO_FORMS_.talent, 'talent', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Talent ROI (proof)');
    n += addLongIfMissing_(
      form,
      has,
      'Favorite wallet / signing setup for real work (dev or power user)? Why?',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'Stack you ship with fastest (languages, frameworks, chains, tools)',
      'Short free text'
    );
    n += addLongIfMissing_(
      form,
      has,
      'Have you shipped anything that made money (or saved money) for someone else? What?',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'Hours/week you could put on a paid or equity collab in the next 30 days',
      ['0', '1–5', '5–10', '10–20', '20+', 'Depends', 'Prefer not']
    );
    n += addCbIfMissing_(
      form,
      has,
      'Deal shapes you will take',
      ['Cash', 'Equity', 'Revenue share', 'Tokens', 'Volunteer', 'Intro-only'],
      true
    );
    n += addCbIfMissing_(
      form,
      has,
      'Coins/chains you actually build on or hold as a builder (names only)',
      ['Pulse / HEX', 'ETH', 'BTC', 'Solana', 'Other L1/L2', 'Mostly off-chain', 'Prefer not'],
      true
    );

    n += addSectionIfMissing_(form, has, 'Match (merged from Collab / Incentives)');
    n += addLongIfMissing_(
      form,
      has,
      'People / skills you want to connect with',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'What would you build given sufficient resources?',
      ''
    );
    return n;
  });
}

function upgradeProjectsPortfolio_() {
  return upgradeFormPortfolio_(PORTFOLIO_FORMS_.projects, 'projects', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Reality filter');
    n += addMcIfMissing_(
      form,
      has,
      'Do you have paying users, a waitlist, or neither?',
      ['Paying users', 'Waitlist', 'Neither', 'Prefer not']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Chain / wallet assumptions (where it lives; wallets you support or refuse)',
      ''
    );
    n += addShortIfMissing_(
      form,
      has,
      'What coins or assets does the user need to hold or use for this to matter? (names only)',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'Revenue so far',
      ['None', 'Pre-revenue but committed capital', 'Revenue', 'Prefer not to say']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Biggest competitor or substitute people use instead (including “do nothing”)',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'If you vanished for 90 days, does this project keep moving? Who runs it?',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'Under what conditions would this project take outside capital?',
      'Optional'
    );
    return n;
  });
}

function upgradeUnblockPortfolio_() {
  return upgradeFormPortfolio_(PORTFOLIO_FORMS_.unblock, 'unblock', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Unblock ROI (high-trust)');
    n += addMcIfMissing_(
      form,
      has,
      'Is this block mostly…?',
      ['Money', 'Skill', 'People', 'Tools / UX', 'Trust / fear', 'Time', 'Rules / legal', 'Mixed']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Have you paid (or tried to pay) anyone to solve this already? What happened?',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'If a tool fixed this tomorrow, what would you pay for the first month?',
      ['$0', 'Under $20', '$20–50', '$50–100', '$100+', 'Depends', 'Prefer not']
    );
    n += addMcIfMissing_(
      form,
      has,
      'How many other people do you know with this same block?',
      ['0', 'A few', 'Many', 'Whole community', 'Not sure']
    );
    return n;
  });
}

function upgradeEducationPortfolio_() {
  return upgradeFormPortfolio_(PORTFOLIO_FORMS_.education, 'education', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Content wants (merged from Content/Media)');
    n += addLongIfMissing_(
      form,
      has,
      'What kind of video content do you want to see?',
      ''
    );
    n += addMcIfMissing_(
      form,
      has,
      'Length you actually finish',
      ['Under 3 min', '3–10 min', '10–20 min', 'Long-form OK', 'Depends']
    );
    n += addLongIfMissing_(form, has, 'Topics you’re tired of', '');
    n += addLongIfMissing_(
      form,
      has,
      'One myth about Pulse/HEX you want a video to kill or prove',
      ''
    );
    return n;
  });
}

/* ── helpers ─────────────────────────────────────────────── */

function upgradeFormPortfolio_(formId, short, addFn) {
  var form = FormApp.openById(formId);
  stripContactPermission_(form);
  var has = titleSet_(form);
  var added = addFn(form, has);
  // Contact permission removed — newsletter lives next to Email (upgrade-newsletter.gs).
  stripContactPermission_(form);
  return {
    short: short,
    formId: formId,
    added: added,
    status: 'ok',
  };
}

function titleSet_(form) {
  var set = {};
  form.getItems().forEach(function (it) {
    var t = it.getTitle();
    if (t) set[t] = true;
  });
  return set;
}

function stripContactPermission_(form) {
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) {
    var it = items[i];
    var t = it.getTitle() || '';
    if (t === CONTACT_PERM_TITLE_ || t.indexOf('Contact permission') === 0) {
      form.deleteItem(it);
    }
  }
}

function ensureContactPermissionBottom_(form) {
  form.addSectionHeaderItem().setTitle('Contact permission');
  form
    .addMultipleChoiceItem()
    .setTitle(CONTACT_PERM_TITLE_)
    .setChoiceValues(CONTACT_PERM_CHOICES_)
    .setRequired(true);
}

function addSectionIfMissing_(form, has, title) {
  if (has[title]) return 0;
  form.addSectionHeaderItem().setTitle(title);
  has[title] = true;
  return 1;
}

function addLongIfMissing_(form, has, title, help) {
  if (has[title]) return 0;
  var item = form.addParagraphTextItem().setTitle(title);
  if (help) item.setHelpText(help);
  has[title] = true;
  return 1;
}

function addShortIfMissing_(form, has, title, help) {
  if (has[title]) return 0;
  var item = form.addTextItem().setTitle(title);
  if (help) item.setHelpText(help);
  has[title] = true;
  return 1;
}

function addMcIfMissing_(form, has, title, choices) {
  if (has[title]) return 0;
  form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices);
  has[title] = true;
  return 1;
}

function addCbIfMissing_(form, has, title, choices, other) {
  if (has[title]) return 0;
  var item = form.addCheckboxItem().setTitle(title).setChoiceValues(choices);
  if (other) item.showOtherOption(true);
  has[title] = true;
  return 1;
}
