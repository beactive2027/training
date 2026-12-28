# Dad's Training Book

Polskojęzyczny, responsywny dziennik treningowy. Strona działa jako statyczna aplikacja na GitHub Pages.

## Co jest w wersji startowej?
- Panel główny, lista ćwiczeń i historia wyników.
- Karty ćwiczeń z instrukcjami, seriami, powtórzeniami i przerwą.
- Formularz zapisu ciężaru, serii, powtórzeń i notatek.
- Lokalny zapis w przeglądarce (działa od razu).
- Opcjonalna synchronizacja pomiędzy urządzeniami przez Supabase.
- Pole `video` w `app.js`, do którego dodasz link do nagrania MP4.

## 1. Opublikuj stronę przez GitHub Pages
1. Zaloguj się do GitHub i utwórz nowe publiczne repozytorium, np. `dads-training-book`.
2. Rozpakuj ZIP i wgraj do repozytorium pliki `index.html`, `styles.css`, `app.js` i `README.md` (mogą być w katalogu głównym repozytorium).
3. Otwórz **Settings → Pages**.
4. W sekcji **Build and deployment** wybierz **Deploy from a branch**.
5. Wybierz branch `main` i folder `/ (root)`, a następnie kliknij **Save**.
6. Po chwili strona będzie dostępna pod adresem `https://TWOJ_LOGIN.github.io/dads-training-book/`.

## 2. Włącz synchronizację na telefonie i komputerze (Supabase)
Strona jest gotowa do połączenia z Supabase. Bez konfiguracji dane zapisują się lokalnie w przeglądarce. Aby wyniki były wspólne na różnych urządzeniach:

1. Utwórz darmowy projekt w [Supabase](https://supabase.com/).
2. W panelu projektu otwórz **SQL Editor** i wykonaj poniższy SQL.
3. W **Project Settings → API** skopiuj Project URL i klucz `anon` / `publishable`.
4. W pliku `app.js` wstaw te wartości do `SUPABASE_URL` i `SUPABASE_ANON_KEY`.
5. Zapisz zmiany w GitHub. Po ponownym wdrożeniu strona będzie synchronizować wpisy z bazą.

### SQL do Supabase
```sql
create table if not exists public.training_logs (
  id uuid primary key default gen_random_uuid(),
  exercise_id text not null,
  exercise_name text not null,
  weight numeric,
  sets integer not null,
  reps text not null,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.training_logs enable row level security;

-- Prosty wariant dla prywatnej strony rodzinnej:
-- każdy, kto zna adres strony, może odczytywać i dodawać wpisy.
-- Nie przechowuj tu danych wrażliwych.
create policy "Allow public read training logs"
on public.training_logs for select
to anon
using (true);

create policy "Allow public insert training logs"
on public.training_logs for insert
to anon
with check (true);
```

**Ważne:** ten najprostszy wariant synchronizacji nie wymaga logowania, ale każdy, kto zna adres strony i ma dostęp do publicznego klucza aplikacji, może odczytać i dodawać wpisy. Nie umieszczaj tam prywatnych danych. Jeśli chcesz, w kolejnym kroku dodamy logowanie (np. konto tylko dla taty) i ograniczymy dostęp do jego danych. Nigdy nie umieszczaj klucza `service_role` w kodzie strony.

## 3. Dodaj własne nagrania
Najłatwiej umieścić krótkie filmy MP4 w repozytorium, np. w folderze `videos/`, a następnie ustawić w `app.js` adres pliku:
```js
video: "videos/przysiad.mp4"
```
Możesz też użyć linku do publicznego hostingu wideo. Pamiętaj, że GitHub ma limity rozmiaru plików; większe nagrania lepiej hostować osobno.

## 4. Edytuj listę ćwiczeń
W pliku `app.js` znajdź tablicę `exercises`. Każdy obiekt zawiera:
- `name` — nazwa ćwiczenia
- `category` — partia mięśniowa
- `description` — krótki opis
- `steps` — instrukcja krok po kroku
- `sets`, `reps`, `rest` — zalecenia
- `video` — ścieżka lub URL do filmu

To jest szablon techniczny, a nie indywidualna porada medyczna ani gotowy plan dostosowany do stanu zdrowia. Dobór ćwiczeń i obciążeń powinien odpowiadać możliwościom taty.
