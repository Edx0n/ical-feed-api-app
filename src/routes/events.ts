import { Router } from 'express';
import { events } from '../store/eventStore.js';
import { EventSchema } from '../schemas/event.schema.js';
import { generateIcal } from '../services/icalService.js';
const router = Router();
router.get('/', (req, res) => res.json(Array.from(events.values())));
router.get('/feed.ics', (req, res) => {
  res.setHeader('Content-Type', 'text/calendar');
  res.send(generateIcal(Array.from(events.values())));
});
router.post('/', (req, res) => {
  const result = EventSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  const id = Math.random().toString(36).substring(7);
  events.set(id, { id, ...result.data });
  res.status(201).json({ id, ...result.data });
});
export default router;