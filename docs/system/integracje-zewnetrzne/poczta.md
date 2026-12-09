---
sidebar_position: 4
title: Poczta
---

# Poczta

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Sposoby kontaktu”, „Kanały i ustawienia powiadomień”, „Rodzaje powiadomień” oraz „Rejestracja i logowanie” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Poczta to zewnętrzny serwer pocztowy, przez który system wysyła wiadomości e-mail. Ta strona opisuje, co system wysyła e-mailem, jak wygląda wiadomość, z jakiego adresu wychodzi i co się dzieje, gdy serwer pocztowy jej nie przyjmie.

## Założenia

- System tylko wysyła pocztę. Nie odbiera wiadomości i nie czyta odpowiedzi.
- Adres e-mail konta jest wymagany, więc e-mailem da się napisać do każdej osoby. E-mail jest zawsze ostatnią drogą dostarczenia wiadomości.
- E-mailem przychodzą wiadomości osób, które wybrały e-mail jako kanał powiadomień, oraz wiadomości, których nie udało się dostarczyć na Telegramie.
- Kod potwierdzający adres e-mail w aplikacji wolontariackiej przychodzi zawsze e-mailem, bo osoba nie ma jeszcze konta.
- Wiadomość jest w języku osoby i ma tytuł adekwatny do treści.
- Wszystkie wiadomości e-mail mają wspólny wygląd, który ustawia administrator.
- Wiadomość e-mail, której rodzaj da się wyłączyć, zawiera odnośnik do ustawień powiadomień.
- Każdą wiadomość e-mail system zapisuje razem z wynikiem wysyłki.

## Połączenie z serwerem pocztowym

System nie ma własnego serwera pocztowego. Wysyła pocztę przez serwer organizacji, którego adres i dane dostępu podaje się przy wdrożeniu systemu. Połączenie jest jedno dla całego systemu, wspólne dla wszystkich wydarzeń.

Poczta płynie w jedną stronę: z systemu do serwera pocztowego. Serwer pocztowy nie przekazuje systemowi niczego z powrotem – ani odpowiedzi osób, ani informacji, że adres nie istnieje.

## Co system wysyła e-mailem

Wiadomości wysyłane e-mailem przedstawia tabela 1.

| Wiadomość | Kiedy idzie e-mailem |
| --- | --- |
| Kod logowania | Gdy kanałem powiadomień osoby jest e-mail albo kodu nie da się dostarczyć na Telegramie; także gdy osoba poprosi o to na stronie logowania |
| Kod potwierdzający adres e-mail w aplikacji wolontariackiej | Zawsze |
| Potwierdzenie wysłania aplikacji z listą działów | Zawsze |
| Powiadomienia | Gdy kanałem powiadomień osoby jest e-mail albo powiadomienia nie da się dostarczyć na Telegramie |
| Wiadomość od organizatora wysłana przez Mailer | Gdy organizator wybrał e-mail jako sposób dostarczenia albo wybrał kanał osoby, a jest nim e-mail |

*Tabela 1. Wiadomości wysyłane e-mailem*

Rodzaje powiadomień i to, które z nich osoba może wyłączyć, opisuje strona [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md). Drogę wiadomości między kanałami opisuje strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md), a logowanie kodem – strona [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md).

Wiadomość z kodem logowania zawiera kod, odnośnik do logowania i informację, jak długo kod jest ważny. System wysyła ją także na adres, który nie ma jeszcze konta, gdy wydarzenie pozwala założyć konto przez samo logowanie.

## Adresat i nadawca

System wysyła wiadomość na adres e-mail konta osoby. Osoba ma jeden adres; zmienia go administrator (zob. [Sposoby kontaktu](../wolontariusz/sposoby-kontaktu.md)). Każda osoba dostaje własną wiadomość – adresaci nie widzą nawzajem swoich adresów.

Wiadomości wychodzą z jednego adresu nadawcy, wspólnego dla całego systemu. System nie odbiera poczty przychodzącej na ten adres.

Organizator, który wysyła wiadomość przez [Mailer](../organizator/mailer.md), może ustawić dla niej:

- inny adres nadawcy,
- adres, na który trafiają odpowiedzi,
- adresy, które dostają kopię wiadomości.

Wydarzenie podaje własny adres e-mail do kontaktu. Widzi go każdy przy wyborze wydarzenia; nie jest on adresem nadawcy wiadomości.

## Wygląd wiadomości

Każda wiadomość e-mail składa się z tytułu i treści osadzonych we wspólnym szablonie. Szablon nadaje wiadomościom jednolity wygląd: nagłówek z tytułem, treść i podpis, w kolorach systemu. Administrator ustawia szablon osobno dla każdego języka (zob. [Ustawienia systemowe](../administrator/ustawienia-systemowe.md)).

Zasady:

- system wybiera szablon i treść w języku osoby; gdy brakuje wersji w tym języku, używa języka domyślnego,
- adresy stron w treści stają się odnośnikami,
- odnośnik z wiadomości otwiera konkretną stronę systemu; osoba niezalogowana najpierw się loguje,
- wiadomość, której rodzaj da się wyłączyć, kończy się odnośnikiem do ustawień powiadomień.

Przykładowo, osoba z językiem polskim dostaje powiadomienie o przydziale do zmiany z polskim tytułem, polską treścią i w polskiej wersji szablonu.

## Zapis wysyłki

Każdą wiadomość e-mail system zapisuje: adresata, tytuł, treść, czas, wydarzenie, osobę, która ją wywołała, oraz wynik – wysłana albo niewysłana z powodem. Z tego zapisu korzystają:

- skrzynka powiadomień – osoba widzi w niej wiadomości wysłane do niej wszystkimi kanałami, także niedostarczone; nie widzi kodów logowania ani kodów potwierdzających (zob. [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md)),
- wysyłający – widzi, czy wiadomość została dostarczona i którym kanałem,
- administrator – widzi wszystkie wysłane wiadomości i błędy wysyłki.

„Wysłana” znaczy, że serwer pocztowy przyjął wiadomość. System nie wie, czy wiadomość dotarła do skrzynki osoby ani czy osoba ją otworzyła.

## Gdy wiadomości nie da się wysłać

Wysyłka się nie udaje, gdy serwer pocztowy nie odpowiada albo odrzuca wiadomość. System zapisuje wtedy nieudaną próbę razem z powodem. Dalsze zachowanie przedstawia tabela 2.

| Wiadomość | Co robi system |
| --- | --- |
| Kod logowania | Informuje na stronie logowania, że kodu nie udało się wysłać; osoba prosi o kod ponownie albo loguje się przez dostawcę logowania |
| Kod potwierdzający adres e-mail | Informuje w formularzu aplikacji, że kodu nie udało się wysłać; aplikacja nie zostaje wysłana |
| Powiadomienie | Zostawia je w skrzynce powiadomień jako niedostarczone; czynność, która je wywołała, zostaje wykonana |
| Wiadomość z Mailera | Wysyła ją pozostałym adresatom; wysyłający widzi listę adresów, do których nie dotarła |

*Tabela 2. Zachowanie systemu, gdy wiadomości e-mail nie da się wysłać*

Nieudana wysyłka powiadomienia nie cofa czynności, której dotyczy. Przykładowo, gdy organizator przydziela osobę do zmiany, a serwer pocztowy nie odpowiada, przydział powstaje, a osoba widzi powiadomienie w skrzynce powiadomień.

## Wysyłka do wielu osób

Wiadomość z Mailera do wielu osób system wysyła w tle, po jednej wiadomości na osobę. Żeby serwer pocztowy nie uznał systemu za źródło niechcianej poczty, system rozkłada wysyłkę w czasie: robi odstęp między wiadomościami i dłuższą przerwę po każdej partii. Wysyłający widzi postęp i wynik wysyłki.

## Pytania otwarte

- TODO(pytanie): czy system ma ponawiać wysyłkę e-maila, gdy serwer pocztowy chwilowo nie odpowiada? W wersji 1 nie ponawia; wiadomość zostaje zapisana jako niewysłana.
- TODO(pytanie): co system ma zrobić z powiadomieniem, którego nie da się wysłać e-mailem – wysłać je na Telegramie, jeżeli osoba ma połączone konto? W wersji 1 tak robi; strona „Kanały i ustawienia powiadomień” mówi, że e-mail jest ostatnią drogą dostarczenia.
- TODO(pytanie): czy system ma się dowiadywać o wiadomościach zwróconych przez serwer adresata, np. na nieistniejący adres, i ostrzegać o tym organizatora? W wersji 1 nie wie o zwrotach.
- TODO(pytanie): czy powiadomienia wydarzenia mają wychodzić z adresu tego wydarzenia albo mieć jego adres do kontaktu jako adres odpowiedzi? W wersji 1 wszystkie powiadomienia wychodzą z jednego adresu systemu, bez adresu odpowiedzi.
- TODO(pytanie): kto może zmienić adres nadawcy w Mailerze i czy lista dozwolonych adresów ma być ograniczona? W wersji 1 wysyłający wpisuje dowolny adres.
- TODO(pytanie): czy wiadomości e-mail mają zawierać odnośnik do ustawień powiadomień? W wersji 1 nie zawierają, a osoba nie może wyłączyć żadnego rodzaju powiadomień.
- TODO(pytanie): czy system ma ograniczać liczbę wiadomości e-mail na minutę w całym systemie? W wersji 1 administrator ustawia taki limit (domyślnie 100), ale wysyłka go nie stosuje; działają tylko odstępy w Mailerze.
- TODO(pytanie): czy powiadomienie na urządzenie ma zastępować e-mail? W wersji 1 udane powiadomienie na urządzenie kończy wysyłkę i e-mail nie wychodzi; strona „Kanały i ustawienia powiadomień” mówi, że jest ono dodatkiem.
- TODO(pytanie): jak długo system przechowuje zapis wysłanych wiadomości e-mail, których osoba nie widzi w skrzynce, np. kodów logowania? Skrzynka powiadomień przechowuje wiadomości 365 dni; w wersji 1 zapis obejmuje także treść wiadomości z kodem.
- TODO(pytanie): czy wspólny szablon wiadomości ma być jeden dla systemu, czy osobny dla wydarzenia? W wersji 1 jest jeden, z wersją dla każdego języka.
