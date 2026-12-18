window.QUIZ_CATEGORIES = [
  {
    id: "01",
    name: "01 · Routing IP, Inoltro Locale e Gerarchia AS",
    examWeight: 4,
    groupName: "Routing nelle reti IP e inoltro locale"
  },
  {
    id: "02",
    name: "02 · Algoritmi di Routing: Grafi, Statico, DBF e Dijkstra",
    examWeight: 4,
    groupName: "Algoritmi di routing"
  },
  {
    id: "03",
    name: "03 · Protocollo RIP (Routing Information Protocol)",
    examWeight: 5,
    groupName: "Protocollo RIP"
  },
  {
    id: "04",
    name: "04 · Protocollo OSPF (Open Shortest Path First)",
    examWeight: 5,
    groupName: "Protocollo OSPF"
  },
  {
    id: "05",
    name: "05 · Protocollo BGP e Policy Routing",
    examWeight: 3,
    groupName: "Protocollo BGP"
  },
  {
    id: "06",
    name: "06 · Tecnologie Avanzate: MPLS, VPN, Multicast e CDN",
    examWeight: 3,
    groupName: "Tecnologie MPLS"
  },
  {
    id: "07",
    name: "07 · Laboratorio GNS3, Configurazione IOS e Regole d'Esame",
    examWeight: 0,
    groupName: "GNS3 e Laboratorio"
  }
];

window.QUIZ_QUESTIONS = [
  // =========================================================================
  // CATEGORIA 01: Routing IP, Inoltro Locale e Gerarchia AS
  // =========================================================================
  {
    id: 1,
    cat: "01",
    sim: true,
    title: "Definizione di protocollo di routing (Sim. 1a)",
    statement: "Un protocollo di routing definisce i messaggi usati per trasmettere le tabelle di routing.",
    answer: true,
    ref: "Simulazione Esame 1a · Cap. 1.3 & Cap. 3.3.1",
    explanation: "Il protocollo di routing (es. RIP, OSPF, BGP) è l'implementazione distribuita che stabilisce il formato dei pacchetti di controllo, le regole di trasporto, i timer e le modalità con cui i router si scambiano le informazioni necessarie a costruire e mantenere allineate le tabelle di routing. L'algoritmo di routing, invece, definisce la logica matematica di calcolo dei cammini ottimi.",
    note: "Distinzione classica d'esame: Algoritmo = calcolo dei cammini minimi su grafo; Protocollo = formato messaggi, trasporto, timer e sicurezza per distribuire le informazioni."
  },
  {
    id: 2,
    cat: "01",
    sim: true,
    title: "Scalabilità di memoria e risorse di rete (Sim. 1b)",
    statement: "Uno dei principali problemi dell'internet routing riguarda la scalabilità di memoria e risorse di rete.",
    answer: true,
    ref: "Simulazione Esame 1b · Cap. 3.3.2",
    explanation: "Con oltre un milione di prefissi di rete globali, una rete piatta (flat) causerebbe l'esplosione della RAM nei router (tabelle enormi), tempi di calcolo di Dijkstra incompatibili col forwarding e tempeste di messaggi di controllo per ogni guasto periferico. Questo è esattamente il motivo per cui Internet adotta il routing gerarchico."
  },
  {
    id: 3,
    cat: "01",
    sim: true,
    title: "Effetto del routing gerarchico sulla scalabilità (Sim. 1c)",
    statement: "L'adozione di un protocollo di routing gerarchico aumenta i problemi di scalabilità.",
    answer: false,
    ref: "Simulazione Esame 1c · Cap. 3.3.3 & 3.3.5",
    explanation: "Falso: il routing gerarchico (divisione in Autonomous Systems e in Aree OSPF, con Route Summarization) riduce drasticamente i problemi di scalabilità, limitando la dimensione delle tabelle di routing e confinando il traffico di controllo. Ciò che eventualmente sacrifica è l'ottimalità globale dei percorsi trans-frontalieri."
  },
  {
    id: 4,
    cat: "01",
    sim: true,
    title: "Denominazione dei router tra due AS (Sim. 1d)",
    statement: "I router che realizzano la connessione tra due Autonomous System sono detti router di bordo area.",
    answer: false,
    ref: "Simulazione Esame 1d · Cap. 3.3.4 & Cap. 4.3.5",
    explanation: "Falso: i router che connettono due Autonomous System differenti sono detti Border Router (o router di confine / ASBR in ambito OSPF). I «router di bordo area» (Area Border Router, ABR) sono invece apparati interni a un singolo AS OSPF che collegano una o più aree periferiche all'Area 0 (Backbone).",
    note: "Tranello terminologico frequente: Border Router (tra AS diversi) vs Area Border Router / ABR (tra aree interne di OSPF)."
  },
  {
    id: 5,
    cat: "01",
    sim: true,
    title: "Visibilità dei dettagli nel routing gerarchico (Sim. 1e)",
    statement: "Nel routing gerarchico il livello superiore deve conoscere i dettagli di quello inferiore.",
    answer: false,
    ref: "Simulazione Esame 1e · Cap. 3.3.5 & Cap. 4.4.5",
    explanation: "Falso: il principio cardine del routing gerarchico è l'astrazione (information hiding). Il livello superiore (es. BGP tra AS, oppure il Backbone Area 0 in OSPF) vede i domini sottostanti come super-nodi o prefissi aggregati sintetici e NON conosce la topologia dettagliata interna."
  },
  {
    id: 6,
    cat: "01",
    sim: true,
    title: "Protocolli utilizzati all'interno di un AS (Sim. 1f)",
    statement: "La classe di protocolli utilizzati all'interno di un AS è detta Exterior Gateway Protocol (EGP).",
    answer: false,
    ref: "Simulazione Esame 1f · Cap. 3.3.3",
    explanation: "Falso: all'interno di un singolo Autonomous System si utilizzano gli IGP (Interior Gateway Protocol, come RIP, OSPF, IS-IS). Gli EGP (Exterior Gateway Protocol, oggi rappresentati da BGP-4) regolano invece il routing tra Autonomous System diversi (Inter-AS)."
  },
  {
    id: 7,
    cat: "01",
    sim: true,
    title: "Uso di differenti IGP in un medesimo AS (Sim. 1g)",
    statement: "Un AS può utilizzare differenti IGP in diverse parti della rete.",
    answer: true,
    ref: "Simulazione Esame 1g · Cap. 3.3.3",
    explanation: "Vero: ogni Autonomous System è amministrativamente indipendente e può impiegare diversi protocolli IGP (es. OSPF nella dorsale e RIP o routing statico in rami periferici), opportunamente interconnessi tramite ridistribuzione delle rotte sui router di confine interni."
  },
  {
    id: 8,
    cat: "01",
    sim: true,
    title: "Conoscenza completa delle destinazioni su ogni router (Sim. 1h)",
    statement: "Ogni router deve avere la conoscenza completa di tutte le possibili destinazioni.",
    answer: false,
    ref: "Simulazione Esame 1h · Cap. 3.3.6",
    explanation: "Falso: solo i router della Default-Free Zone (DFZ, es. Tier-1 ISP) devono mantenere la tabella completa (Full BGP Table). Gli host terminali e i router di reti stub/periferiche usano il routing con informazione incompleta tramite la Rotta di Default (<code>0.0.0.0/0</code>)."
  },
  {
    id: 9,
    cat: "01",
    sim: false,
    title: "Control Plane vs Data Plane",
    statement: "Il Forwarding opera sul Data Plane ad altissima velocità (nanosecondi, spesso su hardware TCAM), mentre il Routing opera sul Control Plane a livello software su scale temporali di millisecondi o secondi.",
    answer: true,
    ref: "Cap. 1.1.1",
    explanation: "Vero: il Routing popola la Routing Information Base (RIB) tramite protocolli di controllo distribuiti (ms/s); il Forwarding consulta la Forwarding Information Base (FIB, spesso in TCAM/ASIC) per commutare ogni pacchetto in pochi nanosecondi."
  },
  {
    id: 10,
    cat: "01",
    sim: false,
    title: "Visibilità globale nell'inoltro hop-by-hop",
    statement: "Nel paradigma dell'inoltro hop-by-hop, ciascun router conosce e inserisce nell'header IP l'intero percorso end-to-end dalla sorgente alla destinazione.",
    answer: false,
    ref: "Cap. 1.1.2",
    explanation: "Falso: nell'inoltro hop-by-hop il singolo router non possiede la visibilità globale dell'intero cammino e non scrive il percorso nell'header IP. Decide localmente solo l'interfaccia d'uscita e il Next-Hop adiacente."
  },
  {
    id: 11,
    cat: "01",
    sim: false,
    title: "Indirizzamento IP vs rete telefonica PSTN",
    statement: "A differenza della rete telefonica tradizionale (PSTN), dalla sola analisi algebrica di un indirizzo IP di destinazione non è possibile dedurre la posizione fisica e topologica completa del destinatario senza una tabella di routing.",
    answer: true,
    ref: "Cap. 1.2.1",
    explanation: "Vero: l'indirizzo IP identifica un'identità logica assegnata per ragioni amministrative e storiche; benché CIDR consenta l'aggregazione di prefissi, la topologia fisica delle interconnessioni è codificata in modo distribuito nelle tabelle di routing."
  },
  {
    id: 12,
    cat: "01",
    sim: false,
    title: "Tabella di routing al bootstrap (cold start)",
    statement: "All'accensione a freddo (cold start) di un router, prima che vengano scambiati messaggi di protocollo, la sua tabella di routing è completamente vuota e non contiene neppure le reti direttamente connesse.",
    answer: false,
    ref: "Cap. 1.3.1",
    explanation: "Falso: al cold start la tabella contiene immediatamente le reti direttamente connesse (directly connected networks) associate alle interfacce fisiche attive (UP) configurate con IP e subnet mask. Solo le rotte remote sono inizialmente ignote."
  },
  {
    id: 13,
    cat: "01",
    sim: false,
    title: "Vincolo strutturale sul Next-Hop",
    statement: "Il campo Next-Hop di una riga della tabella di routing IP punta sempre e solo a un router direttamente raggiungibile a livello 2 su una delle interfacce locali.",
    answer: true,
    ref: "Cap. 1.4.1",
    explanation: "Vero: una tabella di routing IP (FIB/RIB di inoltro diretto) memorizza nel Next-Hop esclusivamente il gateway adiacente a livello 2 a cui consegnare la trama, mai router remoti posti a più salti di distanza."
  },
  {
    id: 14,
    cat: "01",
    sim: false,
    title: "Risoluzione ARP nell'inoltro indiretto",
    statement: "Nell'inoltro indiretto su una rete Ethernet condivisa, il router esegue la risoluzione ARP per ricavare l'indirizzo MAC dell'host destinatario finale.",
    answer: false,
    ref: "Cap. 1.4.3",
    explanation: "Falso: nell'inoltro indiretto il router effettua la risoluzione ARP dell'indirizzo MAC del Next-Hop (il gateway adiacente), non dell'host destinatario finale, i cui indirizzi MAC hanno valenza solo sul rispettivo segmento LAN."
  },
  {
    id: 15,
    cat: "01",
    sim: false,
    title: "ARP su link punto-a-punto seriali",
    statement: "Se il collegamento verso il Next-Hop è una linea punto-a-punto seriale (come PPP o HDLC), il router non necessita di eseguire risoluzione ARP del MAC.",
    answer: true,
    ref: "Cap. 1.4.3",
    explanation: "Vero: su link point-to-point (PPP/HDLC) non esiste un mezzo ad accesso multiplo con indirizzamento MAC condiviso: la trama viene trasmessa direttamente sull'unico canale disponibile."
  },
  {
    id: 16,
    cat: "01",
    sim: false,
    title: "Inoltro diretto e campo Next-Hop",
    statement: "Nell'inoltro diretto (Direct Routing), la destinazione risiede sulla stessa sottorete di un'interfaccia del router, il campo Next-Hop è vuoto (On-link) e il router risolve via ARP il MAC dell'host finale.",
    answer: true,
    ref: "Cap. 1.4.2",
    explanation: "Vero: quando la destinazione è direttamente connessa sulla LAN di un'interfaccia del router, non ci sono router intermedi; la trama L2 viene incapsulata direttamente con il MAC dell'host destinatario."
  },
  {
    id: 17,
    cat: "01",
    sim: false,
    title: "Invarianza degli indirizzi IP nell'attraversamento di un router",
    statement: "Durante l'attraversamento di un router standard, sia l'indirizzo MAC sia l'indirizzo IP di sorgente e destinazione vengono riscritti a ogni salto.",
    answer: false,
    ref: "Cap. 1.4.4",
    explanation: "Falso: l'header e il trailer L2 (indirizzi MAC) cambiano ad ogni tratta fisica, ma gli indirizzi IP sorgente e destinazione restano invariati end-to-end (fatta eccezione per apparati NAT/NAPT)."
  },
  {
    id: 18,
    cat: "01",
    sim: false,
    title: "Scadenza del TTL e messaggio ICMP",
    statement: "Quando un router decrementa il TTL di un pacchetto IPv4 e questo raggiunge 0, il pacchetto viene scartato e il router invia alla sorgente un messaggio ICMP Time Exceeded (Type 11, Code 0).",
    answer: true,
    ref: "Cap. 1.4.4",
    explanation: "Vero: il decremento del TTL impedisce cicli infiniti in caso di routing loop; al raggiungimento di 0 il pacchetto viene scartato e notificato con ICMP Time Exceeded (Type 11, Code 0)."
  },
  {
    id: 19,
    cat: "01",
    sim: false,
    title: "Ricalcolo del Checksum IPv4 al passaggio del router",
    statement: "Poiché il router decrementa il campo TTL, deve obbligatoriamente ricalcolare e aggiornare il campo Header Checksum del pacchetto IPv4.",
    answer: true,
    ref: "Cap. 1.4.4",
    explanation: "Vero: il campo Header Checksum protegge l'intestazione IPv4 incluso il TTL; variando il TTL ad ogni hop, il router ricalcola il checksum (tipicamente in modo incrementale secondo RFC 1624)."
  },
  {
    id: 20,
    cat: "01",
    sim: false,
    title: "Gestione del flag DF=1 quando il pacchetto supera la MTU",
    statement: "Se un pacchetto IPv4 supera la MTU dell'interfaccia di uscita e il flag DF (Don't Fragment) vale 1, il router lo frammenta comunque in via eccezionale per evitare la perdita dei dati.",
    answer: false,
    ref: "Cap. 1.4.4",
    explanation: "Falso: se <code>DF = 1</code> il router ha il divieto assoluto di frammentare; scarta il pacchetto e invia alla sorgente un messaggio ICMP Destination Unreachable – Fragmentation Needed (Type 3, Code 4)."
  },
  {
    id: 21,
    cat: "01",
    sim: false,
    title: "Algoritmo Longest Prefix Match (LPM)",
    statement: "In presenza di più righe nella tabella di routing che corrispondono all'indirizzo di destinazione D (cioè D & M_i = R_i), l'algoritmo LPM seleziona la riga con il maggior numero di bit a 1 nella subnet mask.",
    answer: true,
    ref: "Cap. 1.5.1",
    explanation: "Vero: tra tutti i match positivi, LPM sceglie <code>arg max popcount(M_i)</code>, ovvero la maschera più specifica (prefisso CIDR più lungo)."
  },
  {
    id: 22,
    cat: "01",
    sim: false,
    title: "Comportamento LPM senza match né rotta di default",
    statement: "Se nessuna riga della tabella di routing corrisponde a D e non è presente una rotta di default 0.0.0.0/0, il router invia il pacchetto in flooding su tutte le interfacce attive.",
    answer: false,
    ref: "Cap. 1.5.1",
    explanation: "Falso: un router IP non fa mai flooding dei pacchetti dati utente su rotta mancante! Se non ci sono match né default route, scarta il pacchetto e invia ICMP Destination Unreachable – Network Unreachable (Type 3, Code 0)."
  },
  {
    id: 23,
    cat: "01",
    sim: false,
    title: "Funzionamento delle memorie TCAM nei Core Router",
    statement: "Una memoria TCAM memorizza tre stati per cella (0, 1 e * Don't Care) e valuta il Longest Prefix Match in parallelo su tutte le righe in un singolo ciclo di clock hardware.",
    answer: true,
    ref: "Cap. 1.5.3",
    explanation: "Vero: le memorie associative ternarie (TCAM) permettono di rappresentare i bit mascherati con lo stato Don't Care (*) ed eseguire il lookup parallelo dell'intera FIB in un ciclo di clock (frazioni di nanosecondo)."
  },
  {
    id: 24,
    cat: "01",
    sim: false,
    title: "Complessità della ricerca software con Patricia Tree",
    statement: "Nelle implementazioni software basate su Patricia Tree in RAM, il lookup LPM ha complessità O(1) indipendente dalla lunghezza dell'indirizzo e dal numero di prefissi, risultando veloce quanto una TCAM.",
    answer: false,
    ref: "Cap. 1.5.3",
    explanation: "Falso: il lookup software tramite Patricia Tree o array ordinati richiede una complessità logaritmica <code>O(log W)</code> o lineare nel numero di prefissi/bit e accessi sequenziali in RAM, risultando inadatto ai router core carrier-grade da centinaia di Gbps o Tbps."
  },
  {
    id: 25,
    cat: "01",
    sim: false,
    title: "Autonomia amministrativa e segretezza contro il Flat Routing",
    statement: "Uno dei motivi per cui un unico Link State globale (Flat Network) non è adottabile su Internet è che gli operatori commerciali concorrenti non accettano di divulgare la propria topologia interna.",
    answer: true,
    ref: "Cap. 3.3.2",
    explanation: "Vero: oltre all'esplosione di RAM/CPU e alle tempeste di flooding, la competizione commerciale tra ISP impedisce la condivisione globale dei dettagli interni di rete."
  },
  {
    id: 26,
    cat: "01",
    sim: false,
    title: "Route Summarization nei Border Router",
    statement: "I Border Router di un AS possono aggregare migliaia di prefissi interni in un unico prefisso CIDR compatto annunciato verso l'esterno (Route Summarization) per ridurre la dimensione delle tabelle globali.",
    answer: true,
    ref: "Cap. 3.3.4",
    explanation: "Vero: la Route Summarization sintetizza più sottoreti contigue in un singolo prefisso CIDR aggregato, riducendo drasticamente il numero di entry nelle tabelle BGP globali."
  },
  {
    id: 27,
    cat: "01",
    sim: false,
    title: "Ottimalità dei cammini nel routing gerarchico",
    statement: "Il routing gerarchico garantisce sempre l'ottimalità matematica globale del cammino end-to-end tra due nodi appartenenti ad AS diversi.",
    answer: false,
    ref: "Cap. 3.3.5",
    explanation: "Falso: poiché il livello superiore Inter-AS non conosce la topologia interna dettagliata di ciascun AS, il traffico può essere costretto a transitare per un Border Router lontano anziché usare un link fisico diretto a basso costo. Il routing gerarchico sacrifica l'ottimalità globale in favore della scalabilità."
  },
  {
    id: 28,
    cat: "01",
    sim: false,
    title: "Rotta di Default nella Default-Free Zone (DFZ)",
    statement: "I router di transito del backbone globale (Tier-1 ISP nella Default-Free Zone) utilizzano una rotta di default 0.0.0.0/0 per risparmiare memoria RAM.",
    answer: false,
    ref: "Cap. 3.3.6",
    explanation: "Falso: nella Default-Free Zone (DFZ) l'uso della rotta di default è inammissibile perché causerebbe loop di routing e black-hole tra provider; i router di dorsale devono possedere la Full BGP Table."
  },
  {
    id: 29,
    cat: "01",
    sim: false,
    title: "Ambito ammissibile per la rotta di default",
    statement: "Una rotta di default 0.0.0.0/0 è appropriata per un end-host o per un Autonomous System stub monoconnesso verso un singolo ISP.",
    answer: true,
    ref: "Cap. 3.3.6",
    explanation: "Vero: avendo un'unica via d'uscita verso l'esterno, un PC terminale o uno Stub AS possono eliminare tutte le rotte esterne mantenendo la sola default route verso il gateway/ISP."
  },
  {
    id: 30,
    cat: "01",
    sim: false,
    title: "Verifica pratica LPM: 131.183.140.130",
    statement: "Dato il pacchetto destinato a 131.183.140.130 e una tabella contenente sia 131.183.140.0/24 sia 131.183.140.128/25, l'algoritmo LPM seleziona 131.183.140.0/24 perché il prefisso termina in .0.",
    answer: false,
    ref: "Cap. 1.5.2",
    explanation: "Falso: entrambi i prefissi matchano (<code>130 = 10000010₂</code>, quindi il bit più significativo dell'ultimo ottetto è 1, compatibile con <code>.128/25</code> che copre <code>.128–.255</code>). Tra <code>/24</code> e <code>/25</code>, LPM sceglie <code>131.183.140.128/25</code> perché ha lunghezza di prefisso maggiore (25 > 24)."
  },

  // =========================================================================
  // CATEGORIA 02: Algoritmi di Routing: Grafi, Statico, DBF e Dijkstra
  // =========================================================================
  {
    id: 31,
    cat: "02",
    sim: false,
    title: "Asimmetria dei costi sui link reali",
    statement: "Nei modelli a grafo di reti di telecomunicazione reali, il costo dell'arco diretto c(u, v) è sempre necessariamente uguale al costo nel verso opposto c(v, u).",
    answer: false,
    ref: "Cap. 2.1.1",
    explanation: "Falso: nelle reti reali i collegamenti hanno spesso natura orientata e asimmetrica (<code>c(u,v) ≠ c(v,u)</code>) a causa di bande asimmetriche (es. ADSL/FTTC), congestione delle code in un solo verso o differenti accordi tariffari tra operatori."
  },
  {
    id: 32,
    cat: "02",
    sim: false,
    title: "Numero di archi di uno Spanning Tree",
    statement: "Dato un grafo connesso con |V| nodi, qualsiasi albero di copertura (Spanning Tree) collega tutti i vertici utilizzando esattamente |V| − 1 archi ed è privo di cicli.",
    answer: true,
    ref: "Cap. 2.1.2",
    explanation: "Vero: per definizione della teoria dei grafi, un albero di copertura su <code>|V|</code> vertici è un sottografo connesso e aciclico avente esattamente <code>|V| - 1</code> archi."
  },
  {
    id: 33,
    cat: "02",
    sim: false,
    title: "Proprietà fondamentale del Sink Tree",
    statement: "L'Albero dei Cammini Minimi (Sink Tree) radicato in una destinazione z non contiene alcun ciclo, garantendo che i pacchetti instradati lungo i suoi rami raggiungano z in un numero finito di passi.",
    answer: true,
    ref: "Cap. 2.1.2",
    explanation: "Vero: l'unione dei cammini ottimi verso la radice <code>z</code> forma una struttura ad albero priva di cicli, prevenendo la formazione di loop permanenti."
  },
  {
    id: 34,
    cat: "02",
    sim: false,
    title: "Principio di Ottimalità di Bellman",
    statement: "Secondo il Principio di Ottimalità di Bellman, se il router J si trova lungo il cammino ottimo da I a K, allora il sotto-cammino da J a K non coincide necessariamente con il cammino ottimo per andare da J a K.",
    answer: false,
    ref: "Cap. 2.1.3",
    explanation: "Falso: il Principio di Ottimalità di Bellman afferma proprio il contrario — se <code>J</code> giace sul cammino ottimo da <code>I</code> a <code>K</code>, allora il sotto-cammino da <code>J</code> a <code>K</code> è tassativamente il cammino ottimo da <code>J</code> a <code>K</code> (dimostrabile per assurdo)."
  },
  {
    id: 35,
    cat: "02",
    sim: false,
    title: "Algoritmi centralizzati vs distribuiti",
    statement: "Negli algoritmi di routing centralizzati (come Link State con Dijkstra), ogni router riceve e memorizza l'intera mappa topologica della rete e calcola localmente i cammini ottimi.",
    answer: true,
    ref: "Cap. 2.2.1",
    explanation: "Vero: gli algoritmi a informazione globale (detti centralizzati nella tassonomia classica) forniscono a ciascun router l'intero grafo pesato affinché possa eseguire localmente Dijkstra."
  },
  {
    id: 36,
    cat: "02",
    sim: false,
    title: "Visibilità topologica negli algoritmi Distance Vector",
    statement: "Negli algoritmi distribuiti Distance Vector, ogni nodo possiede la mappa completa della topologia di tutta la rete e la aggiorna ad ogni ciclo.",
    answer: false,
    ref: "Cap. 2.2.1 & Cap. 2.4.1",
    explanation: "Falso: in Distance Vector nessun nodo possiede la topologia globale del grafo; ciascun nodo conosce solo i propri vicini diretti, il costo dei link locali e le stime di distanza ricevute dai vicini ('routing by rumor')."
  },
  {
    id: 37,
    cat: "02",
    sim: false,
    title: "Conflitto tra ottimalità ed equità (Fairness)",
    statement: "In un algoritmo di routing, la minimizzazione rigorosa di una metrica globale (ottimalità) può entrare in conflitto con l'equità (fairness) verso alcuni nodi periferici.",
    answer: true,
    ref: "Cap. 2.2.2",
    explanation: "Vero: massimizzare il throughput aggregato globale saturando una dorsale potrebbe ridurre a zero la banda disponibile per utenti periferici; un buon progetto bilancia efficienza globale ed equità."
  },
  {
    id: 38,
    cat: "02",
    sim: false,
    title: "Trattabilità e complessità computazionale",
    statement: "Un algoritmo di routing con complessità esponenziale O(2^n) o fattoriale O(n!) è considerato accettabile per reti reali fino a 50 nodi grazie alle moderne CPU dei router.",
    answer: false,
    ref: "Cap. 2.2.3",
    explanation: "Falso: già con <code>n = 50</code> nodi, <code>50! ≈ 3 × 10⁶⁴</code> percorsi è totalmente intrattabile (richiederebbe 10⁴⁵ secoli anche a un miliardo di percorsi al secondo). Sono ammissibili solo algoritmi a complessità polinomiale come <code>O(n²)</code> o <code>O(m + n log n)</code>."
  },
  {
    id: 39,
    cat: "02",
    sim: false,
    title: "Vantaggi e limiti del routing statico manuale",
    statement: "La configurazione statica manuale delle rotte genera traffico di controllo nullo ed è immune ad attacchi ai protocolli di routing, ma non è in grado di aggirare automaticamente i guasti fisici dei link (rischio black-hole).",
    answer: true,
    ref: "Cap. 2.3.1",
    explanation: "Vero: il routing statico ha zero overhead computazionale e nessun traffico di controllo, ma ha scalabilità nulla e in caso di guasto fisico continua a instradare nel vuoto creando un black-hole."
  },
  {
    id: 40,
    cat: "02",
    sim: false,
    title: "Proprietà del Flooding non controllato",
    statement: "Il Flooding garantisce che almeno una copia del pacchetto percorra il cammino a ritardo minimo, ma senza contromisure provoca un'esplosione esponenziale dei pacchetti duplicati.",
    answer: true,
    ref: "Cap. 2.3.2",
    explanation: "Vero: il flooding è estremamente robusto e trova sempre il cammino a latenza minima, ma duplicando su tutte le porte tranne quella d'ingresso satura la rete se non limitato."
  },
  {
    id: 41,
    cat: "02",
    sim: false,
    title: "Contromisure all'esplosione del Flooding",
    statement: "Per contenere il Flooding controllato si utilizzano il decremento del TTL (inizializzato al diametro stimato della rete) e il filtraggio dei duplicati tramite coppia (Indirizzo Sorgente, Sequence Number).",
    answer: true,
    ref: "Cap. 2.3.2",
    explanation: "Vero: il TTL evita la circolazione infinita e la memoria dei pacchetti già visti <code>(Sorgente, Sequence Number)</code> sopprime i duplicati ripresentati su porte diverse."
  },
  {
    id: 42,
    cat: "02",
    sim: false,
    title: "Utilizzo del Flooding nei protocolli moderni",
    statement: "Nei protocolli di routing Link State moderni, il flooding controllato viene utilizzato per instradare tutto il traffico dati degli utenti finali.",
    answer: false,
    ref: "Cap. 2.3.2",
    explanation: "Falso: il flooding controllato in Link State è usato esclusivamente per diffondere gli annunci di stato dei collegamenti (LSP/LSA) sul piano di controllo, mai per il traffico dati applicativo."
  },
  {
    id: 43,
    cat: "02",
    sim: false,
    title: "Caratteristiche del Random Walk",
    statement: "Nel Random Walk i pacchetti convergono asintoticamente alla destinazione su grafi connessi finiti senza alcuna tabella di routing, ma i tempi di recapito e il consumo di risorse sono imprevedibili.",
    answer: true,
    ref: "Cap. 2.3.3",
    explanation: "Vero: per le proprietà delle catene di Markov su grafi connessi finiti il recapito è asintoticamente garantito, ma l'imprevedibilità dei tempi e dello spreco di banda lo rende inadatto al traffico commerciale."
  },
  {
    id: 44,
    cat: "02",
    sim: false,
    title: "Equazione di Bellman-Ford nel routing distribuito",
    statement: "Nell'algoritmo Distance Vector, il nodo X aggiorna la stima verso Y calcolando il minimo su tutti i vicini diretti K di d(X, K) + D_K(Y), dove d(X, K) è il costo locale del link e D_K(Y) è la stima dichiarata da K.",
    answer: true,
    ref: "Cap. 2.4.1",
    explanation: "Vero: è esattamente l'equazione di Bellman-Ford distribuita: <code>D_X(Y) = min_{K ∈ vicini(X)} { d(X,K) + D_K(Y) }</code>."
  },
  {
    id: 45,
    cat: "02",
    sim: false,
    title: "Aggiornamento in DBF quando la metrica del Next-Hop corrente peggiora",
    statement: "In Distributed Bellman-Ford, se il router X riceve dal suo attuale Next-Hop K per la destinazione Y una nuova stima peggiorata (più alta della precedente), X deve ignorare l'aggiornamento perché accetta solo miglioramenti di costo.",
    answer: false,
    ref: "Cap. 2.4.2",
    explanation: "Falso: regola fondamentale di Bellman-Ford distribuita! Se <code>K</code> è già il <code>NextHop(Y)</code> memorizzato da <code>X</code> e la stima di <code>K</code> cambia (anche peggiorando!), <code>X</code> DEVE aggiornare la propria tabella prima di valutare eventuali alternative."
  },
  {
    id: 46,
    cat: "02",
    sim: false,
    title: "Ottimalità dopo una singola iterazione DBF",
    statement: "In Distributed Bellman-Ford, dopo una sola iterazione di scambio dei vettori delle distanze tra vicini, le tabelle di tutti i router coincidono già con l'albero dei cammini minimi globale.",
    answer: false,
    ref: "Cap. 2.4.3 & Cap. 2.4.4",
    explanation: "Falso: dopo una sola iterazione i router hanno visibilità limitata a pochi salti; affinché l'informazione attraversi l'intero diametro <code>D</code> della rete servono fino a <code>O(D)</code> cicli di scambio."
  },
  {
    id: 47,
    cat: "02",
    sim: false,
    title: "Convergenza statica di Distributed Bellman-Ford",
    statement: "In un grafo connesso statico con pesi non negativi, Distributed Bellman-Ford converge sempre alla soluzione ottima in un numero finito di iterazioni anche senza sincronizzazione tra router e indipendentemente dallo stato iniziale.",
    answer: true,
    ref: "Cap. 2.4.4",
    explanation: "Vero: un teorema classico di convergenza asincrona garantisce che con topologia statica e pesi <code>≥ 0</code>, DBF converge sempre in tempo <code>T_conv ≤ O(D · τ)</code> qualunque sia l'ordine di scambio e lo stato iniziale."
  },
  {
    id: 48,
    cat: "02",
    sim: false,
    title: "Asimmetria temporale in Distance Vector",
    statement: "In Distributed Bellman-Ford, le «cattive notizie» (guasti di link o aumento di costi) si propagano istantaneamente a 1 hop per ciclo, mentre le «buone notizie» (nuovi link migliori) soffrono di convergenza lenta.",
    answer: false,
    ref: "Cap. 2.5",
    explanation: "Falso: vale esattamente l'opposto! Il principio fondamentale di DBF è: «Le buone notizie viaggiano veloci (a 1 hop per ciclo), le cattive notizie viaggiano lente» (a causa del fenomeno del Count-to-Infinity)."
  },
  {
    id: 49,
    cat: "02",
    sim: false,
    title: "Causa del fenomeno Count-to-Infinity",
    statement: "Il Count-to-Infinity nasce perché i messaggi Distance Vector trasmettono solo la destinazione e il costo stimato, senza l'elenco dei nodi attraversati, portando un router a credere a un cammino fantasma di un vicino che in realtà passava per se stesso.",
    answer: true,
    ref: "Cap. 2.5.2",
    explanation: "Vero: non conoscendo il percorso completo, dopo la caduta del link <code>A–B</code>, il router <code>B</code> accetta la stima di <code>C</code> verso <code>A</code> ignorando che <code>C</code> passava proprio attraverso <code>B</code>, innescando un routing loop con metriche crescenti di +1."
  },
  {
    id: 50,
    cat: "02",
    sim: false,
    title: "Efficacia dello Split Horizon su loop a 3 o più nodi",
    statement: "Le tecniche Split Horizon e Split Horizon con Poison Reverse prevengono completamente qualsiasi routing loop in Distance Vector, inclusi i loop a 3 o più nodi in topologie triangolari o ad anello.",
    answer: false,
    ref: "Cap. 2.5.4",
    explanation: "Falso: Split Horizon e Poison Reverse risolvono perfettamente i loop tra 2 router adiacenti, ma FALLISCONO in presenza di loop a 3 o più nodi (triangoli/anelli), perché controllano solo l'interfaccia adiacente diretta e non la storia globale del percorso."
  },
  {
    id: 51,
    cat: "02",
    sim: false,
    title: "Funzionamento del Poison Reverse",
    statement: "Nel meccanismo Split Horizon con Poison Reverse, un router annuncia le rotte apprese dal vicino C di ritorno verso C stesso, ma impostandone esplicitamente la metrica a infinito (16 in RIP).",
    answer: true,
    ref: "Cap. 2.5.3",
    explanation: "Vero: anziché omettere la rotta (Split Horizon semplice), il Poison Reverse la annuncia al Next-Hop di provenienza con metrica infinita (16), rendendo esplicita l'impossibilità di transitare da lì."
  },
  {
    id: 52,
    cat: "02",
    sim: false,
    title: "Ruolo degli Hold-Down Timers",
    statement: "Gli Hold-Down Timers congelano temporaneamente una rotta appena caduta (es. 180 s), ignorando annunci di percorsi alternativi verso quella destinazione finché la cattiva notizia non si sia diffusa nella rete.",
    answer: true,
    ref: "Cap. 2.5.3",
    explanation: "Vero: gli Hold-Down Timers impediscono ai router di accettare prematuramente vecchie rotte fantasma provenienti da vicini non ancora aggiornati sul guasto."
  },
  {
    id: 53,
    cat: "02",
    sim: false,
    title: "Ipotesi operative dell'algoritmo di Dijkstra",
    statement: "L'algoritmo di Dijkstra può essere applicato correttamente anche su grafi aventi archi con peso negativo, purché il grafo sia connesso.",
    answer: false,
    ref: "Cap. 3.1",
    explanation: "Falso: Dijkstra richiede tassativamente pesi non negativi (<code>c(u,v) ≥ 0</code>) e conoscenza completa del grafo. La scelta greedy (includere in <code>N'</code> il nodo con minima distanza provvisoria come definitivo) verrebbe violata in presenza di archi negativi."
  },
  {
    id: 54,
    cat: "02",
    sim: false,
    title: "Numero di iterazioni di Dijkstra",
    statement: "In un grafo con |V| nodi, dopo l'inizializzazione con il solo nodo radice s, l'algoritmo di Dijkstra esegue |V| − 1 iterazioni per includere tutti gli altri nodi nell'insieme definitivo N'.",
    answer: true,
    ref: "Cap. 3.1.2",
    explanation: "Vero: all'inizio <code>N' = {s}</code> (1 nodo), e ad ogni passo di selezione greedy viene aggiunto esattamente un nuovo nodo a <code>N'</code> fino a raggiungere <code>N' = V</code>."
  },
  {
    id: 55,
    cat: "02",
    sim: false,
    title: "Complessità asintotica di Dijkstra con Min-Heap",
    statement: "Implementando la coda dei candidati con un Min-Heap binario (o di Fibonacci) in un grafo sparso, la complessità di Dijkstra si riduce da O(|V|²) a O(|E| + |V| log |V|).",
    answer: true,
    ref: "Cap. 3.1.4",
    explanation: "Vero: la scansione lineare naive richiede <code>O(|V|²)</code>, mentre l'uso di una coda a priorità abbatte la complessità a <code>O(|E| + |V| log |V|)</code> (o <code>O((|V|+|E|) log |V|)</code> con heap binario standard)."
  },
  {
    id: 56,
    cat: "02",
    sim: false,
    title: "Misurazione del ritardo dei link in testa vs in fondo alla coda",
    statement: "In Link State, se i pacchetti sonda ICMP Echo Request vengono accodati in fondo alla coda di trasmissione insieme ai pacchetti dati, misurano una metrica fissa indipendente dalla congestione.",
    answer: false,
    ref: "Cap. 3.2.1 (Fase 2)",
    explanation: "Falso: se il pacchetto sonda è inserito in coda ai dati normali misura anche il ritardo di accodamento (variabile col carico/congestione). Per misurare solo propagazione e capacità fisica costante andrebbe inserito in testa alla coda (priorità assoluta)."
  },
  {
    id: 57,
    cat: "02",
    sim: false,
    title: "Campi contenuti in un Link State Packet (LSP)",
    statement: "Un Link State Packet (LSP) contiene l'identificatore del router sorgente, la lista delle adiacenze con i costi, un Sequence Number a 32 bit e un campo Age (TTL decrementato ogni secondo).",
    answer: true,
    ref: "Cap. 3.2.1 (Fase 3)",
    explanation: "Vero: il Sequence Number protegge da repliche vecchie/duplicate e il campo Age assicura la rimozione delle informazioni non più rinfrescate se un router si spegne."
  },
  {
    id: 58,
    cat: "02",
    sim: false,
    title: "Gestione del Sequence Number nel Reliable Flooding",
    statement: "Nel Reliable Flooding, se un router riceve un LSP con Sequence Number uguale o minore rispetto a quello già presente nel proprio LSDB, lo re-inoltra comunque su tutte le porte per sicurezza.",
    answer: false,
    ref: "Cap. 3.2.1 (Fase 4)",
    explanation: "Falso: se il Sequence Number è uguale o minore, l'LSP è un duplicato o una notizia obsoleta e viene immediatamente scartato (non re-inoltrato), bloccando così i cicli di flooding."
  },
  {
    id: 59,
    cat: "02",
    sim: false,
    title: "Ottimizzazione del Flooding tramite breve attesa di ACK/LSP",
    statement: "Ritardando di pochi millisecondi il re-inoltro di un LSP ricevuto, se nel frattempo il medesimo LSP arriva da un secondo vicino, il router può escludere quel vicino dal re-inoltro inviandogli solo un ACK.",
    answer: true,
    ref: "Cap. 3.2.1 (Fase 4)",
    explanation: "Vero: poiché il secondo vicino ha già dimostrato di possedere lo stesso LSP, inviare nuovamente l'intero LSP verso di lui sarebbe ridondante; è sufficiente confermargli la ricezione con un ACK."
  },
  {
    id: 60,
    cat: "02",
    sim: false,
    title: "Oscillazioni di instradamento da carico (Route Flapping)",
    statement: "Usare il ritardo di accodamento istantaneo (dipendente dal traffico) come metrica nel Link State può causare severe oscillazioni periodiche di rotta tra percorsi alternativi.",
    answer: true,
    ref: "Cap. 3.2.2",
    explanation: "Vero: tutti i router deviano simultaneamente il traffico sul percorso scarico, saturandolo e svuotando il primo, per poi ribaltare tutto indietro al ciclo successivo. Per questo OSPF usa costi statici basati sulla banda nominale."
  },
  {
    id: 61,
    cat: "02",
    sim: false,
    title: "Occupazione di memoria: Distance Vector vs Link State",
    statement: "L'occupazione di memoria di un router Link State è O(|V|), inferiore a quella di un router Distance Vector che invece richiede O(|V| + |E|).",
    answer: false,
    ref: "Cap. 3.2.3 (Tabella 3.2)",
    explanation: "Falso: i ruoli sono invertiti! Distance Vector memorizza solo una riga per destinazione, quindi occupa <code>O(|V|)</code>; Link State memorizza l'intero grafo nella LSDB, richiedendo <code>O(|V| + |E|)</code>."
  },
  {
    id: 62,
    cat: "02",
    sim: false,
    title: "Resilienza a un router malfunzionante: DV vs LS",
    statement: "Un router malfunzionante che annuncia una metrica falsa verso una destinazione può avvelenare l'intera rete più gravemente in Distance Vector che in Link State.",
    answer: true,
    ref: "Cap. 3.2.3 (Tabella 3.2)",
    explanation: "Vero: in Distance Vector se un router annuncia falsamente costo 0 verso tutte le destinazioni attira il traffico globale ('routing by rumor'); in Link State ogni router annuncia solo i propri link locali e gli altri verificano indipendentemente la coerenza del grafo."
  },
  {
    id: 63,
    cat: "02",
    sim: false,
    title: "Scoperta dei vicini con pacchetti HELLO in Link State",
    statement: "Nella Fase 1 del macro-algoritmo Link State, i router inviano pacchetti HELLO per identificare il Router ID dei vicini diretti e verificare che il collegamento sia bidirezionale e attivo.",
    answer: true,
    ref: "Cap. 3.2.1 (Fase 1)",
    explanation: "Vero: all'avvio il router conosce solo le proprie interfacce fisiche; lo scambio periodico di HELLO permette di scoprire i vicini adiacenti e accertare la bidirezionalità del link."
  },

  // =========================================================================
  // CATEGORIA 03: Protocollo RIP (Routing Information Protocol)
  // =========================================================================
  {
    id: 64,
    cat: "03",
    sim: true,
    title: "Propagazione di una rotta statica 0/0 in RIP (Sim. 2a)",
    statement: "In RIP nessun router può propagare una rotta statica di tipo 0/0.",
    answer: false,
    ref: "Simulazione Esame 2a · Cap. 4.2.5",
    explanation: "Falso: in un AS stub o periferico che esegue RIP, il router di confine collegato all'ISP può configurare staticamente la default route <code>0.0.0.0/0</code> e iniettarla (propagarla) nel dominio RIP (tipicamente con metrica 1), consentendo ai router interni di raggiungere l'esterno con una sola entry."
  },
  {
    id: 65,
    cat: "03",
    sim: true,
    title: "Sincronicità dei Distance Vector in RIP (Sim. 2b)",
    statement: "In una rete reale i Distance Vector (DV) di RIP vengono generati dai vari router in modo sincrono.",
    answer: false,
    ref: "Simulazione Esame 2b · Cap. 2.4.2 & Cap. 4.2.4",
    explanation: "Falso: l'algoritmo RIP opera in modo asincrono. Anche il Periodic Update Timer di 30 secondi include un jitter casuale (±5 s, Random Update Time) proprio per evitare la sincronizzazione di fase tra i router della rete."
  },
  {
    id: 66,
    cat: "03",
    sim: true,
    title: "Routing-loop transitori in RIP (Sim. 2c)",
    statement: "RIP può presentare problemi di routing-loop transitori praticamente non risolvibili.",
    answer: true,
    ref: "Simulazione Esame 2c · Cap. 2.5.4",
    explanation: "Vero: a causa del paradigma Distance Vector (che non trasporta il percorso dei nodi attraversati), su topologie con anelli a 3 o più nodi le contromisure come Split Horizon e Poison Reverse non bastano a prevenire loop transitori, che restano inevitabili finché il conteggio non raggiunge 16 o scadono i timer."
  },
  {
    id: 67,
    cat: "03",
    sim: true,
    title: "Ruolo dello Split-Horizon in RIP (Sim. 2d)",
    statement: "La tecnica di ottimizzazione Split-Horizon aiuta a ridurre il problema del Counting To Infinity in RIP.",
    answer: true,
    ref: "Simulazione Esame 2d · Cap. 2.5.3 & Cap. 4.2.5",
    explanation: "Vero: vietando di ri-annunciare una rotta sull'interfaccia da cui è stata appresa, lo Split Horizon elimina istantaneamente i loop di Count-to-Infinity tra due router adiacenti."
  },
  {
    id: 68,
    cat: "03",
    sim: false,
    title: "RIPv1 vs RIPv2: supporto classless e VLSM",
    statement: "RIP Versione 1 (RFC 1058) è un protocollo classless che include la subnet mask in ogni entry, supportando pienamente VLSM e CIDR.",
    answer: false,
    ref: "Cap. 4.2.1",
    explanation: "Falso: RIPv1 è rigidamente classful e NON trasmette la subnet mask nei messaggi di annuncio (niente VLSM né CIDR). È RIPv2 (RFC 2453) ad aver introdotto la subnet mask per ogni entry, diventando classless."
  },
  {
    id: 69,
    cat: "03",
    sim: false,
    title: "Indirizzi di diffusione usati da RIPv1 e RIPv2",
    statement: "RIPv1 trasmette gli annunci in broadcast all'indirizzo 255.255.255.255, mentre RIPv2 utilizza l'indirizzo multicast dedicato 224.0.0.9.",
    answer: true,
    ref: "Cap. 4.2.2",
    explanation: "Vero: su LAN condivise RIPv1 usa il broadcast limitato <code>255.255.255.255</code>, mentre RIPv2 usa il multicast <code>224.0.0.9</code> (così solo i router interessati elaborano i messaggi)."
  },
  {
    id: 70,
    cat: "03",
    sim: false,
    title: "Incapsulamento e porta di trasporto di RIP",
    statement: "I messaggi di protocollo RIP sono incapsulati direttamente in pacchetti IP con Protocol Number 89 senza alcun header di livello 4.",
    answer: false,
    ref: "Cap. 4.2.2",
    explanation: "Falso: quello è OSPF! RIP è implementato come demone applicativo (<code>routed</code>) e trasporta i propri messaggi dentro datagrammi UDP sulla porta 520 (sorgente e destinazione)."
  },
  {
    id: 71,
    cat: "03",
    sim: false,
    title: "Metrica di RIP e capacità dei link",
    statement: "In RIP, un collegamento in fibra ottica a 10 Gbps ha una metrica molto inferiore rispetto a un vecchio collegamento a 64 kbps.",
    answer: false,
    ref: "Cap. 4.2.1",
    explanation: "Falso: la metrica di RIP è esclusivamente il conteggio dei salti (Hop Count), con costo unitario 1 per ogni collegamento fisico; è quindi completamente cieca rispetto alla banda nominale del link (10 Gbps e 64 kbps hanno entrambi costo 1)."
  },
  {
    id: 72,
    cat: "03",
    sim: false,
    title: "Diametro massimo della rete in RIP",
    statement: "Poiché in RIP il valore infinito è fissato convenzionalmente a 16, non possono esistere cammini validi con più di 15 salti (hop).",
    answer: true,
    ref: "Cap. 4.2.1",
    explanation: "Vero: le metriche valide vanno da 1 a 15; il valore 16 significa rete irraggiungibile (∞), limitando il diametro topologico massimo a 15 hop."
  },
  {
    id: 73,
    cat: "03",
    sim: false,
    title: "Dimensione massima e numero di entry di un pacchetto RIPv2",
    statement: "Un singolo datagramma RIPv2 contiene un header di 4 byte e può trasportare fino a 25 descrittori di rotta (RIP Entry) da 20 byte ciascuno, per un massimo di 504 byte.",
    answer: true,
    ref: "Cap. 4.2.3",
    explanation: "Vero: <code>4 + 25 × 20 = 504</code> byte, valore progettato appositamente per rimanere entro la soglia di 512 byte tipica dei datagrammi UDP senza frammentazione."
  },
  {
    id: 74,
    cat: "03",
    sim: false,
    title: "Ruolo del campo Next Hop in RIPv2",
    statement: "In RIPv2, il campo Next Hop IP Address permette a un router su una LAN condivisa di indicare l'IP di un terzo router più efficiente sulla stessa subnet per evitare il triangle routing.",
    answer: true,
    ref: "Cap. 4.2.3 (Approfondimento)",
    explanation: "Vero: se <code>Next Hop = 0.0.0.0</code>, il ricevente usa come gateway il mittente stesso del pacchetto RIP; se invece indica l'IP di un altro router sulla medesima LAN condivisa, il traffico dati bypassa il mittente evitando un salto superfluo."
  },
  {
    id: 75,
    cat: "03",
    sim: false,
    title: "Timer di Validity/Timeout e Garbage Collection in RIP",
    statement: "In RIP, quando scade il Validity/Timeout Timer (180 s), la rotta viene immediatamente cancellata (flushed) dalla tabella nello stesso istante, senza attendere alcun altro timer.",
    answer: false,
    ref: "Cap. 4.2.4 (Tabella 4.1)",
    explanation: "Falso: alla scadenza dei 180 s la rotta viene marcata come invalida con metrica forzata a 16 (∞) e parte il Garbage Collection Timer (ulteriori 120 s), durante i quali la rotta a 16 resta in tabella per propagarne l'irraggiungibilità ai vicini prima del flush definitivo."
  },
  {
    id: 76,
    cat: "03",
    sim: false,
    title: "Triggered Update Timer in RIP",
    statement: "In RIP il Triggered Update prevede un breve ritardo casuale (1–5 s) per limitare la frequenza di emissione ed evitare tempeste di aggiornamenti a cascata (domino effect).",
    answer: true,
    ref: "Cap. 4.2.4 & Cap. 4.2.5",
    explanation: "Vero: pur evitando di attendere i 30 s del ciclo periodico, il triggered update è rate-limited da un timer random tra 1 e 5 secondi per non sovraccaricare le CPU dei router vicini."
  },
  {
    id: 77,
    cat: "03",
    sim: false,
    title: "Elaborazione dei pacchetti UDP ricevuti in RIP",
    statement: "Un router RIP attende sempre di aver ricevuto i Distance Vector da tutti i propri vicini adiacenti prima di eseguire il calcolo di rilassamento di Bellman-Ford.",
    answer: false,
    ref: "Cap. 4.2.5",
    explanation: "Falso: tra le ottimizzazioni di RIP rispetto al DBF teorico c'è il processing immediato dei messaggi: appena riceve un pacchetto UDP valido da un vicino, il router aggiorna subito la propria tabella."
  },
  {
    id: 78,
    cat: "03",
    sim: false,
    title: "Autenticazione in RIPv2",
    statement: "RIPv2 supporta l'autenticazione crittografica MD5 (RFC 4822) utilizzando una speciale RIP Entry iniziale con Address Family Identifier (AFI) impostato a 0xFFFF.",
    answer: true,
    ref: "Cap. 4.2.1 & Cap. 4.2.3",
    explanation: "Vero: quando <code>AFI = 0xFFFF</code> la prima entry da 20 byte del messaggio RIPv2 trasporta i dati di autenticazione anziché una rotta IPv4 (che invece usa <code>AFI = 2</code>)."
  },
  {
    id: 79,
    cat: "03",
    sim: false,
    title: "Campo Command nei messaggi RIP",
    statement: "Nei messaggi RIPv2, Command = 1 indica una risposta periodica (Response), mentre Command = 2 indica una richiesta (Request) inviata da un router appena avviato.",
    answer: false,
    ref: "Cap. 4.2.3",
    explanation: "Falso: i codici sono invertiti! <code>Command = 1</code> è la Request (richiesta della tabella all'avvio) e <code>Command = 2</code> è la Response (invio delle rotte)."
  },
  {
    id: 80,
    cat: "03",
    sim: false,
    title: "Ruolo del Flag di Modifica in RIP",
    statement: "Quando una rotta subisce una variazione di metrica o di Next-Hop in RIP, il relativo Flag di Modifica viene posto a 1 affinché il Triggered Update invii solo le righe cambiate anziché l'intera tabella.",
    answer: true,
    ref: "Cap. 4.2.4",
    explanation: "Vero: allo scadere del Triggered Update Timer, il router raccoglie esclusivamente le entry con Flag di Modifica = 1, le trasmette e poi resetta il flag a 0."
  },

  // =========================================================================
  // CATEGORIA 04: Protocollo OSPF (Open Shortest Path First)
  // =========================================================================
  {
    id: 81,
    cat: "04",
    sim: true,
    title: "Invio periodico dei messaggi HELLO in OSPF (Sim. 2e)",
    statement: "Un router OSPF invia periodicamente messaggi di HELLO.",
    answer: true,
    ref: "Simulazione Esame 2e · Cap. 4.4.2 (Tabella 4.2)",
    explanation: "Vero: in OSPF i pacchetti HELLO (Type 1) vengono inviati periodicamente su tutte le interfacce attive (tipicamente ogni 10 s su LAN broadcast e 30 s su WAN) per rilevare i vicini, mantenerne la liveness (Dead Interval) ed eleggere DR/BDR."
  },
  {
    id: 82,
    cat: "04",
    sim: true,
    title: "Trasporto dei messaggi LSA in OSPF (Sim. 2f)",
    statement: "I messaggi Link-State-Advertisement (LSA) usano il protocollo OSPF come trasporto.",
    answer: true,
    ref: "Simulazione Esame 2f · Cap. 4.4.2 & 4.4.4",
    explanation: "Vero: gli LSA non sono pacchetti IP autonomi, ma strutture dati informative incapsulate e trasportate all'interno dei pacchetti del protocollo OSPF (specificamente nei pacchetti Link State Update, Type 4), il quale a sua volta si appoggia direttamente su IP (Protocol 89).",
    note: "Attenzione alla distinzione sottile: i pacchetti OSPF usano IP (Protocol 89) senza UDP/TCP; gli LSA usano OSPF (pacchetti LSU) come veicolo di trasporto."
  },
  {
    id: 83,
    cat: "04",
    sim: true,
    title: "Invio degli LSA in unicast in OSPF (Sim. 2g)",
    statement: "È buona norma in OSPF inviare gli LSA con indirizzi di destinazione unicast.",
    answer: false,
    ref: "Simulazione Esame 2g · Cap. 4.4.1 & 4.4.3",
    explanation: "Falso: su reti broadcast/multi-accesso OSPF propaga gli LSA tramite pacchetti LSU indirizzati in multicast (<code>224.0.0.6</code> AllDRouters dai DROther verso DR/BDR, e <code>224.0.0.5</code> AllSPFRouters dal DR a tutti i router) per ottimizzare il flooding ed evitare invii unicast ridondanti."
  },
  {
    id: 84,
    cat: "04",
    sim: true,
    title: "Flooding delle LSA AS-External nelle aree non-stub (Sim. 2h)",
    statement: "I messaggi LSA di tipo AS-External vengono propagati da OSPF in flooding all'interno di tutte le aree non-stub.",
    answer: true,
    ref: "Simulazione Esame 2h · Cap. 4.3.6 & Tabella 4.3",
    explanation: "Vero: le LSA Type 5 (AS-External), generate dagli ASBR per annunciare rotte esterne all'AS, vengono diffuse in tutto l'AS ad eccezione delle Stub Area (e Totally Stubby Area), nelle quali l'ABR ne blocca la propagazione iniettando una default route."
  },
  {
    id: 85,
    cat: "04",
    sim: false,
    title: "OSPFv2 vs OSPFv3 e natura aperta dello standard",
    statement: "OSPF è un protocollo standard aperto sviluppato dall'IETF; OSPFv2 (RFC 2328) supporta IPv4 mentre OSPFv3 (RFC 5340) supporta nativamente IPv6.",
    answer: true,
    ref: "Cap. 4.3.1",
    explanation: "Vero: a differenza dei protocolli proprietari Cisco (IGRP/EIGRP), OSPF è uno standard IETF aperto basato su Link State (Dijkstra) e suddivisione gerarchica ad aree."
  },
  {
    id: 86,
    cat: "04",
    sim: false,
    title: "Incapsulamento di OSPF su UDP/TCP vs IP diretto",
    statement: "Per garantire affidabilità nel flooding delle LSA, OSPF incapsula tutti i suoi messaggi all'interno di connessioni TCP affidabili sulla porta 89.",
    answer: false,
    ref: "Cap. 4.4.1",
    explanation: "Falso: OSPF non usa né TCP né UDP! Viene incapsulato direttamente nel payload IP con <code>Protocol Number = 89</code> e implementa l'affidabilità a livello 3 tramite riscontri espliciti <code>LSAck</code>."
  },
  {
    id: 87,
    cat: "04",
    sim: false,
    title: "Riduzione degli archi con lo Pseudonodo su LAN multi-accesso",
    statement: "Modellando una LAN Ethernet con N router tramite uno pseudonodo di rete fittizio (Designated Network), OSPF riduce il numero di archi orientati da N(N − 1) a 2N.",
    answer: true,
    ref: "Cap. 4.3.2",
    explanation: "Vero: invece di creare un reticolo completo da <code>N(N-1)</code> archi orientati tra tutte le coppie di router, ogni router ha un arco uscente verso lo pseudonodo (con costo dell'interfaccia) e un arco di ritorno dallo pseudonodo a costo 0, portando gli archi a <code>2N</code>."
  },
  {
    id: 88,
    cat: "04",
    sim: false,
    title: "Costo dell'arco di ritorno dallo Pseudonodo OSPF",
    statement: "Nel grafo diretto OSPF con pseudonodo di rete, l'arco dal router verso lo pseudonodo ha costo pari a 0, mentre l'arco dallo pseudonodo verso il router ha costo pari al costo dell'interfaccia del router.",
    answer: false,
    ref: "Cap. 4.3.2 (Figura 4.3)",
    explanation: "Falso: è il contrario! Ogni router ha un arco uscente verso lo pseudonodo con costo pari al costo della propria interfaccia, mentre gli archi orientati dallo pseudonodo verso ciascun router hanno costo convenzionalmente nullo (0)."
  },
  {
    id: 89,
    cat: "04",
    sim: false,
    title: "Calcolo della metrica OSPF e Reference Bandwidth di default",
    statement: "Con la Reference Bandwidth predefinita di 100 Mbps (10⁸ bps), un'interfaccia Fast Ethernet (100 Mbps) e un'interfaccia Gigabit Ethernet (1 Gbps) ottengono entrambe in OSPF lo stesso costo minimo intero pari a 1.",
    answer: true,
    ref: "Cap. 4.3.3",
    explanation: "Vero: <code>100 / 100 = 1</code> e <code>⌊100 / 1000⌋ → 1</code> (poiché il costo minimo intero in OSPF è 1). Per distinguere link a 1G, 10G o 100G occorre ricalibrare la Reference Bandwidth (es. a 100 Gbps o 1 Tbps)."
  },
  {
    id: 90,
    cat: "04",
    sim: false,
    title: "Ruolo obbligatorio dell'Area 0 (Backbone) in OSPF",
    statement: "In OSPF il traffico tra due aree periferiche distinte (ad es. Area 1 e Area 2) può essere instradato direttamente tra di esse senza transitare per l'Area 0, purché condividano un ABR.",
    answer: false,
    ref: "Cap. 4.3.4 & Cap. 4.4.5 (Seconda Regola d'Oro)",
    explanation: "Falso: la Seconda Regola d'Oro di OSPF vieta qualsiasi transito diretto tra aree non-backbone; tutto il traffico inter-area deve attraversare obbligatoriamente il Backbone (Area 0) per prevenire cicli di instradamento inter-area."
  },
  {
    id: 91,
    cat: "04",
    sim: false,
    title: "Database LSDB mantenuti da un Area Border Router (ABR)",
    statement: "Un Area Border Router (ABR) mantiene un unico Link State Database (LSDB) condiviso che fonde insieme i dettagli topologici interni di tutte le aree a cui è connesso.",
    answer: false,
    ref: "Cap. 4.3.5",
    explanation: "Falso: un ABR mantiene un LSDB separato e indipendente per ciascuna area di cui fa parte, esegue Dijkstra separatamente su ogni database e inietta nelle altre aree solo annunci sintetici di riepilogo (Summary LSA)."
  },
  {
    id: 92,
    cat: "04",
    sim: false,
    title: "Relazione tra Backbone Router (BR) e Area Border Router (ABR)",
    statement: "In OSPF, tutti gli Area Border Router (ABR) sono automaticamente anche Backbone Router (BR).",
    answer: true,
    ref: "Cap. 4.3.5",
    explanation: "Vero: un ABR è attestato simultaneamente su una o più aree periferiche e sull'Area 0; avendo almeno un'interfaccia nell'Area 0, soddisfa per definizione il requisito di Backbone Router."
  },
  {
    id: 93,
    cat: "04",
    sim: false,
    title: "Funzione dell'ASBR in OSPF",
    statement: "L'Autonomous System Boundary Router (ASBR) è il router che connette l'AS OSPF a domini di routing esterni (come BGP o rotte statiche) e ridistribuisce tali prefissi esterni all'interno dell'AS.",
    answer: true,
    ref: "Cap. 4.3.5",
    explanation: "Vero: l'ASBR funge da ponte verso altri domini di routing esterni e genera le LSA Type 5 (AS-External)."
  },
  {
    id: 94,
    cat: "04",
    sim: false,
    title: "Natura dell'instradamento Inter-Area in OSPF",
    statement: "L'instradamento Inter-Area in OSPF utilizza esclusivamente il Link State puro, propagando i dettagli di tutti i singoli link di ogni area in tutte le altre aree dell'AS.",
    answer: false,
    ref: "Cap. 4.3.6 & Cap. 4.4.5 (Prima Regola d'Oro)",
    explanation: "Falso: OSPF è un sistema ibrido! Intra-area usa Link State puro (Dijkstra su LSDB dell'area), ma inter-area adotta un meccanismo tipo vettore di distanza sintetico mediante Summary LSA (Type 3), senza mai esporre i dettagli topologici interni fuori dall'area."
  },
  {
    id: 95,
    cat: "04",
    sim: false,
    title: "Differenza tra Stub Area e Totally Stubby Area",
    statement: "In una Stub Area l'ABR blocca solo le LSA Type 5 (rotte esterne), mentre in una Totally Stubby Area l'ABR blocca sia le LSA Type 5 sia le LSA Type 3 (rotte inter-area), lasciando solo le rotte intra-area e la default route.",
    answer: true,
    ref: "Cap. 4.3.6 (Approfondimento)",
    explanation: "Vero: la Totally Stubby Area riduce al minimo la tabella di routing dei router interni dell'area periferica sostituendo sia rotte esterne sia rotte di altre aree con un'unica default route <code>0.0.0.0/0</code>."
  },
  {
    id: 96,
    cat: "04",
    sim: false,
    title: "Contiguità del Backbone e Virtual Link",
    statement: "Se l'Area 0 (Backbone) risulta partizionata in due tronconi disgiunti, è possibile ripristinarne la contiguità configurando un Virtual Link punto-a-punto tra due ABR attraverso un'area periferica di transito.",
    answer: true,
    ref: "Cap. 4.3.6 (Box Virtual Links)",
    explanation: "Vero: il Backbone OSPF deve essere rigorosamente contiguo; un Virtual Link incapsula il traffico di controllo OSPF attraverso un'area non-stub di transito per ricucire l'Area 0."
  },
  {
    id: 97,
    cat: "04",
    sim: false,
    title: "Indirizzi multicast 224.0.0.5 e 224.0.0.6 in OSPF",
    statement: "In una LAN OSPF, l'indirizzo multicast 224.0.0.5 identifica esclusivamente DR e BDR, mentre 224.0.0.6 è ascoltato da tutti i router OSPF sul canale.",
    answer: false,
    ref: "Cap. 4.4.1 & Cap. 4.4.3",
    explanation: "Falso: i due indirizzi sono scambiati! <code>224.0.0.5</code> (AllSPFRouters) è ascoltato da TUTTI i router OSPF, mentre <code>224.0.0.6</code> (AllDRouters) è intercettato esclusivamente dal Designated Router (DR) e dal Backup Designated Router (BDR)."
  },
  {
    id: 98,
    cat: "04",
    sim: false,
    title: "Ruolo dei pacchetti Database Description (DBD) e LSR",
    statement: "Durante la sincronizzazione iniziale OSPF, i router scambiano prima pacchetti DBD contenenti l'indice sintetico delle LSA possedute e poi richiedono esplicitamente quelle mancanti tramite pacchetti Link State Request (LSR).",
    answer: true,
    ref: "Cap. 4.4.2 (Tabella 4.2)",
    explanation: "Vero: i DBD (Type 2) permettono di confrontare i soli sommari degli LSDB; le eventuali LSA mancanti o più recenti vengono richieste via LSR (Type 3) e trasmesse tramite LSU (Type 4)."
  },
  {
    id: 99,
    cat: "04",
    sim: false,
    title: "Esclusione dall'elezione DR/BDR tramite Router Priority = 0",
    statement: "Impostando la Router Priority d'interfaccia a 0, un router OSPF partecipa con la massima priorità possibile e viene eletto Designated Router (DR).",
    answer: false,
    ref: "Cap. 4.4.3",
    explanation: "Falso: la priorità va da 0 a 255 e vince il valore più ELEVATO. Il valore <code>0</code> esclude categoricamente l'interfaccia dall'elezione (il router rimarrà sempre DROther)."
  },
  {
    id: 100,
    cat: "04",
    sim: false,
    title: "Criterio di spareggio nell'elezione DR/BDR",
    statement: "A parità di Router Priority (diversa da 0) su una LAN multi-accesso OSPF, viene eletto DR il router con il Router ID numericamente più elevato.",
    answer: true,
    ref: "Cap. 4.4.3",
    explanation: "Vero: l'elezione confronta prima la Router Priority (maggiore vince) e, a parità, il Router ID numericamente maggiore (configurato manualmente o ereditato dall'IP di loopback più alto)."
  },
  {
    id: 101,
    cat: "04",
    sim: false,
    title: "Stato di adiacenza tra due router DROther",
    statement: "Su una LAN Ethernet OSPF, due router ordinari entrambi con ruolo DROther instaurano tra loro un'adiacenza piena (FULL State) e si scambiano direttamente tutto l'LSDB.",
    answer: false,
    ref: "Cap. 4.4.3",
    explanation: "Falso: i router DROther stabiliscono stato <code>FULL</code> solo con il DR e con il BDR; tra due DROther la relazione si ferma allo stato <code>2-WAY</code> (consapevolezza reciproca senza scambio diretto di LSDB)."
  },
  {
    id: 102,
    cat: "04",
    sim: false,
    title: "Generatore e scope delle Router LSA (Type 1) e Network LSA (Type 2)",
    statement: "Sia le Router LSA (Type 1) sia le Network LSA (Type 2) hanno ambito di diffusione esclusivamente Intra-Area, ma la Type 2 viene generata solo dal Designated Router (DR).",
    answer: true,
    ref: "Cap. 4.4.4 (Tabella 4.3)",
    explanation: "Vero: ogni router dell'area genera la propria Type 1 (Router LSA) e nessuno la propaga fuori dall'area; la Type 2 (Network LSA) descrive lo pseudonodo LAN ed è generata unicamente dal DR."
  },
  {
    id: 103,
    cat: "04",
    sim: false,
    title: "Funzione delle LSA Type 4 (ASBR Summary)",
    statement: "La LSA Type 4 (ASBR Summary) è generata dall'ASBR stesso per elencare tutte le rotte BGP esterne apprese dall'Autonomous System.",
    answer: false,
    ref: "Cap. 4.4.4 (Tabella 4.3)",
    explanation: "Falso: le rotte esterne sono annunciate dall'ASBR tramite LSA Type 5 (AS-External). La LSA Type 4 (ASBR Summary) è invece generata dall'ABR per diffondere nelle altre aree la localizzazione e il costo per raggiungere l'ASBR stesso."
  },
  {
    id: 104,
    cat: "04",
    sim: false,
    title: "Velocità di convergenza: RIPv2 vs OSPFv2",
    statement: "In seguito a un guasto di un link, OSPFv2 converge tipicamente molto più lentamente di RIPv2 perché deve eseguire Dijkstra su tutta la rete.",
    answer: false,
    ref: "Cap. 4.4.6 (Tabella 4.4)",
    explanation: "Falso: OSPFv2 converge in pochi secondi (flooding immediato degli LSU + calcolo locale di Dijkstra in millisecondi), mentre RIPv2 può impiegare minuti a causa della propagazione hop-by-hop e dei timer (180 s timeout, count-to-infinity)."
  },
  {
    id: 105,
    cat: "04",
    sim: false,
    title: "Consumo di CPU e memoria: OSPFv2 vs RIPv2",
    statement: "OSPFv2 richiede un consumo di CPU e memoria significativamente più elevato rispetto a RIPv2, ma scala efficacemente su reti aziendali e di provider con migliaia di nodi grazie alle aree.",
    answer: true,
    ref: "Cap. 4.4.6 (Tabella 4.4)",
    explanation: "Vero: RIPv2 ha consumo bassissimo ma è confinato a reti piccole (≤ 15 hop); OSPF consuma più RAM (LSDB) e CPU (Dijkstra), ma la suddivisione ad aree lo rende scalabile fino a decine di migliaia di nodi."
  },
  {
    id: 106,
    cat: "04",
    sim: false,
    title: "Autenticazione in OSPF",
    statement: "OSPFv2 prevede meccanismi nativi di autenticazione dei pacchetti (password semplice, MD5 o HMAC crittografico) per prevenire l'iniezione ostile di rotte.",
    answer: true,
    ref: "Cap. 4.3.1 & Tabella 4.4",
    explanation: "Vero: i parametri di autenticazione vengono verificati già nello scambio dei pacchetti HELLO prima di formare un'adiacenza."
  },
  {
    id: 107,
    cat: "04",
    sim: false,
    title: "Verifica pratica: metrica OSPF su link a 10 Mbps",
    statement: "Con Reference Bandwidth standard (100 Mbps), una porta Ethernet a 10 Mbps riceve un costo OSPF pari a 10.",
    answer: true,
    ref: "Cap. 4.3.3",
    explanation: "Vero: <code>100 Mbps / 10 Mbps = 10</code>. Con l'aumento della banda il costo diminuisce (100 Mbps → 1)."
  },
  {
    id: 108,
    cat: "04",
    sim: false,
    title: "Flooding a due stadi con BDR in caso di avaria del DR",
    statement: "In OSPF su LAN broadcast, il Backup Designated Router (BDR) rimane passivo monitorando il DR tramite i pacchetti HELLO e subentra istantaneamente come DR in caso di avaria di quest'ultimo.",
    answer: true,
    ref: "Cap. 4.4.3",
    explanation: "Vero: tutti i DROther hanno già adiacenza FULL sia con il DR sia con il BDR, quindi in caso di guasto del DR la transizione al BDR avviene senza dover ricostruire le adiacenze da zero."
  },

  // =========================================================================
  // CATEGORIA 05: Protocollo BGP e Policy Routing
  // =========================================================================
  {
    id: 109,
    cat: "05",
    sim: true,
    title: "BGP e policy routing inter-AS (Sim. 3a)",
    statement: "Border Gateway Protocol (BGP) permette il policy routing tra tutti gli AS che compongono Internet.",
    answer: true,
    ref: "Simulazione Esame 3a · Cap. 5.1",
    explanation: "Vero: BGP-4 è lo standard unico per il routing inter-dominio su Internet e implementa il paradigma di Policy-Based Routing tra tutti gli Autonomous System."
  },
  {
    id: 110,
    cat: "05",
    sim: true,
    title: "Scelta del next-hop in BGP basata su politiche (Sim. 3b)",
    statement: "Con BGP la scelta del next-hop viene presa in base a un insieme di politiche (costo, ragioni tecniche, etc).",
    answer: true,
    ref: "Simulazione Esame 3b · Cap. 5.1 & 5.6",
    explanation: "Vero: BGP valuta attributi come <code>LOCAL_PREF</code> (politiche economiche/commerciali), <code>AS_PATH</code>, <code>MED</code> e costo IGP (Hot-Potato Routing) secondo una pipeline deterministica di tie-breaking."
  },
  {
    id: 111,
    cat: "05",
    sim: true,
    title: "Paradigma di BGP rispetto a Link State e Distance Vector (Sim. 3c)",
    statement: "BGP risolve i problemi fondamentali degli algoritmi Link State con il concetto di Distance Vector.",
    answer: false,
    ref: "Simulazione Esame 3c · Cap. 5.2.2",
    explanation: "Falso: BGP non adotta il concetto puro di Distance Vector (che soffre di Count-to-Infinity e mancanza di informazioni sul percorso), bensì il paradigma del Path Vector, che elenca l'intera sequenza di ASN attraversati (<code>AS_PATH</code>) consentendo l'eliminazione istantanea dei loop e l'applicazione di policy.",
    note: "Parola chiave d'esame: BGP è un protocollo Path Vector, NON Distance Vector né Link State."
  },
  {
    id: 112,
    cat: "05",
    sim: true,
    title: "Obbligatorietà di BGP su ogni AS (Sim. 3d)",
    statement: "È obbligatorio implementare BGP su ogni AS.",
    answer: false,
    ref: "Simulazione Esame 3d · Cap. 5.1.2",
    explanation: "Falso: in uno Stub AS (connesso a un unico ISP tramite un solo uplink), BGP non serve affatto ed è sufficiente configurare una rotta statica di default <code>0.0.0.0/0</code>. BGP è invece strettamente obbligatorio nei Transit AS (e usato nei Multihomed AS)."
  },
  {
    id: 113,
    cat: "05",
    sim: false,
    title: "Inapplicabilità del cammino minimo tra AS",
    statement: "Tra AS diversi non si usano algoritmi a cammino minimo puro (come Dijkstra) per tre ragioni: segretezza topologica degli operatori, incommensurabilità delle metriche interne e prevalenza di accordi commerciali/geopolitici.",
    answer: true,
    ref: "Cap. 5.1",
    explanation: "Vero: un operatore può preferire un percorso con più salti ma gratuito (es. peering o cliente) rispetto a un link corto a pagamento verso un provider."
  },
  {
    id: 114,
    cat: "05",
    sim: false,
    title: "Autonomous System Number (ASN) pubblici e privati",
    statement: "Gli ASN privati a 16 bit (intervallo 64512–65535) possono essere liberamente annunciati sull'Internet pubblica globale per risparmiare numeri assegnati da IANA.",
    answer: false,
    ref: "Cap. 5.1.1",
    explanation: "Falso: l'intervallo <code>64512–65535</code> è riservato esclusivamente all'uso privato interno delle organizzazioni e NON deve essere propagato nell'Internet globale (spazio pubblico esteso da RFC 4893 fino a 32 bit)."
  },
  {
    id: 115,
    cat: "05",
    sim: false,
    title: "Tassonomia degli AS: Multihomed AS",
    statement: "Un Multihomed AS è collegato a due o più provider distinti per ridondanza, ma rifiuta di trasportare traffico di transito che non sia originato o destinato a nodi propri.",
    answer: true,
    ref: "Cap. 5.1.2",
    explanation: "Vero: a differenza del Transit AS, il Multihomed AS non offre transito a terzi, ma può usare BGP per annunciare le proprie subnet a entrambi gli ISP e selezionare l'uscita migliore."
  },
  {
    id: 116,
    cat: "05",
    sim: false,
    title: "Trasporto TCP e configurazione manuale dei peer BGP",
    statement: "BGP utilizza TCP sulla porta 179 per garantire l'affidabilità dei messaggi e richiede la configurazione esplicita manuale dei peer (nessun broadcast o autodiscovery).",
    answer: true,
    ref: "Cap. 5.2.1",
    explanation: "Vero: delegando l'affidabilità a TCP (porta 179), BGP non ha bisogno di meccanismi proprietari di ACK (come LSAck in OSPF) e instaura sessioni punto-a-punto configurate esplicitamente dall'amministratore."
  },
  {
    id: 117,
    cat: "05",
    sim: false,
    title: "Prevenzione dei loop tramite AS_PATH",
    statement: "Quando un router BGP riceve un messaggio UPDATE e riscontra il proprio numero di ASN all'interno della lista AS_PATH, scarta immediatamente l'annuncio perché ha rilevato un loop.",
    answer: true,
    ref: "Cap. 5.2.2",
    explanation: "Vero: ogni AS inserisce il proprio ASN in testa ad <code>AS_PATH</code> su sessioni eBGP; rivedere il proprio ASN in ingresso dimostra inequivocabilmente che l'annuncio ha compiuto un ciclo."
  },
  {
    id: 118,
    cat: "05",
    sim: false,
    title: "Messaggio BGP UPDATE: NLRI e Withdrawn Routes",
    statement: "In BGP-4, per revocare un prefisso non più raggiungibile si utilizza il messaggio NOTIFICATION, che chiude la sessione TCP.",
    answer: false,
    ref: "Cap. 5.2.3",
    explanation: "Falso: la revoca delle rotte (Withdrawn Routes) avviene all'interno del normale messaggio <code>UPDATE</code> (insieme all'annuncio di rotte raggiungibili nel blocco NLRI). Il messaggio <code>NOTIFICATION</code> si invia solo in caso di errore o disconnessione amministrativa e abbatte l'intera sessione TCP."
  },
  {
    id: 119,
    cat: "05",
    sim: false,
    title: "Temporizzazione dei messaggi BGP KEEPALIVE e Hold Time",
    statement: "In BGP il messaggio KEEPALIVE (19 byte) viene inviato periodicamente (tipicamente ogni 60 s, pari a 1/3 dell'Hold Time di default di 180 s) per mantenere attiva la sessione in assenza di UPDATE.",
    answer: true,
    ref: "Cap. 5.2.3",
    explanation: "Vero: l'Hold Time (negoziato nel messaggio <code>OPEN</code>, default 180 s) definisce il silenzio massimo prima di considerare caduto il vicino; <code>KEEPALIVE</code> evita la scadenza del timer."
  },
  {
    id: 120,
    cat: "05",
    sim: false,
    title: "Modifica di AS_PATH nelle sessioni iBGP",
    statement: "Quando una rotta viene annunciata all'interno dello stesso AS tramite una sessione iBGP, il router aggiunge il proprio ASN all'inizio dell'attributo AS_PATH.",
    answer: false,
    ref: "Cap. 5.3.1",
    explanation: "Falso: l'ASN viene anteposto ad <code>AS_PATH</code> SOLO sulle sessioni eBGP (tra AS differenti). Sulle sessioni iBGP (stesso AS) <code>AS_PATH</code> NON viene modificato per non allungare artificialmente il cammino inter-AS."
  },
  {
    id: 121,
    cat: "05",
    sim: false,
    title: "Regola di Split Horizon iBGP e Full-Mesh interno",
    statement: "Per la regola di Split Horizon iBGP, un router che apprende una rotta via iBGP non può ri-annunciarla a un altro peer iBGP; ciò impone un reticolo Full-Mesh con N(N−1)/2 sessioni TCP (o l'uso di Route Reflector).",
    answer: true,
    ref: "Cap. 5.3.1",
    explanation: "Vero: poiché in iBGP <code>AS_PATH</code> non cresce, vietare il rilancio tra peer iBGP impedisce i loop interni. Senza Route Reflector (RFC 4456), servono <code>N(N-1)/2</code> sessioni iBGP tra gli N speaker."
  },
  {
    id: 122,
    cat: "05",
    sim: false,
    title: "Connettività sottostante alle sessioni iBGP",
    statement: "I router che stabiliscono una sessione iBGP devono essere necessariamente collegati fisicamente su un singolo cavo punto-a-punto con TTL = 1.",
    answer: false,
    ref: "Cap. 5.3",
    explanation: "Falso: quello è il caso tipico delle sessioni eBGP! I peer iBGP possono trovarsi a molti hop interni di distanza nello stesso AS, e la raggiungibilità TCP tra loro è assicurata dal protocollo IGP interno (es. OSPF)."
  },
  {
    id: 123,
    cat: "05",
    sim: false,
    title: "Attributi BGP Well-known Mandatory",
    statement: "ORIGIN, AS_PATH e NEXT_HOP sono tutti attributi Well-known Mandatory, quindi devono essere riconosciuti da ogni implementazione BGP e inclusi obbligatoriamente in ogni messaggio UPDATE.",
    answer: true,
    ref: "Cap. 5.4 (Tabella 5.1)",
    explanation: "Vero: tutti e tre appartengono alla categoria Well-known Mandatory. Al contrario, <code>LOCAL_PREF</code> è Well-known Discretionary e <code>MED</code> è Optional Non-transitive."
  },
  {
    id: 124,
    cat: "05",
    sim: false,
    title: "Comportamento di un attributo Optional Non-transitive non riconosciuto",
    statement: "Se un router BGP riceve un attributo Optional Non-transitive che non riconosce (come un attributo sconosciuto di quella categoria), lo propaga comunque inalterato ai suoi vicini eBGP.",
    answer: false,
    ref: "Cap. 5.4",
    explanation: "Falso: gli attributi Optional Transitive non riconosciuti vengono accettati e propagati inalterati, mentre gli Optional Non-transitive non riconosciuti vengono scartati silenziosamente senza essere propagati."
  },
  {
    id: 125,
    cat: "05",
    sim: false,
    title: "Ambito di propagazione e convenzione numerica di LOCAL_PREF",
    statement: "L'attributo LOCAL_PREF è condiviso solo all'interno dell'AS (via iBGP, non inviato su eBGP) e nella selezione della rotta migliore vince il valore numericamente più alto.",
    answer: true,
    ref: "Cap. 5.4 & Cap. 5.6",
    explanation: "Vero: <code>LOCAL_PREF</code> (default 100) serve all'AS per imporre la preferenza del varco di uscita (es. Customer 200 > Peer 150 > Provider 100) e non viene mai esportato su sessioni eBGP."
  },
  {
    id: 126,
    cat: "05",
    sim: false,
    title: "Convenzione numerica e scopo di MED (Multi-Exit Discriminator)",
    statement: "Nell'attributo BGP MED (Multi-Exit Discriminator), il valore numericamente più elevato indica la porta d'ingresso preferita.",
    answer: false,
    ref: "Cap. 5.4 & Cap. 5.6",
    explanation: "Falso: per <code>LOCAL_PREF</code> vince il valore più ALTO, ma per <code>MED</code> (che è una metrica di costo suggerita a un AS vicino su collegamenti multipli eBGP) vince il valore più BASSO!"
  },
  {
    id: 127,
    cat: "05",
    sim: false,
    title: "Comportamento dell'attributo NEXT_HOP nelle sessioni iBGP",
    statement: "Quando un Border Router propaga una rotta appresa da eBGP ai propri peer interni via iBGP, l'attributo NEXT_HOP rimane tipicamente l'indirizzo del peer esterno e richiede una risoluzione ricorsiva tramite la tabella IGP interna.",
    answer: true,
    ref: "Cap. 5.4 (Tabella 5.1) & Cap. 5.6",
    explanation: "Vero: di default nelle sessioni iBGP il campo <code>NEXT_HOP</code> non viene alterato (e la rotta viene scartata al Passo 1 della pipeline BGP se quel NEXT_HOP non è raggiungibile nell'IGP)."
  },
  {
    id: 128,
    cat: "05",
    sim: false,
    title: "Relazione commerciale Customer-Provider in BGP",
    statement: "In una relazione Customer-Provider, il Customer è obbligato ad annunciare al proprio Provider tutte le rotte apprese da altri provider concorrenti per offrirgli transito gratuito.",
    answer: false,
    ref: "Cap. 5.5",
    explanation: "Falso: il Customer paga il Provider per il transito completo e gli annuncia SOLO le proprie reti interne e quelle dei propri eventuali sotto-clienti, mai le rotte di altri provider o peer!"
  },
  {
    id: 129,
    cat: "05",
    sim: false,
    title: "Regole di esportazione di Gao-Rexford per i Peer",
    statement: "Secondo le regole di esportazione di Gao-Rexford, un operatore può esportare le rotte apprese da un Peer (settlement-free) esclusivamente verso i propri Customer, e mai verso altri Peer o Provider.",
    answer: true,
    ref: "Cap. 5.5",
    explanation: "Vero: le rotte apprese da Customer generano fatturato e si esportano a chiunque (Customer, Peer, Provider); le rotte apprese da Peer o Provider si esportano SOLO ai propri Customer."
  },
  {
    id: 130,
    cat: "05",
    sim: false,
    title: "Priorità nella pipeline BGP: LOCAL_PREF vs AS_PATH",
    statement: "Nell'algoritmo decisionale di BGP (Tie-Breaking), la minima lunghezza di AS_PATH viene valutata prima del valore massimo di LOCAL_PREF.",
    answer: false,
    ref: "Cap. 5.6",
    explanation: "Falso: <code>LOCAL_PREF</code> (Passo 2, dopo la raggiungibilità del NEXT_HOP al Passo 1) ha priorità superiore rispetto alla lunghezza di <code>AS_PATH</code> (Passo 4)! La politica commerciale dell'operatore scavalca la lunghezza del cammino AS."
  },
  {
    id: 131,
    cat: "05",
    sim: false,
    title: "Hot-Potato Routing in BGP",
    statement: "Il principio di Hot-Potato Routing fa sì che, a parità di attributi BGP superiori, un router preferisca rotte eBGP rispetto a iBGP e, tra rotte iBGP equivalenti, scelga quella con il costo IGP più basso verso il NEXT_HOP.",
    answer: true,
    ref: "Cap. 5.6 (Passi 7 e 8)",
    explanation: "Vero: la filosofia della «patata bollente» consiste nello scaricare il pacchetto fuori dal proprio AS il più rapidamente possibile, minimizzando l'utilizzo della propria rete interna."
  },
  {
    id: 132,
    cat: "05",
    sim: false,
    title: "Ordine di preferenza dell'attributo ORIGIN in BGP",
    statement: "A parità dei criteri precedenti nella selezione BGP, l'attributo ORIGIN preferisce Incomplete rispetto a EGP e IGP.",
    answer: false,
    ref: "Cap. 5.4 & Cap. 5.6 (Passo 5)",
    explanation: "Falso: il codice minimo vince, quindi l'ordine di preferenza è <code>IGP (0) &lt; EGP (1) &lt; Incomplete (2)</code>. Una rotta originata internamente (<code>IGP</code>) è preferita rispetto a <code>Incomplete</code> (ridistribuita)."
  },
  {
    id: 133,
    cat: "05",
    sim: false,
    title: "Media dei cammini nella selezione Best Path BGP",
    statement: "Quando un router BGP riceve più annunci concorrenti per lo stesso prefisso P, combina i costi in una media pesata per bilanciare equamente il traffico.",
    answer: false,
    ref: "Cap. 5.6",
    explanation: "Falso: il motore BGP applica una pipeline rigorosa e deterministica a cascata (Tie-Breaking) fermandosi al primo criterio che discrimina una singola rotta migliore (Best Path), garantita deterministica dal criterio finale del BGP Router ID minimo."
  },
  {
    id: 134,
    cat: "05",
    sim: false,
    title: "Ruolo dei Route Reflector (RFC 4456)",
    statement: "Nelle grandi reti di operatori dove il Full-Mesh iBGP diventerebbe ingestibile, i Route Reflector sono autorizzati a violare lo split horizon iBGP ri-annunciando rotte apprese via iBGP ai propri client senza generare cicli.",
    answer: true,
    ref: "Cap. 5.3.1",
    explanation: "Vero: con 500 router un full-mesh richiederebbe 124.750 sessioni TCP; i Route Reflector ripristinano la scalabilità gestendo gerarchicamente i client."
  },
  {
    id: 135,
    cat: "05",
    sim: false,
    title: "Significato di ATOMIC_AGGREGATE e AGGREGATOR",
    statement: "ATOMIC_AGGREGATE (Well-known Discretionary) segnala che il prefisso deriva da un'aggregazione CIDR con perdita di granularità topologica, mentre AGGREGATOR (Optional Transitive) riporta ASN e IP del router aggregante.",
    answer: true,
    ref: "Cap. 5.4 (Tabella 5.1)",
    explanation: "Vero: entrambi gli attributi documentano l'avvenuta aggregazione di prefissi in BGP."
  },

  // =========================================================================
  // CATEGORIA 06: Tecnologie Avanzate: MPLS, VPN, Multicast e CDN
  // =========================================================================
  {
    id: 136,
    cat: "06",
    sim: true,
    title: "Performance MPLS vs IPv4 tradizionale (Sim. 3e)",
    statement: "Multi Protocol Label Switching (MPLS) permette performance identiche ai meccanismi tradizionali IPv4.",
    answer: false,
    ref: "Simulazione Esame 3e · Cap. 6.1 & 6.2",
    explanation: "Falso: MPLS è stato progettato proprio per superare i limiti prestazionali e funzionali del routing IPv4 tradizionale: sostituisce il costoso Longest Prefix Match con una commutazione veloce a indice diretto su etichette corte a 20 bit e abilita Traffic Engineering (percorsi espliciti non-shortest-path) e QoS."
  },
  {
    id: 137,
    cat: "06",
    sim: true,
    title: "MPLS su protocollo data-link Ethernet (Sim. 3f)",
    statement: "MPLS può usare Ethernet come protocollo di livello data-link.",
    answer: true,
    ref: "Simulazione Esame 3f · Cap. 6.3 (Figura 6.2)",
    explanation: "Vero: MPLS opera come protocollo di Livello 2.5 inserendo lo Shim Header da 32 bit direttamente tra l'header di Livello 2 (ad es. Ethernet/MAC) e l'header di Livello 3 (IPv4/IPv6)."
  },
  {
    id: 138,
    cat: "06",
    sim: true,
    title: "Uso parziale di MPLS all'interno di un AS (Sim. 3g)",
    statement: "Un AS può usare MPLS su parti della propria rete.",
    answer: true,
    ref: "Simulazione Esame 3g · Cap. 6.2.2",
    explanation: "Vero: MPLS opera all'interno di un dominio delimitato da router di bordo (Ingress LER ed Egress LER); un AS può attivarlo selettivamente su una parte della propria rete (es. la dorsale/core) lasciando l'inoltro IP convenzionale sulle tratte periferiche."
  },
  {
    id: 139,
    cat: "06",
    sim: true,
    title: "Ispezione dell'header IPv4 da parte di tutti gli LSR (Sim. 3h)",
    statement: "Tutti i Label Switching Router (LSR) in un Label Switching Path controllano l'header IPv4.",
    answer: false,
    ref: "Simulazione Esame 3h · Cap. 6.2.2",
    explanation: "Falso: un LSR (Label Switching Router) interno al nucleo MPLS non guarda MAI l'header IP del pacchetto! Si limita a leggere l'etichetta più esterna, consultare la tabella ILM (Incoming Label Map) e fare Label Swap. Solo l'Ingress LER all'ingresso esamina l'header IP per classificare la FEC."
  },
  {
    id: 140,
    cat: "06",
    sim: false,
    title: "Definizione di Forwarding Equivalence Class (FEC) in MPLS",
    statement: "In MPLS una FEC è definita arbitrariamente dall'operatore (es. per interfaccia di ingresso, porta L4, VPN o QoS) e non deve coincidere necessariamente con un singolo prefisso IP di destinazione.",
    answer: true,
    ref: "Cap. 6.2.1",
    explanation: "Vero: nel routing IP classico una FEC coincide con la subnet di destinazione; in MPLS due pacchetti diretti allo stesso identico IP possono essere assegnati a FEC distinte e seguire LSP differenti."
  },
  {
    id: 141,
    cat: "06",
    sim: false,
    title: "Operazioni di Push, Swap e Pop in un LSP",
    statement: "In un Label Switched Path (LSP), l'Ingress LER esegue Label Push, gli LSR interni eseguono Label Swap e l'Egress LER (senza PHP) esegue Label Pop.",
    answer: true,
    ref: "Cap. 6.2.2 (Figura 6.1)",
    explanation: "Vero: l'LSP è un circuito virtuale unidirezionale caratterizzato da Push all'ingresso, Swap nel nucleo e Pop all'uscita."
  },
  {
    id: 142,
    cat: "06",
    sim: false,
    title: "Significato globale vs locale delle etichette MPLS",
    statement: "Ogni etichetta MPLS ha significato globale univoco in tutto l'AS, pertanto lo stesso numero di etichetta non può mai essere riutilizzato su due collegamenti fisici diversi.",
    answer: false,
    ref: "Cap. 6.2.2",
    explanation: "Falso: le etichette MPLS hanno significato esclusivamente LOCALE al singolo collegamento tra due router adiacenti. Lo stesso valore numerico (es. 104) può identificare flussi completamente diversi su link distinti."
  },
  {
    id: 143,
    cat: "06",
    sim: false,
    title: "Struttura dello Shim Header MPLS a 32 bit",
    statement: "Lo Shim Header MPLS ha lunghezza fissa di 32 bit (4 byte) suddivisi in: Label (20 bit), Traffic Class/EXP (3 bit), Bottom of Stack S (1 bit) e TTL (8 bit).",
    answer: true,
    ref: "Cap. 6.3 (Figura 6.2)",
    explanation: "Vero: <code>20 + 3 + 1 + 8 = 32</code> bit, inseriti tra header Layer 2 e header Layer 3."
  },
  {
    id: 144,
    cat: "06",
    sim: false,
    title: "Valore del flag Bottom of Stack (S)",
    statement: "Nello Shim Header MPLS, il flag S = 0 indica che l'etichetta è l'ultima dello stack e che subito dopo segue l'header IP.",
    answer: false,
    ref: "Cap. 6.3",
    explanation: "Falso: i valori sono invertiti! <code>S = 1</code> (Bottom of Stack) indica che quella è l'ULTIMA etichetta dello stack (subito prima dell'header IP L3); <code>S = 0</code> indica che sotto è presente un'altra etichetta MPLS."
  },
  {
    id: 145,
    cat: "06",
    sim: false,
    title: "Pipe Mode vs Uniform Mode nel trattamento del TTL MPLS",
    statement: "Nel Pipe Mode il campo TTL MPLS viene inizializzato a 255 lasciando congelato il TTL IP del cliente (che all'uscita subisce un solo decremento unitario), rendendo l'intera rete MPLS simile a un singolo hop trasparente per traceroute.",
    answer: true,
    ref: "Cap. 6.3",
    explanation: "Vero: in Pipe Mode la topologia interna del backbone resta nascosta al <code>traceroute</code> del cliente; in Uniform Mode invece il TTL IP viene copiato nel TTL MPLS e poi ricopiato all'uscita, esponendo i router MPLS interni."
  },
  {
    id: 146,
    cat: "06",
    sim: false,
    title: "Ordine di lettura nello stack di etichette (LIFO)",
    statement: "Quando un pacchetto MPLS trasporta più etichette impilate (Label Stack), ciascun router di transito LSR esamina e modifica esclusivamente l'etichetta più esterna (in cima allo stack).",
    answer: true,
    ref: "Cap. 6.4.1",
    explanation: "Vero: le etichette sottostanti (es. etichette di servizio/VPN) non vengono né lette né modificate dai router di core, rendendo possibile il tunneling e l'aggregazione di flussi concorrenti su una tratta comune."
  },
  {
    id: 147,
    cat: "06",
    sim: false,
    title: "Penultimate Hop Popping (PHP) e valore riservato 3",
    statement: "Nell'ottimizzazione Penultimate Hop Popping (PHP), l'Egress LER annuncia al penultimo router l'etichetta riservata 3 (Implicit NULL) affinché quest'ultimo rimuova l'etichetta esterna prima di inviargli il pacchetto.",
    answer: true,
    ref: "Cap. 6.4.3",
    explanation: "Vero: in questo modo l'Egress LER riceve il pacchetto già privo dell'etichetta di tunnel ed esegue un solo ciclo di lookup anziché due (Pop + lookup interno)."
  },
  {
    id: 148,
    cat: "06",
    sim: false,
    title: "Valore riservato 0 (Explicit NULL) vs 3 (Implicit NULL)",
    statement: "Il valore di etichetta riservato 0 (IPv4 Explicit NULL) viene utilizzato per il Penultimate Hop Popping facendo rimuovere l'etichetta al penultimo router.",
    answer: false,
    ref: "Cap. 6.3 & Cap. 6.4.3",
    explanation: "Falso: <code>3</code> (Implicit NULL) attiva il PHP sul penultimo router; <code>0</code> (IPv4 Explicit NULL) mantiene invece l'etichetta fino all'Egress LER affinché quest'ultimo possa leggere i bit QoS (TC/EXP) prima di rimuoverla."
  },
  {
    id: 149,
    cat: "06",
    sim: false,
    title: "Traffic Engineering con MPLS (MPLS-TE)",
    statement: "MPLS-TE consente di instradare specifici flussi su percorsi espliciti non-shortest-path per evitare la saturazione dei link centrali usati da OSPF.",
    answer: true,
    ref: "Cap. 1.6.1 & Cap. 6.1",
    explanation: "Vero: uno dei limiti del routing IP tradizionale è che tutto il traffico converge sull'unico shortest path calcolato dall'IGP; MPLS-TE sfrutta percorsi alternativi paralleli garantendo QoS."
  },
  {
    id: 150,
    cat: "06",
    sim: false,
    title: "Indirizzi IP sovrapposti nelle BGP/MPLS IP VPN (VRF)",
    statement: "In una rete BGP/MPLS IP VPN (RFC 4364), due clienti diversi (Cliente A e Cliente B) collegati allo stesso Provider Edge non possono in nessun caso utilizzare la stessa subnet privata 10.0.0.0/24.",
    answer: false,
    ref: "Cap. 6.5.2",
    explanation: "Falso: grazie alle istanze VRF (Virtual Routing and Forwarding) isolate sui PE e al prefisso Route Distinguisher (RD) a 64 bit in MP-BGP, più clienti possono usare lo stesso identico indirizzamento privato senza alcuna collisione."
  },
  {
    id: 151,
    cat: "06",
    sim: false,
    title: "Stack a due etichette nelle VPN MPLS di livello 3",
    statement: "Nelle VPN MPLS L3, i router di dorsale (P router) commutano usando solo l'etichetta esterna di trasporto (da LDP/RSVP-TE) e non hanno visibilità né dell'etichetta VPN interna (da MP-BGP) né dei pacchetti IP dei clienti.",
    answer: true,
    ref: "Cap. 6.5.2",
    explanation: "Vero: l'etichetta esterna (Transport Label) guida il pacchetto fino al PE di destinazione, dove l'etichetta interna (VPN Label) seleziona la VRF e l'interfaccia del cliente."
  },
  {
    id: 152,
    cat: "06",
    sim: false,
    title: "Crittografia sistematica nelle BGP/MPLS IP VPN rispetto a IPsec",
    statement: "Le VPN basate su MPLS (RFC 4364) richiedono la crittografia IPsec obbligatoria su ogni pacchetto sui router P di dorsale per evitare che i clienti vedano il traffico altrui.",
    answer: false,
    ref: "Cap. 6.5.1 & Cap. 6.5.2",
    explanation: "Falso: l'isolamento nelle BGP/MPLS IP VPN è garantito nativamente a livello logico/fisico da VRF ed etichette separate sulla dorsale privata dell'operatore, senza necessitare di crittografia sistematica su ogni pacchetto (a differenza delle VPN IPsec su Internet pubblica)."
  },
  {
    id: 153,
    cat: "06",
    sim: false,
    title: "Spazio di indirizzi riservato al Multicast IP",
    statement: "Lo spazio di indirizzamento IPv4 riservato ai gruppi multicast coincide con la Classe D (224.0.0.0/4, da 224.0.0.0 a 239.255.255.255).",
    answer: true,
    ref: "Cap. 6.6.1",
    explanation: "Vero: gli indirizzi da <code>224.0.0.0</code> a <code>239.255.255.255</code> identificano i gruppi multicast a cui gli host si iscrivono tramite IGMP."
  },
  {
    id: 154,
    cat: "06",
    sim: false,
    title: "Ruolo di IGMP rispetto a PIM nel Multicast IP",
    statement: "IGMP (Internet Group Management Protocol) costruisce gli alberi di distribuzione multicast tra i router geografici di dorsale, mentre PIM gestisce l'iscrizione locale degli host su una LAN.",
    answer: false,
    ref: "Cap. 6.6.1",
    explanation: "Falso: i ruoli sono invertiti! <code>IGMP</code> opera localmente tra host di una LAN e il router locale (messaggi Join/Leave), mentre <code>PIM</code> (Protocol Independent Multicast) opera tra router per costruire gli alberi di distribuzione."
  },
  {
    id: 155,
    cat: "06",
    sim: false,
    title: "PIM-DM (Source-Based Tree) vs PIM-SM (Shared Tree)",
    statement: "PIM-DM costruisce alberi radicati nella sorgente (S, G) tramite meccanismo Flood-and-Prune, mentre PIM-SM costruisce alberi condivisi (*, G) imperniati su un Rendezvous Point (RP).",
    answer: true,
    ref: "Cap. 6.6.1",
    explanation: "Vero: Dense Mode allaga e pota per utenti densi; Sparse Mode usa un RP centrale adatto a ricevitori sparsi geograficamente."
  },
  {
    id: 156,
    cat: "06",
    sim: false,
    title: "Ragioni del fallimento globale del Multicast IP nativo",
    statement: "Il multicast IP nativo ha fallito su scala Internet pubblica principalmente per l'esplosione dello stato per-gruppo nei router core, l'assenza di modelli commerciali di fatturazione tra ISP e la vulnerabilità ad attacchi DoS.",
    answer: true,
    ref: "Cap. 1.6.2 & Cap. 6.6.2",
    explanation: "Vero: mantenere stati <code>(S,G)</code> o <code>(*,G)</code> non aggregabili viola il principio stateless del core; inoltre mancano accordi di peering per traffico moltiplicato e l'iniezione senza autenticazione espone a DoS."
  },
  {
    id: 157,
    cat: "06",
    sim: false,
    title: "Funzionamento delle Content Delivery Networks (CDN)",
    statement: "Le moderne CDN (es. Akamai, Cloudflare, Netflix Open Connect) risolvono lo streaming di massa spostando la replicazione al Livello 7 (applicativo) e servendo gli utenti finali tramite normali connessioni HTTP/HTTPS Unicast dai server Edge.",
    answer: true,
    ref: "Cap. 6.6.3 (Figura 6.5)",
    explanation: "Vero: i server Edge Cache sono collocati dentro gli ISP o presso gli IXP; il contenuto è trasferito una sola volta dall'Origin e consegnato via HTTP/HTTPS Unicast cifrato TLS (selezionato via DNS geografico o BGP Anycast) senza creare stati multicast sui router di dorsale."
  },
  {
    id: 158,
    cat: "06",
    sim: false,
    title: "MPLS e campi riservati 0..15",
    statement: "Nella codifica a 20 bit del campo Label MPLS (2²⁰ valori possibili), tutti i valori da 0 a 1.048.575 sono liberamente assegnabili dall'amministratore a FEC ordinarie perché non esistono valori riservati.",
    answer: false,
    ref: "Cap. 6.3",
    explanation: "Falso: i primi 16 valori (da <code>0</code> a <code>15</code>) sono riservati dallo standard per funzioni di controllo speciali (come <code>0</code> = Explicit NULL e <code>3</code> = Implicit NULL)."
  },

  // =========================================================================
  // CATEGORIA 07: Laboratorio GNS3, Configurazione IOS e Regole d'Esame
  // =========================================================================
  {
    id: 159,
    cat: "07",
    sim: true,
    title: "Comando 'show ip route' in console router (Sim. 4a)",
    statement: "Il comando \"show ip route\" eseguito nella console di un router mostra la tabella ARP.",
    answer: false,
    ref: "Simulazione Esame 4a · GNS3 / Cisco IOS",
    explanation: "Falso: <code>show ip route</code> visualizza la tabella di routing (RIB) del router (rotte connesse, statiche e apprese da RIP/OSPF/BGP). Per ispezionare la tabella ARP si utilizza <code>show arp</code> (o <code>show ip arp</code>)."
  },
  {
    id: 160,
    cat: "07",
    sim: true,
    title: "Verifica maschera nella static route 'ip route' (Sim. 4b)",
    statement: "Con \"ip route 10.0.0.0 255.255.0.0 192.168.0.1\" si imposta una static route per l'host 10.5.10.100.",
    answer: false,
    ref: "Simulazione Esame 4b · GNS3 / Longest Prefix Match",
    explanation: "Falso (tranello classico sulle subnet mask!): il prefisso <code>10.0.0.0</code> con maschera <code>255.255.0.0</code> (<code>/16</code>) copre esclusivamente l'intervallo <code>10.0.0.0 – 10.0.255.255</code>. Poiché <code>10.5.10.100 &amp; 255.255.0.0 = 10.5.0.0 ≠ 10.0.0.0</code>, l'host <code>10.5.10.100</code> NON viene raggiunto da questa rotta (servirebbe <code>255.0.0.0</code> oppure <code>10.5.0.0 255.255.0.0</code>).",
    note: "Controlla sempre ottetto per ottetto con l'AND binario tra indirizzo target e subnet mask!"
  },
  {
    id: 161,
    cat: "07",
    sim: true,
    title: "Significato del comando 'network' nei diversi protocolli (Sim. 4c)",
    statement: "Il comando \"network\" assume diversi comportamenti a seconda del protocollo di routing.",
    answer: true,
    ref: "Simulazione Esame 4c · GNS3 / Cisco IOS",
    explanation: "Vero: nei protocolli IGP (RIP e OSPF) il comando <code>network</code> seleziona quali interfacce del router partecipano al processo di routing (inviando/ricevendo aggiornamenti e annunciando le relative subnet); in BGP invece <code>network &lt;prefix&gt; mask &lt;mask&gt;</code> NON attiva sessioni sulle interfacce, ma indica alla RIB locale quale prefisso già presente annunciare ai peer BGP."
  },
  {
    id: 162,
    cat: "07",
    sim: true,
    title: "Correttezza sintattica configurazione BGP su Cisco IOS (Sim. 4d)",
    statement: "La seguente configurazione BGP è corretta? <code>router bgp</code> / <code>neighbor 192.168.1.2 remote-as 2</code> / <code>network 192.168.0.0 mask 255.255.255.0</code>",
    answer: false,
    ref: "Simulazione Esame 4d · GNS3 / Cisco IOS",
    explanation: "Falso: il comando di istanziazione <code>router bgp</code> richiede obbligatoriamente come parametro il numero di Autonomous System locale del router (es. <code>router bgp 1</code>). Scritto senza ASN è sintatticamente incompleto/errato."
  },
  {
    id: 163,
    cat: "07",
    sim: false,
    title: "Comando Linux 'initcwnd 1 quickack 1' negli esperimenti TCP",
    statement: "Nel laboratorio TCP su GNS3, il comando 'sudo ip route change 192.168.1.0/24 dev eth0 proto static initcwnd 1 quickack 1' serve a forzare una finestra di congestione iniziale di 1 MSS (invece di 10) e disattivare i Delayed ACK.",
    answer: true,
    ref: "Appendice A.3.3",
    explanation: "Vero: lo stack Linux standard adotta IW=10 e ritarda gli ACK fino a 200 ms; questo comando ripristina il comportamento canonico teorico (CWNDinit = 1 MSS e ACK immediato per ogni segmento)."
  },
  {
    id: 164,
    cat: "07",
    sim: false,
    title: "Ambiguità di Karn-Partridge e opzioni TCP Timestamp (RFC 7323)",
    statement: "L'uso dei campi tcptsval e tcptsecr dell'opzione TCP Timestamp (RFC 7323) impedisce di misurare l'RTT quando un segmento viene ritrasmesso.",
    answer: false,
    ref: "Appendice A.3.5",
    explanation: "Falso: al contrario, <code>tcptsval</code> e <code>tcptsecr</code> SUPERANO l'ambiguità di Karn-Partridge perché ciascun segmento (anche ritrasmesso) porta il timestamp esatto di invio riflesso nell'ACK, permettendo <code>RTT = t_ACK − tcptsecr</code>."
  },
  {
    id: 165,
    cat: "07",
    sim: false,
    title: "Relazione tra RTT misurato e ritardo NETem",
    statement: "Negli esperimenti GNS3 con emulatore di canale NETem avente ritardo di propagazione D_NETem, tutti i campioni di RTT misurati devono risultare almeno pari a 2 × D_NETem.",
    answer: true,
    ref: "Appendice A.3.5",
    explanation: "Vero: un round-trip attraversa il link NETem in andata e in ritorno (<code>2 × D_NETem</code>) più eventuali tempi di trasmissione e accodamento."
  },
  {
    id: 166,
    cat: "07",
    sim: false,
    title: "Inclusione delle ritrasmissioni nel Throughput Medio (Th_avg)",
    statement: "Secondo la specifica della relazione GNS3, il Throughput Medio Complessivo (Th_avg) esclude dal numeratore i byte dei segmenti TCP ritrasmessi.",
    answer: false,
    ref: "Appendice A.3.6",
    explanation: "Falso: secondo la specifica prescrittiva del docente riportata in Appendice A.3.6, il calcolo di <code>Th_avg</code> include esplicitamente anche i byte dei segmenti ritrasmessi nel carico trasmesso sulla sessione."
  },
  {
    id: 167,
    cat: "07",
    sim: false,
    title: "Efficienza a livello Trasporto vs Data-Link",
    statement: "Nel calcolo dell'efficienza a livello Data-Link (η_L2) dell'esperimento TCP, si include al numeratore oltre al payload anche l'overhead di framing Ethernet (14+4 byte), IP (20 byte) e TCP con opzioni (32 byte).",
    answer: true,
    ref: "Appendice A.3.6",
    explanation: "Vero: <code>η_L4</code> considera il solo payload TCP, mentre <code>η_L2</code> somma l'intero overhead protocollare Ethernet + IP + TCP (totale 70 byte di intestazioni/CRC per frame)."
  },
  {
    id: 168,
    cat: "07",
    sim: false,
    title: "Sbarramento della Parte 1 (Vero/Falso) di Complementi",
    statement: "Nella Parte 1 di Complementi (24 domande V/F su Moodle in 30 minuti, +0.5 esatta / −0.1 errata / 0 bianca), è necessario ottenere almeno 7.2 punti su 12.0 (60%) per accedere alle Parti 2 e 3.",
    answer: true,
    ref: "Appendice A.4.1",
    explanation: "Vero: con punteggio inferiore a 7.2/12 l'esame di Complementi termina con esito insufficiente senza accesso all'esercizio aperto e al laboratorio GNS3."
  },
  {
    id: 169,
    cat: "07",
    sim: false,
    title: "Regole di consegna del laboratorio GNS3 di Complementi",
    statement: "Al termine della prova pratica GNS3 (60 minuti), occorre comprimere l'intera cartella NomeProgetto in un archivio .tar.gz (contenente anche le catture Wireshark salvate dentro la cartella del progetto) e caricarlo su Moodle senza cancellare nulla dalla VM.",
    answer: true,
    ref: "Appendice A.5",
    explanation: "Vero: bisogna rispettare esattamente i nomi dei nodi/interfacce/IP, salvare i file di cattura dentro la cartella del progetto, comprimere in <code>NomeProgetto.tar.gz</code> da <code>Home > GNS3 > projects</code> e non cancellare alcun file dalla VM."
  },
  {
    id: 170,
    cat: "07",
    sim: false,
    title: "Formula del voto finale integrato Reti di Telecomunicazione (9 CFU)",
    statement: "Il voto finale su ESSE3 dell'esame integrato da 9 CFU è calcolato come media aritmetica semplice (50% Elementi e 50% Complementi).",
    answer: false,
    ref: "Appendice A.1.1",
    explanation: "Falso: poiché Elementi vale 6 CFU e Complementi vale 3 CFU, il voto integrato è la media pesata <code>round((2/3)E + (1/3)C)</code> con entrambi i moduli sufficienti (≥ 18/30)."
  },
  {
    id: 171,
    cat: "07",
    sim: false,
    title: "Conservazione del voto migliore su Moodle alla re-iscrizione",
    statement: "Se uno studente ha già superato un modulo con voto positivo (es. 24) e si iscrive su Moodle a un appello successivo per tentare di migliorarlo, conserva comunque il 24 nel caso in cui il secondo tentativo vada peggio.",
    answer: false,
    ref: "Appendice A.1.3",
    explanation: "Falso: l'atto stesso dell'iscrizione su Moodle a un nuovo appello per quel modulo annulla irrevocabilmente il voto parziale conseguito in precedenza."
  },

  // =========================================================================
  // ULTERIORI DOMANDE DI APPROFONDIMENTO E TRANELLI TRASVERSALI (Cap. 1–6)
  // =========================================================================
  {
    id: 172,
    cat: "01",
    sim: false,
    title: "Ruolo della tabella FIB vs RIB",
    statement: "La Forwarding Information Base (FIB) è la tabella hardware/ottimizzata utilizzata dal Data Plane per il lookup veloce dei pacchetti in transito, popolata a partire dalla RIB del Control Plane.",
    answer: true,
    ref: "Cap. 1.1.1 & Cap. 1.3",
    explanation: "Vero: la RIB (Routing Information Base) risiede nel Control Plane ed è gestita dai protocolli di routing; le rotte migliori selezionate popolano la FIB usata dal Data Plane."
  },
  {
    id: 173,
    cat: "01",
    sim: false,
    title: "Confronto LPM su maschere sovrapposte /16, /24 e /0",
    statement: "Se un pacchetto ha destinazione 131.183.140.5 e nella tabella di routing compaiono 0.0.0.0/0, 131.183.0.0/16 e 131.183.140.0/24, viene scelta la rotta 0.0.0.0/0 perché è sempre prioritaria sulle altre.",
    answer: false,
    ref: "Cap. 1.5.1 & Cap. 1.5.2",
    explanation: "Falso: la rotta di default <code>0.0.0.0/0</code> ha lunghezza di prefisso 0 (la meno specifica in assoluto) e viene usata SOLO se nessun prefisso più specifico corrisponde. Qui vince <code>131.183.140.0/24</code> (k = 24)."
  },
  {
    id: 174,
    cat: "01",
    sim: false,
    title: "Modifica dell'header IP da parte di un NAT vs Router standard",
    statement: "Il principio di invarianza degli indirizzi IP sorgente e destinazione durante il transito in un router viene violato dagli apparati NAT/NAPT.",
    answer: true,
    ref: "Cap. 1.4.4",
    explanation: "Vero: un router puro non modifica mai IP sorgente o destinazione; un apparato NAT/NAPT riscrive invece gli indirizzi (e le porte nel caso NAPT) violando la trasparenza end-to-end."
  },
  {
    id: 175,
    cat: "01",
    sim: false,
    title: "Frammentazione con flag DF = 0",
    statement: "Se un datagramma IPv4 eccede la MTU del link di uscita e il flag DF (Don't Fragment) è 0, il router lo frammenta in più pacchetti IP più piccoli prima dell'incapsulamento L2.",
    answer: true,
    ref: "Cap. 1.4.4",
    explanation: "Vero: la frammentazione è consentita proprio quando <code>DF = 0</code>; solo con <code>DF = 1</code> il pacchetto viene scartato con notifica ICMP Type 3 Code 4."
  },
  {
    id: 176,
    cat: "02",
    sim: false,
    title: "Sottografo aciclico: definizione di ciclo",
    statement: "In un grafo orientato di rete, un cammino che ha origine e termine nello stesso nodo senza ripetere altri nodi intermedi costituisce un ciclo, che è assente in qualsiasi Sink Tree.",
    answer: true,
    ref: "Cap. 2.1.1 & Cap. 2.1.2",
    explanation: "Vero: per il Principio di Ottimalità di Bellman con costi positivi, il Sink Tree è un albero aciclico."
  },
  {
    id: 177,
    cat: "02",
    sim: false,
    title: "Complessità per ciclo di Distance Vector sul singolo router",
    statement: "In Distributed Bellman-Ford, la complessità computazionale sostenuta da ciascun router ad ogni aggiornamento è quadratica O(|V|²) rispetto al numero di destinazioni.",
    answer: false,
    ref: "Cap. 2.4.4",
    explanation: "Falso: in DBF ciascun router esegue ad ogni ciclo un semplice confronto scalare su <code>|V|</code> destinazioni (complessità lineare <code>O(|V|)</code> per vicino ricevuto). È Dijkstra naive a essere <code>O(|V|²)</code>."
  },
  {
    id: 178,
    cat: "02",
    sim: false,
    title: "Limite superiore al tempo di convergenza statica di DBF",
    statement: "In condizioni topologiche statiche, il tempo di convergenza di Distributed Bellman-Ford è limitato superiormente da O(D · τ), dove D è il diametro del grafo e τ è l'intervallo tra due scambi.",
    answer: true,
    ref: "Cap. 2.4.4",
    explanation: "Vero: poiché l'informazione si propaga almeno di 1 hop per ciclo di scambio <code>τ</code>, per raggiungere il nodo più lontano a distanza <code>D</code> bastano al più <code>O(D · τ)</code> secondi."
  },
  {
    id: 179,
    cat: "02",
    sim: false,
    title: "Verifica passo-passo Dijkstra vs DBF su rete a 7 nodi",
    statement: "Nell'esempio a 7 nodi delle slide (A-B-C-D-E-F-G), poiché Dijkstra esamina i nodi in ordine crescente di distanza cumulativa dalla radice, una volta che un nodo entra nell'insieme definitivo N' la sua distanza minima D(w) non verrà mai più ridotta.",
    answer: true,
    ref: "Cap. 3.1.2 & Cap. 3.1.3",
    explanation: "Vero: con pesi non negativi, quando un nodo <code>w</code> con distanza minima provvisoria entra in <code>N'</code>, qualunque percorso alternativo passante per altri nodi non ancora visitati avrà costo almeno pari a <code>D(w)</code>."
  },
  {
    id: 180,
    cat: "02",
    sim: false,
    title: "Ruolo del campo Age nell'LSP",
    statement: "Nel Link State Packet (LSP), il campo Age serve esclusivamente a misurare il ritardo di propagazione fisico del collegamento tra due router.",
    answer: false,
    ref: "Cap. 3.2.1 (Fase 3 & Figura 3.2)",
    explanation: "Falso: il campo <code>Age</code> è un contatore analogo al TTL decrementato ogni secondo che garantisce l'invecchiamento e la rimozione dall'LSDB di annunci vecchi non più rinfrescati (es. se un router si spegne improvvisamente)."
  },
  {
    id: 181,
    cat: "02",
    sim: false,
    title: "Traffico di controllo periodico: DV vs LS",
    statement: "Il Link State genera tipicamente un traffico di controllo frequente ad ogni timer periodico anche a rete ferma, mentre il Distance Vector invia messaggi solo in caso di guasti.",
    answer: false,
    ref: "Cap. 3.2.3 (Tabella 3.2)",
    explanation: "Falso: è il contrario! Distance Vector invia periodicamente (es. ogni 30 s in RIP) il proprio vettore ai vicini diretti; Link State limita il flooding soprattutto alle variazioni di stato (e rinfreschi a bassa frequenza), pur estendendolo a tutti i nodi."
  },
  {
    id: 182,
    cat: "03",
    sim: false,
    title: "Perché RIP usa UDP su reti condivise",
    statement: "L'uso di UDP con indirizzi broadcast (RIPv1) o multicast 224.0.0.9 (RIPv2) consente a un router su una LAN Ethernet con più router di inviare il proprio distance vector a tutti con un singolo datagramma fisico.",
    answer: true,
    ref: "Cap. 4.2.2",
    explanation: "Vero: non richiedendo sessioni TCP punto-a-punto preconfigurate verso ciascun vicino, un unico pacchetto UDP broadcast/multicast raggiunge simultaneamente tutti i router sulla subnet."
  },
  {
    id: 183,
    cat: "03",
    sim: false,
    title: "Durata complessiva prima della rimozione fisica di una rotta scaduta in RIP",
    statement: "In RIP, dall'ultimo aggiornamento ricevuto per una rotta fino alla sua cancellazione fisica (flush) dalla tabella passano complessivamente 300 secondi (180 s di Validity/Timeout + 120 s di Garbage Collection).",
    answer: true,
    ref: "Cap. 4.2.4 (Tabella 4.1)",
    explanation: "Vero: per 180 s la rotta resta valida in attesa di refresh; scaduti i 180 s passa a metrica 16 (invalida) e rimane altri 120 s in Garbage Collection per informare i vicini prima del flush."
  },
  {
    id: 184,
    cat: "03",
    sim: false,
    title: "Significato di Route Tag in RIPv2",
    statement: "Il campo Route Tag a 16 bit nelle entry RIPv2 serve a distinguere i prefissi originati internamente al dominio RIP dai prefissi esterni ridistribuiti da altri protocolli (es. BGP).",
    answer: true,
    ref: "Cap. 4.2.3",
    explanation: "Vero: il <code>Route Tag</code> trasporta un identificativo amministrativo utile nelle politiche di ridistribuzione tra protocolli diversi."
  },
  {
    id: 185,
    cat: "03",
    sim: false,
    title: "Comportamento del campo Next Hop = 0.0.0.0 in RIPv2",
    statement: "Se un router riceve un messaggio RIPv2 con il campo Next Hop impostato a 0.0.0.0, scarta la rotta considerandola irraggiungibile.",
    answer: false,
    ref: "Cap. 4.2.3 (Approfondimento)",
    explanation: "Falso: <code>Next Hop = 0.0.0.0</code> è il caso standard in RIPv2 e significa semplicemente che il prossimo salto coincide con l'indirizzo IP sorgente del router che ha inviato il pacchetto RIP."
  },
  {
    id: 186,
    cat: "04",
    sim: false,
    title: "Frequenza di invio dei pacchetti HELLO OSPF su LAN vs WAN",
    statement: "In OSPF l'intervallo nominale di invio dei pacchetti HELLO è identico su tutte le tecnologie di rete ed è fissato a 180 secondi.",
    answer: false,
    ref: "Cap. 4.4.2 (Tabella 4.2)",
    explanation: "Falso: i pacchetti HELLO sono inviati molto frequentemente — tipicamente ogni <code>10 s</code> sulle reti LAN broadcast e ogni <code>30 s</code> sui collegamenti WAN/NBMA."
  },
  {
    id: 187,
    cat: "04",
    sim: false,
    title: "Tipologia del pacchetto OSPF che trasporta le LSA",
    statement: "In OSPF, le effettive descrizioni Link State Advertisement (LSA) vengono trasportate all'interno dei pacchetti di tipo 4 denominati Link State Update (LSU).",
    answer: true,
    ref: "Cap. 4.4.2 (Tabella 4.2)",
    explanation: "Vero: Type 1 = HELLO, Type 2 = DBD, Type 3 = LSR, Type 4 = LSU (veicolo del reliable flooding delle LSA), Type 5 = LSAck."
  },
  {
    id: 188,
    cat: "04",
    sim: false,
    title: "Flooding a due stadi su LAN multi-accesso OSPF",
    statement: "Su una LAN Ethernet OSPF, quando un router DROther genera un aggiornamento, lo invia all'indirizzo multicast 224.0.0.6 (AllDRouters), e il DR provvede poi a ritrasmetterlo a tutti i router tramite 224.0.0.5 (AllSPFRouters).",
    answer: true,
    ref: "Cap. 4.4.3 (Figura 4.5)",
    explanation: "Vero: questo flooding a due stadi coordina le repliche evitando che tutti gli N router si ritrasmettano gli aggiornamenti a vicenda sul mezzo condiviso."
  },
  {
    id: 189,
    cat: "04",
    sim: false,
    title: "Scope della Summary LSA (Type 3) in OSPF",
    statement: "Le Summary LSA (Type 3) vengono generate da qualsiasi Internal Router (IR) per diffondere i propri link all'interno dell'Area 0.",
    answer: false,
    ref: "Cap. 4.4.4 (Tabella 4.3)",
    explanation: "Falso: solo gli Area Border Router (ABR) generano le Summary LSA (Type 3), sintetizzando le distanze dai prefissi di un'area per iniettarle nell'Area 0 e nelle altre aree."
  },
  {
    id: 190,
    cat: "04",
    sim: false,
    title: "Prima Regola d'Oro OSPF (Isolamento Topologico)",
    statement: "Per la Prima Regola d'Oro di OSPF, nessun router deve mai propagare i dettagli topologici interni della propria area all'esterno di essa: verso l'esterno si inviano solo annunci sintetici Summary delle distanze.",
    answer: true,
    ref: "Cap. 4.4.5",
    explanation: "Vero: confinare Router LSA (Type 1) e Network LSA (Type 2) nella singola area preserva scalabilità di memoria e CPU."
  },
  {
    id: 191,
    cat: "05",
    sim: false,
    title: "Ruolo degli Internet Exchange Point (IXP) nel Peering",
    statement: "Gli accordi di peering paritetico (Peer-to-Peer settlement-free) avvengono spesso presso punti di interscambio neutri denominati Internet Exchange Point (IXP).",
    answer: true,
    ref: "Cap. 5.5",
    explanation: "Vero: negli IXP due operatori di pari livello (es. due Tier-2 o una CDN e un ISP) interconnettono le proprie reti senza costi di transito reciproci per scambiare traffico diretto verso i rispettivi clienti."
  },
  {
    id: 192,
    cat: "05",
    sim: false,
    title: "Differenza tra eBGP e iBGP su LOCAL_PREF",
    statement: "Un router BGP trasmette il proprio attributo LOCAL_PREF sia ai peer iBGP interni sia ai peer eBGP degli AS confinanti per imporre loro il proprio varco d'ingresso.",
    answer: false,
    ref: "Cap. 5.4 (Tabella 5.1)",
    explanation: "Falso: <code>LOCAL_PREF</code> è strettamente locale all'AS (circola solo su iBGP). Per suggerire a un AS vicino quale porta d'ingresso scegliere verso il proprio AS su collegamenti multipli si usa invece <code>MED</code> su eBGP."
  },
  {
    id: 193,
    cat: "05",
    sim: false,
    title: "Risoluzione della pipeline BGP sull'esempio numerico",
    statement: "Se la rotta B (appresa via iBGP) ha LOCAL_PREF = 200 e costo IGP 25, mentre la rotta C (appresa via eBGP) ha LOCAL_PREF = 100 e costo IGP 5, l'algoritmo BGP seleziona la rotta B come Best Path.",
    answer: true,
    ref: "Cap. 5.6 (Traccia Operativa)",
    explanation: "Vero: <code>LOCAL_PREF</code> viene valutato al Passo 2, molto prima della preferenza eBGP vs iBGP (Passo 7) e del costo IGP (Passo 8). Quindi B (200) batte C (100) immediatamente al Passo 2."
  },
  {
    id: 194,
    cat: "05",
    sim: false,
    title: "Identificatore BGP Identifier nel messaggio OPEN",
    statement: "All'apertura della sessione BGP tramite messaggio OPEN, ogni router negozia la versione (4), il proprio ASN locale, l'Hold Time e un BGP Identifier (indirizzo IPv4 a 32 bit univoco).",
    answer: true,
    ref: "Cap. 5.2.3",
    explanation: "Vero: il BGP Identifier serve anche come ultimo criterio deterministico (Passo 9: minimo Router ID) nella pipeline di tie-breaking."
  },
  {
    id: 195,
    cat: "05",
    sim: false,
    title: "Rotte originate localmente nella pipeline BGP",
    statement: "Nel processo decisionale BGP, a parità di Next-Hop raggiungibile e di LOCAL_PREF, una rotta appresa da un peer eBGP viene preferita rispetto a una rotta originata localmente dal router stesso.",
    answer: false,
    ref: "Cap. 5.6 (Passo 3)",
    explanation: "Falso: al Passo 3 (subito dopo <code>LOCAL_PREF</code>) si preferiscono sempre le rotte originate localmente dal router stesso (via comando <code>network</code> o aggregazione) rispetto a quelle apprese da qualsiasi peer."
  },
  {
    id: 196,
    cat: "06",
    sim: false,
    title: "Campo Traffic Class (EXP) nello Shim Header MPLS",
    statement: "I 3 bit di Traffic Class (precedentemente chiamati EXP) nell'header MPLS consentono di distinguere fino a 8 classi di servizio QoS per dare priorità al traffico real-time rispetto a quello ordinario.",
    answer: true,
    ref: "Cap. 6.3",
    explanation: "Vero: <code>2³ = 8</code> classi di servizio, tipicamente mappate dai campi DSCP/Precedence IP (RFC 5462)."
  },
  {
    id: 197,
    cat: "06",
    sim: false,
    title: "Aggregazione di flussi concorrenti in MPLS",
    statement: "Due flussi con sorgenti e destinazioni finali diverse che condividono una tratta comune di dorsale possono essere aggregati dai router di core sotto una medesima etichetta esterna di tunnel, mantenendo sotto un'etichetta interna di demultiplazione.",
    answer: true,
    ref: "Cap. 6.4.2",
    explanation: "Vero: lungo i router di core tra ingresso e uscita del tunnel i due flussi occupano una sola entry nelle tabelle di commutazione, dimezzando lo stato nei router P."
  },
  {
    id: 198,
    cat: "06",
    sim: false,
    title: "Vantaggi delle CDN rispetto al Multicast nativo su autenticazione e TLS",
    statement: "A differenza del Multicast IP nativo, l'architettura CDN permette di cifrare con TLS e autenticare individualmente ciascun flusso verso l'utente finale perché ogni client usa una normale connessione HTTP/HTTPS Unicast.",
    answer: true,
    ref: "Cap. 6.6.3",
    explanation: "Vero: oltre a evitare state explosion e problemi di fatturazione inter-ISP, l'uso di HTTP/HTTPS Unicast dalle Edge Cache rende naturale l'uso di TLS, DRM e autenticazione per singolo utente."
  },
  {
    id: 199,
    cat: "07",
    sim: false,
    title: "Verifica pratica static route corretta per l'host 10.5.10.100",
    statement: "Il comando 'ip route 10.5.0.0 255.255.0.0 192.168.0.1' instrada correttamente i pacchetti diretti all'host 10.5.10.100 verso il next-hop 192.168.0.1.",
    answer: true,
    ref: "Simulazione Esame 4b · LPM / Cisco IOS",
    explanation: "Vero: eseguendo l'AND bit-a-bit tra <code>10.5.10.100</code> e <code>255.255.0.0</code> si ottiene <code>10.5.0.0</code>, che coincide esattamente con il prefisso configurato."
  },
  {
    id: 200,
    cat: "07",
    sim: false,
    title: "Pre-appello e primo appello regolare",
    statement: "Secondo il regolamento del corso, gli studenti possono presentarsi sia al pre-appello di dicembre sia al primo appello regolare di gennaio per conservare il risultato migliore.",
    answer: false,
    ref: "Appendice A.1.2",
    explanation: "Falso: il pre-appello e il primo appello regolare sono rigorosamente alternativi e mutuamente esclusivi; non è consentito iscriversi o presentarsi a entrambi."
  },

  // =========================================================================
  // ULTERIORI TRANELLI SPECIFICI DA ESAME E DETTAGLI DI TEORIA (ID 201–220)
  // =========================================================================
  {
    id: 201,
    cat: "06",
    sim: false,
    title: "Uniform Mode vs Pipe Mode sul TTL IP del cliente",
    statement: "In MPLS, nella modalità Uniform Mode il campo TTL del pacchetto IP del cliente rimane congelato lungo tutta la rete MPLS e subisce un solo decremento unitario all'uscita.",
    answer: false,
    ref: "Cap. 6.3 (Trattamento del TTL)",
    explanation: "Falso: quello descritto è il comportamento del Pipe Mode! Nell'Uniform Mode il TTL IP viene copiato nel TTL MPLS, decrementato ad ogni hop LSR e ricopiato nell'header IP all'uscita, rendendo visibili i nodi interni a traceroute."
  },
  {
    id: 202,
    cat: "02",
    sim: false,
    title: "Convergenza di E alla prima iterazione dell'esempio DBF a 7 nodi",
    statement: "Nell'esempio Distance Vector a 7 nodi (A–G), dopo una sola iterazione di scambio dei vettori tutte le tabelle dei router hanno già raggiunto lo stato ottimo definitivo e nessun router può più migliorare i costi verso le altre destinazioni.",
    answer: false,
    ref: "Cap. 2.4.3",
    explanation: "Falso: dopo la prima iterazione i router hanno integrato solo le informazioni a 1–2 salti dai vicini diretti; servono molteplici cicli di scambio affinché l'informazione attraversi l'intero diametro della rete."
  },
  {
    id: 203,
    cat: "02",
    sim: false,
    title: "Durata dell'Hold-Down Timer vs Periodic Update",
    statement: "In Distance Vector/RIP, l'Hold-Down Timer ha durata nominale di 30 secondi, identica all'intervallo di aggiornamento periodico.",
    answer: false,
    ref: "Cap. 2.5.3 & Cap. 4.2.4",
    explanation: "Falso: il Periodic Update Timer vale 30 s (±5 s di jitter), mentre l'Hold-Down Timer dura molto di più (tipicamente 180 s) per consentire alla notizia della caduta di una rotta di propagarsi completamente prima di accettare rotte alternative."
  },
  {
    id: 204,
    cat: "02",
    sim: false,
    title: "Ordine di visita in Dijkstra nell'esempio a 7 nodi",
    statement: "Applicando Dijkstra con radice A alla rete a 7 nodi delle slide (A–G), il nodo F viene incluso nell'insieme definitivo N' prima del nodo D grazie al collegamento diretto B–F di costo 8.",
    answer: false,
    ref: "Cap. 3.1.3 (Tabella 3.1)",
    explanation: "Falso: tramite A→E→D il nodo D ha distanza 4 (e tramite C sempre 4), mentre via B→F il costo provvisorio di F è 10 (poi ridotto a 9 via D). Quindi D entra in N' al passo 4 (costo 4) e F entra per ultimo al passo 6 (costo 9)."
  },
  {
    id: 205,
    cat: "02",
    sim: false,
    title: "Destinatario dell'ACK nel Reliable Flooding Link State",
    statement: "Nel Reliable Flooding di Link State, l'ACK di conferma per un LSP nuovo viene inviato unicamente in unicast al router sorgente originario dell'LSP attraverso più salti, e mai al vicino diretto che lo ha appena inoltrato.",
    answer: false,
    ref: "Cap. 3.2.1 (Fase 4)",
    explanation: "Falso: il riscontro (ACK) è hop-by-hop: il router ricevente invia l'ACK al vicino mittente da cui ha appena ricevuto l'LSP per garantire la consegna affidabile su ciascun link."
  },
  {
    id: 206,
    cat: "03",
    sim: false,
    title: "Supporto dell'autenticazione MD5 in RIPv1",
    statement: "Sia RIP Versione 1 sia RIP Versione 2 supportano nativamente l'autenticazione crittografica MD5 (RFC 4822) tramite entry con AFI = 0xFFFF.",
    answer: false,
    ref: "Cap. 4.2.1 & Cap. 4.2.3",
    explanation: "Falso: RIPv1 (RFC 1058) è privo di autenticazione e di subnet mask. L'autenticazione (in chiaro o MD5 RFC 4822) è stata introdotta solo con RIPv2 (RFC 2453)."
  },
  {
    id: 207,
    cat: "03",
    sim: false,
    title: "Numero massimo di entry in un pacchetto RIPv2",
    statement: "Un singolo messaggio RIPv2 può trasportare fino a 50 descrittori di rotta (RIP Entry) da 20 byte ciascuno in un unico datagramma UDP.",
    answer: false,
    ref: "Cap. 4.2.3",
    explanation: "Falso: il limite massimo per datagramma RIPv2 è 25 RIP Entry (4 + 25 × 20 = 504 byte, entro i 512 byte MTU UDP). Tabelle più grandi vengono suddivise in più datagrammi RIP."
  },
  {
    id: 208,
    cat: "04",
    sim: false,
    title: "Ricalibrazione della Reference Bandwidth in OSPF",
    statement: "Per permettere a OSPF di distinguere tra collegamenti a 1 Gbps, 10 Gbps e 100 Gbps, l'amministratore deve abbassare la Reference Bandwidth da 100 Mbps a 10 Mbps.",
    answer: false,
    ref: "Cap. 4.3.3",
    explanation: "Falso: abbassando la Reference Bandwidth a 10 Mbps tutti i link ≥ 10 Mbps avrebbero costo 1! Per ripristinare la discriminazione sui link ad alta velocità occorre AUMENTARE la Reference Bandwidth (es. a 100 Gbps = 10¹¹ bps o 1 Tbps)."
  },
  {
    id: 209,
    cat: "04",
    sim: false,
    title: "Ammissibilità delle LSA Type 5 in una Stub Area",
    statement: "In una Stub Area OSPF, l'ABR lascia passare regolarmente le LSA Type 5 (AS-External) ma blocca le LSA Type 1 (Router LSA) interne.",
    answer: false,
    ref: "Cap. 4.3.6 (Approfondimento)",
    explanation: "Falso: in una Stub Area l'ABR blocca le LSA Type 5 (rotte esterne) sostituendole con una Default Route <code>0.0.0.0/0</code>, mentre le Type 1 e Type 2 descrivono la topologia interna dell'area stessa."
  },
  {
    id: 210,
    cat: "04",
    sim: false,
    title: "Criterio di spareggio Router ID nell'elezione DR/BDR",
    statement: "A parità di Router Priority su una LAN OSPF, viene eletto Designated Router il router con il Router ID numericamente più basso.",
    answer: false,
    ref: "Cap. 4.4.3",
    explanation: "Falso: a parità di Router Priority vince il Router ID numericamente PIÙ ELEVATO (al contrario della pipeline BGP Passo 9, dove invece vince il BGP Router ID minimo!).",
    note: "Attenzione al confronto OSPF vs BGP: OSPF DR election → Router ID PIÙ ALTO; BGP tie-breaking finale → BGP Router ID PIÙ BASSO."
  },
  {
    id: 211,
    cat: "04",
    sim: false,
    title: "Propagazione inter-area delle Router LSA (Type 1)",
    statement: "Le Router LSA (Type 1) generate da ciascun router dell'Area 1 vengono propagate dall'ABR in flooding anche all'interno dell'Area 0 e dell'Area 2.",
    answer: false,
    ref: "Cap. 4.4.4 (Tabella 4.3) & Cap. 4.4.5",
    explanation: "Falso: le Router LSA (Type 1) e le Network LSA (Type 2) hanno scope rigorosamente Intra-Area e non escono mai dall'area locale (Prima Regola d'Oro OSPF)."
  },
  {
    id: 212,
    cat: "05",
    sim: false,
    title: "Estensione degli Autonomous System Number (ASN) a 32 bit",
    statement: "Lo standard BGP-4 ammette esclusivamente numeri ASN a 16 bit (da 1 a 65535), non essendo mai stata definita alcuna estensione a 32 bit.",
    answer: false,
    ref: "Cap. 5.1.1",
    explanation: "Falso: a fronte dell'esaurimento degli ASN pubblici a 16 bit, la RFC 4893 ha esteso lo spazio degli ASN a 32 bit (da 0 a 4.294.967.295)."
  },
  {
    id: 213,
    cat: "05",
    sim: false,
    title: "Intervallo di invio del messaggio BGP KEEPALIVE",
    statement: "Il messaggio BGP KEEPALIVE (19 byte) viene trasmesso normalmente ogni 180 secondi, ovvero una volta ogni intero Hold Time.",
    answer: false,
    ref: "Cap. 5.2.3",
    explanation: "Falso: l'Hold Time di default è 180 s, mentre il KEEPALIVE viene inviato ogni 60 s (1/3 dell'Hold Time) proprio per evitare che l'Hold Time scada facendo cadere la sessione."
  },
  {
    id: 214,
    cat: "05",
    sim: false,
    title: "Valori numerici dell'attributo BGP ORIGIN",
    statement: "Nell'attributo BGP ORIGIN, il codice numerico 0 indica una rotta Incomplete, mentre il codice 2 indica una rotta originata internamente via IGP.",
    answer: false,
    ref: "Cap. 5.4 (Tabella 5.1) & Cap. 5.6",
    explanation: "Falso: i codici sono <code>0 = IGP</code> (generata internamente), <code>1 = EGP</code> (retaggio storico) e <code>2 = Incomplete</code> (ridistribuita); vince il valore più basso."
  },
  {
    id: 215,
    cat: "05",
    sim: false,
    title: "Natura economica del Peering paritetico (Settlement-Free)",
    statement: "In un accordo Peer-to-Peer / Settlement-Free tra due ISP di pari livello, uno dei due operatori fattura regolarmente all'altro ogni gigabyte di traffico scambiato verso i clienti.",
    answer: false,
    ref: "Cap. 5.5",
    explanation: "Falso: «settlement-free» significa appunto accordo gratuito senza corrispettivo economico fra i due peer (ciascuno annuncia all'altro solo i propri clienti diretti)."
  },
  {
    id: 216,
    cat: "05",
    sim: false,
    title: "Priorità relativa tra AS_PATH e MED nella selezione BGP",
    statement: "Nella pipeline di selezione Best Path di BGP, il confronto del valore minimo di MED avviene prima del confronto della lunghezza minima di AS_PATH.",
    answer: false,
    ref: "Cap. 5.6",
    explanation: "Falso: la lunghezza minima di <code>AS_PATH</code> è valutata al Passo 4, mentre <code>MED</code> (che è un attributo opzionale e comparato solo a parità di AS vicino mittente) viene valutato solo al Passo 6."
  },
  {
    id: 217,
    cat: "06",
    sim: false,
    title: "Ruolo di Ingress LER vs Egress LER su Label Push e Pop",
    statement: "In un dominio MPLS, l'Egress LER esegue l'operazione di Label Push sui pacchetti IP nativi in arrivo, mentre l'Ingress LER esegue il Label Pop.",
    answer: false,
    ref: "Cap. 6.2.2",
    explanation: "Falso: all'ingresso del dominio l'Ingress LER appone l'etichetta (Label Push), mentre all'uscita l'Egress LER la rimuove (Label Pop, salvo ottimizzazione PHP sul penultimo hop)."
  },
  {
    id: 218,
    cat: "06",
    sim: false,
    title: "Lunghezza del Route Distinguisher (RD) in MP-BGP",
    statement: "Nelle architetture BGP/MPLS IP VPN, il Route Distinguisher (RD) associato da MP-BGP ai prefissi delle VRF è un identificativo a 16 bit.",
    answer: false,
    ref: "Cap. 6.5.2",
    explanation: "Falso: il Route Distinguisher (RD) ha lunghezza pari a 64 bit e rende univoci a livello di piano di controllo indirizzi IPv4 privati identici appartenenti a VRF di clienti diversi."
  },
  {
    id: 219,
    cat: "06",
    sim: false,
    title: "Alberi di distribuzione in PIM-DM vs PIM-SM",
    statement: "Il protocollo PIM-DM (Dense Mode) utilizza alberi condivisi (*, G) radicati su un Rendezvous Point centrale, mentre PIM-SM (Sparse Mode) adotta esclusivamente Flood-and-Prune dalla sorgente.",
    answer: false,
    ref: "Cap. 6.6.1",
    explanation: "Falso: i due meccanismi sono invertiti! <code>PIM-DM</code> usa alberi <code>(S, G)</code> radicati nella sorgente con Flood-and-Prune; <code>PIM-SM</code> usa alberi condivisi <code>(*, G)</code> imperniati sul Rendezvous Point (RP)."
  },
  {
    id: 220,
    cat: "07",
    sim: false,
    title: "Durata della Parte 1 (Vero/Falso) dell'esame di Complementi",
    statement: "La Parte 1 a sbarramento dell'esame di Complementi (24 domande V/F su Moodle) ha una durata di 60 minuti, identica alla Parte 1 di Elementi.",
    answer: false,
    ref: "Appendice A.4.1 & Tabella A.2",
    explanation: "Falso: la Parte 1 di Complementi (24 domande V/F) dura 30 minuti (poi 40 min esercizi aperti e 60 min laboratorio GNS3), mentre è la Parte 1 di Elementi (20 domande a risposta multipla) a durare 60 minuti."
  },

  // =========================================================================
  // ESTENSIONE 200% — MICRO-DETTAGLI TEORIA, TRANELLI ICMP/OSPF/BGP/MPLS & IOS (ID 221–270)
  // =========================================================================
  {
    id: 221,
    cat: "01",
    sim: false,
    title: "Codici ICMP per TTL scaduto vs Frammentazione vs Rete irraggiungibile",
    statement: "Quando un router scarta un pacchetto per TTL = 0 invia ICMP Type 11 Code 0 (Time Exceeded), mentre quando scarta perché DF = 1 su MTU insufficiente invia ICMP Type 3 Code 4 (Fragmentation Needed).",
    answer: true,
    ref: "Cap. 1.4.4",
    explanation: "Vero: <code>Type 11, Code 0</code> è Time Exceeded (TTL scaduto); <code>Type 3, Code 4</code> è Destination Unreachable – Fragmentation Needed; <code>Type 3, Code 0</code> è Network Unreachable (nessun match in LPM e nessuna default route)."
  },
  {
    id: 222,
    cat: "01",
    sim: false,
    title: "Messaggio ICMP inviato in assenza di match e di default route",
    statement: "Se in LPM nessun prefisso corrisponde alla destinazione D e non esiste una rotta di default 0.0.0.0/0, il router invia ICMP Time Exceeded (Type 11, Code 0).",
    answer: false,
    ref: "Cap. 1.5.1",
    explanation: "Falso: senza match né default route il router genera un errore di routing bloccante e invia <code>ICMP Destination Unreachable – Network Unreachable (Type 3, Code 0)</code>, non Time Exceeded."
  },
  {
    id: 223,
    cat: "01",
    sim: false,
    title: "Scale temporali di Control Plane vs Data Plane",
    statement: "Il Forwarding nel Data Plane elabora milioni di pacchetti al secondo con latenze dell'ordine dei millisecondi o secondi, mentre il Routing nel Control Plane agisce nell'ordine dei nanosecondi.",
    answer: false,
    ref: "Cap. 1.1.1",
    explanation: "Falso: le scale temporali sono invertite! Il Forwarding hardware (TCAM/ASIC) opera con latenze nell'ordine dei NANOSECONDI (milioni di pps), mentre il Routing software agisce su scale temporali di millisecondi o secondi."
  },
  {
    id: 224,
    cat: "01",
    sim: false,
    title: "Rimozione completa di header e trailer L2 al passaggio del router",
    statement: "Quando un router riceve una trama su un'interfaccia d'ingresso, lascia intatto l'header di livello 2 originale e vi aggiunge davanti un secondo header MAC per l'interfaccia di uscita.",
    answer: false,
    ref: "Cap. 1.4.4",
    explanation: "Falso: l'header e il trailer di livello 2 della tratta d'ingresso vengono completamente rimossi, e il datagramma IP aggiornato (TTL decrementato e Checksum ricalcolato) viene incapsulato in una nuova trama L2 per la tratta di uscita."
  },
  {
    id: 225,
    cat: "01",
    sim: false,
    title: "Implementazione software LPM: complessità su router a basso costo",
    statement: "Nei router software o kernel OS, la tabella di inoltro viene memorizzata in RAM come array ordinato per prefisso decrescente o tramite strutture ad albero come i Patricia Tree.",
    answer: true,
    ref: "Cap. 1.5.3",
    explanation: "Vero: tali strutture software hanno complessità logaritmica <code>O(log W)</code> o lineare nel numero di prefissi e sono adatte fino a pochi milioni di pps."
  },
  {
    id: 226,
    cat: "02",
    sim: false,
    title: "Cause dell'asimmetria dei costi nei collegamenti reali",
    statement: "In una rete reale, il costo c(u, v) può differire da c(v, u) anche a causa di condizioni transitorie di saturazione dei buffer delle code in un solo verso o di tariffe contrattuali asimmetriche.",
    answer: true,
    ref: "Cap. 2.1.1",
    explanation: "Vero: oltre alla capacità fisica asimmetrica (es. ADSL/FTTC), contribuiscono all'asimmetria la congestione unidirezionale dei buffer e gli accordi commerciali differenti tra operatori."
  },
  {
    id: 227,
    cat: "02",
    sim: false,
    title: "Sink Tree radicato nella sorgente vs nella destinazione",
    statement: "Se si fissa come radice del Sink Tree un nodo sorgente s anziché una destinazione z, l'albero risultante non può mai essere aciclico.",
    answer: false,
    ref: "Cap. 2.1.2 (Definizione Sink Tree)",
    explanation: "Falso: sia che la radice sia la destinazione <code>z</code> (tutti i cammini minimi verso <code>z</code>), sia che la radice sia la sorgente <code>s</code> (tutti i cammini minimi da <code>s</code> verso ogni destinazione), la struttura rimane rigorosamente ad albero e quindi priva di cicli."
  },
  {
    id: 228,
    cat: "02",
    sim: false,
    title: "Propagazione delle buone notizie in Distance Vector",
    statement: "In una catena A–B–C–D, se viene aggiunto una scorciatoia B–D di costo 1, la convergenza dell'algoritmo Distance Vector richiede decine di iterazioni esattamente come il Count-to-Infinity.",
    answer: false,
    ref: "Cap. 2.5.1",
    explanation: "Falso: l'aggiunta di un link a basso costo è una «buona notizia» e si propaga alla velocità di 1 hop per ciclo di scambio: nella catena A–B–C–D con nuovo link B–D la convergenza è totale in esattamente 2 iterazioni."
  },
  {
    id: 229,
    cat: "02",
    sim: false,
    title: "Vantaggio di Poison Reverse rispetto a Split Horizon semplice",
    statement: "Split Horizon con Poison Reverse è più sicuro dello Split Horizon semplice perché, annunciando esplicitamente metrica 16 verso il Next-Hop di provenienza, previene ambiguità dovute alla perdita di pacchetti di controllo.",
    answer: true,
    ref: "Cap. 2.5.3 & Cap. 4.2.5",
    explanation: "Vero: omettere semplicemente una rotta può lasciare il vicino incerto se un pacchetto è andato perso; avvelenarla esplicitamente con metrica infinita (16) garantisce che il vicino sappia senza ambiguità che quel percorso è inutilizzabile."
  },
  {
    id: 230,
    cat: "02",
    sim: false,
    title: "Robustezza e ritardo minimo del Flooding",
    statement: "Anche qualora la maggioranza dei router intermedi di una rete crolli, il Flooding riesce comunque a recapitare il pacchetto alla destinazione purché esista almeno un cammino integro.",
    answer: true,
    ref: "Cap. 2.3.2",
    explanation: "Vero: duplicando il pacchetto su tutte le porte eccetto quella d'arrivo, il flooding esplora ogni percorso disponibile trovando anche quello a ritardo di propagazione minimo."
  },
  {
    id: 231,
    cat: "02",
    sim: false,
    title: "Algoritmi statici vs dinamici rispetto alle fluttuazioni di traffico",
    statement: "Gli algoritmi di routing statici (non-adattativi) ricalcolano autonomamente le tabelle al variare del carico di traffico istantaneo, ma non reagiscono ai guasti fisici.",
    answer: false,
    ref: "Cap. 2.2.1",
    explanation: "Falso: gli algoritmi statici (non-adattativi) NON ricalcolano mai le rotte automaticamente, né al variare del carico né a fronte di guasti fisici."
  },
  {
    id: 232,
    cat: "02",
    sim: false,
    title: "Distanza e predecessore di F nell'esempio Dijkstra da radice A",
    statement: "Nella topologia a 7 nodi delle slide con radice A, il cammino minimo calcolato da Dijkstra verso F ha costo totale 9 e passa attraverso il predecessore D (A → E → C/D → F).",
    answer: true,
    ref: "Cap. 3.1.3 (Tabella 3.1 & Figura 3.1)",
    explanation: "Vero: <code>A→E (1)</code>, <code>E→D (3)</code> quindi <code>D(D)=4</code>, e <code>D→F (5)</code> dà <code>D(F)=9</code> con predecessore <code>D</code> (migliore di <code>A→B→F = 10</code>)."
  },
  {
    id: 233,
    cat: "02",
    sim: false,
    title: "Ripristino dell'LSDB in caso di guasto improvviso di un router in Link State",
    statement: "Se un router si spegne senza poter inviare un ultimo LSP di revoca, il vecchio LSP resta per sempre nell'LSDB di tutti gli altri router della rete.",
    answer: false,
    ref: "Cap. 3.2.1 (Fase 3 & Figura 3.2)",
    explanation: "Falso: ogni LSP contiene il campo <code>Age</code> (decrementato ogni secondo); se il router generatore non lo rinfresca più, allo scadere dell'Age l'LSP viene dichiarato obsoleto e rimosso dall'LSDB."
  },
  {
    id: 234,
    cat: "02",
    sim: false,
    title: "Stabilità del costo Link State basato sulla banda nominale",
    statement: "Nei protocolli Link State industriali come OSPF, la metrica è basata sulla banda nominale statica della linea anziché sul ritardo di accodamento istantaneo proprio per prevenire oscillazioni di rotta (route flapping).",
    answer: true,
    ref: "Cap. 3.2.2",
    explanation: "Vero: usare costi dipendenti dal carico istantaneo innesca oscillazioni croniche tra cammini alternativi e disordine nei flussi TCP."
  },
  {
    id: 235,
    cat: "03",
    sim: false,
    title: "Scadenza del Validity Timer in RIP rispetto al numero di cicli",
    statement: "In RIP il Validity/Timeout Timer vale 180 secondi, equivalenti a esattamente 6 cicli di Periodic Update da 30 secondi ciascuno.",
    answer: true,
    ref: "Cap. 4.2.4 (Tabella 4.1)",
    explanation: "Vero: se per 6 cicli consecutivi (<code>6 × 30 s = 180 s</code>) non arriva alcun aggiornamento per una rotta, questa viene marcata invalida a metrica 16."
  },
  {
    id: 236,
    cat: "03",
    sim: false,
    title: "Scopo del Garbage Collection Timer in RIP",
    statement: "Durante i 120 secondi del Garbage Collection Timer in RIP, la rotta rimane in tabella con metrica 16 per propagare attivamente l'irraggiungibilità ai vicini prima della cancellazione definitiva.",
    answer: true,
    ref: "Cap. 4.2.4 (Tabella 4.1)",
    explanation: "Vero: eliminare subito la riga impedirebbe al router di comunicare ai vicini (tramite update/triggered update) che la rotta è morta a metrica 16."
  },
  {
    id: 237,
    cat: "03",
    sim: false,
    title: "Iniezione della rotta di default in RIP: metrica iniziale",
    statement: "Quando un router di confine RIP inietta la rotta statica di default 0.0.0.0/0 nel dominio RIP, la annuncia con metrica iniziale pari a 16 affinché i router interni la ignorino se hanno rotte locali.",
    answer: false,
    ref: "Cap. 4.2.5 (Box Default Route in RIP)",
    explanation: "Falso: la metrica 16 significa irraggiungibile! La default route viene iniettata dal router di confine nel dominio RIP con metrica 1."
  },
  {
    id: 238,
    cat: "03",
    sim: false,
    title: "Valore del campo Version nell'intestazione RIPv2",
    statement: "Nell'intestazione fissa da 4 byte di un pacchetto RIPv2, il campo Version occupa 8 bit ed è impostato al valore 2.",
    answer: true,
    ref: "Cap. 4.2.3",
    explanation: "Vero: l'intestazione fissa RIPv2 è composta da <code>Command (8 bit) | Version = 2 (8 bit) | Routing Domain (16 bit)</code>."
  },
  {
    id: 239,
    cat: "04",
    sim: false,
    title: "Parametri negoziati nei pacchetti HELLO di OSPF",
    statement: "Due router OSPF adiacenti stabiliscono un'adiacenza anche se hanno Area ID o Dead Interval differenti, purché usino lo stesso indirizzo multicast 224.0.0.5.",
    answer: false,
    ref: "Cap. 4.4.2 (Tabella 4.2)",
    explanation: "Falso: i pacchetti HELLO negoziano parametri critici quali <code>Area ID</code>, <code>Dead Interval</code> e <code>Autenticazione</code>; se non coincidono tra i due estremi, l'adiacenza non viene formata."
  },
  {
    id: 240,
    cat: "04",
    sim: false,
    title: "Valore di TTL dei pacchetti multicast OSPF",
    statement: "I pacchetti OSPF inviati agli indirizzi multicast riservati 224.0.0.5 e 224.0.0.6 utilizzano TTL = 1 affinché rimangano confinati al singolo collegamento locale.",
    answer: true,
    ref: "Cap. 4.4.1",
    explanation: "Vero: gli indirizzi dello spazio <code>224.0.0.0/24</code> sono link-local multicast a TTL = 1 e non vengono inoltrati oltre il segmento fisico."
  },
  {
    id: 241,
    cat: "04",
    sim: false,
    title: "Modalità di invio di DBD e LSR in OSPF",
    statement: "In OSPF i pacchetti Database Description (DBD) e Link State Request (LSR) vengono sempre trasmessi in broadcast a tutti gli host della subnet.",
    answer: false,
    ref: "Cap. 4.4.2 (Tabella 4.2)",
    explanation: "Falso: durante la sincronizzazione iniziale tra due router, i pacchetti <code>DBD</code> (Type 2) e <code>LSR</code> (Type 3) vengono inviati in unicast."
  },
  {
    id: 242,
    cat: "04",
    sim: false,
    title: "Requisito di area di transito per un Virtual Link OSPF",
    statement: "Un Virtual Link OSPF per ripristinare la contiguità di un Backbone (Area 0) partizionato può attraversare anche una Stub Area.",
    answer: false,
    ref: "Cap. 4.3.6",
    explanation: "Falso: il Virtual Link viene configurato tra due ABR attraverso un'area periferica di transito ordinaria (non-stub), perché le Stub Area non dispongono delle informazioni complete di transito."
  },
  {
    id: 243,
    cat: "04",
    sim: false,
    title: "Ereditarietà del Router ID OSPF",
    statement: "In assenza di configurazione manuale esplicita del Router ID in OSPF, questo viene tipicamente ereditato dall'indirizzo IP più elevato tra le interfacce di loopback attive del router.",
    answer: true,
    ref: "Cap. 4.4.3",
    explanation: "Vero: come indicato nei criteri di elezione DR/BDR, il Router ID è configurato manualmente o ereditato dall'IP più alto delle interfacce di loopback."
  },
  {
    id: 244,
    cat: "04",
    sim: false,
    title: "Ambito delle Summary LSA (Type 3) e ASBR Summary (Type 4)",
    statement: "Sia le LSA Type 3 (Summary) sia le LSA Type 4 (ASBR Summary) vengono generate dagli ABR e hanno ambito di diffusione Inter-Area.",
    answer: true,
    ref: "Cap. 4.4.4 (Tabella 4.3)",
    explanation: "Vero: l'ABR genera Type 3 per annunciare i prefissi di un'area alle altre aree, e Type 4 per far conoscere al resto dell'AS il costo verso l'ASBR."
  },
  {
    id: 245,
    cat: "05",
    sim: false,
    title: "Condizione di confrontabilità dell'attributo BGP MED",
    statement: "Al Passo 6 della pipeline decisionale BGP, il valore di MED viene confrontato indifferentemente anche tra rotte ricevute da due Autonomous System vicini completamente diversi.",
    answer: false,
    ref: "Cap. 5.6 (Passo 6)",
    explanation: "Falso: il confronto di <code>MED</code> avviene di default esclusivamente «a parità di AS vicino mittente», poiché MED è un suggerimento espresso nella metrica interna di quel singolo AS vicino."
  },
  {
    id: 246,
    cat: "05",
    sim: false,
    title: "Dimensione della tabella BGP globale su Internet",
    statement: "La Full BGP Table dei router di dorsale Internet oggi contiene ormai meno di 10.000 prefissi grazie all'aggregazione CIDR.",
    answer: false,
    ref: "Cap. 5.5 & Cap. 6.1",
    explanation: "Falso: nonostante l'aggregazione CIDR, la tabella BGP globale supera oggi i 950.000 prefissi (quasi un milione, come richiamato nei Cap. 3, 5 e 6)."
  },
  {
    id: 247,
    cat: "05",
    sim: false,
    title: "Valore tipico di TTL nelle sessioni eBGP",
    statement: "Le sessioni eBGP tra router direttamente adiacenti su link punto-a-punto tra AS confinanti inviano tipicamente pacchetti con TTL = 1.",
    answer: true,
    ref: "Cap. 5.3",
    explanation: "Vero: poiché i peer eBGP standard sono direttamente connessi su link fisico tra due AS adiacenti, i pacchetti TCP BGP usano <code>TTL = 1</code>."
  },
  {
    id: 248,
    cat: "05",
    sim: false,
    title: "Effetto del messaggio BGP NOTIFICATION sulla sessione",
    statement: "Alla ricezione di un messaggio BGP NOTIFICATION per errore sintattico o violazione di policy, i router mantengono aperta la sessione TCP e conservano le rotte apprese finché non arriva un nuovo OPEN.",
    answer: false,
    ref: "Cap. 5.2.3",
    explanation: "Falso: il messaggio <code>NOTIFICATION</code> scatena la chiusura immediata della sessione TCP e l'eliminazione di tutte le rotte apprese da quel peer."
  },
  {
    id: 249,
    cat: "05",
    sim: false,
    title: "Esportazione delle rotte apprese da un Provider secondo Gao-Rexford",
    statement: "Secondo le regole di Gao-Rexford, un AS può esportare le rotte apprese dal proprio Provider verso un altro Provider o verso un Peer paritetico per bilanciare il traffico.",
    answer: false,
    ref: "Cap. 5.5 (Regole di Gao-Rexford)",
    explanation: "Falso: le rotte apprese da un Provider o da un Peer possono essere esportate ESCLUSIVAMENTE ai propri Customer! Esportarle a un altro Provider/Peer trasformerebbe l'AS in un transit gratuito a spese proprie."
  },
  {
    id: 250,
    cat: "05",
    sim: false,
    title: "Valore predefinito di LOCAL_PREF in BGP",
    statement: "Il valore numerico predefinito (default) dell'attributo BGP LOCAL_PREF è 100.",
    answer: true,
    ref: "Cap. 5.4 (Tabella 5.1) & Cap. 5.6",
    explanation: "Vero: di default <code>LOCAL_PREF = 100</code>; gli operatori assegnano valori superiori (es. 150 per Peer, 200 per Customer) per favorire le rotte commercialmente più vantaggiose."
  },
  {
    id: 251,
    cat: "06",
    sim: false,
    title: "Protocolli di segnalazione per la Transport Label vs VPN Label",
    statement: "Nelle architetture BGP/MPLS IP VPN, la Transport Label esterna viene assegnata dai protocolli interni del core (LDP o RSVP-TE), mentre la VPN Label interna viene assegnata e distribuita dai PE tramite MP-BGP.",
    answer: true,
    ref: "Cap. 6.5.2",
    explanation: "Vero: <code>LDP</code> o <code>RSVP-TE</code> creano i tunnel LSP tra PE attraverso i router P; <code>MP-BGP</code> propaga le rotte delle VRF (con RD a 64 bit) e la relativa etichetta VPN interna."
  },
  {
    id: 252,
    cat: "06",
    sim: false,
    title: "Selezione del server Edge nelle CDN",
    statement: "In una CDN, la selezione deterministica del server Edge Cache più vicino all'utente finale avviene tramite meccanismi come DNS geografico o BGP Anycast.",
    answer: true,
    ref: "Cap. 6.6.3",
    explanation: "Vero: il client si connette quindi via HTTP/HTTPS Unicast direttamente a quell'Edge Cache collocato nell'ISP o presso un IXP."
  },
  {
    id: 253,
    cat: "06",
    sim: false,
    title: "Tabella di inoltro usata da un LSR nel nucleo MPLS",
    statement: "Un Label Switching Router (LSR) interno consulta la tabella FIB tramite Longest Prefix Match sull'indirizzo IPv4 prima di eseguire lo Swap dell'etichetta.",
    answer: false,
    ref: "Cap. 6.2.2",
    explanation: "Falso: l'LSR non guarda mai l'header IP e non esegue LPM; consulta per indicizzazione diretta la tabella delle etichette <code>ILM (Incoming Label Map)</code>."
  },
  {
    id: 254,
    cat: "06",
    sim: false,
    title: "Messaggi IGMP tra host e router locale nel Multicast",
    statement: "Nel modello Multicast IP, gli host di una LAN inviano messaggi IGMP di Join o Leave al router locale per iscriversi o disiscriversi da un gruppo multicast di Classe D.",
    answer: true,
    ref: "Cap. 6.6.1",
    explanation: "Vero: IGMP gestisce la segnalazione locale host-router su LAN, mentre PIM costruisce gli alberi di distribuzione tra router."
  },
  {
    id: 255,
    cat: "06",
    sim: false,
    title: "Supporto di IPv6 sopra MPLS Shim Header",
    statement: "Lo Shim Header MPLS può incapsulare esclusivamente pacchetti IPv4, non essendo compatibile con IPv6 come header di livello 3.",
    answer: false,
    ref: "Cap. 6.3 (Figura 6.2)",
    explanation: "Falso: MPLS è «Multi-Protocol» proprio perché trasporta sopra lo Shim Header pacchetti di diversi protocolli di rete, inclusi sia IPv4 sia IPv6."
  },
  {
    id: 256,
    cat: "06",
    sim: false,
    title: "Direzionalità di un Label Switched Path (LSP)",
    statement: "Un singolo Label Switched Path (LSP) MPLS è intrinsecamente bidirezionale: il traffico di andata e di ritorno usa sempre le stesse identiche etichette sullo stesso percorso.",
    answer: false,
    ref: "Cap. 6.2.2 (Definizione LSP)",
    explanation: "Falso: un LSP è per definizione un circuito virtuale UNIDIREZIONALE dall'Ingress LER all'Egress LER; il traffico di ritorno richiede un proprio LSP nella direzione opposta."
  },
  {
    id: 257,
    cat: "07",
    sim: false,
    title: "Sintassi Cisco IOS per configurare una Default Route statica",
    statement: "Su un router Cisco IOS in GNS3, il comando per impostare una rotta statica di default verso il next-hop 192.168.1.1 è 'ip route 0.0.0.0 0.0.0.0 192.168.1.1'.",
    answer: true,
    ref: "Cap. 3.3.6 & GNS3 / Cisco IOS",
    explanation: "Vero: in Cisco IOS <code>ip route</code> accetta <code>&lt;prefisso&gt; &lt;subnet-mask&gt; &lt;next-hop&gt;</code>; il prefisso <code>0.0.0.0</code> con maschera <code>0.0.0.0</code> corrisponde a <code>0.0.0.0/0</code>."
  },
  {
    id: 258,
    cat: "07",
    sim: false,
    title: "Wildcard mask nel comando 'network' di OSPF su Cisco IOS",
    statement: "Nel comando OSPF 'network 192.168.1.0 0.0.0.255 area 0' su Cisco IOS, l'argomento '0.0.0.255' è una wildcard mask (inversa della subnet mask /24) che fa matchare tutti gli IP 192.168.1.x nell'Area 0.",
    answer: true,
    ref: "GNS3 / Cisco IOS OSPF",
    explanation: "Vero: in Cisco IOS <code>router ospf</code> richiede una <strong>wildcard mask</strong> (dove <code>0</code> indica bit da confrontare e <code>1</code> bit don't care), a differenza di <code>ip route</code> o <code>network ... mask ...</code> in BGP che usano la subnet mask classica."
  },
  {
    id: 259,
    cat: "07",
    sim: false,
    title: "Uso della wildcard mask nel comando 'network' di BGP su Cisco IOS",
    statement: "Nella configurazione BGP su Cisco IOS, il comando 'network 192.168.0.0 mask 0.0.0.255' annuncia correttamente la sottorete /24 perché BGP accetta la wildcard mask dopo la parola chiave 'mask'.",
    answer: false,
    ref: "Simulazione Esame 4d · GNS3 / Cisco IOS BGP",
    explanation: "Falso: dopo la parola chiave <code>mask</code> nel comando <code>network</code> di BGP va specificata la normale <strong>subnet mask</strong> (es. <code>255.255.255.0</code>), NON la wildcard mask (che si usa invece in OSPF)."
  },
  {
    id: 260,
    cat: "07",
    sim: false,
    title: "Distinzione tra sessione eBGP e iBGP in Cisco IOS",
    statement: "All'interno di 'router bgp 100', il comando 'neighbor 10.0.0.2 remote-as 100' configura una sessione iBGP, mentre 'neighbor 10.0.0.6 remote-as 200' configura una sessione eBGP.",
    answer: true,
    ref: "Cap. 5.3 & GNS3 / Cisco IOS BGP",
    explanation: "Vero: Cisco IOS deduce automaticamente se la sessione è iBGP o eBGP confrontando il <code>remote-as</code> del vicino con l'ASN locale specificato in <code>router bgp &lt;ASN&gt;</code>."
  },
  {
    id: 261,
    cat: "07",
    sim: false,
    title: "Versione di default di 'router rip' su Cisco IOS",
    statement: "Su un router Cisco IOS, abilitando semplicemente 'router rip' senza specificare 'version 2', il router trasmette e riceve comunque aggiornamenti RIPv2 classless per default.",
    answer: false,
    ref: "Cap. 4.2.1 & GNS3 / Cisco IOS RIP",
    explanation: "Falso: per impostazione predefinita Cisco IOS con <code>router rip</code> invia pacchetti RIPv1 classful (senza subnet mask); per usare RIPv2 classless occorre configurare esplicitamente <code>version 2</code> (e tipicamente <code>no auto-summary</code>)."
  },
  {
    id: 262,
    cat: "07",
    sim: false,
    title: "Verifica delle adiacenze OSPF in console IOS",
    statement: "Il comando 'show ip ospf neighbor' permette di verificare lo stato delle adiacenze OSPF (es. FULL o 2-WAY), il ruolo DR/BDR/DROther e il Router ID dei vicini.",
    answer: true,
    ref: "Cap. 4.4.3 & GNS3 / Cisco IOS",
    explanation: "Vero: è il comando standard in laboratorio GNS3 per controllare che le adiacenze OSPF siano salite correttamente allo stato <code>FULL</code> (o <code>2-WAY</code> tra DROther)."
  },
  {
    id: 263,
    cat: "07",
    sim: false,
    title: "Punteggio massimo e 30 e Lode in Complementi di Reti",
    statement: "Il punteggio massimo teorico del modulo di Complementi (Parte 1: 12 pt + Parte 2: 10 pt + Parte 3: 10 pt) è 32 punti, corrispondente a 30 e Lode.",
    answer: true,
    ref: "Appendice A.4.3",
    explanation: "Vero: <code>12 + 10 + 10 = 32</code> punti totali (soglia di ammissione di 7.2/12 alla Parte 1 V/F)."
  },
  {
    id: 264,
    cat: "07",
    sim: false,
    title: "Validità temporale del bonus del progetto GNS3 facoltativo",
    statement: "I fino a +3 punti bonus ottenuti con il progetto TCP su GNS3 decadono al termine dell'anno accademico se non si supera l'esame entro settembre, e possono comunque sanare una prova scritta insufficiente (< 18/30).",
    answer: false,
    ref: "Appendice A.3.1",
    explanation: "Falso su entrambi i fronti: i punti bonus si applicano al modulo di Elementi, NON sanano mai un'insufficienza (serve ≥ 18/30 allo scritto) e NON decadono al termine dell'anno accademico (restano validi finché il docente titolare non cambia)."
  },
  {
    id: 265,
    cat: "07",
    sim: false,
    title: "Formato di consegna del progetto TCP vs prova GNS3 di Complementi",
    statement: "Nella prova pratica GNS3 di Complementi (Parte 3) si consegna su Moodle l'archivio NomeProgetto.tar.gz contenente il progetto GNS3 e le eventuali catture salvate nella cartella del progetto.",
    answer: true,
    ref: "Appendice A.5 (Passo 6)",
    explanation: "Vero: cliccando Compress... sulla cartella del progetto in <code>Home &gt; GNS3 &gt; projects</code> si genera <code>NomeProgetto.tar.gz</code> da caricare su Moodle prima dello scadere dei 60 minuti."
  },
  {
    id: 266,
    cat: "07",
    sim: false,
    title: "Rifiuto del voto verbalizzato su ESSE3 nel corso integrato",
    statement: "Nel corso integrato da 9 CFU, rifiutare il voto finale verbalizzato su ESSE3 annulla soltanto il modulo con il voto più basso, lasciando valido il voto dell'altro modulo.",
    answer: false,
    ref: "Appendice A.1.3",
    explanation: "Falso: il rifiuto del voto verbalizzato su ESSE3 comporta l'annullamento congiunto di ENTRAMBI i moduli (Elementi + Complementi), imponendo di ripetere tutto l'esame da 9 CFU."
  },
  {
    id: 267,
    cat: "03",
    sim: false,
    title: "AFI per rotte IPv4 vs autenticazione in RIPv2",
    statement: "In una RIPv2 Entry da 20 byte, il campo Address Family Identifier (AFI) vale 2 per un annuncio di rotta IPv4 e 0xFFFF se l'entry trasporta dati di autenticazione.",
    answer: true,
    ref: "Cap. 4.2.3",
    explanation: "Vero: <code>AFI = 2</code> identifica IPv4; <code>AFI = 0xFFFF</code> segnala una entry di autenticazione (es. MD5 RFC 4822)."
  },
  {
    id: 268,
    cat: "04",
    sim: false,
    title: "Indirizzo convenzionale associato al Backbone OSPF",
    statement: "Il Backbone OSPF (Area 0) può essere identificato anche dall'indirizzo convenzionale 0.0.0.0 e funge da hub universale attraverso cui deve passare ogni comunicazione inter-area.",
    answer: true,
    ref: "Cap. 4.3.4 (Definizione Backbone OSPF)",
    explanation: "Vero: l'Area 0 (<code>0.0.0.0</code>) interconnette a stella tutte le aree periferiche tramite i rispettivi ABR."
  },
  {
    id: 269,
    cat: "05",
    sim: false,
    title: "Necessità di riconfigurare i router di transito in BGP quando cambia la topologia interna",
    statement: "Poiché iBGP usa connessioni TCP instradate dall'IGP interno (es. OSPF), un guasto interno tra due router intermedi all'AS non permette mai a BGP di ristabilire la connettività anche se esiste un percorso IGP alternativo.",
    answer: false,
    ref: "Cap. 5.3",
    explanation: "Falso: proprio perché le sessioni TCP iBGP si appoggiano all'IGP interno, se OSPF converge su un percorso alternativo interno all'AS la sessione TCP iBGP continua a funzionare."
  },
  {
    id: 270,
    cat: "06",
    sim: false,
    title: "Aggregazione CIDR vs stato per-gruppo nel Multicast nativo",
    statement: "Nel routing Multicast IP nativo, i router di dorsale possono aggregare milioni di gruppi multicast indipendenti in una singola riga di tabella tramite CIDR, esattamente come avviene nel routing Unicast.",
    answer: false,
    ref: "Cap. 6.6.2",
    explanation: "Falso: è proprio l'impossibilità di aggregare gli alberi <code>(S,G)</code> o <code>(*,G)</code> tramite CIDR a causare la State Explosion nei router di core."
  }
];

