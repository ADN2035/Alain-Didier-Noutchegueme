// Fabrique les images des pages d'une chronique, affichées sur la page Chroniques.
// Sur Mac, depuis la racine du projet :
//   osascript -l JavaScript scripts/apercus.js marcheur        (une chronique)
//   osascript -l JavaScript scripts/apercus.js                 (toutes)
ObjC.import('Quartz');
ObjC.import('AppKit');

const LARGEUR = 1400;

function run(noms) {
  const fm = $.NSFileManager.defaultManager;
  const racine = ObjC.unwrap(fm.currentDirectoryPath);
  if (!noms.length) {
    noms = ObjC.deepUnwrap(fm.contentsOfDirectoryAtPathError(racine + '/src/chroniques', null))
      .filter((n) => !n.startsWith('.'));
  }
  const bilan = [];
  for (const nom of noms) {
    const pdf = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(`${racine}/public/${nom}.pdf`));
    if (pdf.isNil()) { bilan.push(`${nom} : PDF introuvable dans public/`); continue; }
    const dossier = `${racine}/src/chroniques/${nom}`;
    fm.removeItemAtPathError(dossier, null);
    fm.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(dossier, true, $(), null);
    for (let i = 0; i < pdf.pageCount; i++) {
      const page = pdf.pageAtIndex(i);
      const cadre = page.boundsForBox($.kPDFDisplayBoxCropBox);
      const taille = $.NSMakeSize(LARGEUR, Math.round((LARGEUR * cadre.size.height) / cadre.size.width));
      const image = $.NSBitmapImageRep.imageRepWithData(page.thumbnailOfSizeForBox(taille, $.kPDFDisplayBoxCropBox).TIFFRepresentation);
      const jpeg = image.representationUsingTypeProperties($.NSBitmapImageFileTypeJPEG, $({ NSImageCompressionFactor: 0.55 }));
      jpeg.writeToFileAtomically(`${dossier}/${String(i + 1).padStart(2, '0')}.jpg`, true);
    }
    bilan.push(`${nom} : ${pdf.pageCount} page(s)`);
  }
  return bilan.join('\n');
}
