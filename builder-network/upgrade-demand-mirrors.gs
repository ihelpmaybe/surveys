/**
 * Demand mirror pairs:
 *   good at → bad at
 *   want to learn → can teach
 *   wish someone would build → what you've built
 *   would pay for → refuse to pay (free/DIY)
 *   missing on Pulse → already good enough (leave alone)
 *
 * Run: upgradeDemandMirrors
 */

var DEMAND_ID_ = '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU';

var MIRRORS_ = [
  {
    after: 'What are you good at?',
    title: 'What are you bad at?',
    help: '',
  },
  {
    after: 'What do you want to learn?',
    title: 'What can you teach?',
    help: '',
  },
  {
    after: 'What do you wish someone would build?',
    title: 'What have you built — anything worth sharing?',
    help: 'Shipped products, tools, content, communities — whatever you’d claim.',
  },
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

function upgradeDemandMirrors() {
  var form = FormApp.openById(DEMAND_ID_);
  var added = [];
  MIRRORS_.forEach(function (m) {
    added.push(ensureAfter_(form, m.after, m.title, m.help));
  });
  var out = { formId: DEMAND_ID_, title: form.getTitle(), results: added };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function ensureAfter_(form, afterTitle, newTitle, help) {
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
  // Re-find and move after anchor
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
