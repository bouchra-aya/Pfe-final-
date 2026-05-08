#create the structure of your stored data.
# Import column types and tools from SQLAlchemy
from sqlalchemy import Column, Integer, String

# Import Base (the parent class for all tables) from database.py
from .database import Base


# Define a class called User → this represents a table in the database
class User(Base):

    # This tells SQLAlchemy the name of the table in the database
    __tablename__ = "users"

    # Define a column called "id"
    # Integer → number
    # primary_key=True → this is the unique identifier for each row
    id = Column(Integer, primary_key=True)

    # Define a column called "email"
    # String → text
    # unique=True → no two users can have the same email
    email = Column(String, unique=True)

    # Define a column called "hashed_password"
    # String → stored as text
    # This stores the hashed (not plain) password
    hashed_password = Column(String)