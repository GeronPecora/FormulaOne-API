export const teams = [
    {
        id: 1,
        name: "Ferrari",
        base: "Maranello, Italy",
        country: "Italy",
        founded: 1950,
        championships: 16,
        teamPrincipal: "Frédéric Vasseur"
    },
    {
        id: 2,
        name: "Red Bull Racing",
        base: "Milton Keynes, United Kingdom",
        country: "Austria",
        founded: 2005,
        championships: 6,
        teamPrincipal: "Laurent Mekies"
    },
    {
        id: 3,
        name: "Mercedes",
        base: "Brackley, United Kingdom",
        country: "Germany",
        founded: 2010,
        championships: 8,
        teamPrincipal: "Toto Wolff"
    },
    {
        id: 4,
        name: "McLaren",
        base: "Woking, United Kingdom",
        country: "United Kingdom",
        founded: 1966,
        championships: 10,
        teamPrincipal: "Andrea Stella"
    },
    {
        id: 5,
        name: "Aston Martin",
        base: "Silverstone, United Kingdom",
        country: "United Kingdom",
        founded: 2021,
        championships: 0,
        teamPrincipal: "Andy Cowell"
    },
    {
        id: 6,
        name: "Alpine",
        base: "Enstone, United Kingdom",
        country: "France",
        founded: 2021,
        championships: 0,
        teamPrincipal: "Flavio Briatore"
    },
    {
        id: 7,
        name: "Williams",
        base: "Grove, United Kingdom",
        country: "United Kingdom",
        founded: 1977,
        championships: 9,
        teamPrincipal: "James Vowles"
    },
    {
        id: 8,
        name: "Haas F1 Team",
        base: "Kannapolis, United States",
        country: "United States",
        founded: 2016,
        championships: 0,
        teamPrincipal: "Ayao Komatsu"
    },
    {
        id: 9,
        name: "Racing Bulls",
        base: "Faenza, Italy",
        country: "Italy",
        founded: 2006,
        championships: 0,
        teamPrincipal: "Alan Permane"
    },
    {
        id: 10,
        name: "Audi",
        base: "Hinwil, Switzerland",
        country: "Germany",
        founded: 2026,
        championships: 0,
        teamPrincipal: "Jonathan Wheatley"
    },
    {
        id: 11,
        name: "Cadillac",
        base: "Silverstone, United Kingdom",
        country: "United States",
        founded: 2026,
        championships: 0,
        teamPrincipal: "Graeme Lowdon"
    }
];

export const drivers = [
    {
        id: 1,
        name: "Charles Leclerc",
        teamId: 1,
        number: 16,
        nationality: "Monaco",
        championships: 0
    },
    {
        id: 2,
        name: "Lewis Hamilton",
        teamId: 1,
        number: 44,
        nationality: "United Kingdom",
        championships: 7
    },
    {
        id: 3,
        name: "Max Verstappen",
        teamId: 2,
        number: 3,
        nationality: "Netherlands",
        championships: 4
    },
    {
        id: 4,
        name: "Isack Hadjar",
        teamId: 2,
        number: 6,
        nationality: "France",
        championships: 0
    },
    {
        id: 5,
        name: "George Russell",
        teamId: 3,
        number: 63,
        nationality: "United Kingdom",
        championships: 0
    },
    {
        id: 6,
        name: "Kimi Antonelli",
        teamId: 3,
        number: 12,
        nationality: "Italy",
        championships: 0
    },
    {
        id: 7,
        name: "Lando Norris",
        teamId: 4,
        number: 1,
        nationality: "United Kingdom",
        championships: 1
    },
    {
        id: 8,
        name: "Oscar Piastri",
        teamId: 4,
        number: 81,
        nationality: "Australia",
        championships: 1
    },
    {
        id: 9,
        name: "Fernando Alonso",
        teamId: 5,
        number: 14,
        nationality: "Spain",
        championships: 2
    },
    {
        id: 10,
        name: "Lance Stroll",
        teamId: 5,
        number: 18,
        nationality: "Canada",
        championships: 0
    },
    {
        id: 11,
        name: "Pierre Gasly",
        teamId: 6,
        number: 10,
        nationality: "France",
        championships: 0
    },
    {
        id: 12,
        name: "Franco Colapinto",
        teamId: 6,
        number: 43,
        nationality: "Argentina",
        championships: 0
    },
    {
        id: 13,
        name: "Carlos Sainz",
        teamId: 7,
        number: 55,
        nationality: "Spain",
        championships: 0
    },
    {
        id: 14,
        name: "Alexander Albon",
        teamId: 7,
        number: 23,
        nationality: "Thailand",
        championships: 0
    },
    {
        id: 15,
        name: "Esteban Ocon",
        teamId: 8,
        number: 31,
        nationality: "France",
        championships: 0
    },
    {
        id: 16,
        name: "Oliver Bearman",
        teamId: 8,
        number: 87,
        nationality: "United Kingdom",
        championships: 0
    },
    {
        id: 17,
        name: "Liam Lawson",
        teamId: 9,
        number: 30,
        nationality: "New Zealand",
        championships: 0
    },
    {
        id: 18,
        name: "Arvid Lindblad",
        teamId: 9,
        number: 41,
        nationality: "Sweden",
        championships: 0
    },
    {
        id: 19,
        name: "Nico Hulkenberg",
        teamId: 10,
        number: 27,
        nationality: "Germany",
        championships: 0
    },
    {
        id: 20,
        name: "Gabriel Bortoleto",
        teamId: 10,
        number: 5,
        nationality: "Brazil",
        championships: 0
    },
    {
        id: 21,
        name: "Sergio Perez",
        teamId: 11,
        number: 11,
        nationality: "Mexico",
        championships: 0
    },
    {
        id: 22,
        name: "Valtteri Bottas",
        teamId: 11,
        number: 77,
        nationality: "Finland",
        championships: 0
    }
];

export const races = [
    {
        id: 1,
        round: 1,
        name: "Australian Grand Prix",
        circuit: "Albert Park Circuit",
        country: "Australia",
        date: "2026-03-08",
        sprint: false
    },
    {
        id: 2,
        round: 2,
        name: "Chinese Grand Prix",
        circuit: "Shanghai International Circuit",
        country: "China",
        date: "2026-03-15",
        sprint: true
    },
    {
        id: 3,
        round: 3,
        name: "Japanese Grand Prix",
        circuit: "Suzuka Circuit",
        country: "Japan",
        date: "2026-03-29",
        sprint: false
    },
    {
        id: 4,
        round: 4,
        name: "Bahrain Grand Prix",
        circuit: "Bahrain International Circuit",
        country: "Bahrain",
        date: "2026-04-12",
        sprint: false
    },
    {
        id: 5,
        round: 5,
        name: "Saudi Arabian Grand Prix",
        circuit: "Jeddah Corniche Circuit",
        country: "Saudi Arabia",
        date: "2026-04-19",
        sprint: false
    },
    {
        id: 6,
        round: 6,
        name: "Miami Grand Prix",
        circuit: "Miami International Autodrome",
        country: "United States",
        date: "2026-05-03",
        sprint: true
    },
    {
        id: 7,
        round: 7,
        name: "Emilia-Romagna Grand Prix",
        circuit: "Imola Circuit",
        country: "Italy",
        date: "2026-05-17",
        sprint: false
    },
    {
        id: 8,
        round: 8,
        name: "Monaco Grand Prix",
        circuit: "Circuit de Monaco",
        country: "Monaco",
        date: "2026-05-24",
        sprint: false
    },
    {
        id: 9,
        round: 9,
        name: "Spanish Grand Prix",
        circuit: "Circuit de Barcelona-Catalunya",
        country: "Spain",
        date: "2026-06-07",
        sprint: false
    },
    {
        id: 10,
        round: 10,
        name: "Canadian Grand Prix",
        circuit: "Circuit Gilles Villeneuve",
        country: "Canada",
        date: "2026-06-21",
        sprint: true
    },
    {
        id: 11,
        round: 11,
        name: "Austrian Grand Prix",
        circuit: "Red Bull Ring",
        country: "Austria",
        date: "2026-07-05",
        sprint: false
    },
    {
        id: 12,
        round: 12,
        name: "British Grand Prix",
        circuit: "Silverstone Circuit",
        country: "United Kingdom",
        date: "2026-07-19",
        sprint: false
    },
    {
        id: 13,
        round: 13,
        name: "Belgian Grand Prix",
        circuit: "Circuit de Spa-Francorchamps",
        country: "Belgium",
        date: "2026-07-26",
        sprint: true
    },
    {
        id: 14,
        round: 14,
        name: "Hungarian Grand Prix",
        circuit: "Hungaroring",
        country: "Hungary",
        date: "2026-08-02",
        sprint: false
    },
    {
        id: 15,
        round: 15,
        name: "Dutch Grand Prix",
        circuit: "Circuit Zandvoort",
        country: "Netherlands",
        date: "2026-08-30",
        sprint: false
    },
    {
        id: 16,
        round: 16,
        name: "Italian Grand Prix",
        circuit: "Monza Circuit",
        country: "Italy",
        date: "2026-09-06",
        sprint: false
    },
    {
        id: 17,
        round: 17,
        name: "Azerbaijan Grand Prix",
        circuit: "Baku City Circuit",
        country: "Azerbaijan",
        date: "2026-09-20",
        sprint: false
    },
    {
        id: 18,
        round: 18,
        name: "Singapore Grand Prix",
        circuit: "Marina Bay Street Circuit",
        country: "Singapore",
        date: "2026-10-04",
        sprint: false
    },
    {
        id: 19,
        round: 19,
        name: "United States Grand Prix",
        circuit: "Circuit of the Americas",
        country: "United States",
        date: "2026-10-18",
        sprint: true
    },
    {
        id: 20,
        round: 20,
        name: "Mexico City Grand Prix",
        circuit: "Autodromo Hermanos Rodriguez",
        country: "Mexico",
        date: "2026-10-25",
        sprint: false
    },
    {
        id: 21,
        round: 21,
        name: "Sao Paulo Grand Prix",
        circuit: "Interlagos",
        country: "Brazil",
        date: "2026-11-08",
        sprint: true
    },
    {
        id: 22,
        round: 22,
        name: "Las Vegas Grand Prix",
        circuit: "Las Vegas Strip Circuit",
        country: "United States",
        date: "2026-11-21",
        sprint: false
    },
    {
        id: 23,
        round: 23,
        name: "Qatar Grand Prix",
        circuit: "Lusail International Circuit",
        country: "Qatar",
        date: "2026-11-29",
        sprint: false
    },
    {
        id: 24,
        round: 24,
        name: "Abu Dhabi Grand Prix",
        circuit: "Yas Marina Circuit",
        country: "United Arab Emirates",
        date: "2026-12-06",
        sprint: false
    }
];
