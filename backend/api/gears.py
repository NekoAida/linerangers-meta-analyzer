from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from database import get_db

router = APIRouter(prefix="/api/gears", tags=["gears"])

def calculate_gear_score(gear, ranger_type: str) -> float:
    score = 0.0
    for effect in gear.effects:
        # Constraint Check
        if effect.constraint:
            if f"[{ranger_type}]" not in effect.constraint:
                return 0.0 # Strict mismatch, gear is excluded
        
        # Base weight
        weight = 1.0
        stat_name = effect.stat_name.lower()
        
        # Weighted Scoring based on Ranger Type
        if ranger_type.lower() == "strength":
            if "hp" in stat_name or "defense" in stat_name or "skill resistance" in stat_name:
                weight = 2.0
            elif "critical" in stat_name:
                weight = 0.5
        elif ranger_type.lower() == "agility":
            if "physical attack" in stat_name or "skill evade" in stat_name or "skill hit" in stat_name:
                weight = 2.0
        elif ranger_type.lower() == "intelligence":
            if "magical attack" in stat_name or "skill damage" in stat_name or "skill duration" in stat_name:
                weight = 2.0
        
        # Simply add base_value * weight (a naive approach, can be normalized later)
        val = effect.max_value if effect.max_value else (effect.base_value if effect.base_value else 0)
        score += val * weight
        
    return score

@router.get("/recommend/{ranger_id}", response_model=schemas.RecommendedGears)
def recommend_gears(ranger_id: int, db: Session = Depends(get_db)):
    ranger = db.query(models.Ranger).filter(models.Ranger.id == ranger_id).first()
    if not ranger:
        raise HTTPException(status_code=404, detail="Ranger not found")
        
    all_gears = db.query(models.Gear).all()
    
    weapons = []
    armors = []
    accessories = []
    
    for gear in all_gears:
        score = calculate_gear_score(gear, ranger.type)
        if score > 0:
            if gear.gear_type.lower() == "weapon":
                weapons.append((score, gear))
            elif gear.gear_type.lower() == "armor":
                armors.append((score, gear))
            elif gear.gear_type.lower() == "accessory":
                accessories.append((score, gear))
                
    # Sort and pick top
    weapons.sort(key=lambda x: x[0], reverse=True)
    armors.sort(key=lambda x: x[0], reverse=True)
    accessories.sort(key=lambda x: x[0], reverse=True)
    
    return schemas.RecommendedGears(
        weapon=weapons[0][1] if weapons else None,
        armor=armors[0][1] if armors else None,
        accessory=accessories[0][1] if accessories else None
    )
