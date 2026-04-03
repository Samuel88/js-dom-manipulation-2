// Selezioniamo il form e gli elementi della scheda
const form = document.querySelector('#character-form');
const card = document.querySelector('#character-card');

const elemName = document.querySelector('#name');
const elemRace = document.querySelector('#race');

const charCard = document.querySelector('#character-card');
const charName = document.querySelector('#char-name');
const charRace = document.querySelector('#char-race');


function submitHanlder(event) {
    event.preventDefault();

    const nameValue = elemName.value;
    const raceValue = elemRace.value;

    charName.innerHTML = nameValue;
    charRace.innerHTML = raceValue;

    charCard.classList.remove('d-none');
    
}

form.addEventListener('submit', submitHanlder);