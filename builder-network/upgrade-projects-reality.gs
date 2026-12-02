/**
 * Projects — reality hammer + proof link + ONE unblock.
 * Triage: customer / partner / corpse / idea theater.
 *
 * Run: upgradeProjectsReality
 */

var PROJECTS_ID_ = '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww';

function upgradeProjectsReality() {
  var form = FormApp.openById(PROJECTS_ID_);
  var results = [];

  // Proof after Stage
  results.push(
    ensureParagraphAfterProj_(
      form,
      'Stage',
      'Live link / demo / repo',
      'Required if Live or beta. Proof beats adjectives.'
    )
  );

  // ONE unblock after missing resources
  var missAnchor = 'Missing resources / people / capabilities';
  results.push(
    ensureParagraphAfterProj_(
      form,
      missAnchor,
      'ONE unblock for the next 30 days',
      'Hire · capability · decision — the single thing that moves it.'
    )
  );

  // Reality hammer after capital conditions (end of reality filter)
  var hammerAfter = 'Under what conditions would this project take outside capital?';
  if (indexOfTitleProj_(form, hammerAfter) === -1) {
    hammerAfter = 'If you vanished for 90 days, does this project keep moving? Who runs it?';
  }

  results.push(
    ensureHeaderAfterProj_(
      form,
      hammerAfter,
      'Reality hammer (triage)',
      'Customer · partner · corpse · idea theater. Revealed > pitch.'
    )
  );
  results.push(
    ensureMultipleChoiceAfterProj_(
      form,
      'Reality hammer (triage)',
      'Last time a real user used this',
      ['This week', 'This month', '>90 days ago', 'Never', 'N/A — no project']
    )
  );
  results.push(
    ensureMultipleChoiceAfterProj_(
      form,
      'Last time a real user used this',
      'Last time someone paid or firmly committed',
      ['Never', 'Tip / small', 'Paid', 'Prefer not', 'N/A']
    )
  );
  results.push(
    ensureParagraphAfterProj_(
      form,
      'Last time someone paid or firmly committed',
      'What almost killed this project in the last 90 days?',
      ''
    )
  );
  results.push(
    ensureParagraphAfterProj_(
      form,
      'What almost killed this project in the last 90 days?',
      'What you refuse to build / won’t do on this',
      'Inverse roadmap.'
    )
  );
  results.push(
    ensureParagraphAfterProj_(
      form,
      'What you refuse to build / won’t do on this',
      'Approaches already tried that failed',
      ''
    )
  );
  results.push(
    ensureParagraphAfterProj_(
      form,
      'Approaches already tried that failed',
      'If we intro ONE person, what role? (not a name)',
      ''
    )
  );
  results.push(
    ensureCheckboxAfterProj_(
      form,
      'If we intro ONE person, what role? (not a name)',
      'What you want from this form',
      ['Intros', 'Users', 'Capital intros', 'Feedback only', 'Listing only'],
      false
    )
  );
  results.push(
    ensureCheckboxAfterProj_(
      form,
      'What you want from this form',
      'Deal shape for that help',
      ['Cash', 'Equity', 'Revenue share', 'Volunteer', 'Intro-only'],
      true
    )
  );
  results.push(
    ensureParagraphAfterProj_(
      form,
      'Deal shape for that help',
      'Kill criteria — when do you shut this down?',
      ''
    )
  );

  // Soften help on soft fields if present
  results.push(setHelpIfPresent_(form, 'Target customers', 'Only if you’ve talked to real people in that segment.'));
  results.push(setHelpIfPresent_(form, 'Commercial objectives', 'One line OK — fog gets ignored.'));
  results.push(setHelpIfPresent_(form, 'Next milestones', 'One line OK.'));

  var out = { formId: PROJECTS_ID_, title: form.getTitle(), results: results };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function indexOfTitleProj_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i].getIndex();
  }
  return -1;
}

function findItemProj_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if ((items[i].getTitle() || '') === title) return items[i];
  }
  return null;
}

function moveNewToAfterProj_(form, afterTitle, newTitle, status) {
  var afterIdx = indexOfTitleProj_(form, afterTitle);
  var newIdx = indexOfTitleProj_(form, newTitle);
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
    return { title: newTitle, status: status || 'moved' };
  }
  return { title: newTitle, status: status || 'already' };
}

function ensureOrderAfterProj_(form, afterTitle, title) {
  var afterIdx = indexOfTitleProj_(form, afterTitle);
  var idx = indexOfTitleProj_(form, title);
  if (idx === -1) return { title: title, status: 'missing' };
  if (afterIdx === -1) return { title: title, status: 'anchor_missing', after: afterTitle };
  if (idx === afterIdx + 1) return { title: title, status: 'already' };
  form.moveItem(form.getItems()[idx], afterIdx + 1);
  return { title: title, status: 'moved' };
}

function ensureHeaderAfterProj_(form, afterTitle, newTitle, help) {
  if (findItemProj_(form, newTitle)) return ensureOrderAfterProj_(form, afterTitle, newTitle);
  if (indexOfTitleProj_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addSectionHeaderItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterProj_(form, afterTitle, newTitle, 'added');
}

function ensureParagraphAfterProj_(form, afterTitle, newTitle, help) {
  if (findItemProj_(form, newTitle)) return ensureOrderAfterProj_(form, afterTitle, newTitle);
  if (indexOfTitleProj_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  return moveNewToAfterProj_(form, afterTitle, newTitle, 'added');
}

function ensureMultipleChoiceAfterProj_(form, afterTitle, newTitle, choices) {
  if (findItemProj_(form, newTitle)) return ensureOrderAfterProj_(form, afterTitle, newTitle);
  if (indexOfTitleProj_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  form.addMultipleChoiceItem().setTitle(newTitle).setChoiceValues(choices);
  return moveNewToAfterProj_(form, afterTitle, newTitle, 'added');
}

function ensureCheckboxAfterProj_(form, afterTitle, newTitle, choices, showOther) {
  if (findItemProj_(form, newTitle)) return ensureOrderAfterProj_(form, afterTitle, newTitle);
  if (indexOfTitleProj_(form, afterTitle) === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addCheckboxItem().setTitle(newTitle).setChoiceValues(choices);
  if (showOther) item.showOtherOption(true);
  return moveNewToAfterProj_(form, afterTitle, newTitle, 'added');
}

function setHelpIfPresent_(form, title, help) {
  var item = findItemProj_(form, title);
  if (!item) return { title: title, status: 'missing_help_target' };
  var t = item.getType();
  try {
    if (t === FormApp.ItemType.PARAGRAPH_TEXT) item.asParagraphTextItem().setHelpText(help);
    else if (t === FormApp.ItemType.TEXT) item.asTextItem().setHelpText(help);
    else if (t === FormApp.ItemType.SECTION_HEADER) item.asSectionHeaderItem().setHelpText(help);
    else return { title: title, status: 'wrong_type' };
    return { title: title, status: 'help_set' };
  } catch (e) {
    return { title: title, status: 'error', error: String(e) };
  }
}
