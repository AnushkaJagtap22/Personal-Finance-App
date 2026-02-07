from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import datetime, timedelta
from fastapi.middleware.cors import CORSMiddleware
import models, schemas
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/transactions", response_model=schemas.Transaction)
def create_transaction(transaction: schemas.TransactionCreate, db: Session = Depends(get_db)):
    db_transaction = models.Transaction(**transaction.model_dump())
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    return db_transaction

@app.get("/transactions", response_model=List[schemas.Transaction])
def read_transactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    transactions = db.query(models.Transaction).offset(skip).limit(limit).all()
    return transactions

@app.get("/report/weekly")
def get_weekly_report(db: Session = Depends(get_db)):
    today = datetime.utcnow()
    start_of_week = today - timedelta(days=today.weekday())
    
    # Simple aggregation logic (can be refined to be daily breakdown)
    # This example returns total credit/debit for the current week
    
    weekly_stats = db.query(
        models.Transaction.type,
        func.sum(models.Transaction.amount)
    ).filter(models.Transaction.date >= start_of_week).group_by(models.Transaction.type).all()
    
    result = {"credit": 0, "debit": 0}
    for type_, amount in weekly_stats:
        result[type_] = amount
        
    return result
