/**
 * Kill "Other slices:" URL walls. Rewrite Featured intros.
 * Run: cleanAllFormDescriptions
 */

var HUB_ = 'https://ihelpmaybe.github.io/questionnaires/';

var FEATURED_DESCRIPTIONS_ = {
  '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU': {
    title: 'PulseChain Network — Demand',
    description:
      'What should get built on Pulse — and how serious are you?\n\n' +
      'No seed phrases, private keys, or exact balances.\n\n' +
      'Other doors: ' +
      HUB_,
  },
  '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso': {
    title: 'PulseChain Network — Talent',
    description:
      'What can you ship — with proof.\n\n' +
      'No seed phrases, private keys, or exact balances.\n\n' +
      'Other doors: ' +
      HUB_,
  },
  '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww': {
    title: 'PulseChain Network — Projects',
    description:
      'List a project as an entity — what’s real, what’s missing.\n\n' +
      'No seed phrases, private keys, or exact balances.\n\n' +
      'Other doors: ' +
      HUB_,
  },
  '10t9aRJJ60tIQaxmSnUgCysNXbTVRnjet0zfd2dhMl10': {
    title: 'PulseChain Network — Unblock',
    description:
      'Stuck on something real? One concrete block beats a life story.\n\n' +
      'No seed phrases, private keys, or exact balances.\n\n' +
      'Other doors: ' +
      HUB_,
  },
};

var STRIP_ONLY_IDS_ = [
  '1SYMQnbldrJOd9bxAhwPL044eHUJVr6GA4k3UCnZzL38', // Reach
  '1nllu6OAlhqTAxAMty4KU5whSU0eAixTvaFQ8vnvVz4g', // Heartbeat
  '1LHthKtX7NeYsnGFIIn0F_OMWvB25qXHA2Oy3OJ3D8zs', // Balance sheet
  '1svgx1lCxQ_Mc4DZwv-rEVtq9trLbqfwjvmqQSXGkHAs', // Collaboration
  '1FvUunVzoJiRx1S3EfjKlW9lZPwJaEJI5hwwcYD2ZD4g', // Incentives
  '15czU1qAOgz6VlUDbyIxBAOLOc4oFvKAgMDdCwODdrwo', // Problems
  '1AKtqkR_xkYrYEBCwAkZ_Z6xTdt8aQafCPU3tlua5mpw', // Skills detail
  '1rRxanjh431FWunbiC1T9Ouuw-6ZlfvBQRekFg2g3gV4', // Pulse color
  '1QJ5t6cqk2Rfm2HGD53eYncI3zYVhd0lrb7Ee-f5Yrg0', // Open dump
];

function cleanAllFormDescriptions() {
  var out = [];
  Object.keys(FEATURED_DESCRIPTIONS_).forEach(function (id) {
    out.push(rewriteOne_(id, FEATURED_DESCRIPTIONS_[id]));
  });
  STRIP_ONLY_IDS_.forEach(function (id) {
    out.push(stripOtherSlices_(id));
  });
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}

function rewriteOne_(formId, spec) {
  var form = FormApp.openById(formId);
  form.setTitle(spec.title);
  form.setDescription(spec.description);
  return { formId: formId, status: 'rewritten', title: spec.title };
}

function stripOtherSlices_(formId) {
  var form = FormApp.openById(formId);
  var desc = form.getDescription() || '';
  var idx = desc.indexOf('\n\nOther slices:');
  if (idx === -1) idx = desc.indexOf('Other slices:');
  if (idx === -1) {
    return { formId: formId, status: 'no_wall', title: form.getTitle() };
  }
  var cleaned = desc.substring(0, idx).replace(/\s+$/, '');
  cleaned += '\n\nOther doors: ' + HUB_;
  form.setDescription(cleaned);
  return { formId: formId, status: 'stripped', title: form.getTitle() };
}
