---
title: White-Label Learning Platform
company: Trogon Media
period: 2023 – 2024
result: Used by 150+ institutions
stack: [PHP, Laravel, MySQL, REST APIs, Zoom API, Payment gateway]
order: 3
summary: Core developer on a learning platform powering branded web portals and mobile apps for 150+ schools, training providers and exam-coaching institutes.
highlights:
  - "Database design for courses, exams, student batches and attendance"
  - "Batch-based access control for each student group"
  - "Payment gateway, with cron jobs that resolve failed payments"
  - "REST APIs for the web portals and Android/iOS apps"
---

## The problem
Schools (Grade 10 to degree level) and private coaching institutes (CA, JEE and more) each needed their own branded learning app, with courses, live classes, exams and online fees, without a separate system being built for every client.

## What I built
- **Database design** for courses, lectures, lessons, exams, assignments, student batches and attendance.
- **Batch-based access control**, so each student group sees only the courses it is enrolled in.
- **Payment gateway integration** for course fees.
- **Scheduled (cron) jobs** that detect failed payments and resolve them automatically.
- **Zoom integration** for live classes, with attendance tracking.
- **REST APIs** used by the web portals and the Android and iOS apps.

## Key decisions
- **One platform, many brands.** A shared core with per-client branding meant new institutions could be onboarded quickly.
- **Automated payment recovery.** Instead of support staff chasing failed payments by hand, a scheduled job found and resolved them.

## Result
- Used by **150+ institutions**.
