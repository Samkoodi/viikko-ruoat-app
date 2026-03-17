# Viikkoruoat app

Tama projekti on tehty niin, etta se toimii hyvin iPhonessa kevyena selainappina.

## Miten taman saa iPhoneen

1. Julkaise tama kansio staattisena sivuna, esimerkiksi GitHub Pagesiin tai Netlifyyn.
2. Avaa julkaistu osoite iPhonen Safarissa.
3. Valitse `Jaa` -> `Lisaa Koti-valikkoon`.
4. Appi avautuu kotinaytolta melkein kuten natiivi appi.

## Mita projektissa on valmiina

- Responsiivinen kayttoliittyma pienelle naytolle
- PWA-manifesti
- Service worker offline-kayttoa varten
- Kotinayttoon lisattava selainappi
- Viikkokohtaiset ostoslistan valinnat tallessa selaimen paikallisessa muistissa
- Ruokalista erillisessa tiedostossa `ruokalista-data.js`, jotta yllapito on helppoa

## Seuraavat suositellut vaiheet

- Lisataan viikkojen muokkaus suoraan kayttoliittymasta
- Lisataan oma "Tama viikko" -nakyma
- Julkaistaan appi verkkoon testiosoitteeseen

## Miten paivitat ruokalistaa

- Avaa tiedosto `ruokalista-data.js`
- Muokkaa viikon nimea, ruokia tai kauppalistaa siita tiedostosta
- Appin toiminnallinen logiikka on tiedostossa `app.js`, joten tavalliset sisaltopaivitykset eivat vaadi siihen koskemista
