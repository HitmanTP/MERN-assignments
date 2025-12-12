CREATE DATABASE project;
use project;

#creating the tables
create table users(
email varchar(20) unique,
password varchar(20),
role enum ("admin","student")
);

create table courses(
course_id int primary key,
course_name varchar(20),
discription varchar(20),
fees int,
start_date date,
end_date date,
video_expire_days int
);
drop table courses;

create table students(
reg_no int primary key auto_increment,
name varchar(20),
email varchar(20),
CONSTRAINT email_fk  
FOREIGN KEY (email) REFERENCES users(email),
course_id int ,
constraint student_course_id
foreign key (course_id) references courses(course_id),

mobile_no int,
profile_pic blob
);
drop table  students;


create table videos(
video_id int primary key,
course_id int ,
constraint course_id_fk
 foreign key (course_id) references courses(course_id),
title varchar(20),
description varchar(20),
youtube_url varchar(30),
added_at date
);

drop table videos;

show tables;


INSERT INTO courses (course_id, course_name, discription, fees, start_date, end_date, video_expire_days)
 VALUES 
(1, 'IIT-MERN-2025', 'MERN', 4000, '2025-12-20', '2026-01-20', 30),
(7, 'AI', 'AI Course', 10000, '2025-12-24', '2026-01-24', 5),
(8, 'Android', 'Android Dev', 9999, '2025-12-24', '2026-01-24', 7),
(11, 'python', 'I py', 10000, '2025-12-24', '2026-01-24', 20),
(3, 'IIT-MERN-July', 'MERN July', 4000, '2025-07-20', '2025-08-20', 30);

select * from courses;
select * from students;

INSERT INTO users (email, password, role) VALUES 
('s1', 'pass123', 'student'), 
('s2', 'pass123', 'student'), 
('s3', 'pass123', 'student'), 
('admin@test.com', 'admin123', 'admin'), 
('john@test.com', 'pass123', 'student'); 

select * from users;


INSERT INTO students (name, email, mobile_no, course_id) VALUES 
( 'student1', 's1', '123456', 1),   
( 'student3', 's3', '123456', 1),  
('student2', 's2', '123456', 3),   
('John Doe', 'john@test.com', '9876543', 7); 

truncate table videos;
INSERT INTO videos (video_id, title, added_at, course_id) VALUES 
(12, 'MERN video 6', '2025-11-26', 1), 
(14, 'MERN 10', '2025-11-26', 1),     
(15, 'Intro to AI', '2025-12-25', 7),  
(16, 'Python Basics', '2025-12-25', 11); 


# solving the queries!!

#question 1
select * from courses 
where start_date> curdate();

#question 2
select  c.course_name, s.reg_no, s.name, s.email, s.mobile_no,c.course_id
from  students as s
inner join courses as c on c.course_id=s.course_id;


#question 3
select s.*, c.* from courses as c
join students as s on s.course_id = c.course_id
where s.email ="s1";


#question 4

SELECT
  c.course_id,
  c.course_name,
  c.start_date,
  c.end_date,
  c.video_expire_days,
  JSON_ARRAYAGG(
    JSON_OBJECT(
      'video_id', v.video_id,
      'title', v.title,
      'added_at', DATE_FORMAT(v.added_at, '%Y-%m-%d %H:%i:%s')
    )
  ) AS active_videos
FROM students s
JOIN courses c ON s.course_id = c.course_id
LEFT JOIN videos v
  ON v.course_id = c.course_id
  AND DATE_ADD(v.added_at, INTERVAL c.video_expire_days DAY) >= NOW()
WHERE s.email = email
GROUP BY c.course_id, c.course_name, c.start_date, c.end_date, c.video_expire_days;
