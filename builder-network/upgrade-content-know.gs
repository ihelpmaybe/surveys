/**
 * Content / Media — hammer "what people want to KNOW".
 * Inserts knowledge spine before format CB; softens influencer required;
 * adds watch-behavior + waitlist/pay mirrors.
 *
 * Run: upgradeContentKnow
 */

var CONTENT_ID_ = '1X32Cjy3PJ21anEbl7LDl8OnTfwh5F8PxuVnPoW_Klug';

var GAP_CHOICES_ = [
  'How HEX staking works',
  'End stake / early end / penalties',
  'Bridge in/out safely',
  'Wallet setup / seed safety',
  'Buying PLS/HEX without getting rekt',
  'PulseX / swaps / LP / IL',
  'Scams / honeypots / fake sites',
  'Taxes / reporting (high level — no personal numbers)',
  'Nodes / validators',
  'eHEX vs pHEX / chain differences',
  'How to evaluate a Pulse project',
  'Who to trust / who to ignore',
  'Reading charts / timing (Pulse-specific)',
];

function upgradeContentKnow() {
  var form = FormApp.openById(CONTENT_ID_);
  var results = [];

  results.push(ensureHeaderAfter_(form, 'Content', 'What you want to KNOW', 'Knowledge gaps first — formats later.'));

  // Spine — after KNOW header (or Content if header already existed)
  var afterKnow = 'What you want to KNOW';
  if (indexOfTitle_(form, afterKnow) === -1) afterKnow = 'Content';

  results.push(
    ensureParagraphAfter_(
      form,
      afterKnow,
      'What questions about Pulse / HEX / crypto do you still not have a clear answer to?',
      'List them raw. Unanswered > polite.'
    )
  );
  results.push(
    ensureParagraphAfter_(
      form,
      'What questions about Pulse / HEX / crypto do you still not have a clear answer to?',
      'If you could get ONE thing explained clearly this month, what is it?',
      'The single highest-leverage answer for you.'
    )
  );
  results.push(
    ensureCheckboxAfter_(
      form,
      'If you could get ONE thing explained clearly this month, what is it?',
      'Knowledge gaps right now (check all)',
      GAP_CHOICES_,
      true
    )
  );
  results.push(
    ensureParagraphAfter_(
      form,
      'Knowledge gaps right now (check all)',
      'What confused you hardest when you first touched Pulse/HEX — still fuzzy?',
      ''
    )
  );
  results.push(
    ensureMultipleChoiceAfter_(
      form,
      'What confused you hardest when you first touched Pulse/HEX — still fuzzy?',
      'Depth you want for your #1 question',
      ['ELI5', 'Intermediate', 'Advanced / edge-case']
    )
  );

  // Revealed preference block
  results.push(
    ensureParagraphAfter_(
      form,
      'Depth you want for your #1 question',
      'Last content you actually finished and learned from — topic + where',
      'Revealed: what you finish beats what you wishlist.'
    )
  );
  results.push(
    ensureParagraphAfter_(
      form,
      'Last content you actually finished and learned from — topic + where',
      'Last content you skipped or rage-quit — what + why',
      'Inverse of finished.'
    )
  );
  results.push(
    ensureParagraphAfter_(
      form,
      'Last content you skipped or rage-quit — what + why',
      'What do you already understand well enough — don’t make more of this',
      'Leave-alone list.'
    )
  );
  results.push(
    ensureParagraphAfter_(
      form,
      'What do you already understand well enough — don’t make more of this',
      'Topics you’d click immediately vs never click',
      'Two short lists OK.'
    )
  );

  // Move format CB to sit after knowledge spine (keep as support)
  results.push(
    ensureOrderAfter_(
      form,
      'Topics you’d click immediately vs never click',
      'What kind of video content do you want to see?'
    )
  );

  // Soften influencer required
  results.push(setRequiredByTitle_(form, 'Favorite crypto influencers / voices right now (handles)', false));
  results.push(setRequiredByTitle_(form, 'Whose content would make you show up live every week?', false));

  // High-ROI after sponsor ask
  var sponsor = 'Would you sponsor or tip creators who teach Pulse/HEX well?';
  results.push(
    ensureMultipleChoiceAfter_(
      form,
      sponsor,
      'Would you join a waitlist / reminder for that ONE explainer?',
      ['Yes', 'Maybe', 'No']
    )
  );
  results.push(
    ensureMultipleChoiceAfter_(
      form,
      'Would you join a waitlist / reminder for that ONE explainer?',
      'Would you pay for a clear answer to your top question?',
      ['Only free', 'I’d tip', 'Course-ish / paid once', 'Never']
    )
  );

  var out = { formId: CONTENT_ID_, title: form.getTitle(), results: results };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function indexOfTitle_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItem_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function ensureHeaderAfter_(form, afterTitle, newTitle, help) {
  var existing = findItem_(form, newTitle);
  if (existing) {
    return ensureOrderAfter_(form, afterTitle, newTitle);
  }
  var afterIdx = indexOfTitle_(form, afterTitle);
  if (afterIdx === -1) return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfter_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfter_(form, afterTitle, newTitle, help) {
  var existing = findItem_(form, newTitle);
  if (existing) return ensureOrderAfter_(form, afterTitle, newTitle);
  var afterIdx = indexOfTitle_(form, afterTitle);
  if (afterIdx === -1) return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfter_(form, afterTitle, newTitle, 'added');
}

function ensureCheckboxAfter_(form, afterTitle, newTitle, choices, showOther) {
  var existing = findItem_(form, newTitle);
  if (existing) return ensureOrderAfter_(form, afterTitle, newTitle);
  if (indexOfTitle_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addCheckboxItem().setTitle(newTitle).setChoiceValues(choices);
  if (showOther) item.showOtherOption(true);
  return moveNewToAfter_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfter_(form, afterTitle, newTitle, choices) {
  var existing = findItem_(form, newTitle);
  if (existing) return ensureOrderAfter_(form, afterTitle, newTitle);
  if (indexOfTitle_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfter_(form, afterTitle, newTitle, 'added');
}

function moveNewToAfter_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitle_(form, afterTitle);
  var newIdx = indexOfTitle_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfter_(form, afterTitle, title) {
  var afterIdx = indexOfTitle_(form, afterTitle);
  var idx = indexOfTitle_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function setRequiredByTitle_(form, title, required) {
  var item = findItem_(form, title);
  if (!item) return { title: title, status: 'missing_required_target' };
  var t = item.getType();
  try {
    if (t === FormApp.ItemType.PARAGRAPH_TEXT) item.asParagraphTextItem().setRequired(required);
    else if (t === FormApp.ItemType.TEXT) item.asTextItem().setRequired(required);
    else return { title: title, status: 'wrong_type', type: String(t) };
    return { title: title, status: required ? 'required' : 'optional' };
  } catch (e) {
    return { title: title, status: 'error', error: String(e) };
  }
}
