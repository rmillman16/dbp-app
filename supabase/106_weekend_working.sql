-- =====================================================================
-- 106 - Weekend working on the programme
-- A programme gets a master "Weekend working" switch (Programme > Tools). With it on, any task ticked "Works weekends"
-- counts Saturdays and Sundays as working days, so it can start, run and finish on them. Everything else stays Monday to Friday.
-- Safe to run more than once. No existing data is lost.
-- =====================================================================

alter table programmes      add column if not exists weekend_working boolean not null default false;
alter table programme_tasks add column if not exists weekend         boolean not null default false;
