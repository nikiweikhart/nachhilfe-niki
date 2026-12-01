-- Stunden-Ansicht: welche Stunde ist für welchen Schüler freigeschaltet (und ob mit Lösungen).
create table if not exists nh_freigaben (
  nutzer_id uuid not null references nh_nutzer(id) on delete cascade,
  stunde_id text not null,
  loesungen boolean not null default false,
  erstellt timestamptz not null default now(),
  primary key (nutzer_id, stunde_id)
);
alter table nh_freigaben enable row level security;
grant select, insert, update, delete on nh_freigaben to nachhilfe_app;
create policy nh_app on nh_freigaben for all to nachhilfe_app using (true) with check (true);
