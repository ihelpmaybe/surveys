/**
 * LOCAL DRAFT — do not run until pump says go.
 *
 * One-shot in-place ROI patch for core match Forms (+ light specialty nits).
 * Same Form IDs. Hub links stay valid.
 *
 * Run when ready: upgradeAllCoreRoi
 *
 * Pattern:
 *  1) Strip Contact permission block (header + MC) if present
 *  2) Append missing ROI items (skip titles already present)
 *  3) Re-append Contact permission at the BOTTOM
 *
 * Covers: Reach · Demand · Talent · Heartbeat · Projects
 * Nits: NFTs / Art · Pump.tires
 * Unblock: no Form ID filed here — skip until ID known
 */

var CONTACT_PERM_TITLE_ =
  'OK for Lena to contact you about what you shared on this form?';
var CONTACT_PERM_CHOICES_ = [
  'Yes — Lena only',
  'Yes — Lena or someone in the community',
  'No — do not contact me',
];

var CORE_ROI_FORMS_ = {
  reach: '1SYMQnbldrJOd9bxAhwPL044eHUJVr6GA4k3UCnZzL38',
  demand: '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU',
  talent: '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso',
  heartbeat: '1nllu6OAlhqTAxAMty4KU5whSU0eAixTvaFQ8vnvVz4g',
  projects: '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww',
  nfts_art: '1iEEstloaEE_C4bP_CfNL6nbRPPcEfTuuKbL3haWqSUQ',
  pump_tires: '1XnRkUk9fbRJ81FqVkXKnYIHYTmr7a2eSzOrDEVROsMQ',
};

function upgradeAllCoreRoi() {
  const out = [
    upgradeReachRoi_(),
    upgradeDemandRoi_(),
    upgradeTalentRoi_(),
    upgradeHeartbeatRoi_(),
    upgradeProjectsRoi_(),
    upgradeNftsRoiNit_(),
    upgradePumpTiresRoiNit_(),
  ];
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeReachRoi_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.reach, 'reach', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Cohort (high-ROI)');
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
    return n;
  });
}

function upgradeDemandRoi_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.demand, 'demand', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Demand ROI (high-ROI)');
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
    n += addMcIfMissing_(
      form,
      has,
      'Interested in a referral website / referring others?',
      ['Yes — refer others', 'Yes — want referrals to me', 'Both', 'Maybe', 'No']
    );
    return n;
  });
}

function upgradeTalentRoi_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.talent, 'talent', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Talent ROI (high-ROI)');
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
    return n;
  });
}

function upgradeHeartbeatRoi_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.heartbeat, 'heartbeat', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Heartbeat ROI (high-ROI)');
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
    n += addShortIfMissing_(form, has, 'Wallet you opened most this week?', '');
    n += addLongIfMissing_(form, has, 'What almost made you quit or go quiet lately?', '');
    n += addLongIfMissing_(
      form,
      has,
      'What would make you go loud again (product, person, price, clarity)?',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'One rumor or narrative people believe that you think is wrong right now',
      ''
    );
    return n;
  });
}

function upgradeProjectsRoi_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.projects, 'projects', function (form, has) {
    var n = 0;
    n += addSectionIfMissing_(form, has, 'Projects ROI (high-ROI)');
    n += addMcIfMissing_(
      form,
      has,
      'Do you have paying users, waitlist, or neither?',
      ['Paying users', 'Waitlist only', 'Neither', 'Prefer not', 'N/A — no project']
    );
    n += addLongIfMissing_(
      form,
      has,
      'Chain / wallet assumptions (where it lives; what wallets you support or refuse)',
      ''
    );
    n += addLongIfMissing_(
      form,
      has,
      'What coins or assets does the user need to hold or use for this to matter?',
      'Names only'
    );
    n += addMcIfMissing_(
      form,
      has,
      'Revenue so far',
      [
        'None',
        'Pre-revenue but committed capital',
        'Revenue (band OK in other answers)',
        'Prefer not to say',
        'N/A',
      ]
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
    return n;
  });
}

function upgradeNftsRoiNit_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.nfts_art, 'nfts_art', function (form, has) {
    return addMcIfMissing_(
      form,
      has,
      'OK for Lena/community to intro you to artists or hirers?',
      ['Yes', 'Maybe', 'No — DIY only']
    );
  });
}

function upgradePumpTiresRoiNit_() {
  return upgradeFormRoi_(CORE_ROI_FORMS_.pump_tires, 'pump_tires', function (form, has) {
    var n = 0;
    // Existing MC may already ask harder/same/less — add why line if missing
    n += addLongIfMissing_(
      form,
      has,
      'Why should the Network promote Pump.tires harder, the same, or less? (one line)',
      ''
    );
    return n;
  });
}

// --- helpers ---

function upgradeFormRoi_(formId, short, addRoiFn) {
  var form = FormApp.openById(formId);
  var title = form.getTitle();
  var titles = form.getItems().map(function (it) {
    return it.getTitle();
  });
  var has = {};
  titles.forEach(function (t) {
    has[t] = true;
  });

  var stripped = stripContactPermission_(form);
  // refresh has after strip
  has = {};
  form.getItems().forEach(function (it) {
    has[it.getTitle()] = true;
  });

  var added = addRoiFn(form, has);
  appendContactPermission_(form);

  return {
    id: short,
    formId: formId,
    title: title,
    status: 'upgraded',
    strippedPermission: stripped,
    added: added,
  };
}

function stripContactPermission_(form) {
  var killTitles = {
    'Contact permission': true,
  };
  killTitles[CONTACT_PERM_TITLE_] = true;
  var kill = form.getItems().filter(function (it) {
    return !!killTitles[it.getTitle()];
  });
  kill
    .sort(function (a, b) {
      return b.getIndex() - a.getIndex();
    })
    .forEach(function (it) {
      form.deleteItem(it);
    });
  return kill.length;
}

function appendContactPermission_(form) {
  form
    .addSectionHeaderItem()
    .setTitle('Contact permission')
    .setHelpText('After you answered — may we follow up?');
  form
    .addMultipleChoiceItem()
    .setTitle(CONTACT_PERM_TITLE_)
    .setChoiceValues(CONTACT_PERM_CHOICES_)
    .setRequired(false);
}

function addSectionIfMissing_(form, has, title) {
  if (has[title]) return 0;
  form.addSectionHeaderItem().setTitle(title).setHelpText('');
  has[title] = true;
  return 1;
}

function addShortIfMissing_(form, has, title, help) {
  if (has[title]) return 0;
  form.addTextItem().setTitle(title).setHelpText(help || '').setRequired(false);
  has[title] = true;
  return 1;
}

function addLongIfMissing_(form, has, title, help) {
  if (has[title]) return 0;
  form.addParagraphTextItem().setTitle(title).setHelpText(help || '').setRequired(false);
  has[title] = true;
  return 1;
}

function addMcIfMissing_(form, has, title, choices) {
  if (has[title]) return 0;
  form
    .addMultipleChoiceItem()
    .setTitle(title)
    .setChoiceValues(choices)
    .setRequired(false)
    .showOtherOption(false);
  has[title] = true;
  return 1;
}

function addCbIfMissing_(form, has, title, choices, other) {
  if (has[title]) return 0;
  form
    .addCheckboxItem()
    .setTitle(title)
    .setChoiceValues(choices)
    .setRequired(false)
    .showOtherOption(!!other);
  has[title] = true;
  return 1;
}
