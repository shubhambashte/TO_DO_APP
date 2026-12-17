CREATE DATABASE TODO_APP;
USE TODO_APP;
CREATE TABLE TASKS(
            Id INT AUTO_INCREMENT PRIMARY KEY,
            task_name varchar(255) not null,
            priority enum('low','medium','high')
            default 'low',
            due_date DATE NULL,
            completed BOOLEAN DEFAULT FALSE,
            created_at timestamp default
current_timestamp
);