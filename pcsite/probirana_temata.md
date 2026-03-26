# Přehled probíraných témat – IT Kvíz (Maturitní příprava)

Tento dokument slouží jako detailní rozpis všech odborných oblastí a konceptů, které jsou pokryty v rámci 350 otázek IT Kvízu rozděleného do 5 hlavních kategorií. Poslouží jako osnova pro úspěšnou přípravu.

---

## 1. Programování (Programming)
*Zaměřeno na algoritmizaci, datové struktury a pochopení nízkoúrovňových i vysokoúrovňových principů.*

- **Proměnné a datové typy:** Statické a dynamické typování, integer, float, boolean, char, varchar.
- **Řízení toku (Control Flow):** Cykly (for, while, do-while), větvení (if, else, switch), rekurze a její úskalí (Stack Overflow).
- **Základní i pokročilé datové struktury:** Pole (Arrays), Lineární seznamy (Linked Lists), Hash tabulky (Slovníky), Zásobník (LIFO/Stack) a Fronta (FIFO/Queue).
- **Objektově orientované programování (OOP):** Zapouzdření (Encapsulation), Dědičnost (Inheritance), Polymorfismus, Abstrakce (Abstraktní třídy vs. Interfacy). Přímočaré využití konstruktorů (např. metoda `__init__`).
- **Nízkoúrovňové koncepty (C/C++):** Ukazatele (Pointers), správa paměti na haldě (Heap - malloc/free) a na zásobníku (Stack), garbage collection.
- **Algoritmy a složitost:** Třídicí algoritmy (Bubble Sort, Quick Sort, Merge Sort) a hledání (Lineární vs. Binární vyhledávání). Odhady časové složitosti (Big-O notace).
- **Návrhové vzory a principy:** SOLID principy a konvence tvorby udržitelného kódu.

---

## 2. Hardware a Architektura PC (Hardware)
*Zaměřeno na fyzické i logické komponenty zajišťující výpočetní výkon zařízení a jejich kooperaci.*

- **Procesor (CPU):** Architektura von Neumannova a Harvardská struktura. Frekvence, jádra (threads vs. physical cores), vyrovnávací paměť (L1/L2/L3 Cache), registry, FPU vs. ALU bloky. Roli a propustnost FSB.
- **Operační paměti (RAM):** Technologie DDR (SRAM vs. DRAM reknoví), rozdíly mezi volatilní a trvalou pamětí, ECC paměti (korekce chyb).
- **Úložiště:** HDD (magnetické plotny, mechanické seekování) vs. SSD (NAND flash bloky, řadiče, IOPS výkon). Souborové systémy.
- **Základní desky a sběrnice:** Sběrnice, PCIe (Peripheral Component Interconnect Express) linky, Northbridge vs. Southbridge (dnes SoC PCH řešení).
- **Grafické karty (GPU):** Zaměření na masivně paralelní operace, floating-point výpočty a grafickou paměť VRAM, shadery.
- **Zdrojová jednotka (PSU):** Certifikace, dodávání stejnosměrného (DC) napětí převodem pro napájení komponent ze sítě (AC).
- **Logické obvody (Boolean Logic):** Hradla AND, OR, XOR, NOT, NAND a NOR – základy digitálního světa a tabulek pravdivosti.

---

## 3. Počítačové sítě (Computer Networks)
*Zaměřeno na fyzickou a logickou vrstvu propojování počítačů a síťovou bezpečnost.*

- **Síťové modely:** Kompletní 7vrstvý model **OSI** (Fyzická až Aplikační) a standardizovaný logický balíček **TCP/IP** (Linková až Aplikační vrstva).
- **Zařízení sítí:** Switch a router obvody a principy, bridge, rozbočovač (Hub) a kolizní domény, VLAN oddělování.
- **IP Adresování a Routing:** Architektura IPv4 a IPv6, Třídy IP adres, MAC adresa vs. IP adresa. Mechanika masky sítě, proces **Subnetting** (dělení podsítí skrze CIDR), privátní rozsahy NAT/PAT a public IP.
- **Přenosové protokoly (Transportní vrstva):** Rozdíl mezi TCP (spolehlivý stavový 3-way handshake datový přenos) a UDP (nespolehlivý, bleskový, connectionless datagram).
- **Služby L7 (Aplikační vrstva):** Protokoly DNS (Domain Name System pro stromové DNS záznamy), DHCP (Dynamické přidělování IP adres a Lease time konfigurace), HTTP a struktury HTTPS šifrování, SMTP.
- **Diagnostika a příkazy:** PING a ICMP zprávy, Traceroute logiky po skocích v CLI, ARP dotazování do cache k detekci logiky v LAN.
- **Zabezpečení (Bezpečnost):** Firewall pravidla (filtrace na síťových vrstvách), VPN tunely k ochraně před man-in-the-middle logikou napříč porty 443.

---

## 4. Webové technologie (Web Technologies)
*Zaměřeno na softwarové vrstvy stojící za klient-server modelem a webovým vývojem i datovými toky v prohlížeči.*

- **Značkovací jazyk (HTML5):** DOM struktura (Document Object Model), block vs. inline elementy, SEO semantika (užívání správných tagů namísto prostých divů).
- **Stylizování (CSS3):** Přístupy k posicování, responzivní layouty – detailní pojetí Flexboxu a CSS Gridu, specifické mediální dotazy (Media queries @media), stavové pseudotřídy (jako :hover) a křížená absolutní či fixní pozice pro view panel.
- **Funkční jazyky a interaktivita (JavaScript & ES6+):** Událostně řízený model v single-threaded prostředí prohlížeče, manipulace DOMu, Scope a Closures logiky (Hoisting v proměnných vs let a const pole).
- **Asynchronní JS (APIs):** AJAX požadavky a fetch() architektury, Event Loop logiky (Callback fronty), syntaxe Promisů (jeden .then() blok proti čistější Async / Await implementaci zachytávající REST call exceptions).
- **Backendová a frontendová architektura:** Client-Side Rendering u SPA (Single Page Apps frameworků jako React/Vue, Virtual DOM princip) vs. Server-Side Rendering (Klasický PHP/Node render view panel zpráv).
- **Formátování dat REST vs SOAP/GraphQL:** Obousměrný tok a synchronizace u WebSockets oproti logice HTTP Rest Stateless session přímých GET a POST volání. Souborové struktury předávání dat (zejm. objektové stromy JSON vs XML).

---

## 5. Databáze (Databases)
*Zaměřeno na logické i technické ukládání dat, správu struktur, SŘBD, DML vs DDL a typy moderních topologií v backendu.*

- **Databázové modely:** Detailní rozlišování robustnosti Relačních modelů (SQL s entitami) tvořící pevné mapy dat proti NoSQL strukturám, jakými jsou flexibilní Key-Value úschovy, Graph (sledují hluboké uzly pro analytiku), Dokumentové (NoSQL formátu typu MongoDB).
- **Základní pilíře Tabulek:** Pravidlo a funkčnost Primárních klíčů zakazujících Null (PK), a mapování asociačních vztahů proti Cizím klíčům databází. Vazby 1:N a asymetrie vazby M:N na mezi tabulkovém asociačním uzlu.
- **Návrhové logiky SQL (Normalizace vs Denormalizace):** Co garantuje 1. normální forma, eliminace parciálních závislostí ve 2. a striktní izolování (transitivní logika) bez redundancí u 3NF. Proč z důvodů čtecího výkonu u cloudů dává smysl porušení (denormalizace).
- **Výkon a Indexace:** Proč nasazovat sekvenční sloupcové optimalizace B-Tree, aneb rychlé dotázání na unikátní uzly a zisk dat (vyhledávání/hashování) na úkor vkladů I/O při zápisech (Update/Insert log propustnosti pamětí).
- **Spolehlivost transakcí (ACID vs CAP teorém):** Čtyři základy (Atomicity, Consistency, Isolation, Durability) chránící integritu backend transakce oproti distribuci cluster serverů vysvětlujících C / A propustné kompromisy v cloud síti b-node firewall paměti z ř. C.
- **Pracovní příkazy SŘBD:**
  - *Data Query Language (DQL)* - Selektování dat i využití klauzulí u FROM, WHERE.
  - *Data Manipulation Language (DML)* - Skriptové mutace (INSERT, UPDATE na vkládání a mazání DELETE nad transakcí proxy p j h e p p).
  - *Data Definition Language (DDL)* - Skriptové architektonické změny tabulek u CREATE a TRUNCATE tabulek node pamětí u p a a d i e.
- **SQL Manipulace (JOIN operace):** Filtrační logiky klauzule INNER obsažených průniků, nabalující LEFT/RIGHT rozložení v zóně paměti a plně izolovaná unie polí s operatérem LIMIT/OFFSET thead o c g s.

---

Tento dokument zachycuje maturitní a odborné znalosti veškerých otázek nacházejících se v souborech `questions-*.js`. Ke každému z těchto bodů existuje přímo v aplikaci testovací otázka provádějící procvičení a příbuzné hluboké znalosti u cvičení nesprávných a skrytých rušivých správných odpovědí.
