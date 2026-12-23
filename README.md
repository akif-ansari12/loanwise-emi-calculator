# LoanWise – Loan EMI Calculator

A full-stack EMI calculator that helps users calculate monthly loan installments, total interest, and total repayment.

## Features
- Calculate monthly EMI.
- View total interest and repayment.
- Input validation.
- Save and view calculation history.
- Responsive React interface.

## Tech Stack
- **Frontend:** React, Vite, Axios
- **Backend:** Python, Django REST Framework
- **Database:** PostgreSQL

## API Endpoints
- `POST /api/calculate/` – Calculate EMI.
- `GET /api/history/` – View calculation history.

## Local Setup

**Backend**
```bash
cd backend
python -m venv venv
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

Create `backend/.env` using `backend/.env.example` before starting the backend.

## GitHub
[LoanWise Repository](https://github.com/akif-ansari12/loanwise-emi-calculator)