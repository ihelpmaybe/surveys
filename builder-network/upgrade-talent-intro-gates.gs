/**
 * Talent — intro filters: ready · who-not · inverse · soft-park bandwidth.
 * Unrepetitive vs Demand leave-alone / Projects intro-role / Unblock stuck.
 *
 * Run: upgradeTalentIntroGates
 */
var TALENT_ID_ = '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso';

var TALENT_KILL_ = [
  'OK for Lena to contact you about what you shared on this form?',
  'OK for Lena to contact you?',
  'Contact permission'
];

function upgradeTalentIntroGates() {
  var form = FormApp.openById(TALENT_ID_);
  var results = [];

  results.push({ kill: killTitlesTal_(form, TALENT_KILL_) });

  try {
    form.setDescription(
      'Proof and offer — who is real to intro.\n' +
        'No seed phrases or exact balances. Optional handles join answers across forms.'
    );
    results.push({ description: 'set' });
  } catch (e) {
    results.push({ description: String(e) });
  }

  var after =
    'Deal shapes you will take (cash · equity · rev share · tokens · volunteer · intro-only)';
  if (indexOfTitleTal_(form, after) === -1) {
    after = 'Hours/week for paid or equity collab in next 30 days';
  }
  if (indexOfTitleTal_(form, after) === -1) {
    after = 'What can you offer others in this network right now?';
  }
  if (indexOfTitleTal_(form, after) === -1) {
    after = 'What can you offer in the next 30 days?';
  }

  results.push(
    ensureHeaderAfterTal_(
      form,
      after,
      'Intro filters',
      'Park beats a bad intro. Filters > résumé dump.'
    )
  );

  results.push(
    ensureMultipleChoiceAfterTal_(
      form,
      'Intro filters',
      'Ready for intros this week?',
      ['Yes', 'Soft', 'Not now']
    )
  );
  results.push(
    ensureParagraphAfterTal_(
      form,
      'Ready for intros this week?',
      'Who should we *not* intro you to right now? (role / situation — not a name)',
      'e.g. unpaid idea people · equity-only · “quick calls” with no brief.'
    )
  );
  results.push(
    ensureParagraphAfterTal_(
      form,
      'Who should we *not* intro you to right now? (role / situation — not a name)',
      'Intros that waste your time — stop offering these',
      'Inverse — kill list for matchmakers.'
    )
  );
  results.push(
    ensureMultipleChoiceAfterTal_(
      form,
      'Intros that waste your time — stop offering these',
      'Bandwidth for new collabs this month?',
      [
        'Full plate — park me',
        '1–2 intros max',
        'Open',
        'Only after they show proof/pay first'
      ]
    )
  );

  var out = { formId: TALENT_ID_, title: form.getTitle(), results: results };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function killTitlesTal_(form, titles) {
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

function indexOfTitleTal_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemTal_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterTal_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleTal_(form, afterTitle);
  var newIdx = indexOfTitleTal_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterTal_(form, afterTitle, title) {
  var afterIdx = indexOfTitleTal_(form, afterTitle);
  var idx = indexOfTitleTal_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterTal_(form, afterTitle, newTitle, help) {
  if (findItemTal_(form, newTitle)) return ensureOrderAfterTal_(form, afterTitle, newTitle);
  if (indexOfTitleTal_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterTal_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterTal_(form, afterTitle, newTitle, help) {
  if (findItemTal_(form, newTitle)) return ensureOrderAfterTal_(form, afterTitle, newTitle);
  if (indexOfTitleTal_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterTal_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterTal_(form, afterTitle, newTitle, choices) {
  if (findItemTal_(form, newTitle)) return ensureOrderAfterTal_(form, afterTitle, newTitle);
  if (indexOfTitleTal_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterTal_(form, afterTitle, newTitle, 'added');
}
