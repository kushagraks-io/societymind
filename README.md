<div align="center">

# SocietyMind

**Full-Stack Residential Society & Gated-Community Operations Platform**

[![Next.js](https://img.shields.io/badge/Next.js-16-0F172A?style=for-the-badge&logo=nextdotjs&logoColor=white)](./societymind-frontend/)
[![React](https://img.shields.io/badge/React-19-0F172A?style=for-the-badge&logo=react&logoColor=61DAFB)](./societymind-frontend/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-REST_API-0F172A?style=for-the-badge&logo=springboot&logoColor=6DB33F)](./societymind-backend/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-0F172A?style=for-the-badge&logo=postgresql&logoColor=4169E1)](./societymind-backend/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](./societymind-frontend/)

*An end-to-end residential governance workspace automating maintenance invoicing, role-based resident directories, service ticketing, and AI-assisted board operations.*

</div>

---

## Core Capabilities

- **Automated Maintenance Billing** — Generate, track, and audit recurring society maintenance invoices and payment ledgers.
- **Role-Based Resident & Committee Portal** — Structured operational views for residents, managing committee members, and administrative staff.
- **Service & Facility Ticketing** — Real-time issue reporting, maintenance resolution tracking, and common-facility booking workflows.
- **AI Administrative Assistant** — Automated handling for common resident queries, notice drafting, and board workflow coordination.

---

## System Architecture

```text
societymind/
├── societymind-frontend/     # Next.js 16 (App Router) + React 19 + Tailwind CSS v4 UI
└── societymind-backend/      # Java + Spring Boot REST API (Maven + PostgreSQL)
```

| Service | Stack | Default Port |
| :--- | :--- | :--- |
| **Web Client** | Next.js 16, React 19, Tailwind CSS v4, Lucide Icons | `http://localhost:3000` |
| **Core API** | Java, Spring Boot, Apache Maven, PostgreSQL | `http://localhost:8080` |

---

## Quick Start

### 1. Start the Spring Boot Backend

```bash
cd societymind-backend
mvn spring-boot:run
```

### 2. Start the Next.js Frontend

```bash
cd societymind-frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access the SocietyMind dashboard.

---

## Author

Built by **Kushagra Shukla** — [Portfolio](https://kushagrashukla.dpdns.org/) · [LinkedIn](https://www.linkedin.com/in/kushagrashukla10/) · [GitHub](https://github.com/kushagraks-io)
