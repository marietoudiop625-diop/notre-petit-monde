// =====================================
// CONNEXION SUPABASE 💜
// =====================================

// REMPLACE CES DEUX VALEURS PAR LES TIENNES

const SUPABASE_URL = "https://hhfsdsccmczerqvmcnpv.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_fh-xYDNkDNzn4jA86tkykA_RY4z_All";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);


// =====================================
// NOTRE PETIT MONDE 💜
// =====================================

// MESSAGE DE BIENVENUE

function messageBienvenue() {
    alert(
        "Bienvenue dans notre petit univers ! 💜✨\n\n" +
        "Marietou, Astou et Yama : trois amies, une belle histoire !"
    );
}

console.log("Bienvenue dans Notre Petit Monde ! 💜");


// =====================================
// OUTILS DE SAUVEGARDE
// =====================================

function lireDonnees(cle) {
    try {
        return JSON.parse(localStorage.getItem(cle) || "[]");
    } catch (erreur) {
        console.error("Erreur de lecture :", erreur);
        return [];
    }
}

function enregistrerDonnees(cle, donnees) {
    try {
        localStorage.setItem(cle, JSON.stringify(donnees));
        return true;
    } catch (erreur) {
        console.error("Erreur de sauvegarde :", erreur);
        alert(
            "Le stockage est peut-être plein. " +
            "Essaie avec un fichier plus léger 💜"
        );
        return false;
    }
}


// =====================================
// SOUVENIRS 🌷
// =====================================

const CLE = "notrePetitMondePublications";

function recupererPublications() {
    return lireDonnees(CLE);
}

function sauvegarderPublications(publications) {
    return enregistrerDonnees(CLE, publications);
}

function afficherPublications() {
    const liste = document.getElementById("listePublications");

    if (!liste) return;

    liste.innerHTML = "";

    const publications = recupererPublications();

    publications.forEach((post, index) => {
        const publication = document.createElement("div");
        publication.className = "souvenir";

        const auteur = document.createElement("h3");
        auteur.textContent = (post.auteur || "Une amie") + " 💜";

        const date = document.createElement("small");
        date.textContent = "🕒 " + (post.date || "Ancien souvenir");

        const message = document.createElement("p");
        message.textContent = post.texte || "";

        publication.appendChild(auteur);
        publication.appendChild(date);
        publication.appendChild(message);

        // PHOTO

        if (post.image) {
            const photo = document.createElement("img");
            photo.src = post.image;
            photo.alt = "Souvenir partagé";
            photo.className = "media-souvenir";
            publication.appendChild(photo);
        }

        // VIDÉO

        if (post.video) {
            const video = document.createElement("video");
            video.src = post.video;
            video.controls = true;
            video.className = "media-souvenir";
            publication.appendChild(video);
        }

        // RÉACTIONS

        const reactions = document.createElement("div");
        reactions.className = "reactions";

        const emojis = ["❤️", "😂", "😍", "🥰", "🔥", "👏"];
        const reactionsPost = post.reactions || [];

        emojis.forEach(emoji => {
            const bouton = document.createElement("button");
            bouton.textContent = emoji;

            bouton.classList.toggle(
                "active",
                reactionsPost.includes(emoji)
            );

            bouton.onclick = function() {
                const posts = recupererPublications();

                if (!posts[index]) return;

                if (!posts[index].reactions) {
                    posts[index].reactions = [];
                }

                const dejaPresent =
                    posts[index].reactions.includes(emoji);

                if (dejaPresent) {
                    posts[index].reactions =
                        posts[index].reactions.filter(
                            reaction => reaction !== emoji
                        );
                } else {
                    posts[index].reactions.push(emoji);
                }

                sauvegarderPublications(posts);
                afficherPublications();
            };

            reactions.appendChild(bouton);
        });

        publication.appendChild(reactions);

        // COMMENTAIRES

        const zoneCommentaire = document.createElement("input");
        zoneCommentaire.type = "text";
        zoneCommentaire.placeholder = "Écrire un commentaire... 💬";

        const boutonCommentaire = document.createElement("button");
        boutonCommentaire.textContent = "💬 Commenter";

        const listeCommentaires = document.createElement("div");
        listeCommentaires.className = "liste-commentaires";

        (post.commentaires || []).forEach(commentaire => {
            const ligne = document.createElement("p");

            ligne.textContent =
                "💜 " + commentaire.auteur + " : " + commentaire.texte;

            listeCommentaires.appendChild(ligne);
        });

        boutonCommentaire.onclick = function() {
            const texte = zoneCommentaire.value.trim();

            if (!texte) {
                alert("Écris ton commentaire 💜");
                return;
            }

            const selectNom = document.getElementById("nomAmie");
            const nom = selectNom ? selectNom.value : "Une amie";

            const posts = recupererPublications();

            if (!posts[index]) return;

            if (!posts[index].commentaires) {
                posts[index].commentaires = [];
            }

            posts[index].commentaires.push({
                auteur: nom,
                texte: texte,
                date: new Date().toLocaleString("fr-FR")
            });

            if (sauvegarderPublications(posts)) {
                afficherPublications();
            }
        };

        publication.appendChild(zoneCommentaire);
        publication.appendChild(boutonCommentaire);
        publication.appendChild(listeCommentaires);

        // MODIFIER ET SUPPRIMER

        const actions = document.createElement("div");
        actions.className = "actions-souvenir";

        const boutonModifier = document.createElement("button");
        boutonModifier.textContent = "✏️ Modifier";

        boutonModifier.onclick = function() {
            const nouveauTexte = prompt(
                "Modifie ton souvenir 💜",
                post.texte || ""
            );

            if (nouveauTexte === null) return;

            if (!nouveauTexte.trim()) {
                alert("Le souvenir ne peut pas être vide 💜");
                return;
            }

            const posts = recupererPublications();

            if (!posts[index]) return;

            posts[index].texte = nouveauTexte.trim();

            if (sauvegarderPublications(posts)) {
                afficherPublications();
            }
        };

        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.textContent = "🗑️ Supprimer";

        boutonSupprimer.onclick = function() {
            if (
                confirm(
                    "Veux-tu vraiment supprimer cette publication ? 💜"
                )
            ) {
                const posts = recupererPublications();
                posts.splice(index, 1);

                if (sauvegarderPublications(posts)) {
                    afficherPublications();
                    afficherGalerie();
                }
            }
        };

        actions.appendChild(boutonModifier);
        actions.appendChild(boutonSupprimer);

        publication.appendChild(actions);

        liste.prepend(publication);
    });
}


// =====================================
// PUBLIER UN SOUVENIR
// =====================================

function lireFichier(fichier) {
    return new Promise((resolve, reject) => {
        if (!fichier) {
            resolve(null);
            return;
        }

        const lecteur = new FileReader();

        lecteur.onload = () => resolve(lecteur.result);
        lecteur.onerror = () => reject(lecteur.error);

        lecteur.readAsDataURL(fichier);
    });
}

async function publierSouvenir() {
    const zone = document.getElementById("textePublication");
    const nom = document.getElementById("nomAmie");
    const photoInput = document.getElementById("photoPublication");
    const videoInput = document.getElementById("videoPublication");

    if (!zone || !nom || !photoInput || !videoInput) return;

    const texte = zone.value.trim();
    const fichier = photoInput.files[0];
    const video = videoInput.files[0];

    if (!texte && !fichier && !video) {
        alert(
            "Écris un message ou choisis une photo ou une vidéo 💜"
        );
        return;
    }

    try {
        const image = await lireFichier(fichier);
        const videoUrl = await lireFichier(video);

        const publications = recupererPublications();

        publications.push({
            auteur: nom.value,
            texte: texte,
            image: image,
            video: videoUrl,
            date: new Date().toLocaleString("fr-FR"),
            reactions: [],
            commentaires: []
        });

        if (sauvegarderPublications(publications)) {
            zone.value = "";
            photoInput.value = "";
            videoInput.value = "";

            afficherPublications();
            afficherGalerie();

            alert("Ton souvenir a été publié ! 💜✨");
        }

    } catch (erreur) {
        console.error(erreur);

        alert(
            "La publication a échoué. " +
            "Essaie avec un fichier plus léger 💜"
        );
    }
}


// =====================================
// CONNEXION SUPABASE 💜
// =====================================

function afficherSiteConnecte() {
    const pageConnexion =
        document.getElementById("pageConnexion");

    const contenuSite =
        document.getElementById("contenuSite");

    if (pageConnexion) {
        pageConnexion.style.display = "none";
    }

    if (contenuSite) {
        contenuSite.style.display = "block";
    }

    chargerPhotos();
    afficherPublications();
    afficherMessages();
    afficherConfidences();
    afficherGalerie();
}

function afficherPageConnexion() {
    const pageConnexion =
        document.getElementById("pageConnexion");

    const contenuSite =
        document.getElementById("contenuSite");

    if (contenuSite) {
        contenuSite.style.display = "none";
    }

    if (pageConnexion) {
        pageConnexion.style.display = "flex";
    }
}

async function verifierConnexion() {
    const email =
        document.getElementById("emailConnexion");

    const champ =
        document.getElementById("motDePasseConnexion");

    const erreur =
        document.getElementById("erreurConnexion");

    if (!email || !champ || !erreur) return;

    const adresseEmail = email.value.trim();
    const motDePasse = champ.value;

    erreur.textContent = "";

    if (!adresseEmail || !motDePasse) {
        erreur.textContent =
            "Entre ton adresse e-mail et ton mot de passe 💜";
        return;
    }

    try {
        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: adresseEmail,
                password: motDePasse
            });

        if (error) {
            console.error("Erreur de connexion :", error);

            erreur.textContent =
                "Connexion impossible. Vérifie ton e-mail et ton mot de passe 💜";

            return;
        }

        if (data.user) {
            champ.value = "";
            afficherSiteConnecte();

            alert(
                "Bienvenue dans Notre Petit Monde ! 💜✨"
            );
        }

    } catch (erreurConnexion) {
        console.error(erreurConnexion);

        erreur.textContent =
            "Une erreur est survenue. Vérifie ta connexion Internet 💜";
    }
}


// =====================================
// DÉCONNEXION
// =====================================

async function deconnexion() {
    const confirmation = confirm(
        "Veux-tu vraiment quitter Notre Petit Monde ? 💜"
    );

    if (!confirmation) return;

    try {
        const { error } =
            await supabaseClient.auth.signOut();

        if (error) {
            console.error("Erreur de déconnexion :", error);

            alert(
                "La déconnexion a échoué. Réessaie 💜"
            );

            return;
        }

        afficherPageConnexion();

        const champ =
            document.getElementById("motDePasseConnexion");

        const erreur =
            document.getElementById("erreurConnexion");

        if (champ) champ.value = "";
        if (erreur) erreur.textContent = "";

    } catch (erreurDeconnexion) {
        console.error(erreurDeconnexion);

        alert(
            "Une erreur est survenue pendant la déconnexion 💜"
        );
    }
}


// =====================================
// MESSAGERIE 💌
// =====================================

const CLE_MESSAGES = "notrePetitMondeMessages";

function recupererMessages() {
    return lireDonnees(CLE_MESSAGES);
}

function envoyerMessage() {
    const zone = document.getElementById("texteMessage");

    const nom =
        document.getElementById("nomExpediteurMessage");

    if (!zone || !nom) return;

    const texte = zone.value.trim();

    if (!texte) {
        alert("Écris un message avant d'envoyer 💜");
        return;
    }

    const messages = recupererMessages();

    messages.push({
        auteur: nom.value,
        texte: texte,
        date: new Date().toLocaleString("fr-FR")
    });

    if (enregistrerDonnees(CLE_MESSAGES, messages)) {
        zone.value = "";
        afficherMessages();
    }
}


// AFFICHER LES MESSAGES EN BULLES

function afficherMessages() {
    const liste = document.getElementById("listeMessages");

    const selectNom =
        document.getElementById("nomExpediteurMessage");

    if (!liste || !selectNom) return;

    liste.innerHTML = "";

    const messages = recupererMessages();
    const nomConnecte = selectNom.value;

    const photosAmies = {
        "Marietou": "photoMarietou",
        "Astou": "photoAstou",
        "Yama": "photoYama"
    };

    messages.forEach((message, index) => {
        const carte = document.createElement("div");

        carte.className =
            message.auteur === nomConnecte
                ? "message message-moi"
                : "message message-autre";

        // PHOTO DE PROFIL

        const identifiantPhoto =
            photosAmies[message.auteur];

        const photoEnregistree = identifiantPhoto
            ? localStorage.getItem(identifiantPhoto)
            : null;

        if (photoEnregistree) {
            const photo = document.createElement("img");

            photo.src = photoEnregistree;
            photo.alt = "Photo de " + message.auteur;
            photo.className = "photo-message";

            carte.appendChild(photo);
        }

        // NOM

        const auteur = document.createElement("h3");
        auteur.textContent = message.auteur + " 💜";

        // TEXTE

        const texte = document.createElement("p");
        texte.textContent = message.texte;

        // DATE

        const date = document.createElement("small");
        date.textContent = "🕒 " + (message.date || "");

        carte.appendChild(auteur);
        carte.appendChild(texte);
        carte.appendChild(date);

        // OPTIONS POUR SES PROPRES MESSAGES

        if (message.auteur === nomConnecte) {
            carte.style.cursor = "pointer";

            const menu = document.createElement("div");

            menu.className = "actions-message";
            menu.style.display = "none";

            const modifier = document.createElement("button");
            modifier.textContent = "✏️ Modifier";

            const supprimer = document.createElement("button");
            supprimer.textContent = "🗑️ Supprimer";

            modifier.onclick = function(event) {
                event.stopPropagation();

                const nouveauTexte = prompt(
                    "Modifie ton message 💜",
                    message.texte
                );

                if (
                    nouveauTexte === null ||
                    !nouveauTexte.trim()
                ) {
                    return;
                }

                const messagesActuels = recupererMessages();

                if (!messagesActuels[index]) return;

                messagesActuels[index].texte =
                    nouveauTexte.trim();

                if (
                    enregistrerDonnees(
                        CLE_MESSAGES,
                        messagesActuels
                    )
                ) {
                    afficherMessages();
                }
            };

            supprimer.onclick = function(event) {
                event.stopPropagation();

                if (
                    confirm("Veux-tu vraiment supprimer ce message ?")
                ) {
                    const messagesActuels = recupererMessages();

                    messagesActuels.splice(index, 1);

                    if (
                        enregistrerDonnees(
                            CLE_MESSAGES,
                            messagesActuels
                        )
                    ) {
                        afficherMessages();
                    }
                }
            };

            menu.appendChild(modifier);
            menu.appendChild(supprimer);

            carte.appendChild(menu);

            carte.onclick = function() {
                menu.style.display =
                    menu.style.display === "none"
                        ? "block"
                        : "none";
            };
        }

        liste.appendChild(carte);
    });
}


// =====================================
// NAVIGATION
// =====================================

function afficherPage(nomPage) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.style.display = "none";
    });

    const pageChoisie =
        document.getElementById(nomPage);

    if (pageChoisie) {
        pageChoisie.style.display = "block";
    }

    window.scrollTo(0, 0);

    if (nomPage === "messages") {
        afficherMessages();
    }

    if (nomPage === "confidences") {
        afficherConfidences();
    }

    if (nomPage === "souvenirs") {
        afficherPublications();
    }

    if (nomPage === "galerie") {
        afficherGalerie();
    }
}


// =====================================
// CONFIDENCES 🤫
// =====================================

const CLE_CONFIDENCES = "notrePetitMondeConfidences";

function recupererConfidences() {
    return lireDonnees(CLE_CONFIDENCES);
}

function publierConfidence() {
    const zone =
        document.getElementById("texteConfidence");

    const nom =
        document.getElementById("nomConfidence");

    if (!zone || !nom) return;

    const texte = zone.value.trim();

    if (!texte) {
        alert(
            "Écris quelque chose avant de partager 💜"
        );
        return;
    }

    const confidences = recupererConfidences();

    confidences.push({
        auteur: nom.value,
        texte: texte,
        date: new Date().toLocaleString("fr-FR")
    });

    if (
        enregistrerDonnees(
            CLE_CONFIDENCES,
            confidences
        )
    ) {
        zone.value = "";
        afficherConfidences();

        alert(
            "Ta confidence a été partagée 💜✨"
        );
    }
}

function afficherConfidences() {
    const liste =
        document.getElementById("listeConfidences");

    const selectNom =
        document.getElementById("nomConfidence");

    if (!liste || !selectNom) return;

    liste.innerHTML = "";

    const confidences = recupererConfidences();
    const nomConnecte = selectNom.value;

    const photosAmies = {
        "Marietou": "photoMarietou",
        "Astou": "photoAstou",
        "Yama": "photoYama"
    };

    confidences.forEach((confidence, index) => {
        const carte = document.createElement("div");

        carte.className = "message";

        const identifiantPhoto =
            photosAmies[confidence.auteur];

        const photoEnregistree = identifiantPhoto
            ? localStorage.getItem(identifiantPhoto)
            : null;

        if (photoEnregistree) {
            const photo = document.createElement("img");

            photo.src = photoEnregistree;
            photo.alt = "Photo de " + confidence.auteur;
            photo.className = "photo-message";

            carte.appendChild(photo);
        }

        const auteur = document.createElement("h3");
        auteur.textContent = confidence.auteur + " 💜";

        const texte = document.createElement("p");
        texte.textContent = confidence.texte;

        const date = document.createElement("small");
        date.textContent = "🕒 " + (confidence.date || "");

        carte.appendChild(auteur);
        carte.appendChild(texte);
        carte.appendChild(date);

        // MODIFIER ET SUPPRIMER SES CONFIDENCES

        if (confidence.auteur === nomConnecte) {
            carte.style.cursor = "pointer";

            const menu = document.createElement("div");

            menu.style.display = "none";

            const modifier = document.createElement("button");
            modifier.textContent = "✏️ Modifier";

            const supprimer = document.createElement("button");
            supprimer.textContent = "🗑️ Supprimer";

            modifier.onclick = function(event) {
                event.stopPropagation();

                const nouveauTexte = prompt(
                    "Modifie ta confidence 💜",
                    confidence.texte
                );

                if (
                    nouveauTexte === null ||
                    !nouveauTexte.trim()
                ) {
                    return;
                }

                const listeActuelle = recupererConfidences();

                if (!listeActuelle[index]) return;

                listeActuelle[index].texte =
                    nouveauTexte.trim();

                if (
                    enregistrerDonnees(
                        CLE_CONFIDENCES,
                        listeActuelle
                    )
                ) {
                    afficherConfidences();
                }
            };

            supprimer.onclick = function(event) {
                event.stopPropagation();

                if (
                    confirm(
                        "Veux-tu vraiment supprimer cette confidence ?"
                    )
                ) {
                    const listeActuelle =
                        recupererConfidences();

                    listeActuelle.splice(index, 1);

                    if (
                        enregistrerDonnees(
                            CLE_CONFIDENCES,
                            listeActuelle
                        )
                    ) {
                        afficherConfidences();
                    }
                }
            };

            menu.appendChild(modifier);
            menu.appendChild(supprimer);

            carte.appendChild(menu);

            carte.onclick = function() {
                menu.style.display =
                    menu.style.display === "none"
                        ? "block"
                        : "none";
            };
        }

        liste.appendChild(carte);
    });
}


// =====================================
// PHOTOS DE PROFIL 📸
// =====================================

function changerPhoto(event, identifiant) {
    const fichier = event.target.files[0];

    if (!fichier) return;

    if (!fichier.type.startsWith("image/")) {
        alert("Choisis une image valide 💜");
        return;
    }

    const lecteur = new FileReader();

    lecteur.onload = function() {
        const image =
            document.getElementById(identifiant);

        if (!image) return;

        try {
            localStorage.setItem(
                identifiant,
                lecteur.result
            );

            image.src = lecteur.result;

            afficherMessages();
            afficherConfidences();

        } catch (erreur) {
            console.error(erreur);

            alert(
                "Cette photo est trop lourde. " +
                "Essaie une image plus légère 💜"
            );
        }
    };

    lecteur.readAsDataURL(fichier);
}

function chargerPhotos() {
    const photos = [
        "photoMarietou",
        "photoAstou",
        "photoYama"
    ];

    photos.forEach(identifiant => {
        const photoEnregistree =
            localStorage.getItem(identifiant);

        const image =
            document.getElementById(identifiant);

        if (photoEnregistree && image) {
            image.src = photoEnregistree;
        }
    });
}


// =====================================
// GALERIE 🌷
// =====================================

function afficherGalerie() {
    const galerie =
        document.getElementById("listeGalerie");

    if (!galerie) return;

    galerie.innerHTML = "";

    const publications = recupererPublications();

    publications.forEach(post => {
        if (post.image) {
            const photo = document.createElement("img");

            photo.src = post.image;
            photo.alt = "Souvenir de " + post.auteur;
            photo.style.cursor = "pointer";

            photo.onclick = function() {
                const visionneuse =
                    document.getElementById("visionneuse");

                const photoEnGrand =
                    document.getElementById("photoEnGrand");

                if (!visionneuse || !photoEnGrand) return;

                photoEnGrand.src = post.image;
                visionneuse.style.display = "flex";
            };

            galerie.appendChild(photo);
        }
    });
}

function fermerPhoto() {
    const visionneuse =
        document.getElementById("visionneuse");

    const photoEnGrand =
        document.getElementById("photoEnGrand");

    if (visionneuse) {
        visionneuse.style.display = "none";
    }

    if (photoEnGrand) {
        photoEnGrand.src = "";
    }
}


// =====================================
// DÉMARRAGE DU SITE 💜
// =====================================

async function initialiserSite() {
    afficherPageConnexion();

    try {
        const { data, error } =
            await supabaseClient.auth.getSession();

        if (error) {
            console.error(
                "Erreur de récupération de session :",
                error
            );

            return;
        }

        if (data.session) {
            afficherSiteConnecte();
        }

    } catch (erreur) {
        console.error(
            "Erreur au démarrage :",
            erreur
        );
    }
}

initialiserSite();


// =====================================
// ENVOYER UN MESSAGE AVEC ENTRÉE
// =====================================

const zoneMessage =
    document.getElementById("texteMessage");

if (zoneMessage) {
    zoneMessage.addEventListener(
        "keydown",
        function(event) {
            if (
                event.key === "Enter" &&
                !event.shiftKey
            ) {
                event.preventDefault();
                envoyerMessage();
            }
        }
    );
}