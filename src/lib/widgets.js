// Pure widget-list logic - real business rules.
export function getFallbackWidgets() {
  return [{ id: 1, label: "Migration-bridge proof widget" }];
}

export function sortWidgetsByLabel(widgets) {
  return [...widgets].sort((a, b) => a.label.localeCompare(b.label));
}
