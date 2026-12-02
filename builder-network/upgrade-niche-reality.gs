/**
 * Niche reality spines: NFTs · Pump.tires · Hardware (revealed use + pay + inverse).
 * Run: upgradeAllNicheReality
 */
var NFTS_ID_ = '1iEEstloaEE_C4bP_CfNL6nbRPPcEfTuuKbL3haWqSUQ';
var PUMP_ID_ = '1XnRkUk9fbRJ81FqVkXKnYIHYTmr7a2eSzOrDEVROsMQ';
var HARDWARE_ID_ = '1I0sCnc6WJvBcYCfuhUjNIzyOvpe45qkJ-9a6vzpkqxY';

var NICHE_KILL_ = [
  'OK for Lena to contact you about what you shared on this form?',
  'OK for Lena to contact you?',
  'OK for Lena/community to intro you to artists or hirers?',
  'Contact permission'
];

function upgradeAllNicheReality() {
  var out = [upgradeNftsReality_(), upgradePumpReality_(), upgradeHardwareReality_()];
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeNftsReality_() {
  var form = FormApp.openById(NFTS_ID_);
  var r = [];
  r.push({ kill: killTitlesNi_(form, NICHE_KILL_) });
  try {
    form.setDescription(
      'Collectors + artists — what you’d actually mint, hire, or ignore.\n' +
        'No seed phrases or exact balances. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'Would you mint on Pulse if fees/UX were easy — what’s the blocker today?';
  if (indexOfTitleNi_(form, after) === -1) {
    after = 'Prefer';
  }
  if (indexOfTitleNi_(form, after) === -1) {
    after = 'Role on Pulse art/NFTs';
  }

  r.push(ensureHeaderAfterNi_(form, after, 'NFT reality', 'Recent Pulse action + pay + inverse.'));
  r.push(
    ensureMultipleChoiceAfterNi_(form, 'NFT reality', 'Last time you bought / minted / traded an NFT on Pulse?', [
      'This week',
      'This month',
      '>90 days',
      'Never on Pulse',
      'Prefer not'
    ])
  );
  r.push(
    ensureParagraphAfterNi_(
      form,
      'Last time you bought / minted / traded an NFT on Pulse?',
      'ONE Pulse NFT / art drop or tool you’d actually open this month (name it)',
      'Revealed intent — not “I like art.”'
    )
  );
  r.push(
    ensureMultipleChoiceAfterNi_(
      form,
      'ONE Pulse NFT / art drop or tool you’d actually open this month (name it)',
      'For that ONE: pay mint/tip, waitlist, or free only?',
      ['Pay mint / tip', 'Waitlist', 'Free only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterNi_(
      form,
      'For that ONE: pay mint/tip, waitlist, or free only?',
      'NFT / “art on Pulse” pitches you’re sick of — stop making this',
      'Inverse.'
    )
  );
  r.push(
    ensureMultipleChoiceAfterNi_(
      form,
      'NFT / “art on Pulse” pitches you’re sick of — stop making this',
      'Ready for artist / hirer intros this week?',
      ['Yes', 'Soft', 'Not now']
    )
  );
  return { id: 'nfts_art', formId: NFTS_ID_, title: form.getTitle(), results: r };
}

function upgradePumpReality_() {
  var form = FormApp.openById(PUMP_ID_);
  var r = [];
  r.push({ kill: killTitlesNi_(form, NICHE_KILL_) });
  try {
    form.setDescription(
      'Pump.tires — last real use, ONE pain, pay for the fix.\n' +
        'Not financial advice. No amounts. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'Worst moment using it (one line)';
  if (indexOfTitleNi_(form, after) === -1) {
    after = 'Which ONE feature is confusing, scary, or overrated?';
  }
  if (indexOfTitleNi_(form, after) === -1) {
    after = 'Relation to Pump.tires?';
  }

  r.push(ensureHeaderAfterNi_(form, after, 'Pump reality', 'Recent open + pain + pay + inverse.'));
  r.push(
    ensureMultipleChoiceAfterNi_(form, 'Pump reality', 'Last time you actually opened pump.tires?', [
      'This week',
      'This month',
      '>90 days',
      'Never',
      'Prefer not'
    ])
  );
  r.push(
    ensureParagraphAfterNi_(
      form,
      'Last time you actually opened pump.tires?',
      'ONE pain that would make you quit (or never start) Pump.tires',
      'Concrete — not “rugs exist.”'
    )
  );
  r.push(
    ensureMultipleChoiceAfterNi_(
      form,
      'ONE pain that would make you quit (or never start) Pump.tires',
      'For that ONE fix: prepay tools, waitlist, or free only?',
      ['Prepay', 'Waitlist', 'Free only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterNi_(
      form,
      'For that ONE fix: prepay tools, waitlist, or free only?',
      'Launchpad / pump.fun advice you’re sick of — stop making this',
      'Inverse.'
    )
  );
  return { id: 'pump_tires', formId: PUMP_ID_, title: form.getTitle(), results: r };
}

function upgradeHardwareReality_() {
  var form = FormApp.openById(HARDWARE_ID_);
  var r = [];
  r.push({ kill: killTitlesNi_(form, NICHE_KILL_) });
  try {
    form.setDescription(
      'Devices for Pulse / community — real take vs pallet fantasy.\n' +
        'No seed phrases or exact balances. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'Biggest fear';
  if (indexOfTitleNi_(form, after) === -1) {
    after = 'Rough unit count you’d actually take';
  }
  if (indexOfTitleNi_(form, after) === -1) {
    after = 'Interested in a pallet / bulk tablet deal for Pulse / community use?';
  }

  r.push(ensureHeaderAfterNi_(form, after, 'Device reality', 'Last buy + ONE use + deposit truth.'));
  r.push(
    ensureMultipleChoiceAfterNi_(
      form,
      'Device reality',
      'Last time you bought a device specifically for crypto / Pulse use?',
      ['This year', '1–3 years ago', 'Never', 'Prefer not']
    )
  );
  r.push(
    ensureParagraphAfterNi_(
      form,
      'Last time you bought a device specifically for crypto / Pulse use?',
      'ONE real use that would make you take units this quarter (not pallet fantasy)',
      'Class · cam · ops · personal — name the use.'
    )
  );
  r.push(
    ensureMultipleChoiceAfterNi_(
      form,
      'ONE real use that would make you take units this quarter (not pallet fantasy)',
      'For that buy: deposit now, waitlist when priced, or only free/subsidized?',
      ['Deposit now', 'Waitlist when priced', 'Only free / subsidized', 'Not interested']
    )
  );
  r.push(
    ensureParagraphAfterNi_(
      form,
      'For that buy: deposit now, waitlist when priced, or only free/subsidized?',
      'Tablet / hardware-drop pitches you’re sick of — stop making this',
      'Inverse.'
    )
  );
  return { id: 'hardware', formId: HARDWARE_ID_, title: form.getTitle(), results: r };
}

function killTitlesNi_(form, titles) {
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

function indexOfTitleNi_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemNi_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterNi_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleNi_(form, afterTitle);
  var newIdx = indexOfTitleNi_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterNi_(form, afterTitle, title) {
  var afterIdx = indexOfTitleNi_(form, afterTitle);
  var idx = indexOfTitleNi_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterNi_(form, afterTitle, newTitle, help) {
  if (findItemNi_(form, newTitle)) return ensureOrderAfterNi_(form, afterTitle, newTitle);
  if (indexOfTitleNi_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterNi_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterNi_(form, afterTitle, newTitle, help) {
  if (findItemNi_(form, newTitle)) return ensureOrderAfterNi_(form, afterTitle, newTitle);
  if (indexOfTitleNi_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterNi_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterNi_(form, afterTitle, newTitle, choices) {
  if (findItemNi_(form, newTitle)) return ensureOrderAfterNi_(form, afterTitle, newTitle);
  if (indexOfTitleNi_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterNi_(form, afterTitle, newTitle, 'added');
}
