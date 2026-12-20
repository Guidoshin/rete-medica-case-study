# Rete Medica · Patient app and COT area

**Product design case study by Guido Interlandi.** Patient app and care-coordination area for Rete Medica, a digital platform for Italy's *Case della Comunità*, the new public community health centres.

![Rete Medica patient app: home, booking and home visit](media/cover.jpg)

**Live demos** (sample data, no backend):

- 📱 [Patient app](https://Guidoshin.github.io/rete-medica-case-study/demos/patient-app/). Best on a phone: open it in Safari and choose *Add to Home Screen*.
- 🖥️ [COT area](https://Guidoshin.github.io/rete-medica-case-study/demos/cot/). Sign in with the pre-filled details, then tap *Usa il codice di esempio*.

The demos are in Italian, like the product.

---

## At a glance

| | |
|---|---|
| **Product** | Rete Medica: management software for Case della Comunità and doctors, a patient app, and a COT area for care transitions. The platform is in production with Italian public health authorities (ASP). |
| **My role** | Product designer. I owned the patient app and the COT area end to end: flows, UI, the iOS MVP PRD, coded prototypes and the developer handoff. |
| **Scope shown here** | 20 patient-app screens and 5 COT screens, both built as working prototypes |
| **Tools** | Figma, FigJam, Notion, Claude with Figma MCP, vanilla JS, Playwright |

## The problem

Italy is rebuilding local healthcare around *Case della Comunità*: one per area, with family doctors, specialists, nurses and labs under one roof. A *Centrale Operativa Territoriale* (COT) for each district of about 100,000 people coordinates patients moving between hospital, local services and home.

For citizens, three things are hard today:

1. **Booking** an exam their doctor prescribed, at a place nearby, without calling or queueing.
2. **Looking after someone else.** Adult children manage appointments for elderly parents and for their kids.
3. **Coming home from hospital.** Home nursing, rehab or a community hospital bed get arranged by phone, and families can't see what is happening.

## Key design decisions

### 1. Sign up in seconds, verify identity once

Italian law requires the national digital identity, SPID or CIE, for public online services. Asking for it at the front door loses people, though.

- **Decision:** a tiered model, close to the NHS App's. Anyone can create an account with email, Apple or Google plus their tax code, and book for themselves. Health data (reports, prescriptions, messages, family members) unlocks after a single SPID or CIE check.
- **Returning users** see one button: *Accedi con Face ID*.
- **The real SPID flow:** the official list of the 12 identity providers, in random order as the AgID guidelines require. The provider's own login page is never imitated.

| Welcome | Real SPID providers | Verify once |
|---|---|---|
| ![](media/app/01-welcome.png) | ![](media/app/03-spid.png) | ![](media/app/20-verify-gate.png) |

### 2. Book for your family, with the right legal basis

Caregivers book with their own SPID; the person they book for doesn't need the app.

- **Children:** the parent signs a self-declaration of parental responsibility.
- **Adults:** a signed delegation plus an ID document. The Casa della Comunità checks them within two working days, and booking is allowed meanwhile.
- **People under guardianship:** the court order.

| Who is the booking for? | Add a family member | Booking for grandpa |
|---|---|---|
| ![](media/app/08-for-whom.png) | ![](media/app/16-add-family.png) | ![](media/app/09-booking-family.png) |

### 3. Find a place nearby, and trust the rating

Patients compare Case della Comunità with accredited private labs and diagnostic centres.

- **Ratings:** Rete Medica's verified reviews sit next to the Google rating, never averaged with it. Google's terms forbid caching or merging Places data, and an average would hide where each score comes from.
- **Prices:** none in the app. A note explains that the patient pays only the *ticket* at the facility, if one is due.

| Search and sort | Booking | Facilities near you |
|---|---|---|
| ![](media/app/06-esami.png) | ![](media/app/07-booking.png) | ![](media/app/17-facilities.png) |

### 4. The doctor stays in the loop: AI suggests, a person decides

- **Doctor's note on results:** an out-of-range result arrives with the doctor's note and a one-tap link to book the follow-up test.
- **Trends:** results are shown as a trend line, not a lone number.
- **Messages:** the chat says plainly who answers and when, and that emergencies go to 112.

| Doctor's alert | Chat | Trend |
|---|---|---|
| ![](media/app/05-push.png) | ![](media/app/12-chat.png) | ![](media/app/18-trend.png) |

### 5. One case, two views: the patient app and the COT

When the COT arranges a home visit, the family sees the same case in the app:

- who requested it;
- which team is assigned;
- the time window;
- the nurse's name.

On the COT side, staff manage the transition:

- referrals with deadlines;
- the multidimensional assessment (UVM) and the care plan the whole team signs;
- free places in community hospitals, care homes and hospices.

The software suggests a setting, and the team decides.

| Home visit (patient) | COT dashboard |
|---|---|
| ![](media/app/15-home-visit.png) | ![](media/cot/02-dashboard.png) |

| Case timeline and suggested setting | UVM assessment and care plan |
|---|---|
| ![](media/cot/03-case.png) | ![](media/cot/04-uvm.png) |

## The booking flow

![Booking flow: home, search, booking for a family member, confirmation, chat, records](media/booking-flow.gif)

## How I worked

1. **Research and flows.** I mapped patients, caregivers, doctors and COT staff in FigJam and checked how MioDottore, Doctolib and the NHS App handle access and family accounts.
2. **Design in Figma**, on the product's design system: IBM Plex Sans and Sora, with separate patient and staff themes.
3. **Coded prototypes from day one.** I used Claude with the Figma MCP to turn screens into a single-file PWA installable on iPhone, so stakeholders could try the flows on their own phones during meetings.
4. **Tested every flow** with scripted Playwright click-throughs on an iPhone-size viewport before each review.
5. **Handoff:** a Notion PRD for the iOS MVP (in and out of scope, requirements, open questions for the health authority), plus developer notes for each new route and role.

## About this repository

- The demos run entirely in the browser with **sample data**: no real patients, no backend, no network calls.
- The production platform, backend, internal documents and business material are **not** part of this repository.
- Names of people and facilities in the demos are examples.
- The SPID button and identity-provider logos come from AgID's official kit (see `demos/patient-app/idp/SPID-BUTTON-LICENSE.md`).

Published with the permission of Rete Medica S.R.L. See [LICENSE](LICENSE).
