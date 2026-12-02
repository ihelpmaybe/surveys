/**
 * Upgrade specialty Forms: full Reach contact block at the TOP of each form.
 * People usually fill one form — thin stub is not enough.
 *
 * Run: upgradeAllSpecialtyContact
 * Uses specialty form IDs from createAllSpecialtyForms (2026-11-26).
 */

var SPECIALTY_FORM_IDS_ = [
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

function upgradeAllSpecialtyContact() {
  const out = SPECIALTY_FORM_IDS_.map(upgradeOneSpecialtyContact_);
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function upgradeOneSpecialtyContact_(formId) {
  const form = FormApp.openById(formId);
  const title = form.getTitle();

  // Already upgraded?
  const titles = form.getItems().map((it) => it.getTitle());
  if (titles.indexOf('X / Twitter handle') !== -1) {
    return { formId: formId, title: title, status: 'already_has_full_contact' };
  }

  // Remove thin stub at top if present (Best way + Lena + community).
  let stripped = 0;
  const items = form.getItems();
  const bestIdx = items.findIndex(
    (it) => it.getTitle() === 'Best way to reach you (X / TG / Discord / email)'
  );
  if (bestIdx !== -1) {
    const kill = [];
    if (
      bestIdx > 0 &&
      items[bestIdx - 1].getTitle() === 'Reach (join key)'
    ) {
      kill.push(items[bestIdx - 1]);
    }
    kill.push(items[bestIdx]);
    // Lena + community usually immediately after Best way
    for (let j = bestIdx + 1; j < Math.min(bestIdx + 3, items.length); j++) {
      const t = items[j].getTitle();
      if (
        t === 'OK for Lena to contact you?' ||
        t === 'OK for someone in the community to contact you?'
      ) {
        kill.push(items[j]);
      }
    }
    // Delete highest index first
    kill
      .sort((a, b) => b.getIndex() - a.getIndex())
      .forEach((it) => {
        form.deleteItem(it);
        stripped++;
      });
  }

  // Insert full contact at top: add at end, then moveItem to front.
  const created = [];
  created.push(
    form
      .addSectionHeaderItem()
      .setTitle('Reach (join key)')
      .setHelpText(
        'Optional. Same handles across forms help join packets.'
      )
  );
  created.push(form.addTextItem().setTitle('X / Twitter handle').setRequired(false));
  created.push(form.addTextItem().setTitle('Telegram handle').setRequired(false));
  created.push(form.addTextItem().setTitle('Discord username').setRequired(false));
  created.push(form.addTextItem().setTitle('Email').setRequired(false));
  created.push(
    form
      .addTextItem()
      .setTitle('Other contact')
      .setHelpText('website, Signal, LinkedIn…')
      .setRequired(false)
  );
  created.push(
    form
      .addMultipleChoiceItem()
      .setTitle('OK for Lena to contact you?')
      .setChoiceValues(['Yes — contact me', 'No — do not contact me'])
      .setRequired(false)
  );
  created.push(
    form
      .addMultipleChoiceItem()
      .setTitle('OK for someone in the community to contact you?')
      .setChoiceValues(['Yes', 'No'])
      .setRequired(false)
  );
  created.push(
    form
      .addMultipleChoiceItem()
      .setTitle('If contacting you, try which channel first?')
      .setChoiceValues([
        'X / Twitter',
        'Telegram',
        'Discord',
        'Email',
        'Other',
        "Don't contact me",
      ])
      .setRequired(false)
  );

  // Move newly added items (currently at end) to index 0..n-1
  // After adds, their indexes are at the end. Move from first created upward.
  for (let i = 0; i < created.length; i++) {
    const item = created[i];
    form.moveItem(item.getIndex(), i);
  }

  return {
    formId: formId,
    title: title,
    status: 'upgraded',
    contactItems: created.length,
    strippedStub: stripped,
  };
}
