# ParaSight Firestore Schema

## Overview
This application uses Firestore as a primary datastore. Data is organized into two primary collections:
- `jumpRecords` - stores details of operational and training jumps.
- `testJumpers` - stores records of dedicated test jumpers and their evaluations.

Summary metrics and analytics reports are dynamically aggregated from these collections.

---

## Collection: `jumpRecords`
Each document stores details of a single parachute jump.

### Document ID
- Format: `JR-###` (e.g. `JR-001`, `JR-087`)
- The document ID is unique and corresponds to the record entry order.

### Fields
- `id` (string) – matches the document ID.
- `slNo` (number) – sequential serial number (1, 2, 3...).
- `jumperName` (string) – full name of the jumper.
- `agencyBelonging` (string) – agency the jumper belongs to (e.g., `IAF`, `Army`, `Navy`, `Special Forces`, `Coast Guard`).
- `aircraft` (string) – aircraft model used (e.g., `C130J`, `C-17`, `An-32`, `Mi-17`, `IL-76`).
- `jumpDate` (string) – ISO date string in `YYYY-MM-DD` format.
- `jumpCount` (number) – jumper's cumulative jump count (experience level) at the time of the jump.
- `jumpType` (string) – insertion style, one of `HALO` (High Altitude Low Opening), `HAHO` (High Altitude High Opening), `Night Jump`, or `Free Fall`.
- `dropAltitude` (number) – exit altitude in feet (e.g. `12000`, `25000`).
- `deploymentAltitude` (number) – parachute canopy deployment altitude in feet (e.g. `3500`, `4500`).
- `speed` (number) – aircraft horizontal speed in knots (e.g. `130`, `180`).
- `parachuteSystem` (string) – canopy system designation (e.g. `MCPS-T1`, `AHDP-V2`).
- `systemType` (string) – system classification, either `MCPS` or `AHDP`.

### Example Document
```json
{
  "id": "JR-001",
  "slNo": 1,
  "jumperName": "Rahul Kumar",
  "agencyBelonging": "IAF",
  "aircraft": "C130J",
  "jumpDate": "2025-06-01",
  "jumpCount": 145,
  "jumpType": "HALO",
  "dropAltitude": 25000,
  "deploymentAltitude": 4000,
  "speed": 180,
  "parachuteSystem": "MCPS",
  "systemType": "MCPS"
}
```

---

## Collection: `testJumpers`
Each document stores the profile and jump statistics of an active test jumper.

### Document ID
- Format: `TJ-###` (e.g. `TJ-001`, `TJ-002`)
- The document ID is unique and sequential.

### Fields
- `id` (string) – matches the document ID.
- `name` (string) – full name of the test jumper.
- `agency` (string) – agency the jumper belongs to (e.g., `IAF`, `Army`, `Navy`, `Special Forces`, `Coast Guard`).
- `systemTested` (string) – the specific parachute system model tested.
- `testDate` (string) – ISO date string of the test jump in `YYYY-MM-DD` format.
- `jumpCount` (number) – total number of test jumps performed by this jumper.
- `remarks` (string) – qualitative observations and feedback from the test.

### Example Document
```json
{
  "id": "TJ-001",
  "name": "Vikram Singh",
  "agency": "Army",
  "systemTested": "AHDP-V2",
  "testDate": "2025-06-15",
  "jumpCount": 84,
  "remarks": "Excellent deployment stability, steady descent profile."
}
```

---

## Seed Script
The database is initialized and managed using the `seedData.js` script at the project root.
Running `npm run seed` clears all legacy collections (`training`, `missions`, `parajumpers`) as well as the new `jumpRecords` and `testJumpers` collections, then writes newly generated datasets of 10 jump records and 10 test jumper records.
