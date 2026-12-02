/**
 * Strip Lena contact-permission from all Network Forms.
 * After Email, add newsletter opt-in.
 *
 * Run: upgradeAllNewsletter
 * Does NOT touch personal Twitter-unblock Form.
 */

var NEWSLETTER_TITLE_ = 'Would you like to join the newsletter?';
var NEWSLETTER_CHOICES_ = ['Yes', 'No', 'Maybe later'];

var CONTACT_PERM_KILL_TITLES_ = [
  'OK for Lena to contact you about what you shared on this form?',
  'OK for Lena to contact you?',
  'OK for someone in the community to contact you?',
  'Is it OK for Lena to contact you?',
  'Is it OK for someone else in the community to contact you?',
  'If contacting you, try which channel first?',
  'Contact permission',
];

var ALL_NETWORK_FORM_IDS_ = [
  // Core satellites
  '1SYMQnbldrJOd9bxAhwPL044eHUJVr6GA4k3UCnZzL38', // Reach
  '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU', // Demand
  '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso', // Talent
  '1nllu6OAlhqTAxAMty4KU5whSU0eAixTvaFQ8vnvVz4g', // Heartbeat
  '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww', // Projects
  '1LHthKtX7NeYsnGFIIn0F_OMWvB25qXHA2Oy3OJ3D8zs', // Balance sheet
  '1svgx1lCxQ_Mc4DZwv-rEVtq9trLbqfwjvmqQSXGkHAs', // Collaboration
  '1FvUunVzoJiRx1S3EfjKlW9lZPwJaEJI5hwwcYD2ZD4g', // Incentives
  '15czU1qAOgz6VlUDbyIxBAOLOc4oFvKAgMDdCwODdrwo', // Problems
  '1AKtqkR_xkYrYEBCwAkZ_Z6xTdt8aQafCPU3tlua5mpw', // Skills detail
  '1rRxanjh431FWunbiC1T9Ouuw-6ZlfvBQRekFg2g3gV4', // Pulse color
  '1QJ5t6cqk2Rfm2HGD53eYncI3zYVhd0lrb7Ee-f5Yrg0', // Open dump
  // Network Unblock (not personal Twitter-unblock)
  '10t9aRJJ60tIQaxmSnUgCysNXbTVRnjet0zfd2dhMl10',
  // Specialty
  '1s3r4Xhsq7kiSGMh3m5OfNj3GYxCk9T97zkNueMNEFI8', // Referral
  '1-2Y-pvFX_UA8SlFqmiMBXB0m3cdZrzMDEuohEvu-1tE', // Creators / Cam
  '1LhpADvn419RDq_pjcY4rKCsdaYh83GIkb9lqJXaBcYA', // Education
  '1X32Cjy3PJ21anEbl7LDl8OnTfwh5F8PxuVnPoW_Klug', // Content / Media
  '1m1SmjcF0lK7vKy0sHV4v_P3P79NCclJxR6gOWFhaW00', // Onboarding
  '1iEEstloaEE_C4bP_CfNL6nbRPPcEfTuuKbL3haWqSUQ', // NFTs / Art
  '1I0sCnc6WJvBcYCfuhUjNIzyOvpe45qkJ-9a6vzpkqxY', // Hardware
  '1FVPWbopOLbC-uMwL-VVXUK-pnyHqR5zTHOCYI7CkzTE', // DeFi / Yield
  '1nu1-Z5a318lVhYbdfiruHmwOLrtdEn52OFSRvR5j0T8', // Safety
  '1Kl1uJFcQYQM7go7Tp6RG_W0G8zfEerpYIQp03VlBBtQ', // Pulse Products
  '1XnRkUk9fbRJ81FqVkXKnYIHYTmr7a2eSzOrDEVROsMQ', // Pump.tires
  '1TZUcaNW4dtbKY-cOVOLxwpcFdzur2kHo1nKwTm7TOGM', // Data
];

function upgradeAllNewsletter() {
  var out = ALL_NETWORK_FORM_IDS_.map(upgradeOneNewsletter_);
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeOneNewsletter_(formId) {
  var form = FormApp.openById(formId);
  var title = form.getTitle();
  var deleted = stripContactPermissionItems_(form);
  var newsletter = ensureNewsletterAfterEmail_(form);
  return {
    formId: formId,
    title: title,
    deletedPerm: deleted,
    newsletter: newsletter,
    status: 'ok',
  };
}

function stripContactPermissionItems_(form) {
  var deleted = 0;
  var kill = form.getItems().filter(function (it) {
    return CONTACT_PERM_KILL_TITLES_.indexOf(it.getTitle()) !== -1;
  });
  kill
    .sort(function (a, b) {
      return b.getIndex() - a.getIndex();
    })
    .forEach(function (it) {
      form.deleteItem(it);
      deleted++;
    });
  return deleted;
}

function ensureNewsletterAfterEmail_(form) {
  var items = form.getItems();
  var emailIdx = -1;
  var newsIdx = -1;
  for (var i = 0; i < items.length; i++) {
    var t = items[i].getTitle() || '';
    if (t === 'Email' || t === 'Email *' || t.indexOf('Email') === 0) {
      if (emailIdx === -1) emailIdx = items[i].getIndex();
    }
    if (t === NEWSLETTER_TITLE_) newsIdx = items[i].getIndex();
  }

  if (newsIdx !== -1) {
    // Already present — move after Email if we found Email
    if (emailIdx !== -1 && newsIdx !== emailIdx + 1) {
      var newsItem = form.getItems()[newsIdx];
      var target = emailIdx + 1;
      if (newsIdx > target) {
        form.moveItem(newsItem, target);
      } else if (newsIdx < emailIdx) {
        form.moveItem(newsItem, emailIdx); // after move, email shifts; close enough
      }
    }
    return 'already';
  }

  var item = form
    .addMultipleChoiceItem()
    .setTitle(NEWSLETTER_TITLE_)
    .setChoiceValues(NEWSLETTER_CHOICES_)
    .setRequired(false);

  // Re-read indexes after append
  items = form.getItems();
  emailIdx = -1;
  newsIdx = -1;
  for (var j = 0; j < items.length; j++) {
    var tt = items[j].getTitle() || '';
    if ((tt === 'Email' || tt.indexOf('Email') === 0) && emailIdx === -1) {
      emailIdx = items[j].getIndex();
    }
    if (tt === NEWSLETTER_TITLE_) newsIdx = items[j].getIndex();
  }
  if (emailIdx !== -1 && newsIdx !== -1 && newsIdx !== emailIdx + 1) {
    form.moveItem(form.getItems()[newsIdx], emailIdx + 1);
  }
  return 'added';
}
