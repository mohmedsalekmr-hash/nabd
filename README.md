# Nabd · نبض — the live pulse of cities

Citizens report city problems on a live 3D map; each report is routed to the institution in charge, and the public sees who responds fastest. Nouakchott is the first live city. Built for Supabase Builder Day Nouakchott (UN SDG 11).

- Frontend: static HTML/JS, MapLibre GL (globe + 3D columns), deployed on Vercel (`web/`).
- Backend: Supabase Postgres + RLS, Auth, Realtime (postgres changes + presence), Storage, SQL functions for stats and the institution leaderboard (`sql/`).
