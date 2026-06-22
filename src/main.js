// Pendo initialization
pendo.initialize({ visitor: { id: '' } });

// ---------------------------------------------------------------------------
// Pendo Track Event helpers
//
// Each function below wraps a pendo.track() call for a specific business event.
// Call the appropriate function from your feature code once the action succeeds.
// ---------------------------------------------------------------------------

// --- Patient Management ---

function trackPatientRecordCreated(metadata) {
  pendo.track('patient_record_created', {
    patientType: metadata.patientType || '',
    insuranceProvider: metadata.insuranceProvider || '',
    referralSource: metadata.referralSource || '',
    fieldCount: metadata.fieldCount || 0,
  });
}

function trackPatientSearchExecuted(metadata) {
  pendo.track('patient_search_executed', {
    query: metadata.query || '',
    filters: metadata.filters || '',
    resultsCount: metadata.resultsCount || 0,
    searchType: metadata.searchType || '',
  });
}

function trackPatientRecordUpdated(metadata) {
  pendo.track('patient_record_updated', {
    sectionUpdated: metadata.sectionUpdated || '',
    fieldsChanged: metadata.fieldsChanged || 0,
    patientType: metadata.patientType || '',
  });
}

// --- Clinical Workflows ---

function trackClinicalWorkflowCompleted(metadata) {
  pendo.track('clinical_workflow_completed', {
    workflowName: metadata.workflowName || '',
    stepCount: metadata.stepCount || 0,
    durationSeconds: metadata.durationSeconds || 0,
    outcome: metadata.outcome || '',
  });
}

function trackClinicalNoteSubmitted(metadata) {
  pendo.track('clinical_note_submitted', {
    noteType: metadata.noteType || '',
    encounterType: metadata.encounterType || '',
    templateUsed: metadata.templateUsed || '',
    wordCount: metadata.wordCount || 0,
    aiAssisted: metadata.aiAssisted || false,
  });
}

// --- AI Assistant ---

function trackAiQuerySubmitted(metadata) {
  pendo.track('ai_query_submitted', {
    queryType: metadata.queryType || '',
    queryLength: metadata.queryLength || 0,
    responseTimeMs: metadata.responseTimeMs || 0,
    contextType: metadata.contextType || '',
    modelUsed: metadata.modelUsed || '',
  });
}

function trackAiSuggestionAccepted(metadata) {
  pendo.track('ai_suggestion_accepted', {
    suggestionType: metadata.suggestionType || '',
    contextType: metadata.contextType || '',
    suggestionLength: metadata.suggestionLength || 0,
    editedBeforeAccepting: metadata.editedBeforeAccepting || false,
  });
}

function trackAiSuggestionRejected(metadata) {
  pendo.track('ai_suggestion_rejected', {
    suggestionType: metadata.suggestionType || '',
    contextType: metadata.contextType || '',
    rejectionReason: metadata.rejectionReason || '',
  });
}

// --- Scheduling ---

function trackAppointmentScheduled(metadata) {
  pendo.track('appointment_scheduled', {
    appointmentType: metadata.appointmentType || '',
    providerSpecialty: metadata.providerSpecialty || '',
    leadTimeDays: metadata.leadTimeDays || 0,
    isRecurring: metadata.isRecurring || false,
    bookingSource: metadata.bookingSource || '',
  });
}

function trackAppointmentRescheduled(metadata) {
  pendo.track('appointment_rescheduled', {
    appointmentType: metadata.appointmentType || '',
    rescheduleReason: metadata.rescheduleReason || '',
    daysMoved: metadata.daysMoved || 0,
    initiatedBy: metadata.initiatedBy || '',
  });
}

function trackAppointmentCancelled(metadata) {
  pendo.track('appointment_cancelled', {
    appointmentType: metadata.appointmentType || '',
    cancellationReason: metadata.cancellationReason || '',
    leadTimeDays: metadata.leadTimeDays || 0,
    cancelledBy: metadata.cancelledBy || '',
  });
}

// --- Documents & Files ---

function trackDocumentGenerated(metadata) {
  pendo.track('document_generated', {
    documentType: metadata.documentType || '',
    templateUsed: metadata.templateUsed || '',
    pageCount: metadata.pageCount || 0,
    aiAssisted: metadata.aiAssisted || false,
    format: metadata.format || '',
  });
}

function trackDocumentExported(metadata) {
  pendo.track('document_exported', {
    documentType: metadata.documentType || '',
    exportFormat: metadata.exportFormat || '',
    fileSize: metadata.fileSize || 0,
    destination: metadata.destination || '',
  });
}

function trackFileUploaded(metadata) {
  pendo.track('file_uploaded', {
    fileType: metadata.fileType || '',
    fileSize: metadata.fileSize || 0,
    category: metadata.category || '',
    associatedEntityType: metadata.associatedEntityType || '',
  });
}

// --- Messaging ---

function trackMessageSent(metadata) {
  pendo.track('message_sent', {
    messageType: metadata.messageType || '',
    recipientType: metadata.recipientType || '',
    channelType: metadata.channelType || '',
    hasAttachment: metadata.hasAttachment || false,
    messageLength: metadata.messageLength || 0,
  });
}

function trackBulkMessageSent(metadata) {
  pendo.track('bulk_message_sent', {
    messageType: metadata.messageType || '',
    recipientCount: metadata.recipientCount || 0,
    channelType: metadata.channelType || '',
    templateUsed: metadata.templateUsed || '',
  });
}

// --- Reports & Analytics ---

function trackReportGenerated(metadata) {
  pendo.track('report_generated', {
    reportType: metadata.reportType || '',
    dateRangeStart: metadata.dateRangeStart || '',
    dateRangeEnd: metadata.dateRangeEnd || '',
    filtersApplied: metadata.filtersApplied || '',
    format: metadata.format || '',
    rowCount: metadata.rowCount || 0,
  });
}

function trackReportExported(metadata) {
  pendo.track('report_exported', {
    reportType: metadata.reportType || '',
    exportFormat: metadata.exportFormat || '',
    fileSize: metadata.fileSize || 0,
  });
}

// --- Dashboard ---

function trackDashboardWidgetCustomized(metadata) {
  pendo.track('dashboard_widget_customized', {
    action: metadata.action || '',
    widgetType: metadata.widgetType || '',
    widgetCount: metadata.widgetCount || 0,
    layoutType: metadata.layoutType || '',
  });
}

// --- Settings & Administration ---

function trackUserSettingsUpdated(metadata) {
  pendo.track('user_settings_updated', {
    settingCategory: metadata.settingCategory || '',
    fieldsChanged: metadata.fieldsChanged || 0,
    settingType: metadata.settingType || '',
  });
}

function trackTeamMemberInvited(metadata) {
  pendo.track('team_member_invited', {
    inviteeRole: metadata.inviteeRole || '',
    invitationMethod: metadata.invitationMethod || '',
    department: metadata.department || '',
  });
}

function trackDataImported(metadata) {
  pendo.track('data_imported', {
    importType: metadata.importType || '',
    fileFormat: metadata.fileFormat || '',
    recordCount: metadata.recordCount || 0,
    successCount: metadata.successCount || 0,
    failureCount: metadata.failureCount || 0,
    source: metadata.source || '',
  });
}
