/**
 * Catalog reality spines: Data · Referral · Creators/Cam.
 * Run: upgradeAllCatalogReality
 */
var DATA_ID_ = '1TZUcaNW4dtbKY-cOVOLxwpcFdzur2kHo1nKwTm7TOGM';
var REFERRAL_ID_ = '1s3r4Xhsq7kiSGMh3m5OfNj3GYxCk9T97zkNueMNEFI8';
var CREATORS_ID_ = '1-2Y-pvFX_UA8SlFqmiMBXB0m3cdZrzMDEuohEvu-1tE';

var CATALOG_KILL_ = [
  'OK for Lena to contact you about what you shared on this form?',
  'OK for Lena to contact you?',
  'Contact permission'
];

function upgradeAllCatalogReality() {
  var out = [upgradeDataReality_(), upgradeReferralReality_(), upgradeCreatorsReality_()];
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeDataReality_() {
  var form = FormApp.openById(DATA_ID_);
  var r = [];
  r.push({ kill: killTitlesCd_(form, CATALOG_KILL_) });
  try {
    form.setDescription(
      'What data you actually open — gaps you’d pay to close.\n' +
        'No seed phrases or exact balances. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'What data is unavailable (or too hard to get) that you wish existed on Pulse?';
  if (indexOfTitleCd_(form, after) === -1) {
    after = 'Favorite data source or dashboard today';
  }

  r.push(ensureHeaderAfterCd_(form, after, 'Data reality', 'Last open + ONE gap + pay + inverse.'));
  r.push(
    ensureMultipleChoiceAfterCd_(form, 'Data reality', 'Last time you actually opened a Pulse / HEX data tool?', [
      'Today / this week',
      'This month',
      '>90 days',
      'Never',
      'Prefer not'
    ])
  );
  r.push(
    ensureParagraphAfterCd_(
      form,
      'Last time you actually opened a Pulse / HEX data tool?',
      'ONE data gap that would change a decision this month',
      'Exact screen/metric — not “more alpha.”'
    )
  );
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'ONE data gap that would change a decision this month',
      'For that ONE view: prepay, waitlist, or free only?',
      ['Prepay', 'Waitlist', 'Free only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterCd_(
      form,
      'For that ONE view: prepay, waitlist, or free only?',
      'Dashboards / “alpha screens” you’re sick of — stop making this',
      'Inverse.'
    )
  );
  return { id: 'data', formId: DATA_ID_, title: form.getTitle(), results: r };
}

function upgradeReferralReality_() {
  var form = FormApp.openById(REFERRAL_ID_);
  var r = [];
  r.push({ kill: killTitlesCd_(form, CATALOG_KILL_) });
  try {
    form.setDescription(
      'Referral rail — who would actually share links, and under what pay/tracking.\n' +
        'No seed phrases or exact balances. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'What payout or reward would make you actually share links?';
  if (indexOfTitleCd_(form, after) === -1) {
    after = 'Biggest fear with referrals';
  }
  if (indexOfTitleCd_(form, after) === -1) {
    after = 'Interested in a Pulse / HEX referral website or referral dashboard?';
  }

  r.push(ensureHeaderAfterCd_(form, after, 'Referral reality', 'Last share + ONE offer + pay + inverse.'));
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'Referral reality',
      'Last time you actually shared a referral / affiliate link (any product)?',
      ['This week', 'This month', '>90 days', 'Never', 'Prefer not']
    )
  );
  r.push(
    ensureParagraphAfterCd_(
      form,
      'Last time you actually shared a referral / affiliate link (any product)?',
      'ONE offer you’d refer people into this month if tracking + payout were fair',
      'Concrete offer — not “everything Pulse.”'
    )
  );
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'ONE offer you’d refer people into this month if tracking + payout were fair',
      'For that rail: pay for analytics, waitlist, or free links only?',
      ['Pay for analytics', 'Waitlist', 'Free links only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterCd_(
      form,
      'For that rail: pay for analytics, waitlist, or free links only?',
      'Referral / “earn by sharing” pitches you’re sick of — stop making this',
      'Inverse.'
    )
  );
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'Referral / “earn by sharing” pitches you’re sick of — stop making this',
      'Ready to push referral links this week?',
      ['Yes', 'Soft', 'Not now']
    )
  );
  return { id: 'referral', formId: REFERRAL_ID_, title: form.getTitle(), results: r };
}

function upgradeCreatorsReality_() {
  var form = FormApp.openById(CREATORS_ID_);
  var r = [];
  r.push({ kill: killTitlesCd_(form, CATALOG_KILL_) });
  try {
    form.setDescription(
      '18+ cam / tip commerce on Pulse — last tip action + ONE rail change.\n' +
        'Not smut prompts. No seed phrases or exact income. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'What would make you move tip volume onto PulseChain?';
  if (indexOfTitleCd_(form, after) === -1) {
    after = 'Favorite tip / pay rail today — and what’s annoying about it';
  }
  if (indexOfTitleCd_(form, after) === -1) {
    after = 'Want intros to Pulse cam / tip pioneers, or DIY docs only?';
  }

  r.push(ensureHeaderAfterCd_(form, after, 'Tip reality', 'Last tip action + ONE rail + pay + inverse.'));
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'Tip reality',
      'Last time you tipped or got tipped on-chain (any chain)?',
      ['This week', 'This month', '>90 days', 'Never', 'Prefer not']
    )
  );
  r.push(
    ensureParagraphAfterCd_(
      form,
      'Last time you tipped or got tipped on-chain (any chain)?',
      'ONE rail change that would move tips onto Pulse this month',
      'Concrete — wallet UX, discovery, settlement, privacy…'
    )
  );
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'ONE rail change that would move tips onto Pulse this month',
      'For that ONE setup: pay for help, waitlist, or free docs only?',
      ['Pay for help', 'Waitlist', 'Free docs only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterCd_(
      form,
      'For that ONE setup: pay for help, waitlist, or free docs only?',
      'Cam / crypto-tip pitches you’re sick of — stop making this',
      'Inverse.'
    )
  );
  r.push(
    ensureMultipleChoiceAfterCd_(
      form,
      'Cam / crypto-tip pitches you’re sick of — stop making this',
      'Ready for Pulse cam / tip pioneer intros this week?',
      ['Yes', 'Soft', 'Not now', 'DIY only']
    )
  );
  return { id: 'creators_cam', formId: CREATORS_ID_, title: form.getTitle(), results: r };
}

function killTitlesCd_(form, titles) {
  var killed = [];
  var set = {};
  for (var i = 0; i < titles.length; i++) set[titles[i]] = true;
  var items = form.getItems();
  for (var j = items.length - 1; j >= 0; j--) {
    var t = items[j].getTitle() || '';
    if (set[t]) {
      form.deleteItem(items[j]);
      killed.push(t);
    }
  }
  return killed;
}

function indexOfTitleCd_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemCd_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterCd_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleCd_(form, afterTitle);
  var newIdx = indexOfTitleCd_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterCd_(form, afterTitle, title) {
  var afterIdx = indexOfTitleCd_(form, afterTitle);
  var idx = indexOfTitleCd_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterCd_(form, afterTitle, newTitle, help) {
  if (findItemCd_(form, newTitle)) return ensureOrderAfterCd_(form, afterTitle, newTitle);
  if (indexOfTitleCd_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterCd_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterCd_(form, afterTitle, newTitle, help) {
  if (findItemCd_(form, newTitle)) return ensureOrderAfterCd_(form, afterTitle, newTitle);
  if (indexOfTitleCd_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterCd_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterCd_(form, afterTitle, newTitle, choices) {
  if (findItemCd_(form, newTitle)) return ensureOrderAfterCd_(form, afterTitle, newTitle);
  if (indexOfTitleCd_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterCd_(form, afterTitle, newTitle, 'added');
}
