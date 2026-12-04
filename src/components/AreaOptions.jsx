import { areaGroups, matchesArea } from '../areas'

export function AreaOptions({ services }) {
  if (services) {
    const areas = areaGroups.flatMap(group => group.names).map(name => ({
      name, count: services.filter(service => matchesArea(service.area, name)).length,
    }))
    return [true, false].map(available => <optgroup key={String(available)} label={available ? 'Có dịch vụ phù hợp' : 'Chưa có dịch vụ phù hợp'}>
      {areas.filter(area => Boolean(area.count) === available).map(({ name, count }) =>
        <option key={name} value={name}>{name} ({count})</option>)}
    </optgroup>)
  }
  return areaGroups.map(group => <optgroup label={group.label} key={group.label}>
    {group.names.map(name => <option key={name} value={name}>{name}</option>)}
  </optgroup>)
}
