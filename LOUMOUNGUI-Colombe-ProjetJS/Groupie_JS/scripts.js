/*variable*/
var currentPage = 1;
var currentSearch = '';

/*C'est une fonction JavaScript conçue pour récupérer des données depuis l'API de la série Rick and Morty 
de manière asynchrone*/
async function fetchCharacters(page = 1, name = '') {
    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}&name=${name}`);
        
        // Si l'API renvoie une erreur 
        if (!response.ok) {
            throw new Error('Aucun personnage trouvé');
        }

        const data = await response.json();
        displayCharacters(data.results);
        updateButtons(data.info);
    } catch (error) {
        console.error('Erreur :', error);
        
        // On vide le container et on affiche le message d'erreur
        document.getElementById('characters-container').innerHTML = '<p>Aucun personnage trouvé.</p>';
        
        //  On désactive les boutons de navigation puisqu'il n'y a plus de résultats
        updateButtons({ prev: null, next: null });
    }
}

/*Fonction pour l'affichage des caractères*/
function displayCharacters(characters) {
    const container = document.getElementById('characters-container');
    container.innerHTML = '';

    characters.forEach(character => {
        const card = document.createElement('div');
        card.classList.add('info');
        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <h2>${character.name}</h2>
            <p><strong>Genre :</strong> ${character.gender}</p>
            <p><strong>Origine :</strong> ${character.origin.name}</p>
            <p><strong>Espèce :</strong> ${character.species}</p>
             <p><strong>ID :</strong> ${character.id}</p>
            <p><strong>Status :</strong> ${character.status}</p>
             

        `;

        card.addEventListener('click', () => {
            window.location.href = `detail.html?id=${character.id}`;
        });

        container.appendChild(card);
    });
}
/*Navigation entre les pages */
function updateButtons(info) {
    document.getElementById('prev-button').disabled = !info.prev;
    document.getElementById('next-button').disabled = !info.next;
}

document.getElementById('prev-button').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        fetchCharacters(currentPage, currentSearch);
    }
});

document.getElementById('next-button').addEventListener('click', () => {
    currentPage++;
    fetchCharacters(currentPage, currentSearch);
});

/*Pour la recherche*/
document.getElementById('search-input').addEventListener('input', (event) => {
    currentSearch = event.target.value;
    currentPage = 1;
    fetchCharacters(currentPage, currentSearch);
});

document.addEventListener('DOMContentLoaded', () => fetchCharacters(currentPage));