export const users = [
  { id: 1, name: 'Dr. Sarah Ahmed', email: 'admin@labsphere.ai', password: 'password123', role: 'Admin' },
  { id: 2, name: 'Prof. Ming Lin', email: 'pi@labsphere.ai', password: 'password123', role: 'Principal Investigator' },
  { id: 3, name: 'Nasir Uddin Khan', email: 'researcher@labsphere.ai', password: 'password123', role: 'Researcher' },
  { id: 4, name: 'Emily Carter', email: 'manager@labsphere.ai', password: 'password123', role: 'Lab Manager' }
];

export const dashboard = {
  kpis: [
    { label: 'Active Projects', value: '42', change: '+8.4%', icon: 'projects' },
    { label: 'Publications', value: '186', change: '+14', icon: 'papers' },
    { label: 'Grant Portfolio', value: '$2.4M', change: '+12%', icon: 'grants' },
    { label: 'Equipment Usage', value: '78%', change: '+6%', icon: 'equipment' }
  ],
  fundingTrend: [
    { month: 'Jan', funding: 180, publications: 8 },
    { month: 'Feb', funding: 220, publications: 11 },
    { month: 'Mar', funding: 260, publications: 12 },
    { month: 'Apr', funding: 310, publications: 15 },
    { month: 'May', funding: 420, publications: 17 },
    { month: 'Jun', funding: 470, publications: 21 }
  ],
  projectStatus: [
    { name: 'Active', value: 24 },
    { name: 'Review', value: 8 },
    { name: 'Completed', value: 7 },
    { name: 'Delayed', value: 3 }
  ],
  upcoming: [
    { title: 'Weekly lab meeting', date: 'Monday 10:00 AM', type: 'Meeting' },
    { title: 'NSFC grant deadline', date: '2026-06-15', type: 'Funding' },
    { title: 'Confocal microscope maintenance', date: '2026-05-24', type: 'Equipment' },
    { title: 'Paper revision deadline', date: '2026-05-30', type: 'Publication' }
  ],
  alerts: [
    { title: 'Reagent stock is low', detail: 'PCR Master Mix below safety stock', level: 'Inventory' },
    { title: 'Ethics approval expiring', detail: 'Human-subject protocol expires in 30 days', level: 'Compliance' },
    { title: 'Equipment conflict detected', detail: 'Two bookings for HPLC at 14:00', level: 'Booking' }
  ]
};

export const researchers = [
  { Name: 'Prof. Ming Lin', Role: 'Principal Investigator', Department: 'Computer Vision Lab', Focus: 'Multimodal AI', Status: 'Active' },
  { Name: 'Dr. Sarah Ahmed', Role: 'Senior Scientist', Department: 'Bioinformatics', Focus: 'Medical AI', Status: 'Active' },
  { Name: 'Nasir Uddin Khan', Role: 'PhD Researcher', Department: 'Smart Agriculture', Focus: 'UAV Segmentation', Status: 'Active' },
  { Name: 'Emily Carter', Role: 'Lab Manager', Department: 'Research Operations', Focus: 'Equipment & Safety', Status: 'Active' },
  { Name: 'Chen Wei', Role: 'Research Assistant', Department: 'Robotics', Focus: 'Sensor Fusion', Status: 'Onboarding' }
];

export const projects = [
  { Title: 'UAV Wheat Lodging Segmentation', PI: 'Prof. Ming Lin', Status: 'Active', Budget: '$180,000', Deadline: '2026-10-30' },
  { Title: 'Lightweight Face Recognition', PI: 'Dr. Sarah Ahmed', Status: 'Manuscript', Budget: '$75,000', Deadline: '2026-07-15' },
  { Title: 'Multimodal Video Intelligence', PI: 'Prof. Ming Lin', Status: 'Active', Budget: '$420,000', Deadline: '2027-02-10' },
  { Title: 'Smart Lab IoT Monitoring', PI: 'Emily Carter', Status: 'Review', Budget: '$55,000', Deadline: '2026-09-02' }
];

export const publications = [
  { Title: 'Lightweight U-shaped Segmentation for Wheat Lodging', Journal: 'Computers and Electronics in Agriculture', Year: '2026', Type: 'Journal', Status: 'Draft' },
  { Title: 'Low-Rank Embeddings for Edge Face Verification', Journal: 'Pattern Recognition Letters', Year: '2026', Type: 'Journal', Status: 'Under Review' },
  { Title: 'Sensor-Driven Smart Lab Management', Journal: 'IEEE Access', Year: '2025', Type: 'Journal', Status: 'Published' },
  { Title: 'UAV Field Inspection Benchmark', Journal: 'ISPRS Proceedings', Year: '2025', Type: 'Conference', Status: 'Published' }
];

export const grants = [
  { Title: 'AI for Smart Agriculture', Agency: 'National Science Foundation', Amount: '$620,000', Status: 'Submitted', Deadline: '2026-06-15' },
  { Title: 'Edge Intelligence for Healthcare', Agency: 'Innovation Fund', Amount: '$350,000', Status: 'Awarded', Deadline: '2026-12-31' },
  { Title: 'Research Equipment Upgrade', Agency: 'University Lab Fund', Amount: '$120,000', Status: 'Review', Deadline: '2026-08-01' }
];

export const equipment = [
  { Name: 'NVIDIA GPU Workstation', Location: 'AI Lab Room 302', Status: 'Booked', BookedBy: 'Nasir', Time: '10:00–14:00' },
  { Name: 'Confocal Microscope', Location: 'Imaging Room', Status: 'Available', BookedBy: '-', Time: '-' },
  { Name: 'HPLC System', Location: 'Chem Lab', Status: 'Maintenance', BookedBy: 'Lab Manager', Time: 'All day' },
  { Name: 'UAV RGB Platform', Location: 'Field Station', Status: 'Booked', BookedBy: 'Chen Wei', Time: '08:00–11:00' }
];

export const experiments = [
  { Title: 'PA/AP Dataset Evaluation', Project: 'UAV Wheat Lodging Segmentation', Researcher: 'Nasir', Date: '2026-05-17', Status: 'Completed' },
  { Title: 'SAM Ablation Study', Project: 'Lightweight Face Recognition', Researcher: 'Dr. Sarah', Date: '2026-05-16', Status: 'Running' },
  { Title: 'Sensor Drift Calibration', Project: 'Smart Lab IoT Monitoring', Researcher: 'Emily', Date: '2026-05-14', Status: 'Review' }
];

export const inventory = [
  { Item: 'PCR Master Mix', Category: 'Reagent', Stock: '8', Unit: 'boxes', Status: 'Low stock' },
  { Item: 'Nitrile Gloves', Category: 'Safety', Stock: '42', Unit: 'packs', Status: 'Good' },
  { Item: 'Petri Dishes', Category: 'Consumable', Stock: '300', Unit: 'pcs', Status: 'Good' },
  { Item: 'UAV Propeller Set', Category: 'Field Equipment', Stock: '5', Unit: 'sets', Status: 'Reorder soon' }
];

export const tasks = [
  { Task: 'Prepare grant budget table', Owner: 'Prof. Lin', Priority: 'High', Due: '2026-05-20', Status: 'In progress' },
  { Task: 'Update publication list for lab website', Owner: 'Nasir', Priority: 'Medium', Due: '2026-05-22', Status: 'Open' },
  { Task: 'Check equipment maintenance logs', Owner: 'Emily', Priority: 'High', Due: '2026-05-18', Status: 'Open' },
  { Task: 'Review experiment reproducibility notes', Owner: 'Dr. Sarah', Priority: 'Medium', Due: '2026-05-26', Status: 'Review' }
];
