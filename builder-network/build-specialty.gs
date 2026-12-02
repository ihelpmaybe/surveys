/**
 * PulseChain Network — specialty doors (NEW Forms).
 * Run once: createAllSpecialtyForms
 * Logger prints JSON: id, short, formId, published, edit
 * Does NOT touch big Network Form or existing satellites.
 */

function createAllSpecialtyForms() {
  const results = [
    buildSpecialty_referral_(),
    buildSpecialty_creatorsCam_(),
    buildSpecialty_education_(),
    buildSpecialty_contentMedia_(),
    buildSpecialty_onboarding_(),
    buildSpecialty_nftsArt_(),
    buildSpecialty_hardware_(),
    buildSpecialty_defiYield_(),
    buildSpecialty_safety_(),
    buildSpecialty_pulseProducts_(),
    buildSpecialty_pumpTires_(),
    buildSpecialty_data_(),
  ];
  Logger.log(JSON.stringify(results, null, 2));
  return results;
}

function configureSpecialty_(form, title, description) {
  form.setTitle(title);
  form.setDescription(description);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setPublishingSummary(false);
  form.setProgressBar(false);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage(
    'Got it. Same contact across forms helps us join your packets.'
  );
  try {
    form.setRequireLogin(false);
  } catch (e) {}
}

function H_(form) {
  return {
    header: (t, h) => form.addSectionHeaderItem().setTitle(t).setHelpText(h || ''),
    short: (t, h) => form.addTextItem().setTitle(t).setHelpText(h || '').setRequired(false),
    long: (t, h, req) =>
      form.addParagraphTextItem().setTitle(t).setHelpText(h || '').setRequired(!!req),
    mc: (t, c, req) =>
      form
        .addMultipleChoiceItem()
        .setTitle(t)
        .setChoiceValues(c)
        .setRequired(!!req)
        .showOtherOption(false),
    cb: (t, c, other) =>
      form
        .addCheckboxItem()
        .setTitle(t)
        .setChoiceValues(c)
        .setRequired(false)
        .showOtherOption(!!other),
  };
}

function addContactStub_(H) {
  // Handles + newsletter opt-in at top. No Lena contact-permission block.
  H.header(
    'Reach (join key)',
    'Optional. Same handles across forms help join packets.'
  );
  H.short('X / Twitter handle', '');
  H.short('Telegram handle', '');
  H.short('Discord username', '');
  H.short('Email', '');
  H.mc('Would you like to join the newsletter?', ['Yes', 'No', 'Maybe later']);
  H.short('Other contact', 'website, Signal, LinkedIn…');
}

/** @deprecated Newsletter lives next to Email in addContactStub_. Kept as no-op so old call sites compile. */
function addContactPermissionBottom_(H) {}

function rateScale_() {
  return [
    'Never heard',
    'Heard only',
    'Used — dislike',
    'Used — meh',
    'Used — like',
  ];
}

function meta_(id, short, form) {
  return {
    id: id,
    short: short,
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl(),
  };
}

function buildSpecialty_referral_() {
  const form = FormApp.create('PulseChain Network — Referral');
  configureSpecialty_(
    form,
    'PulseChain Network — Referral',
    'Who wants a referral rail (and would push it).\n\nNo seed phrases, private keys, or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Referral', '');
  H.mc(
    'Interested in a Pulse / HEX referral website or referral dashboard?',
    [
      'Yes — I want to refer others',
      'Yes — I want people referred to me / my offer',
      'Both',
      'Not sure — explain it',
      'No',
    ],
    true
  );
  H.cb(
    'What would you refer people into?',
    [
      'HEX / Pulse onboarding',
      'A product or site you run',
      'Just the Tip / creator tools',
      'Education / classes',
      'Wallets / on-ramps',
      'NFTs / art',
    ],
    true
  );
  H.long('What payout or reward would make you actually share links?', 'cash · tokens · free product · status · nothing', true);
  H.mc('Audience size vibe (not exact followers)', [
    'none',
    'small',
    'mid',
    'large',
    'prefer not to say',
  ]);
  H.cb(
    'Where would you drop referral links?',
    ['X', 'TG', 'Discord', 'OnlyFans/Fansly/etc', 'IRL', 'email'],
    true
  );
  H.long('Any referral programs you already use that feel fair? What made them fair?', '');
  H.mc('Would you pay for premium referral analytics?', ['Yes', 'Maybe', 'No']);
  H.mc('Biggest fear with referrals', [
    'Getting screwed on payout',
    'Tracking',
    'Looking spammy',
    'Compliance',
    'Other',
  ]);
  addContactPermissionBottom_(H);
  return meta_('referral', 'Referral', form);
}

function buildSpecialty_creatorsCam_() {
  const form = FormApp.create('PulseChain Network — Creators / Cam');
  configureSpecialty_(
    form,
    'PulseChain Network — Creators / Cam',
    '18+ adult business intake for cam / tip creators and fans on Pulse.\nJust the Tip · free SuperChat-style tooling.\nCommerce + rails — not smut prompts.\nNo seed phrases, private keys, or exact balances / income.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Gate', '18+ only');
  H.mc(
    'Are you 18+ and creating or buying adult content / cam / tip-based content?',
    ['Creator', 'Buyer / tipper / fan', 'Both', 'Exploring', 'No — wrong form'],
    true
  );
  H.header('Sell / buy / rails', '');
  H.cb(
    'What do you sell (or want to sell) on or around Pulse?',
    [
      'Cam / livestream tips',
      'Clips / PPV',
      'Customs',
      'Subscriptions',
      'NFTs / digital collectibles',
      'Merch',
      'Not selling yet',
    ],
    true
  );
  H.long('What do you want to buy or tip for on Pulse?', '', true);
  H.long('Favorite tip / pay rail today — and what’s annoying about it', '', true);
  H.mc('Heard of Just the Tip? Want a cam/tip walkthrough?', [
    'Yes — want walkthrough',
    'Heard of it',
    'No — explain',
    'Already using it',
  ]);
  H.mc('Free SuperChat-style tooling on Pulse — interesting?', [
    'Yes',
    'Maybe',
    'No',
    'Already using something better',
  ]);
  H.short('If already using something better — what?', '');
  H.cb(
    'Who are you trying to connect with?',
    [
      'Other creators',
      'Fans / tippers on Pulse',
      'Devs who can build tip pages',
      'Agencies / managers',
      'Marketers / clip editors',
      'HEX / Pulse educators',
      'Investors / capital',
      'Nobody yet — just looking',
    ],
    false
  );
  H.long('What would make you move tip volume onto PulseChain?', 'One clear condition', true);
  H.mc('Crypto tip-culture content format that wins for you', [
    'Short clip',
    'Livestream',
    'Thread',
    'Group chat',
    'Don’t consume it',
  ]);
  H.short('Brand / aesthetic you want on Pulse (one line)', '');
  H.short('Wallet you tip or get tipped with (or prefer)', '');
  H.short('Coins you’d accept as tips (names only)', 'e.g. PLS · HEX · stables');
  H.mc('Tip volume comfort (no exact income)', [
    'testing',
    'side',
    'serious',
    'full-time',
    'prefer not to say',
  ]);
  H.cb(
    'Biggest fear moving adult tips on-chain',
    ['privacy', 'volatility', 'no chargebacks', 'discovery', 'scam', 'taxes'],
    true
  );
  H.mc('Want intros to Pulse cam / tip pioneers, or DIY docs only?', [
    'Intros',
    'DIY docs only',
    'Both',
    'Neither',
  ]);
  addContactPermissionBottom_(H);
  return meta_('creators_cam', 'Creators / Cam', form);
}

function buildSpecialty_education_() {
  const form = FormApp.create('PulseChain Network — Education');
  configureSpecialty_(
    form,
    'PulseChain Network — Education',
    'HEX literacy · take a class · teach a class.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('HEX', '');
  H.mc(
    'Do you understand how HEX works?',
    [
      'Yes — I can explain it cleanly',
      'Sort of — stake / share / yield vibes only',
      'No — I’ve heard of it',
      'No — start from zero',
    ],
    true
  );
  H.mc('Interested in taking a class on HEX?', ['Yes', 'Maybe', 'No'], true);
  H.mc('Preferred HEX class format', [
    'Live cohort',
    'Recorded',
    '1:1',
    'Short thread/video series',
    'N/A',
  ]);
  H.long('Interested in a class on anything Pulse / crypto? What topic?', '', true);
  H.mc(
    'Capable of teaching something to this community?',
    ['Yes — I’ve taught before', 'Yes — I could', 'Maybe with a curriculum partner', 'No'],
    true
  );
  H.long('If you can teach: topic + format you’d actually run', '');
  H.long('Last crypto class you paid for — worth it or scammy?', '');
  H.short('Price you’d pay for a good HEX fundamentals class (band)', '');
  H.short('Price you’d charge to teach your topic if we filled a room (band)', '');
  H.mc('Certificate / badge / stake-as-homework', ['Gimmick', 'Motivator', 'Don’t care']);
  H.mc('Prefer teacher who is', ['OG HEX', 'Builder', 'Normie translator', 'Entertainer']);
  addContactPermissionBottom_(H);
  return meta_('education', 'Education', form);
}

function buildSpecialty_contentMedia_() {
  const form = FormApp.create('PulseChain Network — Content / Media');
  configureSpecialty_(
    form,
    'PulseChain Network — Content / Media',
    'What to film and who already has the mic.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Content', '');
  H.cb(
    'What kind of video content do you want to see?',
    [
      'HEX explainers',
      'Pulse news / weekly recap',
      'Tutorials (wallet, bridge, swap)',
      'Builder / ship diaries',
      'Debates / spaces recaps',
      'Cam / tip / Just the Tip how-tos (18+)',
      'NFT / art drops',
      'AI on-chain demos',
      'Memes / entertainment only',
    ],
    true
  );
  H.long('Favorite crypto influencers / voices right now (handles)', '', true);
  H.long('Whose content would make you show up live every week?', '', true);
  H.mc('Length you actually finish', ['<2 min', '5–15 min', 'Long form', 'Livestream']);
  H.cb('Where you watch', ['X', 'YT', 'TG', 'Discord', 'Twitch'], true);
  H.long('Do you make content? If yes, niche + link', '');
  H.mc('Would you sponsor or tip creators who teach Pulse/HEX well?', ['Yes', 'Maybe', 'No']);
  H.long('Topics you’re tired of', '');
  H.long('One story or myth about Pulse/HEX you want a video to kill or prove', '');
  addContactPermissionBottom_(H);
  return meta_('content_media', 'Content / Media', form);
}

function buildSpecialty_onboarding_() {
  const form = FormApp.create('PulseChain Network — Onboarding / Rails');
  configureSpecialty_(
    form,
    'PulseChain Network — Onboarding / Rails',
    'How people enter Pulse, literacy gaps, onboarding appetite.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('In / out', '');
  H.mc(
    'How do you generally get in and out of PulseChain?',
    [
      'Bridge from ETH',
      'CEX → withdraw',
      'Peer / OTC',
      'Fiat on-ramp product',
      'Someone else does it for me',
      'I mostly don’t move value on/off',
    ],
    true
  );
  H.long('What’s the worst part of that path?', '', true);
  H.mc('Know how to use a block explorer (PulseScan / similar)?', [
    'Comfortable',
    'Clumsy',
    'No',
  ], true);
  H.mc('Know what aggregators are (DEX aggregators / swap routers)?', [
    'Yes and I use them',
    'Heard of them',
    'No',
  ], true);
  H.mc('Interested in learning AI on-chain and AI analysis?', ['Yes', 'Maybe', 'No'], true);
  H.mc('If yes — preferred format', [
    'Hands-on workshop',
    'Tools list',
    'Agent that watches my wallet',
    'Research dumps',
    'N/A',
  ]);
  H.short('Favorite wallet for Pulse day-to-day (+ why)', '');
  H.long('Ever lost funds to wrong network / approve scam / bridge mistake? What happened (no amounts)', '');
  H.long('What should a “Pulse for normals” checklist include that nobody explains well?', '');
  H.mc(
    'Interested in getting onboarded — or helping onboard others?',
    [
      'Yes — I need onboarding',
      'Yes — I want to help onboard others',
      'Both',
      'Maybe',
      'No — I’m fine',
    ],
    true
  );
  H.mc('Interested in a class on onboarding (wallet → bridge → swap/stake)?', [
    'Yes',
    'Maybe',
    'No',
  ], true);
  H.mc('Preferred onboarding class format', [
    'Live cohort',
    'Recorded',
    '1:1 concierge',
    'Short checklist video',
    'N/A',
  ]);
  H.long('Any ideas on how we should onboard people?', '', true);
  H.mc('Would you pay for a concierge on/off Pulse?', ['Yes', 'Maybe', 'No']);
  H.short('Aggregator you trust most elsewhere', '1inch · 0x · other');
  H.long('What’s PulseChain missing for onboarding that other chains got right?', '');
  H.mc('Willing to be a volunteer onboarder / buddy for newcomers?', ['Yes', 'Maybe', 'No']);
  addContactPermissionBottom_(H);
  return meta_('onboarding_rails', 'Onboarding / Rails', form);
}

function buildSpecialty_nftsArt_() {
  const form = FormApp.create('PulseChain Network — NFTs / Art');
  configureSpecialty_(
    form,
    'PulseChain Network — NFTs / Art',
    'Collectors + artists + hire/collab matching.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Taste + role', '');
  H.long(
    'Last NFT you bought or minted (any chain) — what made it worth it? (or: never, because…)',
    '',
    true
  );
  H.mc('Interested in art at all (on-chain or offline)?', [
    'Yes strong',
    'Casual',
    'No',
  ], true);
  H.cb(
    'What kind of NFTs would you want on Pulse?',
    [
      'PFP / identity',
      'Art / 1-of-1',
      'Music',
      'Adult / creator collectibles (18+)',
      'Membership / access passes',
      'Game items',
      'Memes',
      'Utility receipts (tickets, certs)',
      'None',
    ],
    true
  );
  H.mc('Are you an artist?', ['Yes — full-time / serious', 'Yes — hobby', 'Sometimes', 'No'], true);
  H.mc('Role on Pulse art/NFTs', [
    'Collector',
    'Artist/minter',
    'Both',
    'Neither — just curious',
  ], true);
  H.mc('Want to collaborate with other artists on Pulse?', [
    'Yes — looking now',
    'Yes — open to it',
    'Maybe',
    'No',
  ], true);
  H.cb(
    'If collab: what kind?',
    [
      'Shared drop / collection',
      '1-of-1 trade / gift',
      'Music × visual',
      'Adult / creator art (18+)',
      'Brand / project commission together',
      'Mentorship',
    ],
    true
  );
  H.mc('Want to hire artists?', [
    'Yes — actively hiring',
    'Yes — soon / budget pending',
    'Maybe',
    'No — I am the artist / DIY',
    'No — not interested',
  ], true);
  H.long('If hiring: what do you need + rough budget vibe?', 'PFPs · UI · memes · video · music · 1/1 · free/collab · low · mid · serious');
  H.short('Favorite NFT community or drop you’ve cared about', '');
  H.long('Would you mint on Pulse if fees/UX were easy — what’s the blocker today?', '');
  H.mc('Prefer', ['Free mints', 'Low paid mints', 'High-signal expensive pieces']);
  H.mc('Want Pulse art curated (gallery) or raw open mint chaos?', [
    'Curated',
    'Chaos',
    'Both',
    'Neither',
  ]);
  H.mc('Cross-over with Just the Tip / creator tips', ['Interesting', 'Cringe', 'Neutral']);
  H.mc('Pulse art night (online or IRL) — you would', ['Show', 'Buy', 'Spectate', 'Skip']);
  H.mc('OK for Lena/community to intro you to artists or hirers?', ['Yes', 'Maybe', 'No — DIY only']);
  addContactPermissionBottom_(H);
  return meta_('nfts_art', 'NFTs / Art', form);
}

function buildSpecialty_hardware_() {
  const form = FormApp.create('PulseChain Network — Hardware');
  configureSpecialty_(
    form,
    'PulseChain Network — Hardware',
    'Tablet pallet / bulk device interest.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Tablets', '');
  H.mc(
    'Interested in a pallet / bulk tablet deal for Pulse / community use?',
    [
      'Yes — for myself',
      'Yes — for a group / classroom / team',
      'Maybe — need price + spec',
      'No',
    ],
    true
  );
  H.cb(
    'What would you use them for?',
    [
      'Personal browsing / wallets',
      'Classroom / HEX class',
      'Cam / creator setup',
      'Resale / distribution',
      'Office / ops',
    ],
    true
  );
  H.mc('Platform preference', ['Android', 'iPad', 'Locked-down kiosk', 'No preference']);
  H.mc('Rough unit count you’d actually take', ['1', '5', '10', '20+', 'Pallet fantasy only']);
  H.short('Budget band per unit (or only free/subsidized)', '');
  H.mc('Help coordinate a city/group buy if we sourced inventory?', ['Yes', 'Maybe', 'No']);
  H.cb(
    'Must-have',
    ['Wallet-friendly browser', 'Stylus', 'LTE', 'Case', 'MDM lock', 'None'],
    false
  );
  H.mc('Biggest fear', [
    'Brick devices',
    'Customs',
    'Scam',
    'Storage',
    'Nobody uses them',
  ]);
  addContactPermissionBottom_(H);
  return meta_('hardware', 'Hardware', form);
}

function buildSpecialty_defiYield_() {
  const form = FormApp.create('PulseChain Network — DeFi / Yield');
  configureSpecialty_(
    form,
    'PulseChain Network — DeFi / Yield',
    'How people chase (or avoid) yield on Pulse.\nNo seed phrases or exact balances / amounts.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Yield', '');
  H.mc(
    'Do you use DeFi / yield products on PulseChain today?',
    ['Actively', 'Occasionally', 'Used to', 'Never', 'Don’t understand DeFi'],
    true
  );
  H.cb(
    'Where do you (or would you) get yield on Pulse?',
    [
      'HEX stakes',
      'PulseX LP / farming',
      'Liquid Loans / borrowing against collateral',
      'Lending / money markets',
      'Vaults / auto-compounders',
      'Points / airdrop farming',
      'CEX earn (off-Pulse)',
      'Nowhere — I just hold',
    ],
    true
  );
  H.cb(
    'What bugs you most about yield on Pulse right now?',
    [
      'Complexity',
      'Risk unclear',
      'UI trash',
      'Gas / UX',
      'Rug fear',
      'Low APY',
      'No trusted brands',
      'Tax headaches',
    ],
    true
  );
  H.long('What would a “good” Pulse yield product do that nothing does well today?', '', true);
  H.mc('Prefer', [
    'Set-and-forget',
    'Active farming',
    'Borrow/leverage',
    'Stake-only',
    'None of the above',
  ]);
  H.mc('Risk vibe', [
    'Protect principal first',
    'Balanced',
    'Chase APY',
    'Degens only',
  ]);
  H.long('Protocols / sites you trust on Pulse — and one you avoid + why', '');
  H.long('Ever got wrecked (or nearly) by yield / LP / leverage / fake vault? What happened (no amounts)', '');
  H.cb(
    'Would you pay for',
    [
      'Safer curated yield',
      'Auto-rebalance',
      'Tax/PnL reports',
      'Alert bot',
      'Human concierge',
      'None',
    ],
    false
  );
  H.mc('Activity band (not balances)', [
    'Dabbler',
    'Part-time',
    'Full-time DeFi',
    'Prefer not to say',
  ]);
  H.long('Other chains where yield UX felt better — what did they get right?', '');
  H.mc('Interested in a class on Pulse DeFi / Liquid Loans / LP risk?', ['Yes', 'Maybe', 'No']);
  addContactPermissionBottom_(H);
  return meta_('defi_yield', 'DeFi / Yield', form);
}

function buildSpecialty_safety_() {
  const form = FormApp.create('PulseChain Network — Safety / Scams');
  configureSpecialty_(
    form,
    'PulseChain Network — Safety / Scams',
    'How people get burned — what warning would stop the next one.\nNo amounts required. Not legal advice. No seed phrases or private keys.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Scams', '');
  H.mc(
    'Have you (or someone close) been scammed or nearly scammed in crypto / Pulse?',
    [
      'Yes — lost funds',
      'Yes — almost / caught it',
      'Not sure if it was a scam',
      'No',
      'Prefer not to say',
    ],
    true
  );
  H.cb(
    'What kind of scam?',
    [
      'Fake support / Discord DM',
      'Phishing link / fake site',
      'Malicious token / honeypot',
      'Fake airdrop / claim',
      'Approval / drain after mint or verify',
      'Impersonator (influencer / project / etc.)',
      'Fake bridge / wrong network send',
      'Romance / social eng',
      'Rug / exit of a “legit-looking” project',
      'N/A',
    ],
    true
  );
  H.long('What single warning or tool would have stopped it (or would stop the next one)?', '', true);
  H.mc(
    'Would you use a Pulse “check before you click / before you approve” tool?',
    [
      'Yes — free only',
      'Yes — I’d pay a little',
      'Maybe',
      'No — I trust myself',
      'No — too late / don’t care',
    ],
    true
  );
  H.long('How do you usually verify a link or contract today?', '');
  H.mc('Biggest fear right now', [
    'Drain',
    'Bridge mistake',
    'Fake support',
    'Bad token',
    'Doxx',
    'Other',
  ]);
  H.long('Ever helped someone else recover or avoid a scam? What worked?', '');
  H.cb(
    'Would you pay for',
    [
      'Wallet guard',
      'Tx simulator',
      'Address reputation',
      'Human help desk after an incident',
      'None',
    ],
    false
  );
  H.short('Who do you trust most for “is this safe?” advice (handle or nobody)?', '');
  H.mc('Want intros to Pulse safety educators / auditors, or just docs and tools?', [
    'Intros',
    'Docs/tools only',
    'Both',
  ]);
  H.mc('Interested in a short “don’t get drained” class?', ['Yes', 'Maybe', 'No']);
  addContactPermissionBottom_(H);
  return meta_('safety_scams', 'Safety / Scams', form);
}

function buildSpecialty_pulseProducts_() {
  const form = FormApp.create('PulseChain Network — Pulse Products');
  configureSpecialty_(
    form,
    'PulseChain Network — Pulse Products',
    'Existing Pulse products: used? like? what’s missing?\nScale: Never heard → Used — like.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  const R = rateScale_();
  addContactStub_(H);
  H.header('Core stack', 'Rate each');
  [
    'HEX (go.hex.com)',
    'PulseX',
    'Official Pulse Bridge',
    'PulseScan',
    'Internet Money Wallet',
    'Validator launchpad',
    'ProveX',
    'Just the Tip / tip rails',
    'Free SuperChat-style tooling',
  ].forEach((name) => H.mc(name, R));
  H.long('For any Used core product: what’s missing or broken? (name the product)', '');

  H.header('Trading / DEX / aggregators', 'Rate each');
  [
    'Piteas',
    'Liberty Swap',
    '9mm',
    '9inch',
    'PHUX',
    'Switch / SwitchX',
    'JOLT',
    'Starfire',
    'SquirrelSwap',
    'Daytona Finance',
    'Pump.tires',
  ].forEach((name) => H.mc(name, R));
  H.long('What’s missing from Pulse trading / swap UX overall?', '');

  H.header('Lending / CDP / yield', 'Rate each');
  [
    'Liquid Loans',
    'POWERCITY',
    'Phiat',
    'PHAME',
    'INC Printer',
    'Vault369',
    'Hex Bond',
    'Sparkswap',
    'IMPLS',
    'Vouch (vPLS)',
  ].forEach((name) => H.mc(name, R));
  H.long('What’s missing from Pulse lending / yield / CDP?', '');

  H.header('Portfolio / HEX analytics', 'Rate each');
  [
    'PulseStats',
    'Luna Gray Dashboard',
    'LookIntoHex / LookIntoRH',
    'HEX Stake Analyzer',
    'Hedron',
    'Icosa',
    'Actuator',
    'HexBonds / HexCalc / 369 Scanner',
    'OpenPulsechain',
    'PulseTickers',
    'PulseBasis / cost-basis tools',
    '369 Guard',
  ].forEach((name) => H.mc(name, R));
  H.long('What’s missing from portfolio / HEX analytics?', '');

  H.header('Bridge / fiat', 'Rate each');
  [
    'Coast (0xCoast)',
    'Rampnow',
    'Peer (peer.xyz)',
    'Gibs Finance',
    'Tokens Express',
    'HeliusPay',
    'Hyperlane on Pulse',
  ].forEach((name) => H.mc(name, R));
  H.long('What’s missing from on/off-ramp and bridging?', '');

  H.header('NFT / names / other', 'Rate each');
  [
    'Mintra',
    'Cipherus',
    'Pulse Domains / PNS',
    'ZKX Wallet / Railgun path',
    'Lightbeam explorer',
    'PulseFusion Scan',
  ].forEach((name) => H.mc(name, R));
  H.long('What’s missing from NFTs / names / privacy / explorers?', '');

  H.long('Name any Pulse / HEX product we didn’t list — like/meh/dislike + what’s missing', '', true);
  H.long('Which ONE existing product should the network promote hardest right now? Why?', '', true);
  H.long('Which ONE existing product is overrated or unsafe in your view? Why? (no amounts)', '', true);
  H.mc('Would you pay for a curated Pulse product map (safe links + one-liners)?', [
    'Yes',
    'Maybe',
    'No',
  ]);
  H.long('Ever stopped using a Pulse product after liking it — what broke trust or UX?', '');
  H.short('Builder of a listed product? Name it', '');
  addContactPermissionBottom_(H);
  return meta_('pulse_products', 'Pulse Products', form);
}

function buildSpecialty_pumpTires_() {
  const form = FormApp.create('PulseChain Network — Pump.tires');
  configureSpecialty_(
    form,
    'PulseChain Network — Pump.tires',
    'Meme launchpad — use + which features matter.\nNot financial advice. No amounts required.'
  );
  const H = H_(form);
  const R = rateScale_();
  addContactStub_(H);
  H.header('Use', '');
  H.mc(
    'Relation to Pump.tires?',
    [
      'Created a coin',
      'Traded on the curve',
      'Traded after graduation on PulseX',
      'Watched / lurked only',
      'Heard of it, never used',
      'Never heard of it',
      'Builder / contributor around it',
    ],
    true
  );
  H.mc('If you created: outcome?', [
    'Graduated to PulseX',
    'Died on the curve',
    'Still live',
    'Prefer not to say',
    'N/A — didn’t create',
  ]);
  H.mc('If you traded: mostly', [
    'Curve',
    'Post-grad PulseX',
    'Both',
    'Neither anymore',
    'N/A',
  ]);
  H.mc('What made you try it first?', [
    'Fun',
    'Copy Solana pump.fun vibe',
    'RH-orbit hype',
    'Friend coin',
    'Yield/burn thesis',
    'Haven’t tried',
    'Other',
  ]);
  H.header('Features', 'Rate each');
  [
    'No-code coin create',
    'Bonding-curve buy/sell',
    '1% PLS burn on curve trades',
    'Burn coins for underlying PLS before graduation',
    'Auto graduate to PulseX at ~200M PLS',
    'LP tokens burned at launch',
    'Ownership renounced at graduation',
    'Creator reward (~1% of PLS liquidity)',
    'Live feed / discover new coins',
    'Wallet connect + sign-in flow',
  ].forEach((name) => H.mc(name, R));
  H.long('Which ONE feature is the real reason you’d tell a friend to use Pump.tires?', '', true);
  H.long('Which ONE feature is confusing, scary, or overrated?', '', true);
  H.cb(
    'What’s missing that would make you use it more?',
    [
      'Better search / filters / rankings',
      'Safer don’t-ape signals',
      'Mobile UX',
      'Alerts (graduate soon · big buys)',
      'Analytics (holders, curve progress)',
      'Creator tools (social links, updates)',
      'Anti-sniper / fairer launch rules',
      'Cross-post to X/TG',
      'Portfolio of my launches / bags',
      'Education (how the curve works)',
    ],
    true
  );
  H.long('Worst moment using it (one line)', '');
  H.mc('Compared to pump.fun (Sol) or similar', [
    'Better',
    'Worse',
    'Same chaos',
    'Never used those',
  ]);
  H.mc('Understand graduation (~200M PLS) well enough to explain it?', [
    'Yes',
    'Sort of',
    'No',
  ]);
  H.mc('Understand the pre-grad burn-for-PLS floor?', [
    'Yes',
    'Sort of',
    'No',
    'Didn’t know it existed',
  ]);
  H.short('Any Pump.tires coin communities you follow weekly? (tickers OK)', '');
  H.cb(
    'Would you pay for',
    ['Pro alerts', 'Safer rankings', 'Creator dashboard', 'API/bot access', 'None'],
    false
  );
  H.mc('Interested in a short class: launch/trade on Pump.tires without getting wrecked?', [
    'Yes',
    'Maybe',
    'No',
  ]);
  H.mc('Should the Network promote Pump.tires', ['Harder', 'The same', 'Less']);
  H.long('Why should the Network promote Pump.tires harder, the same, or less? (one line)', '');
  H.long('Feature you’d ship tomorrow if you owned the product', '');
  addContactPermissionBottom_(H);
  return meta_('pump_tires', 'Pump.tires', form);
}

function buildSpecialty_data_() {
  const form = FormApp.create('PulseChain Network — Data');
  configureSpecialty_(
    form,
    'PulseChain Network — Data',
    'Favorite data, missing data, unavailable data.\nNo seed phrases or exact balances.'
  );
  const H = H_(form);
  addContactStub_(H);
  H.header('Data', '');
  H.cb(
    'What data do you look at most often for Pulse / HEX / crypto?',
    [
      'Prices / charts',
      'HEX stake / share-rate / EA',
      'Wallet portfolio / PnL',
      'PulseX volume / liquidity',
      'Pump.tires curve / graduates',
      'Bridge flows / in-out',
      'Validator / chain health',
      'Holder leagues / whale moves',
      'Scam / risk / honeypot flags',
      'NFT floors / mints',
      'Social / influencer mentions',
      'Gas / RPC status',
    ],
    true
  );
  H.long(
    'Favorite data source or dashboard today',
    'PulseStats, LookIntoHex, PulseScan, DexScreener, sheet, bot…',
    true
  );
  H.long('What data is unavailable (or too hard to get) that you wish existed on Pulse?', '', true);
  H.long('What data would you like to see more of?', '', true);
  H.cb(
    'Prefer delivery as',
    [
      'Live dashboards',
      'Alerts / push',
      'Downloadable CSV',
      'API',
      'Weekly digest',
      'Human explainer',
    ],
    false
  );
  H.long('Ever paid for crypto data? What — worth it or scammy?', '');
  H.long('Which Pulse numbers do you refuse to believe without a second source?', '');
  H.mc('Would you pay for a Pulse data product that filled your unavailable-data gap?', [
    'No',
    'Maybe',
    'Yes',
  ]);
  H.long('If we shipped one new data view next month, what exact screen or metric is it?', '');
  H.mc('Interested in a class on reading Pulse data?', ['Yes', 'Maybe', 'No']);
  addContactPermissionBottom_(H);
  return meta_('data', 'Data', form);
}
