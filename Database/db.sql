-- Create database
CREATE DATABASE IF NOT EXISTS travel_planner;
USE travel_planner;

-- Users table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) UNIQUE NOT NULL,
    password VARCHAR(30) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trips table
CREATE TABLE trips (
    trip_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    start_location VARCHAR(20) NOT NULL,
    destination VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Activities table (polymorphic: handles all activity types)
CREATE TABLE activities (
    activity_id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT NOT NULL,
    start_location VARCHAR(20) NOT NULL,
    destination VARCHAR(20) NOT NULL,
    activity_date INT NOT NULL,  -- YYYYMMDD format
    activity_time DECIMAL(4,2) NOT NULL,  -- HH.MM format
    activity_type INT NOT NULL,  -- 1:flight, 2:hotel, 3:tourist, 4:transport
    
    -- Flight fields
    flight_source VARCHAR(20),
    flight_destination VARCHAR(20),
    flight_price INT,
    flight_number INT,
    
    -- Hotel fields
    hotel_name VARCHAR(20),
    hotel_location VARCHAR(20),
    hotel_price INT,
    
    -- Tourist location fields
    tourist_name VARCHAR(20),
    tourist_location VARCHAR(20),
    entry_fee INT,
    
    -- Transport fields
    transport_type VARCHAR(20),
    transport_price INT,
    
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE
);

-- Navigation steps table
CREATE TABLE navigation_steps (
    step_id INT AUTO_INCREMENT PRIMARY KEY,
    activity_id INT NOT NULL,
    step_order INT NOT NULL,
    direction VARCHAR(100) NOT NULL,
    distance INT NOT NULL,
    FOREIGN KEY (activity_id) REFERENCES activities(activity_id) ON DELETE CASCADE,
    INDEX idx_activity_order (activity_id, step_order)
);

-- Insert initial users
INSERT INTO users (username, password) VALUES
('alice_johnson', 'alice123'),
('bob_wanderer', 'bob456'),
('carol_family', 'carol789'),
('david_luxury', 'david999'),
('emma_adventure', 'emma321');

-- Insert trips for Alice
INSERT INTO trips (user_id, start_location, destination) VALUES
(1, 'New York', 'London'),
(1, 'London', 'Paris');

-- Insert activities for Alice's Trip 1 (New York to London)
INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    flight_source, flight_destination, flight_price, flight_number
) VALUES (
    1, 'New York', 'London', 20240315, 9.30, 1,
    'JFK', 'LHR', 850, 1234
);

INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    hotel_name, hotel_location, hotel_price
) VALUES (
    1, 'London', 'Hilton Hotel', 20240315, 14.00, 2,
    'Hilton', 'London City Center', 350
);

INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    tourist_name, tourist_location, entry_fee
) VALUES (
    1, 'Hilton Hotel', 'Business Center', 20240316, 10.00, 3,
    'Tech Conference', 'London Business Center', 200
);

-- Insert navigation steps for Alice's Flight activity (activity_id = 1)
INSERT INTO navigation_steps (activity_id, step_order, direction, distance) VALUES
(1, 1, 'Check-in at Terminal 4', 0),
(1, 2, 'Proceed to Gate B23', 500);

-- Insert navigation steps for Alice's Hotel activity (activity_id = 2)
INSERT INTO navigation_steps (activity_id, step_order, direction, distance) VALUES
(2, 1, 'Take Heathrow Express to Paddington', 25000),
(2, 2, 'Take Taxi to Hotel', 5000);

-- Insert activities for Alice's Trip 2 (London to Paris)
INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    transport_type, transport_price
) VALUES (
    2, 'London', 'Paris', 20240320, 8.00, 4,
    'Eurostar Train', 180
);

INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    hotel_name, hotel_location, hotel_price
) VALUES (
    2, 'Paris', 'Le Meurice', 20240320, 12.00, 2,
    'Le Meurice', 'Paris Center', 450
);

-- Insert trips for Bob
INSERT INTO trips (user_id, start_location, destination) VALUES
(2, 'Delhi', 'Mumbai');

-- Insert activities for Bob's trip
INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    flight_source, flight_destination, flight_price, flight_number
) VALUES (
    3, 'Delhi', 'Mumbai', 20240401, 6.00, 1,
    'DEL', 'BOM', 120, 5678
);

INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    hotel_name, hotel_location, hotel_price
) VALUES (
    3, 'Mumbai', 'Zostel Hostel', 20240401, 11.00, 2,
    'Zostel', 'Andheri West', 25
);

INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    tourist_name, tourist_location, entry_fee
) VALUES (
    3, 'Zostel Hostel', 'Gateway of India', 20240402, 16.00, 3,
    'Gateway of India', 'Colaba', 0
);

INSERT INTO activities (
    trip_id, start_location, destination, activity_date, activity_time, activity_type,
    transport_type, transport_price
) VALUES (
    3, 'Gateway of India', 'Elephanta Caves', 20240403, 9.00, 4,
    'Ferry', 200
);

-- Insert navigation steps for Bob's activities
INSERT INTO navigation_steps (activity_id, step_order, direction, distance) VALUES
(4, 1, 'Reach Airport by 4:30 AM', 0),
(4, 2, 'Domestic Departure Gate', 300),
(5, 1, 'Take Metro from Airport', 8000),
(5, 2, 'Walk to Hostel', 500);

-- Continue with similar inserts for other users (Carol, David, Emma)...

-- View all data (useful for testing)
SELECT 
    u.username,
    t.start_location AS trip_start,
    t.destination AS trip_dest,
    a.start_location AS activity_start,
    a.destination AS activity_dest,
    a.activity_date,
    a.activity_time,
    CASE a.activity_type
        WHEN 1 THEN CONCAT('Flight: ', a.flight_source, ' -> ', a.flight_destination)
        WHEN 2 THEN CONCAT('Hotel: ', a.hotel_name)
        WHEN 3 THEN CONCAT('Tourist: ', a.tourist_name)
        WHEN 4 THEN CONCAT('Transport: ', a.transport_type)
    END AS activity_details
FROM users u
JOIN trips t ON u.user_id = t.user_id
JOIN activities a ON t.trip_id = a.trip_id
ORDER BY u.username, t.trip_id, a.activity_date, a.activity_time;