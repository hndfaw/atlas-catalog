import type { SearchPerformedPayload } from '../legacy/searchTypes';

export interface AnalyticsEvent {
  name: 'search_performed';
  payload: SearchPerformedPayload;
  occurredAt: string;
}

const recordedEvents: AnalyticsEvent[] = [];

export function trackSearchPerformed(payload: SearchPerformedPayload): void {
  const event: AnalyticsEvent = {
    name: 'search_performed',
    payload: { ...payload },
    occurredAt: new Date().toISOString(),
  };
  recordedEvents.push(event);
  window.dispatchEvent(new CustomEvent('atlas:analytics', { detail: event }));
}

export function getRecordedAnalytics(): AnalyticsEvent[] {
  return [...recordedEvents];
}

export function clearRecordedAnalytics(): void {
  recordedEvents.length = 0;
}
