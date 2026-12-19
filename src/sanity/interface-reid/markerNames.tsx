// Safe to edit by hand
// =============================================================================
// Built-in sections keep their names in the page layout lists
// =============================================================================
// Home, About, Services, Process and E-Design hold marker rows ("Hero", "Meet Staci"): an object
// whose only field says WHICH built-in section goes there. The shared section row takes its name
// from a heading field, which a marker does not have, so every one read "No heading yet". This
// adds an `item` component to the marker types that fills in the name from the field's own list
// of choices. Reported to the starter 2026-12-19; delete this once the shared row does it.
// =============================================================================
import { cloneElement, isValidElement, type ReactElement } from 'react';
import type { ItemProps, ObjectItemProps, RenderPreviewCallbackProps } from 'sanity';
import { markerName, type MarkerOption } from '../../lib/reid-home';

function MarkerItem(props: ItemProps) {
  const item = props as ObjectItemProps;
  const field = item.schemaType.fields?.find((f) => f.name === 'section');
  const options = (field?.type as { options?: { list?: MarkerOption[] } } | undefined)?.options;
  const name = markerName((item.value as { section?: unknown }).section, options?.list);
  if (!name) return props.renderDefault(props);
  const renderPreview = (previewProps: RenderPreviewCallbackProps) => {
    const row = item.inputProps.renderPreview(previewProps);
    // Only the shared row, and only while it has no name of its own.
    return isValidElement(row) && (row as ReactElement<{ headline?: string }>).props.headline === ''
      ? cloneElement(row as ReactElement<{ headline?: string }>, { headline: name })
      : row;
  };
  return props.renderDefault({
    ...item,
    inputProps: { ...item.inputProps, renderPreview },
  } as ItemProps);
}

/** Every marker type (its name ends in "SectionMarker"), with its row naming itself. */
export function withMarkerNames<T extends { name: string }>(types: T[]): T[] {
  return types.map((type) =>
    type.name.endsWith('SectionMarker')
      ? {
          ...type,
          components: {
            ...(type as { components?: object }).components,
            item: MarkerItem,
          },
        }
      : type,
  );
}
