CREATE DATABASE IF NOT EXISTS schooldb;
USE schooldb;

DROP TABLE IF EXISTS student_subjects;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS subjects;
DROP TABLE IF EXISTS teachers;

CREATE TABLE teachers (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

CREATE TABLE subjects (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  credits INT NOT NULL,
  teacher_id VARCHAR(36),
  FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE SET NULL
);

CREATE TABLE students (
  id VARCHAR(36) PRIMARY KEY,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  document_type ENUM('CC','TI','PASSPORT'),
  document_number VARCHAR(50)
);

CREATE TABLE student_subjects (
  student_id VARCHAR(36),
  subject_id VARCHAR(36),
  PRIMARY KEY (student_id, subject_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
);

INSERT INTO teachers (id, name) VALUES
('t1', 'Maria Perez'),
('t2', 'Carlos Gomez'),
('t3', 'Laura Fernandez'),
('t4', 'Jose Martinez'),
('t5', 'Antonio Lopez');

INSERT INTO subjects (id, name, credits, teacher_id) VALUES
('s1', 'Matematicas', 3, 't1'),
('s2', 'Fisica', 3, 't1'),
('s3', 'Historia', 3, 't2'),
('s4', 'Geografia', 3, 't2'),
('s5', 'Quimica', 3, 't3'),
('s6', 'Biologia', 3, 't3'),
('s7', 'Lengua Espanola', 3, 't4'),
('s8', 'Literatura', 3, 't4'),
('s9', 'Ingles', 3, 't5'),
('s10', 'Frances', 3, 't5');

