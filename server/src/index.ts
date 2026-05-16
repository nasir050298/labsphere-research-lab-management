import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { dashboard, equipment, experiments, grants, inventory, projects, publications, researchers, tasks, users } from './data.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'labsphere_demo_secret_change_in_production';

app.use(cors());
app.use(express.json());

function auth(req: any, res: any, next: any) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

app.get('/api/health', (_, res) => res.json({ status: 'ok', service: 'LabSphere API' }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid email or password' });
  const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  const token = jwt.sign(safeUser, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: safeUser });
});

app.get('/api/dashboard', auth, (_, res) => res.json(dashboard));
app.get('/api/researchers', auth, (_, res) => res.json(researchers));
app.get('/api/projects', auth, (_, res) => res.json(projects));
app.get('/api/publications', auth, (_, res) => res.json(publications));
app.get('/api/grants', auth, (_, res) => res.json(grants));
app.get('/api/equipment', auth, (_, res) => res.json(equipment));
app.get('/api/experiments', auth, (_, res) => res.json(experiments));
app.get('/api/inventory', auth, (_, res) => res.json(inventory));
app.get('/api/tasks', auth, (_, res) => res.json(tasks));

app.post('/api/assistant', auth, (req, res) => {
  const message = String(req.body.message || '').toLowerCase();
  let reply = 'LabSphere summary: 42 active projects, 186 publications, $2.4M grant portfolio, and 78% equipment utilization. The most urgent items are low reagent stock, ethics renewal, and HPLC booking conflict.';
  if (message.includes('project')) reply = 'This week, the UAV Wheat Lodging Segmentation project needs dataset result polishing, and the Smart Lab IoT Monitoring project needs equipment maintenance review.';
  if (message.includes('grant') || message.includes('funding')) reply = 'The highest priority funding item is the AI for Smart Agriculture grant. Deadline: 2026-06-15. Current status: submitted; budget review recommended.';
  if (message.includes('equipment')) reply = 'Equipment status: GPU workstation is booked, confocal microscope is available, HPLC is under maintenance, and UAV RGB platform is booked for field inspection.';
  res.json({ reply });
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
});

setInterval(() => {
  io.emit('lab-alert', { title: 'Lab notification', detail: 'New equipment booking or inventory update available.' });
}, 25000);

httpServer.listen(PORT, () => {
  console.log(`LabSphere server running at http://localhost:${PORT}`);
});
