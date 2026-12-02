/**
 * Onboarding / Rails — path reality spine (unrepetitive vs Content/Education/Demand/Unblock).
 * Kill AI + class-format theater; add revealed rail asks.
 *
 * Run: upgradeOnboardingRails
 */
var ONBOARD_ID_ = '1m1SmjcF0lK7vKy0sHV4v_P3P79NCclJxR6gOWFhaW00';

var ONBOARD_KILL_ = [
  'Interested in learning AI on-chain and AI analysis?',
  'Interested in learning AI on-chain and AI analysis (Pulse / crypto)?',
  'If yes — preferred format',
  'If yes: hands-on workshop · tools list · agent that watches my wallet · research dumps',
  'Interested in a class on onboarding (wallet → bridge → swap/stake)?',
  'Interested in taking a class specifically on onboarding (wallet → bridge → first swap / stake)?',
  'Preferred onboarding class format',
  'Favorite wallet for Pulse day-to-day (+ why)',
  'OK for Lena to contact you about what you shared on this form?',
  'OK for Lena to contact you?',
  'Contact permission'
];

function upgradeOnboardingRails() {
  var form = FormApp.openById(ONBOARD_ID_);
  var results = [];

  results.push({ kill: killTitlesOn_(form, ONBOARD_KILL_) });

  // Soften description — no follow-up theater
  try {
    form.setDescription(
      'How you enter and exit Pulse — real path friction.\n' +
        'No seed phrases or exact balances. Optional handles join answers across forms.'
    );
    results.push({ description: 'set' });
  } catch (e) {
    results.push({ description: String(e) });
  }

  var afterWorst = 'What’s the worst part of that path?';
  if (indexOfTitleOn_(form, afterWorst) === -1) {
    afterWorst = 'How do you generally get in and out of PulseChain?';
  }

  results.push(
    ensureHeaderAfterOn_(
      form,
      afterWorst,
      'Rail reality',
      'What actually happened on the path — not class wishlists.'
    )
  );

  results.push(
    ensureMultipleChoiceAfterOn_(
      form,
      'Rail reality',
      'Last time you successfully moved value on or off Pulse — roughly when?',
      ['This week', 'This month', '>90 days', 'Never / someone else does it', 'Prefer not to say']
    )
  );
  results.push(
    ensureParagraphAfterOn_(
      form,
      'Last time you successfully moved value on or off Pulse — roughly when?',
      'Which path was that (bridge / CEX / peer / other) — one line',
      'Names only.'
    )
  );
  results.push(
    ensureParagraphAfterOn_(
      form,
      'Which path was that (bridge / CEX / peer / other) — one line',
      'ONE step on that path that still breaks you (or would break a normal)',
      'Concrete step — not “onboarding is hard.”'
    )
  );
  results.push(
    ensureMultipleChoiceAfterOn_(
      form,
      'ONE step on that path that still breaks you (or would break a normal)',
      'Who or what actually got you onto Pulse the first time?',
      [
        'Friend / buddy',
        'YouTube / video',
        'Telegram / Discord',
        'Random link / luck',
        'Still not really “on”',
        'Other'
      ]
    )
  );
  results.push(
    ensureParagraphAfterOn_(
      form,
      'Who or what actually got you onto Pulse the first time?',
      'Last time you tried to onboard someone else — what broke? (or never tried)',
      'Buddy failure is gold.'
    )
  );
  results.push(
    ensureParagraphAfterOn_(
      form,
      'Last time you tried to onboard someone else — what broke? (or never tried)',
      'First 24 hours after arriving: what did you need that wasn’t there?',
      ''
    )
  );

  // Inverse after checklist if present
  var afterCheck = 'What should a “Pulse for normals” checklist include that nobody explains well?';
  if (indexOfTitleOn_(form, afterCheck) === -1) {
    afterCheck = 'First 24 hours after arriving: what did you need that wasn’t there?';
  }
  results.push(
    ensureParagraphAfterOn_(
      form,
      afterCheck,
      'Onboarding advice / checklists you’re sick of — stop making this',
      'Inverse — kill list for content/rails.'
    )
  );

  // Replace class theater with handholding + pay for ONE step
  var afterAppetite = 'Interested in getting onboarded — or helping onboard others?';
  if (indexOfTitleOn_(form, afterAppetite) === -1) {
    afterAppetite =
      'Interested in getting onboarded (or helping onboard others) to Pulse / HEX?';
  }
  if (indexOfTitleOn_(form, afterAppetite) === -1) {
    afterAppetite = 'Onboarding advice / checklists you’re sick of — stop making this';
  }

  results.push(
    ensureMultipleChoiceAfterOn_(
      form,
      afterAppetite,
      'Handholding that would actually work for you',
      ['Checklist only', '15-min call', 'One evening', 'Multi-day buddy', 'None']
    )
  );
  results.push(
    ensureMultipleChoiceAfterOn_(
      form,
      'Handholding that would actually work for you',
      'For that ONE broken step: pay guided fix, waitlist, or free docs only?',
      ['Pay for a guided fix', 'Waitlist / remind me', 'Free docs only', 'Not sure']
    )
  );

  // Soften required on appetite class leftovers if any survived under alt titles
  results.push(setRequiredByTitleOn_(form, 'Any ideas on how we should onboard people?', false));

  var out = { formId: ONBOARD_ID_, title: form.getTitle(), results: results };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function killTitlesOn_(form, titles) {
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

function indexOfTitleOn_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemOn_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterOn_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleOn_(form, afterTitle);
  var newIdx = indexOfTitleOn_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterOn_(form, afterTitle, title) {
  var afterIdx = indexOfTitleOn_(form, afterTitle);
  var idx = indexOfTitleOn_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterOn_(form, afterTitle, newTitle, help) {
  if (findItemOn_(form, newTitle)) return ensureOrderAfterOn_(form, afterTitle, newTitle);
  if (indexOfTitleOn_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterOn_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterOn_(form, afterTitle, newTitle, help) {
  if (findItemOn_(form, newTitle)) return ensureOrderAfterOn_(form, afterTitle, newTitle);
  if (indexOfTitleOn_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterOn_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterOn_(form, afterTitle, newTitle, choices) {
  if (findItemOn_(form, newTitle)) return ensureOrderAfterOn_(form, afterTitle, newTitle);
  if (indexOfTitleOn_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterOn_(form, afterTitle, newTitle, 'added');
}

function setRequiredByTitleOn_(form, title, required) {
  var item = findItemOn_(form, title);
  if (!item) return { title: title, status: 'missing_required_target' };
  var t = item.getType();
  try {
    if (t === FormApp.ItemType.PARAGRAPH_TEXT) item.asParagraphTextItem().setRequired(required);
    else if (t === FormApp.ItemType.TEXT) item.asTextItem().setRequired(required);
    else if (t === FormApp.ItemType.MULTIPLE_CHOICE) item.asMultipleChoiceItem().setRequired(required);
    else return { title: title, status: 'wrong_type', type: String(t) };
    return { title: title, status: required ? 'required' : 'optional' };
  } catch (e) {
    return { title: title, status: 'error', error: String(e) };
  }
}
