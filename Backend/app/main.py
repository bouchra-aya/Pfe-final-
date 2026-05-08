# Import Base (the parent class of all models) and engine (database connection)
from app.database import Base, engine
from app.routes import router 
from dotenv import load_dotenv
import os
from fastapi.middleware.cors import CORSMiddleware



load_dotenv("../.env")


# Import all models (like User) so SQLAlchemy knows about them
from app import models
# Import FastAPI to create the API application
from fastapi import FastAPI

        
# This line creates all tables in the database based on your models
Base.metadata.create_all(bind=engine)
app = FastAPI()
load_dotenv(dotenv_path="../.env")

# Include the routes defined in routes.py
app.include_router(router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)