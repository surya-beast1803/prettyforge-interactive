# 12 — CRM Pipeline & On-Prem Local Dashboard Process

---

## A. Simple CRM Pipeline (Lead → Handover)
Can be run inside a spreadsheet, Notion, or free CRM — keep it simple and visual.

| Stage | Trigger | Owner Action | Target SLA |
|-------|---------|--------------|------------|
| **1. New Inquiry** | Email to `hello@prettyforgeinteractive.com` | Log company, service type, language, hosting need, deadline | Within 4 business hours |
| **2. Qualified** | Clear problem + budget/timeline fit | Reply with 2–3 clarifying questions + invite to short call | Within 24 hours |
| **3. Scoping / Demo** | Discovery call done | Share relevant one-pager (`03-one-page-offers.md`) + run demo | 24–48 hours |
| **4. Proposal Sent** | Scope agreed | Send Proposal + Quotation (`05-templates`) + NDA if needed | 1–3 business days |
| **5. Won / Kickoff** | Approval + deposit cleared | Create project folder, collect CAD/SOPs, lock M1 date | Same day payment clears |
| **6. Build & Review** | Active milestones | Share review builds, collect feedback inside 5-day window | Weekly update |
| **7. Delivered** | Final acceptance + balance paid | Hand over APK/build, source files, docs & local dashboard | Within 24 hours |
| **8. Follow-Up / Expand** | 30 days post-handover | Check performance, request anonymised metrics or referral | 30 days |

---

## B. On-Prem Local Dashboard Operating SOP (Zero-Cloud Option)
For clients who want all operational data to stay strictly inside their site network:

1. **Hosting:** Lightweight local server/PC on the client's office or plant LAN (Windows/Linux) — no public internet required.
2. **Data Captured:**
   - Training module name, batch ID, completion status, total score, missed steps, response time.
   - IoT sensor readings (temperature, vibration, status, threshold breaches).
   - Camera tracking alerts (zone events, anonymised counts/status — configurable).
3. **Languages:** Interface labels & exported summaries toggle cleanly between **English, Tamil (தமிழ்), and Hindi (हिंदी)** (additional regional languages on request).
4. **Exports:** One-click local **CSV / Excel** or **JSON** reports stored inside a client-designated folder.
5. **Backup & Privacy:** Client IT team owns local backups, access passwords, and retention schedules. PrettyForge retains **no copy** of live site operational data after handover unless under an active support agreement.
6. **Project Folder Convention:**
   ```
   [ClientCode]_[ProjectName]_[YYYY]/
     01_Admin_NDA_SOW/
     02_Client_Inputs_CAD_SOP/
     03_Work_In_Progress/
     04_Builds_Releases/
     05_Local_Dashboard_Docs/
     06_Handover_Final/
   ```
