/**
 * Strip "Leave a contact handle if you want a follow-up" (and cousins)
 * from every Network Form description. Soften Reach join-key help.
 * No contact-permission asks. Newsletter stays.
 *
 * Run: scrubNoFollowUpAsk
 */

var REACH_HELP_NEW_ =
  'Optional. Same handles across forms help join packets.';

var REACH_HELP_OLD_SNIPS_ = [
  'leave a way to reach you',
  'Leave a contact handle if you want a follow-up',
  'if you want a follow-up',
];

var ALL_NETWORK_FORM_IDS_SCRUB_ = [
  '1SYMQnbldrJOd9bxAhwPL044eHUJVr6GA4k3UCnZzL38',
  '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU',
  '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso',
  '1nllu6OAlhqTAxAMty4KU5whSU0eAixTvaFQ8vnvVz4g',
  '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww',
  '1LHthKtX7NeYsnGFIIn0F_OMWvB25qXHA2Oy3OJ3D8zs',
  '1svgx1lCxQ_Mc4DZwv-rEVtq9trLbqfwjvmqQSXGkHAs',
  '1FvUunVzoJiRx1S3EfjKlW9lZPwJaEJI5hwwcYD2ZD4g',
  '15czU1qAOgz6VlUDbyIxBAOLOc4oFvKAgMDdCwODdrwo',
  '1AKtqkR_xkYrYEBCwAkZ_Z6xTdt8aQafCPU3tlua5mpw',
  '1rRxanjh431FWunbiC1T9Ouuw-6ZlfvBQRekFg2g3gV4',
  '1QJ5t6cqk2Rfm2HGD53eYncI3zYVhd0lrb7Ee-f5Yrg0',
  '10t9aRJJ60tIQaxmSnUgCysNXbTVRnjet0zfd2dhMl10',
  '1s3r4Xhsq7kiSGMh3m5OfNj3GYxCk9T97zkNueMNEFI8',
  '1-2Y-pvFX_UA8SlFqmiMBXB0m3cdZrzMDEuohEvu-1tE',
  '1LhpADvn419RDq_pjcY4rKCsdaYh83GIkb9lqJXaBcYA',
  '1X32Cjy3PJ21anEbl7LDl8OnTfwh5F8PxuVnPoW_Klug',
  '1m1SmjcF0lK7vKy0sHV4v_P3P79NCclJxR6gOWFhaW00',
  '1iEEstloaEE_C4bP_CfNL6nbRPPcEfTuuKbL3haWqSUQ',
  '1I0sCnc6WJvBcYCfuhUjNIzyOvpe45qkJ-9a6vzpkqxY',
  '1FVPWbopOLbC-uMwL-VVXUK-pnyHqR5zTHOCYI7CkzTE',
  '1nu1-Z5a318lVhYbdfiruHmwOLrtdEn52OFSRvR5j0T8',
  '1Kl1uJFcQYQM7go7Tp6RG_W0G8zfEerpYIQp03VlBBtQ',
  '1XnRkUk9fbRJ81FqVkXKnYIHYTmr7a2eSzOrDEVROsMQ',
  '1TZUcaNW4dtbKY-cOVOLxwpcFdzur2kHo1nKwTm7TOGM',
];

function scrubNoFollowUpAsk() {
  var out = ALL_NETWORK_FORM_IDS_SCRUB_.map(scrubOneForm_);
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function scrubOneForm_(formId) {
  var form = FormApp.openById(formId);
  var before = form.getDescription() || '';
  var after = stripFollowUpLines_(before);
  var descChanged = after !== before;
  if (descChanged) form.setDescription(after);

  var reach = scrubReachHelp_(form);

  return {
    formId: formId,
    title: form.getTitle(),
    descChanged: descChanged,
    reachHelp: reach,
    descPreview: (after || '').slice(0, 160),
  };
}

function stripFollowUpLines_(desc) {
  if (!desc) return desc;
  var lines = desc.split(/\r?\n/);
  var kept = [];
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    var low = line.toLowerCase();
    if (low.indexOf('leave a contact handle') !== -1) continue;
    if (low.indexOf('if you want a follow-up') !== -1) continue;
    if (low.indexOf('want a follow-up') !== -1) continue;
    if (low.indexOf('leave contact + permission') !== -1) continue;
    kept.push(line);
  }
  // Collapse 3+ blank lines
  var out = kept.join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\s+|\s+$/g, '');
  return out;
}

function scrubReachHelp_(form) {
  var items = form.getItems();
  for (var i = 0; i < items.length; i++) {
    var t = items[i].getTitle() || '';
    if (t !== 'Reach (join key)' && t.indexOf('Reach') !== 0) continue;
    if (items[i].getType() !== FormApp.ItemType.SECTION_HEADER) continue;
    var h = items[i].asSectionHeaderItem();
    var help = h.getHelpText() || '';
    var dirty = false;
    for (var j = 0; j < REACH_HELP_OLD_SNIPS_.length; j++) {
      if (help.toLowerCase().indexOf(REACH_HELP_OLD_SNIPS_[j].toLowerCase()) !== -1) {
        dirty = true;
        break;
      }
    }
    if (!dirty && help.indexOf('Most people fill one form') !== -1) dirty = true;
    if (!dirty) return { status: 'clean', help: help.slice(0, 80) };
    h.setHelpText(REACH_HELP_NEW_);
    return { status: 'updated', help: REACH_HELP_NEW_ };
  }
  return { status: 'no_reach_header' };
}
