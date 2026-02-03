<h1><center>Documentation</center></h1>


<h3>package.json</h3>

```json
"scripts": {
    "dev": "nodemon --watch src --ext ts,js --exec \"node --loader ts-node/esm src/index.ts\"",
  }
```

1. **`nodemon`**
L'outil de <u>surveillance</u>. Au lieu de node qui lance le script et s'arrête, **nodemon** reste ouvert et "<u>écoute</u>" ton dossier. Dès que tu sauvegardes un fichier, il tue le processus actuel et en relance un nouveau.

2. **`--watch src`**
Demande à **nodemon** de <u>surveiller</u> que ce qui se trouve dans le dossier src. Ça évite que le serveur ne redémarre inutilement si tu modifies un fichier de documentation ou tes tests à l'extérieur.

3. **`--ext ts,js`**
Le filtre d'extensions. Le serveur redémarrera uniquement si tu modifies un fichier qui finit par `.ts` ou `.js`.

1. **`--exec \"...\"`**
La commande que **nodemon** doit exécuter à chaque fois. :

   - `node` : On utilise le moteur Node classique.
   - `--loader ts-node/esm` : C'est la pièce maîtresse. Puisque tu es en **ESM** (`import/export` au lieu de `require`), tu as besoin d'un "<u>chargeur</u>" spécial pour que **Node** puisse traduire le **TypeScript** à la volée en mémoire <u>sans créer</u> de fichiers `.js` physiques partout.
   - `src/index.ts` : Le <u>point d'entrée</u> de ton application.