# PostgreSQL Database Guide

This project uses a PostgreSQL database running in a Docker container for development and testing. Follow these steps to set up and interact with the database.

---

## 1. Start PostgreSQL with Docker

From the project root, run:

```sh
docker-compose up -d
```

This will start a PostgreSQL container with the default credentials:

- **Host:** localhost
- **Port:** 5432
- **User:** root
- **Password:** root
- **Database:** InventoryDB

---

## 2. Connect to PostgreSQL

### Option A: Using psql from the Host (if installed)

```sh
psql -h localhost -U root -d InventoryDB
```
Enter password: `root`

### Option B: Using psql Inside the Docker Container

1. Find your container name:
    ```sh
    docker ps
    ```
2. Access the container shell:
    ```sh
    docker exec -it <container_name> bash
    ```
3. Connect to PostgreSQL:
    ```sh
    psql -U root -d InventoryDB
    ```

---

## 3. Common Database Commands

- **List all tables:**
    ```
    \dt
    ```
- **Show table schema:**
    ```
    \d <table_name>
    ```
- **Query table data:**
    ```
    SELECT * FROM <table_name>;
    ```
- **Exit psql:**
    ```
    \q
    ```

---

## 4. Using a GUI (Optional)

You can use tools like **pgAdmin** or **DBeaver** to connect:

- Host: `localhost`
- Port: `5432`
- User: `root`
- Password: `root`
- Database: `InventoryDB`

---

## 5. Stopping the Database

To stop the PostgreSQL container:

```sh
docker-compose down
```

---

## 6. Troubleshooting

- Make sure Docker is running.
- Ensure port 5432 is not used by another service.
- If you change credentials in `docker-compose.yml`, update your NestJS config accordingly.

---
