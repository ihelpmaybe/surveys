/**
 * Fix Unblock door + Demand narrative gap.
 *
 * Run in order:
 *   1) createNetworkUnblockForm   → Logger: formId, published, edit
 *   2) scrubPersonalUnblockRoi    → strip Network ROI off Twitter-unblock Form
 *   3) appendDemandWrongNarrative → Heartbeat merge gap
 *
 * Then update hub Unblock URL from Logger published URL.
 */

var PERSONAL_UNBLOCK_FORM_ID_ = '12ekwSfaMdKphxsRFRhk3ua92nfjEsV5gmvrXkNeQ4pk';
var DEMAND_FORM_ID_ = '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU';

var CONTACT_PERM_TITLE_ =
  'OK for Lena to contact you about what you shared on this form?';
var CONTACT_PERM_CHOICES_ = [
  'Yes — Lena only',
  'Yes — Lena or someone in the community',
  'No — do not contact me',
];

/** Titles we wrongly appended onto the personal Twitter-unblock Form */
var PERSONAL_SCRUB_TITLES_ = [
  'Unblock ROI (high-trust)',
  'Is this block mostly…?',
  'Have you paid (or tried to pay) anyone to solve this already? What happened?',
  'If a tool fixed this tomorrow, what would you pay for the first month?',
  'How many other people do you know with this same block?',
  'Contact permission',
  CONTACT_PERM_TITLE_,
];

function createNetworkUnblockForm() {
  var form = FormApp.create('PulseChain Network — Unblock');
  form.setTitle('PulseChain Network — Unblock');
  form.setDescription(
    'Acute stuck — route help (or a product) now.\n\n' +
      'One concrete block beats a life story.\n' +
      'No seed phrases, private keys, or exact balances.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setPublishingSummary(false);
  form.setProgressBar(false);
  form.setConfirmationMessage(
    'Got it. If you left contact + permission, Lena or the network may follow up.'
  );
  try {
    form.setRequireLogin(false);
  } catch (e) {}

  form.addSectionHeaderItem().setTitle('Reach (join key)');
  form.addTextItem().setTitle('X / Twitter handle');
  form.addTextItem().setTitle('Telegram handle');
  form.addTextItem().setTitle('Discord username');
  form.addTextItem().setTitle('Email');
  form.addTextItem().setTitle('Other contact').setHelpText('website, Signal, LinkedIn…');

  form.addSectionHeaderItem().setTitle('The block');
  form
    .addParagraphTextItem()
    .setTitle('What are you blocked on?')
    .setHelpText('One concrete stuck point.')
    .setRequired(true);
  form
    .addParagraphTextItem()
    .setTitle('What does “unblocked” look like?')
    .setHelpText('One clear outcome we could verify.')
    .setRequired(true);
  form
    .addMultipleChoiceItem()
    .setTitle('Urgency')
    .setChoiceValues(['Today / ASAP', 'This week', 'This month', 'No rush — whenever'])
    .setRequired(true);
  form
    .addCheckboxItem()
    .setTitle('Blocker type (check all that fit)')
    .setChoiceValues([
      'Need an intro / relationship',
      'Need a builder / skill',
      'Need capital or a deal structure',
      'Need a decision / sign-off',
      'Technical / product',
      'Ops / logistics',
      'Distribution / customers',
      'Legal / compliance',
      'Missing info / research',
      'Motivation / focus / priority',
    ])
    .showOtherOption(true);
  form.addParagraphTextItem().setTitle('Who or what kind of person could unblock this?');
  form.addParagraphTextItem().setTitle('What have you already tried?');
  form.addTextItem().setTitle('Related project name or link (optional)');

  form.addSectionHeaderItem().setTitle('Unblock ROI (high-trust)');
  form
    .addMultipleChoiceItem()
    .setTitle('Is this block mostly…?')
    .setChoiceValues([
      'Money',
      'Skill',
      'People',
      'Tools / UX',
      'Trust / fear',
      'Time',
      'Rules / legal',
      'Mixed',
    ]);
  form
    .addParagraphTextItem()
    .setTitle('Have you paid (or tried to pay) anyone to solve this already? What happened?');
  form
    .addMultipleChoiceItem()
    .setTitle('If a tool fixed this tomorrow, what would you pay for the first month?')
    .setChoiceValues(['$0', 'Under $20', '$20–50', '$50–100', '$100+', 'Depends', 'Prefer not']);
  form
    .addMultipleChoiceItem()
    .setTitle('How many other people do you know with this same block?')
    .setChoiceValues(['0', 'A few', 'Many', 'Whole community', 'Not sure']);

  form.addSectionHeaderItem().setTitle('Contact permission');
  form
    .addMultipleChoiceItem()
    .setTitle(CONTACT_PERM_TITLE_)
    .setChoiceValues(CONTACT_PERM_CHOICES_)
    .setRequired(true);

  var out = {
    short: 'Unblock',
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl(),
    status: 'created',
  };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function scrubPersonalUnblockRoi() {
  var form = FormApp.openById(PERSONAL_UNBLOCK_FORM_ID_);
  var kill = {};
  PERSONAL_SCRUB_TITLES_.forEach(function (t) {
    kill[t] = true;
  });
  var removed = [];
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) {
    var it = items[i];
    var t = it.getTitle() || '';
    if (kill[t]) {
      form.deleteItem(it);
      removed.push(t);
    }
  }
  var out = {
    formId: PERSONAL_UNBLOCK_FORM_ID_,
    title: form.getTitle(),
    removed: removed,
    status: 'scrubbed',
  };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function appendDemandWrongNarrative() {
  var form = FormApp.openById(DEMAND_FORM_ID_);
  var title =
    'One rumor or narrative people believe that you think is wrong right now';
  var has = false;
  form.getItems().forEach(function (it) {
    if (it.getTitle() === title) has = true;
  });
  if (has) {
    var skip = { formId: DEMAND_FORM_ID_, short: 'demand', added: 0, status: 'already' };
    Logger.log(JSON.stringify(skip, null, 2));
    return skip;
  }

  // Insert before Contact permission if present; else append then re-pin permission
  stripContactPermissionFix_(form);
  form
    .addParagraphTextItem()
    .setTitle(title)
    .setHelpText('Merged from Heartbeat — optional');
  form.addSectionHeaderItem().setTitle('Contact permission');
  form
    .addMultipleChoiceItem()
    .setTitle(CONTACT_PERM_TITLE_)
    .setChoiceValues(CONTACT_PERM_CHOICES_)
    .setRequired(true);

  var out = { formId: DEMAND_FORM_ID_, short: 'demand', added: 1, status: 'ok' };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function stripContactPermissionFix_(form) {
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) {
    var it = items[i];
    var t = it.getTitle() || '';
    if (t === CONTACT_PERM_TITLE_ || t === 'Contact permission') {
      form.deleteItem(it);
    }
  }
}

/** One-shot: create Network Unblock → scrub personal → Demand narrative */
function fixUnblockPortfolioAll() {
  var out = [
    createNetworkUnblockForm(),
    scrubPersonalUnblockRoi(),
    appendDemandWrongNarrative(),
  ];
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}
