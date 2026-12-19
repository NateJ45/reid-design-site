// Safe to edit by hand
// The head of the Studio's menu: the RD monogram from the site's header, the studio's name in
// Zodiak and where it is, set like the top of the public phone menu. The words are the link's
// label already, so the picture is decoration. Styles: interface-reid/reid.css.
import brand from '../../../brand/brand.config.json';

export function MenuBrand() {
  return (
    <span className="rdm">
      <img src="/studio-art/monogram-cream.png" alt="" width={52} height={52} draggable={false} />
      <span className="rdm__words">
        <span className="rdm__name">{brand.name}</span>
        <span className="rdm__place">Plainfield, Indiana</span>
      </span>
    </span>
  );
}
