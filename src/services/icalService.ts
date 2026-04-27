import ical from 'ical-generator';
import { CalendarEvent } from '../types/event.js';
export const generateIcal = (events: CalendarEvent[]) => {
  const cal = ical({ name: 'My Calendar' });
  events.forEach(e => cal.createEvent({ title: e.title, start: new Date(e.start), end: new Date(e.end), description: e.description, location: e.location }));
  return cal.toString();
};