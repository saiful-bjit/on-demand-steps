import template from "./checklist.template.json";

// The central JSON pattern. Every section is a list of nodes:
// { id, name, checked, status?, children?: node[] }

const step = (id, name, extra) => ({ id, name, checked: false, ...extra });

// Turns template entries into unchecked nodes.
const steps = (entries) => entries.map(({ name }, i) => step(i + 1, name));

// "A1, B2,, A1" -> ["A1", "B2"]
export const parseNames = (value) => [
  ...new Set(
    value
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean),
  ),
];

const records = (names, entries) =>
  names.map((name) => step(name, name, { status: "Created", children: steps(entries) }));

export const createChecklist = (itemNames = [], documentNames = []) => ({
  sections: {
    investigate: steps(template.investigate),
    items: records(itemNames, template.items),
    documents: records(documentNames, template.documents),
    links: steps(template.links),
    groupId: steps(template.groupId),
    flag: steps(template.flag),
  },
});

const flip = (node) => ({ ...node, checked: !node.checked });

// Toggles a node, or one of its children. A parent is checked once all its children are.
export const toggleNode = (nodes, id, childId) =>
  nodes.map((node) => {
    if (node.id !== id) return node;
    if (childId === undefined) return flip(node);
    const children = node.children.map((child) => (child.id === childId ? flip(child) : child));
    return { ...node, children, checked: children.every((child) => child.checked) };
  });
