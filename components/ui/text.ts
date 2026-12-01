/** Fills "{key}" placeholders from templates.json labels, e.g. fill("Thank you, {name}!", { name: "Asha" }) */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
