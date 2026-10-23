from typing import Any


# Synthetic demo data only. Never use real patient records.
DEMO_PATIENTS = {
    "101": {
        "patient_id": "101",
        "records": [{"record_id": "R101", "type": "Blood Test"}],
    },
    "102": {
        "patient_id": "102",
        "records": [{"record_id": "R102", "type": "X-Ray"}],
    },
}


def run_breach_rehearsal(
    actor_id: str,
    requested_patient_id: str,
) -> dict[str, Any]:
    """
    Compare a simulated vulnerable access check with the protected
    object-level authorization rule. Does not access a real system.
    """
    if actor_id not in DEMO_PATIENTS:
        return {
            "status": "error",
            "message": "Unknown demo actor ID",
        }

    if requested_patient_id not in DEMO_PATIENTS:
        return {
            "status": "error",
            "message": "Unknown demo patient ID",
        }

    # Counterfactual vulnerable model: checks only whether the
    # requested patient exists, not whether the actor owns the record.
    vulnerable_would_allow = requested_patient_id in DEMO_PATIENTS

    # Protected model: enforce object-level ownership.
    protected_allows = actor_id == requested_patient_id

    return {
        "scenario": {
            "actor_id": actor_id,
            "requested_patient_id": requested_patient_id,
        },
        "vulnerable_simulation": {
            "would_allow": vulnerable_would_allow,
            "explanation": (
                "The simulated vulnerable model checks existence "
                "but does not enforce patient ownership."
            ),
        },
        "protected_simulation": {
            "allowed": protected_allows,
            "outcome": "allowed" if protected_allows else "denied",
            "explanation": (
                "Object-level ownership check passed."
                if protected_allows
                else "Access denied because the actor does not own this patient's records."
            ),
        },
        "is_counterfactual_demo": True,
        "uses_synthetic_data_only": True,
    }
