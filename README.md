# prawo-jazdy-zdaj-z-planem
Projekt komercyjnego e-booka i strony sprzedażowej dla kursantów prawa jazdy kat. B.

## Podgląd i publikacja

Uruchom w katalogu repozytorium `python3 -m http.server 8080 --directory public`. Strona jest statyczna i nie wymaga instalacji. W Netlify połącz repozytorium i wybierz gałąź zawierającą stronę. Plik netlify.toml wskazuje katalog public. Nie ustawiaj polecenia budowania.

## Uruchomienie sprzedaży

1. Utwórz produkt cyfrowy w Naffy lub Easycart. Pełny PDF prześlij wyłącznie do panelu platformy. Ustaw cenę i automatyczne udostępnienie po potwierdzeniu płatności.
2. W public/config.js wpisz w sprzedawca i kontakt publiczne dane tekstowe. W regulamin, prywatnosc i prawa wpisz adresy HTTPS właściwych dokumentów lub ich treść. Nie wpisuj sekretów.
3. Ustaw cenaPLN jako liczbę zgodną z koszykiem (część groszową oddziel kropką), dostawa jako opis faktycznego sposobu odbioru i koszyk jako pełny adres HTTPS płatności. Te trzy pola razem aktywują przekierowanie. Przyciski w nagłówku i pierwszej sekcji prowadzą do oferty, a przycisk w ofercie do koszyka.
4. Przed promocją sprawdź dane, warunki sprzedaży, cenę i pełną ścieżkę płatności oraz dostarczenia pliku w trybie testowym operatora. Publikuj tylko katalog public.

Podgląd zawiera okładkę i strony 3, 10, 30 w formacie WebP. Czcionka Manrope oraz ikony Lucide mają licencje w public/LICENSE i public/LICENSE-icons.
