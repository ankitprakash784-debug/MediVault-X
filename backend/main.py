from datetime import datetime, timezone

from fastapi import FastAPI, Header, HTTPException
from breach_simulation import run_breach_rehearsal

app = FastAPI(
    title="MediVault X",
    description="Healthcare API Security and Patient Privacy Protection",
    version="0.3.0",
)

# Synthetic demo records only. Never use real patient data here.
PATIENTS = {
    "101": {
        "patient_id": "101",
        "name": "Demo Patient One",
        "records": [
            {"record_id": "R101", "type": "Blood Test", "date": "2026-10-01"}
        ],
        "prescriptions": [
            {"prescription_id": "P101", "medicine": "Demo Medicine A"}
        ],
    },
    "102": {
        "patient_id": "102",
        "name": "Demo Patient Two",
        "records": [
            {"record_id": "R102", "type": "X-Ray", "date": "2026-10-02"}
        ],
        "prescriptions": [
            {"prescription_id": "P102", "medicine": "Demo Medicine B"}
        ],
    },
}

# Prototype-only in-memory audit log. Cleared when the server restarts.
AUDIT_LOG = []


def record_audit_event(
    actor_id: str | None,
    requested_patient_id: str,
    resource: str,
    outcome: str,
) -> None:
    AUDIT_LOG.append(
        {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "actor_id": actor_id,
            "requested_patient_id": requested_patient_id,
            "resource": resource,
            "outcome": outcome,
        }
    )


@app.get("/")
def root():
    return {
        "project": "MediVault X",
        "message": "Backend is running",
        "status": "healthy",
    }


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "MediVault X API"}


def get_demo_patient(x_demo_patient: str | None) -> dict:
    """Demo-only identity header; not real authentication."""
    if not x_demo_patient or x_demo_patient not in PATIENTS:
        raise HTTPException(
            status_code=401,
            detail="Missing or invalid demo identity",
        )
    return PATIENTS[x_demo_patient]


@app.get("/api/patients/me")
def get_my_profile(x_demo_patient: str | None = Header(default=None)):
    patient = get_demo_patient(x_demo_patient)
    return {
        "patient_id": patient["patient_id"],
        "name": patient["name"],
    }


@app.get("/api/patients/{patient_id}/records")
def get_patient_records(
    patient_id: str,
    x_demo_patient: str | None = Header(default=None),
):
    patient = get_demo_patient(x_demo_patient)

    if patient_id != patient["patient_id"]:
        record_audit_event(
            actor_id=patient["patient_id"],
            requested_patient_id=patient_id,
            resource="records",
            outcome="denied",
        )
        raise HTTPException(
            status_code=403,
            detail="Access denied: you are not authorized for this patient's records",
        )

    record_audit_event(
        actor_id=patient["patient_id"],
        requested_patient_id=patient_id,
        resource="records",
        outcome="allowed",
    )
    return {
        "patient_id": patient["patient_id"],
        "records": patient["records"],
    }


@app.get("/api/patients/{patient_id}/prescriptions")
def get_patient_prescriptions(
    patient_id: str,
    x_demo_patient: str | None = Header(default=None),
):
    patient = get_demo_patient(x_demo_patient)

    if patient_id != patient["patient_id"]:
        record_audit_event(
            actor_id=patient["patient_id"],
            requested_patient_id=patient_id,
            resource="prescriptions",
            outcome="denied",
        )
        raise HTTPException(
            status_code=403,
            detail="Access denied: you are not authorized for this patient's prescriptions",
        )

    record_audit_event(
        actor_id=patient["patient_id"],
        requested_patient_id=patient_id,
        resource="prescriptions",
        outcome="allowed",
    )
    return {
        "patient_id": patient["patient_id"],
        "prescriptions": patient["prescriptions"],
    }


@app.get("/api/security/audit-log")
def get_audit_log(x_demo_patient: str | None = Header(default=None)):
    get_demo_patient(x_demo_patient)
    return {"events": AUDIT_LOG}


@app.get("/api/security/breach-rehearsal")
def breach_rehearsal(
    requested_patient_id: str,
    x_demo_patient: str | None = Header(default=None),
):
    patient = get_demo_patient(x_demo_patient)

    result = run_breach_rehearsal(
        actor_id=patient["patient_id"],
        requested_patient_id=requested_patient_id,
    )

    if result.get("status") == "error":
        raise HTTPException(status_code=404, detail=result["message"])

    record_audit_event(
        actor_id=patient["patient_id"],
        requested_patient_id=requested_patient_id,
        resource="breach-rehearsal",
        outcome=result["protected_simulation"]["outcome"],
    )

    return result
