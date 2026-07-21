from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from database import get_db

router = APIRouter(prefix="/api/team", tags=["team"])

@router.post("/analyze", response_model=schemas.TeamAnalyzeResponse)
def analyze_team(request: schemas.TeamAnalyzeRequest, db: Session = Depends(get_db)):
    rangers = db.query(models.Ranger).filter(models.Ranger.id.in_(request.rangers)).all()
    
    flaws = []
    
    # Check for Invincibility
    has_invincibility = False
    for ranger in rangers:
        for skill in ranger.skills:
            if skill.effect_type and "invincible" in skill.effect_type.lower():
                has_invincibility = True
                break
    
    if not has_invincibility:
        flaws.append(
            schemas.TacticalFlaw(
                issue="Missing Invincibility Buff",
                suggestion="Consider adding a ranger with an Invincibility skill (e.g., Croc King) to protect your team from burst damage."
            )
        )
        
    # Check for Element Synergy (Placeholder logic)
    elements = set([r.element for r in rangers if r.element])
    if len(elements) < 3:
        flaws.append(
            schemas.TacticalFlaw(
                issue="Low Element Synergy",
                suggestion="Your team lacks elemental diversity. Add Rangers of different elements to counter various enemy types."
            )
        )
        
    score = 100 - (len(flaws) * 15)
    
    return schemas.TeamAnalyzeResponse(
        flaws=flaws,
        score=max(0, score)
    )
