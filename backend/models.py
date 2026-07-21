from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Ranger(Base):
    __tablename__ = "rangers"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    element = Column(String) # Fire, Water, Wood, Light, Dark
    type = Column(String) # Strength, Agility, Intelligence
    mineral_cost = Column(Integer)
    move_speed = Column(Integer)
    attack_range = Column(Integer)
    
    skills = relationship("Skill", back_populates="ranger")

class Skill(Base):
    __tablename__ = "skills"
    
    id = Column(Integer, primary_key=True, index=True)
    ranger_id = Column(Integer, ForeignKey("rangers.id"))
    skill_name = Column(String, nullable=False)
    effect_type = Column(String) # Stun, Silence, Invincible, etc.
    percentage_value = Column(Float)
    duration_seconds = Column(Float)
    
    ranger = relationship("Ranger", back_populates="skills")

class Gear(Base):
    __tablename__ = "gears"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    gear_type = Column(String) # Weapon, Armor, Accessory
    grade_level = Column(Integer) # 1-9
    
    effects = relationship("GearEffect", back_populates="gear")

class GearEffect(Base):
    __tablename__ = "gear_effects"
    
    id = Column(Integer, primary_key=True, index=True)
    gear_id = Column(Integer, ForeignKey("gears.id"))
    stat_name = Column(String, nullable=False) # e.g. Skill Evade Rate
    base_value = Column(Float)
    max_value = Column(Float)
    constraint = Column(String) # e.g. [Agility]
    
    gear = relationship("Gear", back_populates="effects")

class PvPTrackerPlayer(Base):
    __tablename__ = "pvp_tracker_players"
    
    id = Column(Integer, primary_key=True, index=True)
    rank = Column(Integer, index=True)
    player_name = Column(String, index=True)
    guild = Column(String)
    league = Column(String) # Legend, Master, Diamond
    points = Column(Integer)
    recorded_at = Column(DateTime, default=datetime.utcnow)
    
    teams = relationship("PvPTrackerTeam", back_populates="player")

class PvPTrackerTeam(Base):
    __tablename__ = "pvp_tracker_teams"
    
    id = Column(Integer, primary_key=True, index=True)
    player_id = Column(Integer, ForeignKey("pvp_tracker_players.id"))
    team_type = Column(String) # Primary, Secondary
    slot_number = Column(Integer) # 1-5
    ranger_id = Column(Integer, ForeignKey("rangers.id"), nullable=True)
    weapon_id = Column(Integer, ForeignKey("gears.id"), nullable=True)
    armor_id = Column(Integer, ForeignKey("gears.id"), nullable=True)
    accessory_id = Column(Integer, ForeignKey("gears.id"), nullable=True)
    
    player = relationship("PvPTrackerPlayer", back_populates="teams")

class Material(Base):
    __tablename__ = "materials"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    rarity = Column(Integer) # 1-5 Stars
    material_type = Column(String) # Chip, Fragment, Crystal, Gemstone
