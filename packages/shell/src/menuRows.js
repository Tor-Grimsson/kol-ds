/** Action rows `{ label, icon, avatar, onPress, checked, disabled, sub }` as MenuList's; `onPick(row)` runs before a row's own press. */
export const menuRows = (actions = [], onPick) => actions.map((a) => ({
  label: a.label,
  icon: a.icon,
  avatar: a.avatar,
  checked: a.checked,
  disabled: a.disabled,
  items: a.sub?.length ? menuRows(a.sub, onPick) : undefined,
  onClick: () => { onPick?.(a); a.onPress?.() },
}))
