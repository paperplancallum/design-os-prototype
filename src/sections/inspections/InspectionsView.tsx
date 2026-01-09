import data from '@/../product/sections/inspections/data.json'
import { InspectionsView } from './components/InspectionsView'
import type { Inspection, InspectionAgent, InspectionStatusOption, InspectionSummary } from '@/../product/sections/inspections/types'

export default function InspectionsViewPreview() {
  return (
    <InspectionsView
      inspections={data.inspections as Inspection[]}
      agents={data.agents as InspectionAgent[]}
      statusOptions={data.statusOptions as InspectionStatusOption[]}
      summary={data.summary as InspectionSummary}
      onViewInspection={(id) => console.log('View inspection:', id)}
      onEditInspection={(id) => console.log('Edit inspection:', id)}
      onDeleteInspection={(id) => console.log('Delete inspection:', id)}
      onScheduleInspection={() => console.log('Schedule new inspection')}
      onStartInspection={(id) => console.log('Start inspection:', id)}
      onCreateRework={(id) => console.log('Create rework for:', id)}
      onScheduleReinspection={(id) => console.log('Schedule re-inspection:', id)}
      onViewBatch={(batchId) => console.log('View batch:', batchId)}
      onGenerateReport={(id) => console.log('Generate report:', id)}
      onAddAgent={() => console.log('Add new agent')}
      onEditAgent={(id) => console.log('Edit agent:', id)}
      onDeleteAgent={(id) => console.log('Delete agent:', id)}
      onToggleAgentStatus={(id) => console.log('Toggle agent status:', id)}
      onSendMessage={(inspectionId, content, attachments) => console.log('Send message:', inspectionId, content, attachments)}
      onAddNote={(inspectionId, content) => console.log('Add note:', inspectionId, content)}
    />
  )
}
