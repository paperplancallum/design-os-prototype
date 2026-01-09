import data from '@/../product/sections/activity-log/data.json'
import { ActivityLogView } from './components/ActivityLogView'
import type {
  ActivityLogEntry,
  EntityTypeOption,
  ActionTypeOption,
  ActivityUser,
  ActivityLogSummary,
} from '@/../product/sections/activity-log/types'

export default function ActivityLogViewPreview() {
  return (
    <ActivityLogView
      entries={data.entries as ActivityLogEntry[]}
      entityTypes={data.entityTypes as EntityTypeOption[]}
      actionTypes={data.actionTypes as ActionTypeOption[]}
      users={data.users as ActivityUser[]}
      summary={data.summary as ActivityLogSummary}
      onViewEntity={(entityType, entityId) =>
        console.log('View entity:', entityType, entityId)
      }
      onFilterChange={(filters) => console.log('Filters changed:', filters)}
      onExport={() => console.log('Export activity log')}
      onLoadMore={() => console.log('Load more entries')}
      hasMore={false}
      isLoading={false}
    />
  )
}
