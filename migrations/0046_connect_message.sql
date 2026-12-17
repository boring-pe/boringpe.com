-- A Connect request is a message, not an appointment.
alter table connect_requests alter column organisation drop not null;
alter table connect_requests alter column phone drop not null;
alter table connect_requests alter column topic drop not null;
alter table connect_requests alter column slot_at drop not null;
