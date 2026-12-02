/**
 * Demand mirrors (round 2):
 *   would pay for → refuse to pay (free/DIY)
 *   missing on Pulse → already good enough (leave alone)
 *
 * Run: upgradeDemandMirrors2
 * (ensureAfter_ may already exist from upgradeDemandMirrors — redefine safely)
 */

var DEMAND_ID_M2_ = '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU';

var MIRRORS2_ = [
  {
    after: 'What would you pay for if it existed?',
    title: 'What do you already get free / DIY that you’d refuse to pay for?',
    help: 'Sacred cows + real budget. Names + why it’s free for you.',
  },
  {
    after: "What's missing from PulseChain?",
    title: "What's already good enough on Pulse — leave it alone?",
    help: 'Stops “fix everything” wishlists.',
  },
];

function upgradeDemandMirrors2() {
  var form = FormApp.openById(DEMAND_ID_M2_);
  var added = [];
  MIRRORS2_.forEach(function (m) {
    added.push(ensureAfterM2_(form, m.after, m.title, m.help));
  });
  var out = { formId: DEMAND_ID_M2_, title: form.getTitle(), results: added };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function ensureAfterM2_(form, afterTitle, newTitle, help) {
  var items = form.getItems();
  var afterIdx = -1;
  var newIdx = -1;
  for (var i = 0; i < items.length; i++) {
    var t = items[i].getTitle() || '';
    if (t === afterTitle) afterIdx = items[i].getIndex();
    if (t === newTitle) newIdx = items[i].getIndex();
  }
  if (newIdx !== -1) {
    if (afterIdx !== -1 && newIdx !== afterIdx + 1) {
      form.moveItem(form.getItems()[newIdx], afterIdx + 1);
      return { title: newTitle, status: 'moved' };
    }
    return { title: newTitle, status: 'already' };
  }
  if (afterIdx === -1) {
    return { title: newTitle, status: 'anchor_missing', after: afterTitle };
  }
  var item = form.addParagraphTextItem().setTitle(newTitle);
  if (help) item.setHelpText(help);
  items = form.getItems();
  afterIdx = -1;
  newIdx = -1;
  for (var j = 0; j < items.length; j++) {
    var tt = items[j].getTitle() || '';
    if (tt === afterTitle) afterIdx = items[j].getIndex();
    if (tt === newTitle) newIdx = items[j].getIndex();
  }
  if (afterIdx !== -1 && newIdx !== -1 && newIdx !== afterIdx + 1) {
    form.moveItem(form.getItems()[newIdx], afterIdx + 1);
  }
  return { title: newTitle, status: 'added' };
}
