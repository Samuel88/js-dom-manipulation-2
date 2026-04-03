const inputElement = document.querySelector('#my-input');
const button = document.querySelector('#my-button');
const paragraph = document.querySelector('#paragraph');
const form = document.querySelector('#my-form');


const domainsWhitelist = [
    'gmail.com',
    'yahoo.it'
];

function buttonClickHandler(event) {
    // Guarda Nedo non fare il comportamento tuo di Default
    // Come prima riga della funzione di gestione degli eventi
    event.preventDefault();

    let inputValue = inputElement.value; // samuel@gmail.com
    const emailSplitted = inputValue.split('@'); // ['samuel', 'gmail.com']


    //
    // VALIDAZIONE
    //
    if (emailSplitted.length !== 2) { // mail con troppe @
        alert('Email senza la @');
        return;
    }

    // Qui so che la mail è con una sola @
    const emailDomain = emailSplitted[1].split('.'); // ['gmail', 'com']

    if (emailDomain.length !== 2) { // troppi punti nel dominio
        alert('Dominio della mail con troppi o troppo pochi.');
        return;
    }

    if (!domainsWhitelist.includes(emailSplitted[1])) {
        alert('Dominio non in whitelist');
        return;
    }

    //
    // POST VALIDAZIONE (DATI CORRETTI)
    //
    // Qui ho una mail corretta
    paragraph.innerHTML = `Hai inserito ${inputValue}`;

    //inputValue = ''; // Ho azzerato la variabile != Ho azzerato l'attributo value del mio input
    inputElement.value = '';

}

form.addEventListener('submit', buttonClickHandler);

// Questo codice viene eseguito in fondo al JS quando la pagina viene caricata && viene eseguito SOLO 1 volta
//const inputValue = inputElement.value;
//console.log(`Hai inserito ${inputValue}`);