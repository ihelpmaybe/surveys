(() => {
  if (typeof monaco === 'undefined' || !monaco.editor) return {ok:false, err:'no monaco'};
  const models = monaco.editor.getModels();
  if (!models.length) return {ok:false, err:'no models'};
  const v = window.__upgradeSrc || '';
  if (!v.includes('upgradeAllContactPermission')) return {ok:false, err:'bad src', len:v.length};
  const cur = models[0].getValue();
  if (cur.includes('upgradeAllContactPermission')) return {ok:true, already:true, chars:cur.length};
  models[0].setValue(cur + '\n\n' + v);
  return {ok:true, already:false, chars:models[0].getValue().length};
})()