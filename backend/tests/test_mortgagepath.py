"""MortgagePath backend tests."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://path-to-mortgage.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health
def test_health(client):
    r = client.get(f"{API}/health", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert data["status"] == "ok"


# Snapshot - first-time buyer happy path
def test_snapshot_ftb_success(client):
    payload = {
        "journey": "first_time_buyer",
        "property_value": 300000, "deposit": 30000, "term_years": 25,
        "interest_rate": 4.75, "income_1": 45000, "income_2": 0,
        "monthly_commitments": 250, "dependants": 0,
        "email": "test@example.com", "consent": True, "broker_optin": False,
    }
    r = client.post(f"{API}/snapshot", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "id" in data
    assert "results" in data
    res = data["results"]
    assert abs(res["loan_amount"] - 270000) < 1
    assert abs(res["ltv_pct"] - 90) < 0.01
    assert res["monthly_repayment"] > 0
    assert isinstance(res["next_steps"], list) and len(res["next_steps"]) > 0
    assert res["affordability_comment"]
    assert res["deposit_comment"]
    assert res["ltv_comment"]
    assert "email_sent" in data


# Snapshot - consent false -> 400
def test_snapshot_no_consent_400(client):
    payload = {
        "journey": "first_time_buyer",
        "property_value": 300000, "deposit": 30000, "term_years": 25,
        "interest_rate": 4.75, "income_1": 45000, "income_2": 0,
        "monthly_commitments": 250, "dependants": 0,
        "email": "test@example.com", "consent": False,
    }
    r = client.post(f"{API}/snapshot", json=payload, timeout=15)
    assert r.status_code == 400


# Snapshot - remortgage uses current_mortgage_balance and produces equity message
def test_snapshot_remortgage(client):
    payload = {
        "journey": "remortgage",
        "property_value": 400000, "deposit": 0,
        "current_mortgage_balance": 200000,
        "term_years": 20, "interest_rate": 4.5,
        "income_1": 60000, "income_2": 0,
        "monthly_commitments": 100, "dependants": 0,
        "email": "test@example.com", "consent": True,
    }
    r = client.post(f"{API}/snapshot", json=payload, timeout=20)
    assert r.status_code == 200, r.text
    res = r.json()["results"]
    assert res["loan_amount"] == 200000
    assert abs(res["ltv_pct"] - 50) < 0.01
    assert "equity" in res["deposit_comment"].lower()


# Contact - valid + missing fields
def test_contact_valid(client):
    payload = {"name": "Test User", "email": "test@example.com",
               "message": "Hello there, this is a test message."}
    r = client.post(f"{API}/contact", json=payload, timeout=20)
    assert r.status_code == 200
    assert r.json()["ok"] is True


def test_contact_missing_fields(client):
    r = client.post(f"{API}/contact", json={"name": "x"}, timeout=10)
    assert r.status_code == 422


# Analytics
def test_analytics_event(client):
    r = client.post(f"{API}/analytics/event",
                    json={"name": "home_view", "properties": {"src": "test"}}, timeout=10)
    assert r.status_code == 200
    assert r.json()["ok"] is True


# CSV export
def test_snapshot_export_csv(client):
    r = client.get(f"{API}/snapshot/export", timeout=20)
    assert r.status_code == 200
    assert "text/csv" in r.headers.get("content-type", "")
    body = r.text
    assert "created_at" in body and "loan_amount" in body and "ltv_pct" in body
