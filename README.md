# LabSphere — Research Lab Management System

LabSphere is a full-stack **Research Lab Management System** for managing research projects, people, publications, grants, lab equipment, experiment records, lab inventory, compliance documents, tasks, news, and research analytics.

## Features

- Role-based demo login for Admin, Principal Investigator, Researcher, and Lab Manager
- Executive research dashboard with live KPIs
- Researcher and team management
- Project tracking with milestones, status, budget, and publications
- Publications and patent-style output management
- Grant and funding overview
- Equipment booking and usage schedule
- Experiment logs and reproducibility notes
- Lab inventory for reagents, devices, consumables, and safety stock
- Ethics, compliance, and document tracking
- Task assignment and progress monitoring
- Lab news and announcement module
- Realtime lab notifications using Socket.IO
- AI research assistant demo
- Professional science-themed dashboard UI with lab icons and molecular wallpaper design

## Tech Stack

Frontend:
- React
- Vite
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Socket.IO Client

Backend:
- Node.js
- Express
- TypeScript
- Socket.IO
- JWT-style demo authentication
- In-memory demo data

## Demo Login

Admin:

```txt
Email: admin@labsphere.ai
Password: password123
```

Principal Investigator:

```txt
Email: pi@labsphere.ai
Password: password123
```

Researcher:

```txt
Email: researcher@labsphere.ai
Password: password123
```

Lab Manager:

```txt
Email: manager@labsphere.ai
Password: password123
```

## Run Locally

```bash
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

## Future Improvements

- Database integration using MongoDB or PostgreSQL for persistent lab data
- Secure authentication with password hashing, JWT refresh tokens, and role-based access control
- Separate dashboards for Admin, PI, Researcher, Lab Manager, Finance Officer, and Student
- Publication import from DOI, Crossref, ORCID, Google Scholar, or Scopus-style metadata
- Grant proposal workflow with budget planning and approval stages
- Equipment booking conflict detection and automated maintenance reminders
- Inventory barcode or QR-code scanning
- Experiment file uploads, dataset versioning, and reproducibility tracking
- Ethics approval workflow with document upload and expiry notifications
- Student supervision, thesis progress tracking, and meeting notes
- Conference deadline tracker and manuscript submission pipeline
- Lab website CMS integration for projects, news, people, and publications
- Advanced analytics for funding, publication impact, equipment usage, and project progress
- Email notifications and calendar integration
- PDF, Excel, and CSV export for reports
- Docker, Nginx, and cloud deployment support

## Security Notice

This project is for educational, portfolio, and demonstration purposes. It uses in-memory demo data and simple demo authentication. For production, add a real database, secure password hashing, input validation, stronger role permissions, audit logs, file scanning, backup policy, and deployment hardening.

## Suggested GitHub Description

A full-stack research lab management system built with React, TypeScript, Express, Socket.IO, and Recharts for managing researchers, projects, publications, grants, equipment bookings, experiments, inventory, tasks, and lab analytics.
