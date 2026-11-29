-- Anmelde-Sperre: nach 5 falschen Passwörtern 15 Minuten gesperrt (für bestehende Datenbanken)
alter table nh_nutzer add column if not exists fehlversuche int not null default 0;
alter table nh_nutzer add column if not exists gesperrt_bis timestamptz;
