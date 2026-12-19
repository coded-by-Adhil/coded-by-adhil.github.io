/**
 * Remove unfilled `[FILL IN ...]` placeholders from case-study Markdown:
 * the paragraph, list item or block holding one, and then any heading
 * whose section is left with nothing in it.
 */
const textOf = (node) => node.value ?? (node.children ?? []).map(textOf).join('');
const isUnfilled = (node) => textOf(node).includes('[FILL IN');

function prune(node) {
  if (node.type === 'list') {
    node.children = node.children.filter((item) => !isUnfilled(item));
    return node.children.length > 0;
  }
  return !isUnfilled(node);
}

export default function remarkHideFillIn() {
  return (tree) => {
    const kept = tree.children.filter(prune);

    // Walk backwards so that a parent heading sees its subsections already removed.
    const result = [];
    for (let i = kept.length - 1; i >= 0; i--) {
      const node = kept[i];
      const next = result[0];
      const empty =
        node.type === 'heading' && (!next || (next.type === 'heading' && next.depth <= node.depth));
      if (!empty) result.unshift(node);
    }
    tree.children = result;
  };
}
