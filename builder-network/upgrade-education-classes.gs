/**
 * Education — class outcome spine. Strip Content fold dupes.
 * Run: upgradeEducationClasses
 */

var EDU_ID_ = '1LhpADvn419RDq_pjcY4rKCsdaYh83GIkb9lqJXaBcYA';

var CONTENT_FOLD_KILL_ = [
  'Content wants (merged from Content/Media)',
  'What kind of video content do you want to see?',
  'Length you actually finish',
  'Topics you’re tired of',
  'Topics you\'re tired of',
  'One myth about Pulse/HEX you want a video to kill or prove',
];

var CLASS_GAPS_ = [
  'HEX stake end-to-end (incl. penalties)',
  'Read your own stake / PCA',
  'PulseX / LP without getting rekt',
  'Scam / approve hygiene',
  'Teach a normal',
  'Run a mini-cohort yourself',
  'Tax-record habits (high level — no advice claim)',
];

function upgradeEducationClasses() {
  var form = FormApp.openById(EDU_ID_);
  var results = [];

  results.push({ killContentFold: killTitles_(form, CONTENT_FOLD_KILL_) });

  // Soften required on topic dump (optional is fine)
  results.push(setRequiredByTitleEdu_(form, 'Interested in a class on anything Pulse / crypto? What topic?', false));
  results.push(setRequiredByTitleEdu_(form, 'Capable of teaching something to this community?', false));

  var anchor = 'Prefer teacher who is';
  if (indexOfTitleEdu_(form, anchor) === -1) {
    anchor = 'Certificate / badge / stake-as-homework';
  }

  results.push(
    ensureHeaderAfterEdu_(form, anchor, 'Class outcomes', 'What should a class change — not a topic wishlist.')
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'Class outcomes',
      'If you could take ONE class this month that changes how you use Pulse/HEX, what is it?',
      'Skill outcome, not a topic list.'
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'If you could take ONE class this month that changes how you use Pulse/HEX, what is it?',
      'After that class, what should you be able to do that you can’t do now?',
      ''
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'After that class, what should you be able to do that you can’t do now?',
      'What can you already do well enough — don’t run a class on this',
      'Leave-alone list.'
    )
  );
  results.push(
    ensureCheckboxAfterEdu_(
      form,
      'What can you already do well enough — don’t run a class on this',
      'Class gaps right now (check all)',
      CLASS_GAPS_,
      true
    )
  );

  results.push(
    ensureHeaderAfterEdu_(
      form,
      'Class gaps right now (check all)',
      'Show-up & money',
      'Revealed preference for classes.'
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'Show-up & money',
      'Last class/cohort you finished — what made you stay?',
      ''
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'Last class/cohort you finished — what made you stay?',
      'Last class you ghosted or refunded — why?',
      ''
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'Last class you ghosted or refunded — why?',
      'Ever paid specifically for Pulse/HEX education? What happened after?',
      ''
    )
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Ever paid specifically for Pulse/HEX education? What happened after?',
      'Free Discord “class” vs paid cohort — which do you actually show up for?',
      ['Free Discord / chat “class”', 'Paid cohort', 'Neither — I don’t show up', 'Both equally']
    )
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Free Discord “class” vs paid cohort — which do you actually show up for?',
      'For that ONE class: prepay, waitlist, or only after reviews?',
      ['Prepay', 'Waitlist', 'Only after reviews', 'Not interested']
    )
  );

  results.push(
    ensureHeaderAfterEdu_(
      form,
      'For that ONE class: prepay, waitlist, or only after reviews?',
      'Class product shape',
      ''
    )
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Class product shape',
      'Cohort size you’ll tolerate',
      ['1:1', '<10', '10–30', 'Big webinar']
    )
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Cohort size you’ll tolerate',
      'Homework you’ll actually do',
      ['None', 'Quiz', 'Wallet lab', 'Stake-as-homework', 'Ship a small thing']
    )
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Homework you’ll actually do',
      'Time you’ll give',
      ['One evening', 'Weekend', 'Multi-week', 'Async only']
    )
  );

  results.push(
    ensureHeaderAfterEdu_(form, 'Time you’ll give', 'Teachers', 'Supply-side — not Talent proof.')
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Teachers',
      'Co-teach / TA if we filled the room?',
      ['Yes', 'Maybe', 'No']
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'Co-teach / TA if we filled the room?',
      'What proof must a teacher show before you’d pay?',
      'Stakes talk · shipped tool · normie wins — not a résumé dump.'
    )
  );
  results.push(
    ensureParagraphAfterEdu_(
      form,
      'What proof must a teacher show before you’d pay?',
      'Red flag that makes you leave a crypto class',
      ''
    )
  );

  results.push(
    ensureHeaderAfterEdu_(form, 'Red flag that makes you leave a crypto class', 'Who it’s for', '')
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'Who it’s for',
      'This class is for',
      ['Brand new', 'Heard of HEX', 'Already staked', 'Builders only']
    )
  );
  results.push(
    ensureMultipleChoiceAfterEdu_(
      form,
      'This class is for',
      'Would you bring a normie (friend/spouse) if it was “for normals”?',
      ['Yes', 'Maybe', 'No']
    )
  );

  var out = { formId: EDU_ID_, title: form.getTitle(), results: results };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function killTitles_(form, titles) {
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

function indexOfTitleEdu_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemEdu_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterEdu_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleEdu_(form, afterTitle);
  var newIdx = indexOfTitleEdu_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterEdu_(form, afterTitle, title) {
  var afterIdx = indexOfTitleEdu_(form, afterTitle);
  var idx = indexOfTitleEdu_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterEdu_(form, afterTitle, newTitle, help) {
  if (findItemEdu_(form, newTitle)) return ensureOrderAfterEdu_(form, afterTitle, newTitle);
  if (indexOfTitleEdu_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterEdu_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterEdu_(form, afterTitle, newTitle, help) {
  if (findItemEdu_(form, newTitle)) return ensureOrderAfterEdu_(form, afterTitle, newTitle);
  if (indexOfTitleEdu_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterEdu_(form, afterTitle, newTitle, 'added');
}

function ensureCheckboxAfterEdu_(form, afterTitle, newTitle, choices, showOther) {
  if (findItemEdu_(form, newTitle)) return ensureOrderAfterEdu_(form, afterTitle, newTitle);
  if (indexOfTitleEdu_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addCheckboxItem().setTitle(newTitle).setChoiceValues(choices);
  if (showOther) item.showOtherOption(true);
  return moveNewToAfterEdu_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterEdu_(form, afterTitle, newTitle, choices) {
  if (findItemEdu_(form, newTitle)) return ensureOrderAfterEdu_(form, afterTitle, newTitle);
  if (indexOfTitleEdu_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterEdu_(form, afterTitle, newTitle, 'added');
}

function setRequiredByTitleEdu_(form, title, required) {
  var item = findItemEdu_(form, title);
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
