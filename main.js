let name;
let number;
let check = Number(prompt(
    `premi 1 per AGGIUNGERE un contatto\n` +
    `premi 2 per ELIMINARE un contatto\n` +
    `premi 3 per MODIFICARE un contatto`
));

let rubrica = {
    listaContatti: [
        { name: 'Alice', number: '1234567890' },
        { name: 'Filippo', number: '4545454545' },
        { name: 'Walter', number: '9876543210' },
        { name: 'Giulia', number: '5556667777' }
    ],

    showAllContacts: function () {
        this.listaContatti.forEach(contatto => {
            console.log(`${contatto.name}: ${contatto.number}`);
        })
    },


    showContact: function (nome) {
        let contatto = this.listaContatti.find(contatto => contatto.name == nome);
        if (contatto) {
            console.log(`CONTATTO TROVATO: ${contatto.name}: ${contatto.number}`);
        } else {
            console.log(`CONTATTO NON TROVATO`);
        }
    },

    removeContact: function (nome) {
        let index = this.listaContatti.findIndex(
            contatto => contatto.name === nome
        );

        if (index !== -1) {
            this.listaContatti.splice(index, 1);
            console.log(`CONTATTO ELIMINATO`);
        } else {
            console.log(`CONTATTO NON TROVATO`);
        }
    },

    addContact: function (nome, number) {
        this.listaContatti.push({ name: nome, number: number });
        console.log(`CONTATTO AGGIUNTO`);
    },


    editContact: function (nome, number) {
        let contatto = this.listaContatti.find(contatto => contatto.name === nome);

        if (contatto) {
            contatto.number = number;
            console.log(`CONTATTO MODIFICATO`);
        } else {
            console.log(`CONTATTO NON TROVATO`);
        }
    }

}


// rubrica.showAllContacts();
// rubrica.showContact(`Filippo`);
// rubrica.removeAddContact(`Walter`, `1112223333`);
// rubrica.showAllContacts();
// rubrica.editContact(`Giulia`, `9998887777`);
// rubrica.showAllContacts();

rubrica.showContact(name);


switch (check) {

    case 1:
        name = prompt(`Inserisci il nome del contatto da aggiungere`);
        number = prompt(`Inserisci il numero del contatto da aggiungere`);
        rubrica.addContact(name, number);
        break;

    case 2:
        name = prompt(`Inserisci il nome del contatto da eliminare`);
        rubrica.removeContact(name);
        break;

    case 3:
        name = prompt(`Inserisci il nome del contatto da modificare`);
        number = prompt(`Inserisci il nuovo numero`);
        rubrica.editContact(name, number);
        break;

    default:
        console.log(`Scelta non valida`);
        break;
}



rubrica.showAllContacts();