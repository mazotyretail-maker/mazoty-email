# Mazoty Mail — eerste PWA-ontwerp

Deze map bevat de eerste visuele PWA-versie voor `sales@mazoty.nl`.

## Status
- Spammap toegevoegd aan de navigatie (wordt gevuld zodra de TransIP-mailverbinding actief is).
- Het aangeleverde Mazoty Email-logo is verwerkt als woordmerk en als basis voor de PWA-appiconen.
- Responsieve mailboxinterface en installeerbare PWA-basis.
- Voorbeeldberichten zijn fictief en uitsluitend bedoeld om de interface te tonen.
- Er is nog geen IMAP/SMTP-verbinding, authenticatie of echte verzending/ontvangst.
- Vul geen TransIP-wachtwoord in deze demo in.

## Volgende technische stap
Een beveiligde servercomponent bouwen die IMAP/SMTP afhandelt en geheimen buiten de browser bewaart. Daarna koppelen we de interface aan de echte mailbox.

- In het venster Nieuw bericht kun je meerdere bijlagen selecteren en vóór verzending weer verwijderen. Echte verzending van bijlagen vereist nog de TransIP-backend.

- In het opstelvenster is de dubbele aanduiding verwijderd; alleen de knop 'Bestand toevoegen' blijft zichtbaar.

## Accountinstellingen
- Instellingenvenster met profiel, mailboxen, handtekeningen, meldingen, filters, gebruikers, beveiliging en weergave.
- Persoonlijke voorkeuren, gebruikerslijst en filterregels worden lokaal in de browser opgeslagen.
- Dit is nog geen echte gebruikersauthenticatie of autorisatie. Gebruikers toevoegen in deze versie registreert alleen een lokale vermelding; het verleent geen toegang.
- Mailboxbeheer, tweestapsverificatie en serverregels worden pas actief na implementatie van de beveiligde backend en TransIP-koppeling.


## PWA-installatie
- Publiceer deze map op een website via HTTPS (of test lokaal via localhost).
- Open de website in Chrome op Android en kies **Installeren** of **Toevoegen aan startscherm**.
- De app-shell wordt gecachet en kan daarna offline openen. E-mail ophalen en verzenden werkt offline niet.
- Deze versie bevat nog geen actieve TransIP-mailverbinding.
