#connecting python to the database and creating a session for it

# Import the function used to create a connection to the database
from sqlalchemy import create_engine

# Import tools to create sessions and define models (tables)
from sqlalchemy.orm import sessionmaker, declarative_base


# This is the database location (connection string)
# "sqlite" → we are using SQLite database
# "///" → required format
# "./food_security.db" → file will be created in the current folder
DATABASE_URL = "sqlite:///./food_security.db"


# Create the database engine (the connection to the database)
engine = create_engine(
    DATABASE_URL,  # tells SQLAlchemy which database to use

    # This is required for SQLite when using FastAPI (multi-threading)
    # It allows the database to be accessed safely across different threads
    connect_args={"check_same_thread": False}
)


# Create a "session factory"
# A session is what we use to interact with the database (read/write data)
SessionLocal = sessionmaker(
    autocommit=False,  # do NOT automatically save changes (we control commit manually)
    autoflush=False,   # do NOT automatically send changes to DB unless we decide
    bind=engine        # connect this session factory to our database engine
)


# Create a base class for all database models (tables)
# Every table in models.py will inherit from this Base
Base = declarative_base()


# This function provides a database session to routes (FastAPI dependency)
def get_db():
    # Create a new database session
    db = SessionLocal()

    try:
        # Give the session to the route (FastAPI will use it)
        yield db

    finally:
        # This ALWAYS runs (even if error happens)
        # It closes the session to avoid memory leaks and connection issues
        db.close()