# RefundPilot AI

RefundPilot AI is an AI-powered customer support agent built with Next.js that automates e-commerce refund decisions using customer lookup, refund policy validation, and AI-generated responses.

## Features

* AI Customer Support Agent
* Customer CRM Database (15 Customer Profiles)
* Refund Policy Validation Engine
* AI-Generated Customer Responses
* Chat-Based User Interface
* Admin Dashboard
* Live Agent Reasoning Logs
* Audit Trail for Decisions

## Tech Stack

* Next.js 16
* TypeScript
* Tailwind CSS
* Google Gemini API
* REST API Routes

## Agent Workflow

Customer Request
↓
findCustomer()
↓
validateRefund()
↓
Policy Decision
↓
AI Response Generation
↓
Customer Response

## Refund Rules

* Refund allowed within 30 days
* Order must exist in CRM
* Digital products are non-refundable
* Damaged products are not eligible

## Demo Orders

### Approved

ORD001

### Denied - Digital Product

ORD003

### Denied - Older Than 30 Days

ORD007

### Invalid Order

ORD999

## Admin Dashboard

The dashboard provides:

* Refund Analytics
* Agent Status Monitoring
* Live Reasoning Logs
* Refund Policy Reference

## Running Locally

```bash
npm install
npm run dev
```

Open:

http://localhost:3000

## Assignment Highlights

* Tool-based refund validation
* AI customer communication
* Reasoning transparency
* Admin monitoring interface
* End-to-end refund workflow automation
