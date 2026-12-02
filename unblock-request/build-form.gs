/**
 * PulseChain Network — Unblock Request
 * Creates a NEW Form (does not touch the main Network intake).
 *
 * Run: createUnblockRequestForm
 * Logger prints published + edit URLs.
 */
function createUnblockRequestForm() {
  const form = FormApp.create('PulseChain Network — Unblock Request');
  form.setTitle('PulseChain Network — Unblock Request');
  form.setDescription(
    'Stuck on something real? Say what would move you.\n\n' +
      'Short on purpose. Blank contact = anonymous (harder to help).\n' +
      'No seed phrases, private keys, or exact balances.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setPublishingSummary(false);
  form.setProgressBar(false);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage(
    'Unblock request received. If you left contact + permission, Lena or the network may follow up.'
  );
  try {
    form.setRequireLogin(false);
  } catch (e) {}

  const short = (t, h) => form.addTextItem().setTitle(t).setHelpText(h || '').setRequired(false);
  const long = (t, h, req) =>
    form.addParagraphTextItem().setTitle(t).setHelpText(h || '').setRequired(!!req);
  const mc = (t, c, req) =>
    form
      .addMultipleChoiceItem()
      .setTitle(t)
      .setChoiceValues(c)
      .setRequired(!!req)
      .showOtherOption(false);
  const cb = (t, c) =>
    form
      .addCheckboxItem()
      .setTitle(t)
      .setChoiceValues(c)
      .setRequired(false)
      .showOtherOption(true);

  form.addSectionHeaderItem().setTitle('Reach (optional)').setHelpText('');

  short('X / Twitter handle', '');
  short('Telegram handle', '');
  short('Discord username', '');
  short('Email', '');
  mc(
    'If contacting you, try which channel first?',
    ['X / Twitter', 'Telegram', 'Discord', 'Email', 'Other', "Don't contact me"],
    false
  );
  mc('Is it OK for Lena to contact you?', ['Yes — contact me', 'No — do not contact me'], false);
  mc('Is it OK for someone else in the community to contact you?', ['Yes', 'No'], false);

  form.addSectionHeaderItem().setTitle('The block').setHelpText('');

  long('What are you blocked on?', 'One concrete stuck point beats a life story.', true);
  cb('Blocker type (check all that fit)', [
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
  ]);
  long('What have you already tried?', '', false);
  long('What does “unblocked” look like?', 'One clear outcome we could verify.', true);
  mc(
    'Urgency',
    ['Today / ASAP', 'This week', 'This month', 'No rush — whenever'],
    true
  );
  short('Related project name or link (optional)', '');
  long('Who or what kind of person could unblock this?', '', false);
  long('Anything else?', '', false);

  Logger.log('Published: ' + form.getPublishedUrl());
  Logger.log('Edit: ' + form.getEditUrl());
  Logger.log('Form ID: ' + form.getId());
  return form.getPublishedUrl();
}
