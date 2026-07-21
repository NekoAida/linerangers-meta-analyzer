from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class RangerBase(BaseModel):
    name: str
    element: Optional[str] = None
    type: Optional[str] = None
    mineral_cost: Optional[int] = None
    move_speed: Optional[int] = None
    attack_range: Optional[int] = None

class RangerResponse(RangerBase):
    id: int
    class Config:
        from_attributes = True

class GearEffectResponse(BaseModel):
    stat_name: str
    base_value: Optional[float] = None
    max_value: Optional[float] = None
    constraint: Optional[str] = None

    class Config:
        from_attributes = True

class GearResponse(BaseModel):
    id: int
    name: str
    gear_type: str
    grade_level: Optional[int] = None
    effects: List[GearEffectResponse] = []

    class Config:
        from_attributes = True

class RecommendedGears(BaseModel):
    weapon: Optional[GearResponse] = None
    armor: Optional[GearResponse] = None
    accessory: Optional[GearResponse] = None

class TeamAnalyzeRequest(BaseModel):
    rangers: List[int] # List of ranger IDs

class TacticalFlaw(BaseModel):
    issue: str
    suggestion: str

class TeamAnalyzeResponse(BaseModel):
    flaws: List[TacticalFlaw]
    score: int
