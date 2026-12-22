// Imprime une page HTML en PDF au format Lettre, avec le texte sélectionnable (Mac seulement).
// Depuis la racine du projet :
//   osascript -l JavaScript scripts/html_vers_pdf.js cv/cv_ia.html public/cv_ia.pdf
ObjC.import('AppKit');
ObjC.import('WebKit');

function attendre(condition, secondes) {
  const fin = Date.now() + secondes * 1000;
  while (!condition()) {
    if (Date.now() > fin) throw new Error('délai dépassé');
    $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(0.1));
  }
}

function run([entree, sortie]) {
  const fm = $.NSFileManager.defaultManager;
  const absolu = (p) => (p.startsWith('/') ? p : `${ObjC.unwrap(fm.currentDirectoryPath)}/${p}`);
  const source = $.NSURL.fileURLWithPath(absolu(entree));
  const cible = absolu(sortie);
  fm.removeItemAtPathError(cible, null);

  $.NSApplication.sharedApplication.setActivationPolicy($.NSApplicationActivationPolicyProhibited);
  const cadre = $.NSMakeRect(0, 0, 612, 792);
  const fenetre = $.NSWindow.alloc.initWithContentRectStyleMaskBackingDefer(cadre, 0, 2, false);
  const vue = $.WKWebView.alloc.initWithFrame(cadre);
  fenetre.setContentView(vue);
  vue.loadFileURLAllowingReadAccessToURL(source, source.URLByDeletingLastPathComponent);
  let debut = Date.now();
  attendre(() => Date.now() - debut > 500 && !vue.loading, 20);

  const info = $.NSPrintInfo.alloc.init;
  info.paperSize = $.NSMakeSize(612, 792);
  info.topMargin = 42;
  info.bottomMargin = 40;
  info.leftMargin = 50;
  info.rightMargin = 50;
  info.horizontallyCentered = false;
  info.verticallyCentered = false;
  info.jobDisposition = $.NSPrintSaveJob;
  info.dictionary.setObjectForKey($.NSURL.fileURLWithPath(cible), $.NSPrintJobSavingURL);

  const operation = vue.printOperationWithPrintInfo(info);
  operation.showsPrintPanel = false;
  operation.showsProgressPanel = false;
  operation.view.frame = cadre;
  operation.runOperationModalForWindowDelegateDidRunSelectorContextInfo(fenetre, $(), null, null);
  attendre(() => fm.fileExistsAtPath(cible), 30);
  debut = Date.now();
  attendre(() => Date.now() - debut > 500, 5);
  return `PDF créé : ${sortie}`;
}
