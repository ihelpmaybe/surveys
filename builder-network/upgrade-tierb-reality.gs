/**
 * Tier B reality spines: Safety · DeFi · Products (unrepetitive vs Demand/Content/Onboarding).
 * Run: upgradeAllTierBReality
 */
var SAFETY_ID_ = '1nu1-Z5a318lVhYbdfiruHmwOLrtdEn52OFSRvR5j0T8';
var DEFI_ID_ = '1FVPWbopOLbC-uMwL-VVXUK-pnyHqR5zTHOCYI7CkzTE';
var PRODUCTS_ID_ = '1Kl1uJFcQYQM7go7Tp6RG_W0G8zfEerpYIQp03VlBBtQ';

var TIERB_KILL_ = [
  'OK for Lena to contact you about what you shared on this form?',
  'OK for Lena to contact you?',
  'Contact permission'
];

function upgradeAllTierBReality() {
  var out = [upgradeSafetyReality_(), upgradeDefiReality_(), upgradeProductsReality_()];
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeSafetyReality_() {
  var form = FormApp.openById(SAFETY_ID_);
  var r = [];
  r.push({ kill: killTitlesTb_(form, TIERB_KILL_) });
  try {
    form.setDescription(
      'How people get burned or almost — what would stop the next one.\n' +
        'No amounts. Not legal advice. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'What single warning or tool would have stopped it (or would stop the next one)?';
  if (indexOfTitleTb_(form, after) === -1) {
    after = 'Have you (or someone close) been scammed or nearly scammed in crypto / Pulse?';
  }

  r.push(ensureHeaderAfterTb_(form, after, 'Safety reality', 'Revealed near-miss + pay for the ONE tool.'));
  r.push(
    ensureMultipleChoiceAfterTb_(form, 'Safety reality', 'Last near-miss or scam touch (you or someone close) — roughly when?', [
      'This week',
      'This month',
      '>90 days',
      'Never / prefer not',
      'Not sure'
    ])
  );
  r.push(
    ensureParagraphAfterTb_(
      form,
      'Last near-miss or scam touch (you or someone close) — roughly when?',
      'ONE safety tool you’d actually open before clicking / approving',
      'Name the tool shape — not “be careful.”'
    )
  );
  r.push(
    ensureMultipleChoiceAfterTb_(
      form,
      'ONE safety tool you’d actually open before clicking / approving',
      'For that ONE tool: free only, tip, small monthly, or never pay?',
      ['Free only', 'Tip once', 'Small monthly', 'Never pay', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterTb_(
      form,
      'For that ONE tool: free only, tip, small monthly, or never pay?',
      'Safety advice / “don’t get scammed” content you’re sick of — stop making this',
      'Inverse.'
    )
  );
  r.push(setRequiredByTitleTb_(form, 'Interested in a short “don’t get drained” class?', false));
  return { id: 'safety_scams', formId: SAFETY_ID_, title: form.getTitle(), results: r };
}

function upgradeDefiReality_() {
  var form = FormApp.openById(DEFI_ID_);
  var r = [];
  r.push({ kill: killTitlesTb_(form, TIERB_KILL_) });
  try {
    form.setDescription(
      'Yield on Pulse — what you actually do, not APY theater.\n' +
        'No balances. Optional handles join answers across forms.'
    );
  } catch (e) {}

  var after = 'What would a “good” Pulse yield product do that nothing does well today? (one clear sentence)';
  if (indexOfTitleTb_(form, after) === -1) {
    after = 'What bugs you most about yield on Pulse right now?';
  }
  if (indexOfTitleTb_(form, after) === -1) {
    after = 'Do you use DeFi / yield products on PulseChain today?';
  }

  r.push(ensureHeaderAfterTb_(form, after, 'Yield reality', 'Last action + ONE switch pain + pay.'));
  r.push(
    ensureMultipleChoiceAfterTb_(form, 'Yield reality', 'Last time you actually put capital into a Pulse yield / LP / borrow action?', [
      'This week',
      'This month',
      '>90 days',
      'Never',
      'Prefer not'
    ])
  );
  r.push(
    ensureParagraphAfterTb_(
      form,
      'Last time you actually put capital into a Pulse yield / LP / borrow action?',
      'ONE yield pain that would make you switch products tomorrow',
      'Concrete — not “APY higher.”'
    )
  );
  r.push(
    ensureMultipleChoiceAfterTb_(
      form,
      'ONE yield pain that would make you switch products tomorrow',
      'For that ONE fix: prepay, waitlist, or free only?',
      ['Prepay', 'Waitlist', 'Free only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterTb_(
      form,
      'For that ONE fix: prepay, waitlist, or free only?',
      'Yield / APY advice you’re sick of — stop making this',
      'Inverse.'
    )
  );
  r.push(
    setRequiredByTitleTb_(form, 'Interested in a class or walkthrough on Pulse DeFi / Liquid Loans / LP risk?', false)
  );
  return { id: 'defi_yield', formId: DEFI_ID_, title: form.getTitle(), results: r };
}

function upgradeProductsReality_() {
  var form = FormApp.openById(PRODUCTS_ID_);
  var r = [];
  r.push({ kill: killTitlesTb_(form, TIERB_KILL_) });
  try {
    form.setDescription(
      'Existing Pulse products — what you actually open, abandon, and would pay to fix.\n' +
        'No balances. Optional handles join answers across forms.'
    );
  } catch (e) {}

  // Live titles (build-specialty) — not the suite markdown wording
  var after = 'Which ONE existing product is overrated or unsafe in your view? Why? (no amounts)';
  if (indexOfTitleTb_(form, after) === -1) {
    after = 'Which ONE existing product should the network promote hardest right now? Why?';
  }
  if (indexOfTitleTb_(form, after) === -1) {
    after = 'Name any Pulse / HEX product we didn’t list — like/meh/dislike + what’s missing';
  }

  r.push(ensureHeaderAfterTb_(form, after, 'Product reality', 'Weekly use + abandon + pay for the gap.'));
  r.push(
    ensureParagraphAfterTb_(
      form,
      'Product reality',
      'ONE Pulse product you actually opened in the last 7 days (name it)',
      'Revealed use — not ratings.'
    )
  );
  r.push(
    ensureParagraphAfterTb_(
      form,
      'ONE Pulse product you actually opened in the last 7 days (name it)',
      'ONE product you tried and abandoned — what broke trust or UX?',
      'No amounts.'
    )
  );
  r.push(
    ensureMultipleChoiceAfterTb_(
      form,
      'ONE product you tried and abandoned — what broke trust or UX?',
      'For the #1 gap on a product you still use: pay, waitlist, or free only?',
      ['Pay a little', 'Waitlist', 'Free only', 'Not sure']
    )
  );
  r.push(
    ensureParagraphAfterTb_(
      form,
      'For the #1 gap on a product you still use: pay, waitlist, or free only?',
      'Product categories / rating asks you’re sick of — stop making this',
      'Inverse.'
    )
  );
  return { id: 'pulse_products', formId: PRODUCTS_ID_, title: form.getTitle(), results: r };
}

function killTitlesTb_(form, titles) {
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

function indexOfTitleTb_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemTb_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterTb_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleTb_(form, afterTitle);
  var newIdx = indexOfTitleTb_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterTb_(form, afterTitle, title) {
  var afterIdx = indexOfTitleTb_(form, afterTitle);
  var idx = indexOfTitleTb_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterTb_(form, afterTitle, newTitle, help) {
  if (findItemTb_(form, newTitle)) return ensureOrderAfterTb_(form, afterTitle, newTitle);
  if (indexOfTitleTb_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterTb_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterTb_(form, afterTitle, newTitle, help) {
  if (findItemTb_(form, newTitle)) return ensureOrderAfterTb_(form, afterTitle, newTitle);
  if (indexOfTitleTb_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterTb_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterTb_(form, afterTitle, newTitle, choices) {
  if (findItemTb_(form, newTitle)) return ensureOrderAfterTb_(form, afterTitle, newTitle);
  if (indexOfTitleTb_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterTb_(form, afterTitle, newTitle, 'added');
}

function setRequiredByTitleTb_(form, title, required) {
  var item = findItemTb_(form, title);
  if (!item) return { title: title, status: 'missing_required_target' };
  var t = item.getType();
  try {
    if (t === FormApp.ItemType.PARAGRAPH_TEXT) item.asParagraphTextItem().setRequired(required);
    else if (t === FormApp.ItemType.TEXT) item.asTextItem().setRequired(required);
    else if (t === FormApp.ItemType.MULTIPLE_CHOICE) item.asMultipleChoiceItem().setRequired(required);
    else return { title: title, status: 'wrong_type' };
    return { title: title, status: required ? 'required' : 'optional' };
  } catch (e) {
    return { title: title, status: 'error', error: String(e) };
  }
}
