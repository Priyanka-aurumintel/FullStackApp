from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from . import models, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

# ✅ Add it here after app creation
@app.get("/")
def read_root():
    return {"message": "Welcome to my full stack app"}

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/items")
def get_items(db: Session = Depends(get_db)):
    return db.query(models.Item).all()

@app.post("/items")
def add_item(name: str, db: Session = Depends(get_db)):
    new_item = models.Item(name=name)
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item
