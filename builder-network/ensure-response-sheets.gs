/**
 * Link Tier A+B (+ Content) Forms to response Sheets.
 * Paste into Satellites Apps Script project. Run ensureResponseSheets_ once.
 * Then dumpSheetsRegistry_ → paste Logger JSON into sheets-registry.json.
 */
var HARVEST_FORMS_ = [
  { id: 'demand', short: 'Demand', formId: '1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU', tab: 'Demand' },
  { id: 'talent', short: 'Talent', formId: '1fEDBunZZokhh8drYY-fHLzgwEO0C5bY0sBBi4GPRbso', tab: 'Talent' },
  { id: 'unblock', short: 'Unblock', formId: '10t9aRJJ60tIQaxmSnUgCysNXbTVRnjet0zfd2dhMl10', tab: 'Unblock' },
  { id: 'projects', short: 'Projects', formId: '1ZSyR-OB5u7UCx-OtbfatcdiFaylxauMTDJRElHHYfww', tab: 'Projects' },
  { id: 'content_media', short: 'Content', formId: '1X32Cjy3PJ21anEbl7LDl8OnTfwh5F8PxuVnPoW_Klug', tab: 'Content' },
  { id: 'education', short: 'Education', formId: '1LhpADvn419RDq_pjcY4rKCsdaYh83GIkb9lqJXaBcYA', tab: 'Education' },
  { id: 'onboarding_rails', short: 'Onboarding', formId: '1m1SmjcF0lK7vKy0sHV4v_P3P79NCclJxR6gOWFhaW00', tab: 'Onboarding' },
  { id: 'safety_scams', short: 'Safety', formId: '1nu1-Z5a318lVhYbdfiruHmwOLrtdEn52OFSRvR5j0T8', tab: 'Safety' },
  { id: 'defi_yield', short: 'DeFi', formId: '1FVPWbopOLbC-uMwL-VVXUK-pnyHqR5zTHOCYI7CkzTE', tab: 'DeFi' },
  { id: 'pump_tires', short: 'Pump', formId: '1XnRkUk9fbRJ81FqVkXKnYIHYTmr7a2eSzOrDEVROsMQ', tab: 'Pump' },
  { id: 'nfts_art', short: 'NFTs', formId: '1iEEstloaEE_C4bP_CfNL6nbRPPcEfTuuKbL3haWqSUQ', tab: 'NFTs' },
  { id: 'pulse_products', short: 'Products', formId: '1Kl1uJFcQYQM7go7Tp6RG_W0G8zfEerpYIQp03VlBBtQ', tab: 'Products' }
];

function ensureResponseSheets_() {
  var out = [];
  HARVEST_FORMS_.forEach(function (row) {
    out.push(ensureOneResponseSheet_(row));
  });
  Logger.log(JSON.stringify({ ok: true, forms: out }, null, 2));
  return out;
}

function ensureOneResponseSheet_(row) {
  var form = FormApp.openById(row.formId);
  var destId = null;
  try {
    destId = form.getDestinationId();
  } catch (e) {
    destId = null;
  }
  if (!destId) {
    var ss = SpreadsheetApp.create('Network · ' + row.short + ' responses');
    destId = ss.getId();
    form.setDestination(FormApp.DestinationType.SPREADSHEET, destId);
    // Rename first sheet tab for clarity
    var sheets = ss.getSheets();
    if (sheets && sheets.length) {
      try {
        sheets[0].setName(row.tab);
      } catch (e2) {}
    }
  }
  var tab = row.tab;
  try {
    var dest = SpreadsheetApp.openById(destId);
    var active = dest.getSheets()[0];
    if (active) tab = active.getName();
  } catch (e3) {}
  return {
    id: row.id,
    short: row.short,
    formId: row.formId,
    sheetId: destId,
    tab: tab,
    linked: !!destId
  };
}

function dumpSheetsRegistry_() {
  var forms = HARVEST_FORMS_.map(function (row) {
    var form = FormApp.openById(row.formId);
    var sheetId = null;
    var tab = row.tab;
    var linked = false;
    try {
      sheetId = form.getDestinationId();
      linked = !!sheetId;
      if (sheetId) {
        var ss = SpreadsheetApp.openById(sheetId);
        tab = ss.getSheets()[0].getName();
      }
    } catch (e) {
      linked = false;
    }
    return {
      id: row.id,
      short: row.short,
      formId: row.formId,
      sheetId: sheetId,
      tab: tab,
      linked: linked
    };
  });
  var payload = {
    version: 1,
    updated: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'),
    forms: forms
  };
  Logger.log(JSON.stringify(payload, null, 2));
  return payload;
}
