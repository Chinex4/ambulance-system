CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mat_no VARCHAR(20) UNIQUE NOT NULL,
    full_name TEXT,
    phone VARCHAR(20),
    role VARCHAR(10) CHECK (role IN ('student','paramedic','admin')),
    password_hash TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE ambulances (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plate VARCHAR(10) UNIQUE NOT NULL,
    status VARCHAR(15) CHECK (status IN ('available','dispatched','maintenance')),
    lat FLOAT,
    lng FLOAT,
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE emergencies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES users(id),
    type VARCHAR(30),
    lat FLOAT,
    lng FLOAT,
    address TEXT,
    status VARCHAR(20) CHECK (status IN ('pending','dispatched','on_scene','completed','cancelled')),
    ambulance_id UUID REFERENCES ambulances(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    emergency_id UUID REFERENCES emergencies(id),
    status_change VARCHAR(30),
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMP DEFAULT NOW()
);