// Familiar district names are useful search areas even after administrative boundaries change.
export const areaGroups = [
  { label: 'Khu vực nội thành', names: ['Quận 1', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 6', 'Quận 7', 'Quận 8', 'Quận 10', 'Quận 11', 'Quận 12', 'Bình Tân', 'Bình Thạnh', 'Gò Vấp', 'Phú Nhuận', 'Tân Bình', 'Tân Phú'] },
  { label: 'Khu vực phía Đông', names: ['TP. Thủ Đức', 'Quận 2', 'Quận 9', 'Quận Thủ Đức', 'Thảo Điền'] },
  { label: 'Khu vực ngoại thành', names: ['Bình Chánh', 'Cần Giờ', 'Củ Chi', 'Hóc Môn', 'Nhà Bè'] },
]

export function matchesArea(location, selected) {
  if (!selected || location === selected) return true
  if (selected === 'TP. Thủ Đức') return areaGroups[1].names.includes(location)
  return selected === 'Quận 2' && location === 'Thảo Điền'
}
