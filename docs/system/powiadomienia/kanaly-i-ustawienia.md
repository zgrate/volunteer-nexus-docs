---
sidebar_position: 2
title: Kanały i ustawienia powiadomień
---

# Kanały i ustawienia powiadomień

Ta strona opisuje, którym kanałem system wysyła osobie wiadomość i gdzie osoba widzi wiadomości, które dostała. To, jakie wiadomości system wysyła, opisuje strona [Rodzaje powiadomień](rodzaje-powiadomien.md).

## Droga wiadomości

Osoba wybiera w profilu kanał powiadomień: e-mail albo Telegram. Telegram można wybrać dopiero po połączeniu konta (zob. [Telegram](../integracje-zewnetrzne/telegram.md)). Drogę wiadomości przedstawia rysunek 1.

```mermaid
flowchart TD
    A[System ma wiadomość dla osoby] --> B{Wydarzenie albo osoba wyłączyły ten rodzaj powiadomień?}
    B -- tak --> C[Wiadomość nie jest wysyłana]
    B -- nie --> J{Powiadomienie w systemie?}
    J -- tak --> K[Tylko skrzynka powiadomień]
    J -- nie --> D[Wysyłka kanałem wybranym przez osobę: e-mail albo Telegram]
    D --> H{Udało się dostarczyć?}
    H -- nie --> I[Wysyłka e-mailem]
    H -- tak --> E{Powiadomienia na urządzenie włączone?}
    I --> E
    E -- tak --> F[Dodatkowo powiadomienie na urządzenie]
    E -- nie --> G[Koniec]
```

*Rys. 1. Droga wiadomości od systemu do osoby*

Gdy wydarzenie wyłączy rodzaj powiadomień, system nie wysyła tej wiadomości żadnym kanałem: e-mailem, na Telegramie ani jako powiadomienia na urządzenie (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md#powiadomienia)).

Które powiadomienia przychodzą tylko do skrzynki powiadomień, opisuje strona [Rodzaje powiadomień](rodzaje-powiadomien.md#powiadomienia-w-systemie).

Gdy wiadomości nie da się dostarczyć wybranym kanałem, np. osoba zablokowała bota na Telegramie, system wysyła ją e-mailem. E-mail jest zawsze ostatnią drogą dostarczenia.

Kod logowania przychodzi kanałem wybranym przez osobę, tak jak inne wiadomości (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md#logowanie-kodem)). Kod potwierdzający adres e-mail w aplikacji wolontariackiej i potwierdzenie wysłania aplikacji przychodzą zawsze e-mailem.

Powiadomienie na urządzenie jest dodatkiem do wybranego kanału, a nie osobnym kanałem. Osoba włącza je osobno na każdym urządzeniu. Może to zrobić w przeglądarce; nie musi instalować systemu jako aplikacji. Osoba może wysłać na urządzenie powiadomienie próbne. Powiadomienie po kliknięciu otwiera stronę systemu, której dotyczy.

Każde powiadomienie ma tytuł adekwatny do treści, tak aby osoba wiedziała, czego dotyczy, bez otwierania wiadomości. Wiadomość jest w języku, który osoba wybrała w profilu (zob. [Profil wolontariusza](../wolontariusz/profil.md#język-i-ustawienia-lokalizacyjne)). Odnośnik z wiadomości otwiera konkretną stronę systemu; osoba niezalogowana najpierw się loguje.

Wiadomość e-mail, której rodzaj da się wyłączyć, zawiera odnośnik do ustawień powiadomień.

Wysyłający widzi, czy wiadomość została dostarczona i którym kanałem.

## Skrzynka powiadomień

Skrzynka powiadomień pokazuje treść każdej wiadomości i to, czy osoba ją przeczytała; licznik nieprzeczytanych wiadomości jest widoczny na każdej stronie. Skrzynka pokazuje też powiadomienia w systemie, a nie pokazuje kodów logowania ani kodów potwierdzających.

System przechowuje wiadomości w skrzynce 365 dni. Osoba może wcześniej usunąć te, które sama wybierze.

## Pytania otwarte

- TODO(pytanie): co system robi, gdy powiadomienia na urządzenie nie da się dostarczyć, np. urządzenie przestało je przyjmować – wyłącza je na tym urządzeniu i informuje osobę?
- TODO(pytanie): czy usunięcie wiadomości ze skrzynki przez osobę usuwa też zapis wysyłki, który widzą wysyłający i administrator?
- TODO(pytanie): czy kliknięcie powiadomienia na urządzenie oznacza wiadomość w skrzynce jako przeczytaną?
