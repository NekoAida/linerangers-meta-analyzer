from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Dict, Any
import models
from database import get_db

router = APIRouter(prefix="/api/meta", tags=["meta"])

@router.get("/pvp")
def get_pvp_meta(db: Session = Depends(get_db)) -> Dict[str, Any]:
    # Top 20 Rangers
    rangers_usage = db.query(
        models.Ranger, func.count(models.PvPTrackerTeam.id).label("usage_count")
    ).join(
        models.PvPTrackerTeam, models.Ranger.id == models.PvPTrackerTeam.ranger_id
    ).group_by(models.Ranger.id).order_by(func.count(models.PvPTrackerTeam.id).desc()).limit(20).all()
    
    top_rangers = [
        {"ranger": r[0], "usage_count": r[1]} for r in rangers_usage
    ]
    
    # Top 20 Weapons
    weapons_usage = db.query(
        models.Gear, func.count(models.PvPTrackerTeam.id).label("usage_count")
    ).join(
        models.PvPTrackerTeam, models.Gear.id == models.PvPTrackerTeam.weapon_id
    ).group_by(models.Gear.id).order_by(func.count(models.PvPTrackerTeam.id).desc()).limit(20).all()
    
    top_weapons = [
        {"gear": g[0], "usage_count": g[1]} for g in weapons_usage
    ]
    
    return {
        "top_rangers": top_rangers,
        "top_weapons": top_weapons
    }
