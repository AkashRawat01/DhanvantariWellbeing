To Run the backend Run docker container for db postgress 
user below cmd if container is not there 
 sudo docker run --name dwb-postgres -e POSTGRES_USER=postgres   -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=dwb   -p 5432:5432 -d postgres:16

 then in this directory 
 ~/projects/DhanvantariWellbeing/backend
 run  source venv/bin/activate
 run uvicorn main:app --reload

 This will start the backend