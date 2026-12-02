/**
 * Harvest micro-asks (gap brief B):
 * 1) Join confirm — all Network spines (after newsletter / Email)
 * 2) Intro readiness — Talent + Unblock only
 * 3) Education hat — Education only
 *
 * Run: upgradeAllHarvestMicroasks
 * Idempotent — skips if title already present.
 */

var JOIN_CONFIRM_TITLE_ =
  'Filled another Network form before? Use the same Email or X so we can join your answers.';
var JOIN_CONFIRM_CHOICES_ = [
  'Yes — same Email/X as before',
  'First Network form',
  'Not sure'
];

var INTRO_READY_TITLE_ = 'Ready for intros this week?';
var INTRO_READY_CHOICES_ = ['Yes', 'Soft', 'Not now'];

var EDU_HAT_TITLE_ = "I'm mainly here to…";
var EDU_HAT_CHOICES_ = ['Taking a class', 'Teaching / TA', 'Both'];

var SPINE_ALL_ = [
  { id: 'demand', formId: '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU' },
  { id: 'talent', formId: '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso' },
  { id: 'unblock', formId: '10t9aRJJ60tIQaxmSnUgCysNXbTVRnjet0zfd2dhMl10' },
  { id: 'projects', formId: '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww' },
  { id: 'content_media', formId: '1X32Cjy3PJ21anEbl7LDl8OnTfwh5F8PxuVnPoW_Klug' },
  { id: 'education', formId: '1LhpADvn419RDq_pjcY4rKCsdaYh83GIkb9lqJXaBcYA' },
  { id: 'onboarding_rails', formId: '1m1SmjcF0lK7vKy0sHV4v_P3P79NCclJxR6gOWFhaW00' },
  { id: 'safety_scams', formId: '1nu1-Z5a318lVhYbdfiruHmwOLrtdEn52OFSRvR5j0T8' },
  { id: 'defi_yield', formId: '1FVPWbopOLbC-uMwL-VVXUK-pnyHqR5zTHOCYI7CkzTE' },
  { id: 'pump_tires', formId: '1XnRkUk9fbRJ81FqVkXKnYIHYTmr7a2eSzOrDEVROsMQ' },
  { id: 'nfts_art', formId: '1iEEstloaEE_C4bP_CfNL6nbRPPcEfTuuKbL3haWqSUQ' },
  { id: 'pulse_products', formId: '1Kl1uJFcQYQM7go7Tp6RG_W0G8zfEerpYIQp03VlBBtQ' }
];

function upgradeAllHarvestMicroasks() {
  var out = SPINE_ALL_.map(function (row) {
    return upgradeOneHarvestMicroasks_(row);
  });
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeOneHarvestMicroasks_(row) {
  var form = FormApp.openById(row.formId);
  var result = {
    id: row.id,
    formId: row.formId,
    title: form.getTitle(),
    joinConfirm: ensureMcAfterContactStub_(form, JOIN_CONFIRM_TITLE_, JOIN_CONFIRM_CHOICES_),
    introReady: null,
    educationHat: null
  };
  if (row.id === 'talent' || row.id === 'unblock') {
    result.introReady = ensureMcNearEndOrAfterOffer_(form, INTRO_READY_TITLE_, INTRO_READY_CHOICES_);
  }
  if (row.id === 'education') {
    result.educationHat = ensureMcNearTopOfMust_(form, EDU_HAT_TITLE_, EDU_HAT_CHOICES_);
  }
  result.status = 'ok';
  return result;
}

function hasTitle_(form, title) {
  return form.getItems().some(function (it) {
    return it.getTitle() === title;
  });
}

function findItemIndexByTitle_(form, title) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    if (items[i].getTitle() === title) return i;
  }
  // fuzzy email / newsletter
  for (var j = 0; j < items.length; j++) {
    var t = items[j].getTitle() || '';
    if (title.indexOf('newsletter') !== -1 && t.indexOf('newsletter') !== -1) return j;
    if (title === 'Email' && (t === 'Email' || t.indexOf('Email') === 0)) return j;
  }
  return -1;
}

function ensureMcAfterContactStub_(form, title, choices) {
  if (hasTitle_(form, title)) return { status: 'exists' };
  var item = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(false);
  var anchor =
    findItemIndexByTitle_(form, 'Would you like to join the newsletter?') !== -1
      ? findItemIndexByTitle_(form, 'Would you like to join the newsletter?')
      : findItemIndexByTitle_(form, 'Email');
  if (anchor >= 0) {
    form.moveItem(item.getIndex(), Math.min(anchor + 1, form.getItems().length - 1));
  }
  return { status: 'added', after: anchor };
}

function ensureMcNearEndOrAfterOffer_(form, title, choices) {
  if (hasTitle_(form, title)) return { status: 'exists' };
  var item = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(false);
  var offerIdx = -1;
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    var t = (items[i].getTitle() || '').toLowerCase();
    if (t.indexOf('offer') !== -1 || t.indexOf('hours/week') !== -1 || t.indexOf('blocked on') !== -1) {
      offerIdx = i;
    }
  }
  if (offerIdx >= 0) {
    form.moveItem(item.getIndex(), Math.min(offerIdx + 1, form.getItems().length - 1));
  }
  return { status: 'added', near: offerIdx };
}

function ensureMcNearTopOfMust_(form, title, choices) {
  if (hasTitle_(form, title)) return { status: 'exists' };
  var item = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(false);
  // After contact stub: prefer after join-confirm or newsletter
  var anchor = findItemIndexByTitle_(form, JOIN_CONFIRM_TITLE_);
  if (anchor < 0) anchor = findItemIndexByTitle_(form, 'Would you like to join the newsletter?');
  if (anchor < 0) anchor = findItemIndexByTitle_(form, 'Email');
  if (anchor >= 0) {
    form.moveItem(item.getIndex(), Math.min(anchor + 1, form.getItems().length - 1));
  }
  return { status: 'added', after: anchor };
}
