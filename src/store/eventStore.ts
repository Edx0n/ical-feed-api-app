import { CalendarEvent } from '../types/event.js';
export const events: Map<string, CalendarEvent> = new Map([
  ['1', { id: '1', title: 'Project Sync', start: '2023-12-01T09:00:00Z', end: '2023-12-01T10:00:00Z', description: 'Weekly team sync' }],
  ['2', { id: '2', title: 'Client Demo', start: '2023-12-05T14:00:00Z', end: '2023-12-05T15:30:00Z', location: 'Zoom' }]
]);