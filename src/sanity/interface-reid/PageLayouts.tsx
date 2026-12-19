// Safe to edit by hand
// "Start a page": the ready-made page layouts (src/sanity/pageTemplates.ts), one row each.
// Sanity's own "+" menu listed these; the interface's New menu and the Pages table make a blank
// page, so this desk screen (structure.ts, "pages;page-layouts") is where a layout is chosen.
import { PAGE_TEMPLATES } from '../pageTemplates';
import { useStudioLink } from '../kit/shared';

export function PageLayouts() {
  const linkTo = useStudioLink();
  return (
    <div className="rdl">
      <h1 className="rdl__title">Start a page</h1>
      <p className="rdl__lead">
        Pick the layout nearest to what you have in mind, then change the words. Nothing shows on
        the website until you press Publish.
      </p>
      <ul className="rdl__list">
        {PAGE_TEMPLATES.map((t) => {
          const link = linkTo({ create: 'page', template: t.id });
          return (
            <li key={t.id}>
              <a className="rdl__row" href={link.href} onClick={link.onClick}>
                <span className="rdl__name">{t.title}</span>
                <span className="rdl__what">{t.description}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
