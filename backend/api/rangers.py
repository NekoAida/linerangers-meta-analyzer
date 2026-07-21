from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import models, schemas
from database import get_db

router = APIRouter(prefix="/api/rangers", tags=["rangers"])

@router.get("/", response_model=List[schemas.RangerResponse])
def get_rangers(
    element: Optional[str] = Query(None, description="Filter by element (e.g., Fire, Water)"),
    type: Optional[str] = Query(None, description="Filter by type (e.g., Strength, Agility)"),
    db: Session = Depends(get_db)
):
    query = db.query(models.Ranger)
    if element:
        query = query.filter(models.Ranger.element.ilike(f"%{element}%"))
    if type:
        query = query.filter(models.Ranger.type.ilike(f"%{type}%"))
    
    return query.all()
