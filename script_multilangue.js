var tabNumeros = [781013454, 778396456, 776543210, 775678912, 774321098];
var tabSoldes = [5000, 3000, 4500, 6000, 2500];
var tabCodes = [1234, 2345, 3456, 4567, 5678];
var nbreNum = tabNumeros.length;
var numCourant = "";

// Variables pour la gestion des langues
var langueActuelle = "fr";
var textes = {};

// Charger les textes par défaut (français)
$(document).ready(function() {
    chargerLangue("fr");
});

// Fonction pour changer de langue
function changerLangue() {
    var langue = document.getElementById("languageSelect").value;
    chargerLangue(langue);
}

// Fonction pour charger une langue via AJAX
function chargerLangue(langue) {
    $.ajax({
        url: 'donnees_' + langue + '.txt',
        type: 'GET',
        dataType: 'json',
        success: function(data) {
            textes = data;
            langueActuelle = langue;
            mettreAJourInterface();
        },
        error: function() {
            alert('Erreur lors du chargement de la langue');
        }
    });
}

// Fonction pour mettre à jour l'interface avec les nouveaux textes
function mettreAJourInterface() {
    document.getElementById("appTitle").textContent = textes.title;
    document.getElementById("languageLabel").textContent = textes.selectLanguage;
    document.getElementById("selectNumberLabel").textContent = textes.selectNumber;
    document.getElementById("mainButton").textContent = textes.buttonText;
}

// Fonction pour remplacer les placeholders dans les messages
function remplacerPlaceholders(message, valeurs) {
    var resultat = message;
    for (var cle in valeurs) {
        resultat = resultat.replace('{' + cle + '}', valeurs[cle]);
    }
    return resultat;
}

function main() {
    var selectElement = document.getElementById("num");
    numCourant = selectElement.value;
    var rep = menu();

    switch (rep) {
        case "1":
            afficherSolde();
            break;
        case "2":
            transfertArgent();
            break;
        case "3":
            alert(textes.notImplemented);
            break;
        case "4":
            option();
            break;
        case null:
            alert(textes.notImplemented);
            break;
        default:
            alert(textes.invalidChoice);
    }

    etapeSuivant();
}

function menu() {
    var menuTexte = textes.menuTitle + "\n------" + numCourant + "------\n" +
        textes.menuOption1 + "\n" +
        textes.menuOption2 + "\n" +
        textes.menuOption3 + "\n" +
        textes.menuOption4;
    
    var ElementSelectioner = window.prompt(menuTexte);
    return ElementSelectioner;
}

function afficherSolde() {
    var index = -1;
    for (var i = 0; i < nbreNum; i++) {
        if (numCourant == tabNumeros[i]) {
            index = i;
            break;
        }
    }

    var codeSaisi = window.prompt(textes.enterSecurityCode);

    if (parseInt(codeSaisi) === tabCodes[index]) {
        var message = remplacerPlaceholders(textes.balanceMessage, {
            balance: tabSoldes[index]
        });
        alert(message);
    } else {
        alert(textes.incorrectCode);
    }
}

function transfertArgent() {
    var indexExp = -1;
    for (var i = 0; i < nbreNum; i++) {
        if (numCourant == tabNumeros[i]) {
            indexExp = i;
            break;
        }
    }

    var codeSaisi = window.prompt(textes.enterSecurityCode);
    if (parseInt(codeSaisi) !== tabCodes[indexExp]) {
        alert(textes.incorrectCode);
        return;
    }

    var numDest = window.prompt(textes.enterRecipientNumber);
    var indexDest = -1;
    for (var j = 0; j < nbreNum; j++) {
        if (parseInt(numDest) === tabNumeros[j]) {
            indexDest = j;
            break;
        }
    }

    if (indexDest === -1) {
        alert(textes.invalidRecipientNumber);
        return;
    }

    var montant = parseInt(window.prompt(textes.enterTransferAmount));
    var frais = 100;
    var total = montant + frais;

    if (total > tabSoldes[indexExp]) {
        alert(textes.insufficientBalance);
        return;
    }

    tabSoldes[indexExp] -= total;
    tabSoldes[indexDest] += montant;

    var message = remplacerPlaceholders(textes.transferSuccess, {
        amount: montant,
        fees: frais,
        newBalance: tabSoldes[indexExp]
    });
    alert(message);
}

function etapeSuivant() {
    var reponse = window.confirm(textes.returnToMenu);
    if (reponse === true) {
        main();
    } else {
        alert(textes.goodbye);
    }
}

function option() {
    var menuOptions = textes.optionsTitle + "\n" +
        textes.optionModifyCode + "\n" +
        textes.optionShowNumbers + "\n" +
        textes.optionShowBalances + "\n" +
        textes.optionQuit;

    var choix = window.prompt(menuOptions);

    switch (choix) {
        case "1":
            modifierCode();
            break;
        case "2":
            var liste = tabNumeros.join("\n");
            var message = remplacerPlaceholders(textes.availableNumbers, {
                numbers: liste
            });
            alert(message);
            break;
        case "3":
            var infos = "";
            for (var i = 0; i < nbreNum; i++) {
                infos += tabNumeros[i] + " : " + tabSoldes[i] + " FCFA\n";
            }
            var message = remplacerPlaceholders(textes.accountBalances, {
                balances: infos
            });
            alert(message);
            break;
        case "4":
            alert(textes.thankYou);
            return;
        default:
            alert(textes.invalidOption);
    }

    etapeSuivant();
}

function modifierCode() {
    var index = -1;
    for (var i = 0; i < nbreNum; i++) {
        if (numCourant == tabNumeros[i]) {
            index = i;
            break;
        }
    }

    var ancienCode = window.prompt(textes.enterOldCode);
    if (parseInt(ancienCode) !== tabCodes[index]) {
        alert(textes.incorrectCode);
        return;
    }

    var nouveauCode = window.prompt(textes.enterNewCode);
    tabCodes[index] = parseInt(nouveauCode);
    alert(textes.codeModifiedSuccess);
}