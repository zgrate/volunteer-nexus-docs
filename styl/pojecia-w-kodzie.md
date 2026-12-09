# Pojęcia w kodzie

Plik roboczy dla AI: które pojęcie ze [słownika](../docs/system/slownik.md) odpowiada której nazwie w kodzie. Kolumna została przeniesiona tutaj ze słownika, żeby opublikowany słownik zawierał tylko definicje. Mapowanie nie było weryfikowane wiersz po wierszu — przed użyciem sprawdź w kodzie.

## Słowa, których nie używamy

Kolumna „Nie używamy” przeniesiona ze słownika.

| Zamiast | Piszemy | Uwagi |
| --- | --- | --- |
| Volunteer CRM | Volunteer Nexus | nazwa systemu |
| niedostępność | niedyspozycyjność | w interfejsie występują oba warianty |
| świadczenie | benefit | |
| osoba zarządzająca zmianami (działu), planujący, organizator (przy planowaniu zmian) | operator zmian | osoba z uprawnieniem „zarządzanie zmianami działu” |
| godziny przydziału, benefity oparte na godzinach przydziału | karta godzin, benefity oparte na karcie godzin | to ta sama rzecz |
| benefity oparte na poziomach | benefity oparte na deklarowanym poziomie | |
| poziom (przypisywany przez organizatora, `EventBenefitLevel`) | grupa benefitów | „poziom” to tylko poziom deklarowany przez osobę |

## Nazwy w kodzie

| Pojęcie | W kodzie |
| --- | --- |
| wolontariusz | `User` |
| wydarzenie | `Event` |
| uczestnictwo | `Participation` |
| dział, sekcja | `Department` |
| zespół | `Team` |
| członkostwo w dziale | `DepartmentMembership` |
| grupa dostępu | `AccessGroup` |
| aplikacja (do działu) | `VolunteerApplication` |
| stan aplikacji | `VolunteerApplication.status` (`pending`, `accepted`, `rejected`); stanów „wycofana” i „czeka na dział główny” w v1 nie ma |
| notatka wewnętrzna | `VolunteerApplication.review_note`; w v1 to jedyne pole, powodu odrzucenia nie ma |
| rozpatrujący | w v1 administrator wydarzenia (`user_can_administer`) |
| konto | `User` |
| konto nieaktywne | `User.is_active = False` |
| Centrum informacji | `InformationHubPage` |
| zmiana | `Shift` |
| stanowisko | `ShiftPosition` |
| zadanie | `ShiftTask` |
| lokalizacja | `ShiftLocation` |
| szablon zmiany | `ShiftTemplate` |
| reguła | `ShiftRule` |
| siatka godzin | `Department.shift_planning_mode = "continuous"`, `backend/shifts/grid.py` |
| tryb planowania | `Department.ShiftPlanningMode` (`standard`, `continuous`) |
| odcinek | `GRID_SLOT_MINUTES = 30` |
| kategoria służby | `ShiftGridCategory` |
| blokada | `ShiftGridCategory.is_blackout` |
| wymaganie obsady | `ShiftGridRequirement`, `ShiftGridRequirementCategory` |
| adnotacja | `ScheduleAnnotation` |
| przydział | `ShiftAssignment` |
| zastępstwo | `ShiftAssignment.replaces` |
| obecność | `ShiftAssignment.attendance_status` |
| rezygnacja z przydziału | w v1 anulowanie przydziału przez wolontariusza w `backend/shifts/views.py`, termin `Event.shift_self_unassign_closes_at` |
| prośba o rezygnację | w v1 nie ma |
| zamiana zmiany | w v1 nie ma |
| powiadomienie w systemie | w v1 nie ma |
| szablon reguł | `ShiftRuleTemplate`, `ShiftRuleGroup` |
| sprawdzenie stałe | `ASSIGNMENT_RULE_ORDER` w `backend/shifts/rule_engine.py` |
| pominięcie warunku | `ShiftAssignment.overridden`, `rule_overrides` |
| samodzielny zapis | `ShiftPosition.self_assign_enabled` |
| termin samodzielnego zapisu | `Event.shift_self_assign_closes_at` |
| termin samodzielnego wypisania | `Event.shift_self_unassign_closes_at` |
| eksport do kalendarza | w v1 nie ma |
| zrealizowana deklaracja | do sprawdzenia |
| przelicznik | `Event.declared_hours_before_rate`, `declared_hours_during_rate`, `declared_hours_after_rate` |
| termin wyboru benefitów | `Event.benefit_selection_opens_at`, `benefit_selection_closes_at` |
| termin wyłączenia | w v1 nie ma |
| moduł wydarzenia | `Event.is_*_enabled`, `Event.is_*_enabled_admin_only` (`backend/events/models.py`) |
| zakres uprawnienia | do sprawdzenia |
| bot systemu | `AppSettings.telegram_bot_token`, `telegram_bot_username` (`backend/core/models.py`) |
| operator zmian | `Department.shift_operators` |
| godziny zaplanowane | `backend/shifts/hours.py` |
| okno planowania zmian | `Event.shift_window()` |
| ekran Conops | `ConopsScreen` |
| niedyspozycyjność | `UserUnavailability` |
| niedyspozycyjność pełna, warunkowa | `UserUnavailability.unavailability_type` (`full`, `conditional`) |
| termin zgłaszania | `Event.unavailability_self_service_opens_at`, `unavailability_self_service_closes_at` |
| przyjazd i wyjazd | `VolunteerArrivalDeparture` |
| dyspozytor | `dispatch_requests` |
| zgłoszenie | `DispatchRequest` |
| umowa | `Agreement` |
| grupa umów | `AgreementGroup` |
| zgoda RODO | `Agreement` z `type="gdpr_consent"` |
| zgoda na dłuższe przetwarzanie danych | `Agreement` z `type="gdpr_permanent_processing"` |
| podpisujący | `AgreementSigner` (w interfejsie v1: „sygnatariusz”) |
| kolejka podpisów | `AgreementSigner.order` |
| rodzaj podpisu | `Agreement.SignatureType` (`acceptance`, `physical`, `qualified`, `trusted_profile`, `other`) |
| prośba o podpis | `Agreement.requested_at`, `requested_by` |
| odesłanie do poprawy | `return_to_previous_signer` w `backend/agreements/services.py` |
| cofnięcie podpisu | w v1 nie ma |
| weryfikacja umowy | `Agreement.is_verified` |
| zwolnienie z umowy | `AgreementGroupExemption` (w interfejsie v1: „Niewymagana”) |
| zaświadczenie | w v1 `GeneratedDocument` bez umowy albo `Agreement`, której osoba nie podpisuje |
| samodzielne generowanie | w v1 nie ma |
| bot zgłoszeń | `DispatchBot` |
| ekran Live | frontend, `/live` |
| benefit | `Benefit` |
| grupa benefitów | `EventBenefitLevel` (w interfejsie v1 „poziom”); przypisanie osoby: `VolunteerEventBenefits.assigned_level`; benefity grupy: `Benefit.levels`; widoczność na liście: `EventBenefitLevel.is_visible_in_global_levels`, `Event.hide_global_levels_list` |
| poziom benefitów | w v1 nie ma; jego rolę pełnią grupy benefitów z wymaganiem w opisie, np. „Poziom 1: minimum 10 godzin” |
| Karta Godzin | `WorkedHoursEntry` |
| przepracowane godziny | `WorkedHoursEntry` |
| zadeklarowane godziny | `VolunteerEventBenefits.declared_hours_before`, `_during`, `_after`; rozdział na działy przez organizatora: `DeclaredHoursAssignment` |
| blokada deklaracji | `VolunteerEventBenefits.hours_declaration_locked` |
| korekta punktów | `VolunteerEventBenefits.manual_points_adjustment` |
| punkty KC | `VolunteerEventBenefits.total_points`, `used_points`, `available_points`; punkty grupy: `EventBenefitLevel.points_awarded` |
| prośba o zmianę deklaracji | w v1 nie ma |
| benefity oparte na karcie godzin | `Event.is_extended_hours_system_enabled` |
| benefity oparte na deklarowanym poziomie | w v1 nie ma: osoba nie deklaruje poziomu, organizator przypisuje ją do grupy benefitów (`EventBenefitLevel`); stałego zestawu benefitów ani wymaganych godzin nie ma |
| szablon dokumentu | `DocumentTemplate` |
| wygenerowany dokument | `GeneratedDocument` |
| notatka | `Note` |
| pole niestandardowe | `CustomFieldDefinition` |
| klucz API | `UserApiKey` |
| dziennik audytu | `AuditLog` |
| panel administracyjny | frontend, `/admin` |
| harmonogram Foxcons | `FoxconsHall`, `FoxconsScheduleEntry` |
| punkt programu | `FoxconsScheduleEntry` |
| stanowisko rejestracji | `counter/` (w interfejsie: „licznik rejestracji Foxcons”) |
| Foxcons | `backend/services/foxcons.py` |
| interfejs | `frontend/` |
| serwer | `backend/` |
| aplikacja (moduł serwera) | aplikacja Django, np. `backend/shifts/` |
| zadanie w tle | zadania Celery, `backend/*/tasks.py` |
| dostawca logowania | `allauth.socialaccount.providers.openid_connect`, `backend/services/oidc.py` |
| plik prywatny | `private_storage`, `agreements.auth.private_file_auth_function` |
| historia zmian | `django-simple-history`, modele `Historical…` |
| aplikacja PWA | `frontend/src/sw.ts`, `vite-plugin-pwa` |
| powiadomienie na urządzenie | `PushSubscription`, `backend/services/web_push.py` |
| kopia zapasowa | `docker/backup/` |
| skrzynka powiadomień | `OutboundMessageLog` (`backend/core/models.py`) – do sprawdzenia |
| przypomnienie o zmianie | `ShiftReminderNotification` |
| Mailer | `BulkEmailTask` |
| numer telefonu | w v1 nie ma |
