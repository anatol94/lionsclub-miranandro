# Guide de mise en ligne — Lions Club MIRANANDRO

## Architecture

```
Site statique HTML  →  hébergé sur Netlify (gratuit)
Contenu JSON        →  géré via Decap CMS à /admin
Git (GitHub)        →  stockage du code et du contenu
```

---

## Étape 1 — Créer un dépôt GitHub

1. Aller sur https://github.com/new
2. Nommer le dépôt : `lionsclub-miranandro`
3. Laisser en **Public** (nécessaire pour Netlify gratuit)
4. Cliquer **Create repository**
5. Depuis le dossier `lions-club/` sur ton ordinateur, exécuter :

```bash
git init
git add .
git commit -m "Premier commit - site Lions Club MIRANANDRO"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/lionsclub-miranandro.git
git push -u origin main
```

---

## Étape 2 — Déployer sur Netlify

1. Aller sur https://app.netlify.com
2. Cliquer **Add new site → Import an existing project**
3. Choisir **GitHub** et sélectionner `lionsclub-miranandro`
4. Paramètres de build :
   - **Build command** : (laisser vide)
   - **Publish directory** : `.`
5. Cliquer **Deploy site**

Ton site sera en ligne sur une URL du type `https://lionsclub-miranandro.netlify.app`

> Pour un domaine personnalisé (ex: `www.lionsclub-miranandro.mg`), aller dans
> **Site settings → Domain management → Add custom domain**

---

## Étape 3 — Activer Netlify Identity (accès à l'admin)

1. Dans ton tableau de bord Netlify → **Site settings → Identity**
2. Cliquer **Enable Identity**
3. Dans **Registration** → choisir **Invite only** (sécurité)
4. Dans **Services → Git Gateway** → cliquer **Enable Git Gateway**

---

## Étape 4 — S'inviter en tant qu'administrateur

1. Dans **Identity → Invite users**
2. Entrer ton adresse email
3. Vérifier ton email et créer ton mot de passe

---

## Étape 5 — Accéder à l'interface d'administration

Aller sur : `https://ton-site.netlify.app/admin`

Tu verras l'interface Decap CMS avec trois sections :
- **📰 Actualités** — publier des articles
- **👥 Bureau exécutif** — gérer les membres
- **⚙️ Paramètres** — coordonnées, réseaux sociaux, actions

---

## Utilisation quotidienne

### Publier une actualité

1. Aller sur `/admin`
2. Cliquer **📰 Actualités → Nouveau**
3. Remplir : titre FR, titre EN, date, résumé, choisir une icône
4. Cocher **À la une** pour l'afficher en grand sur la page actualités
5. Cliquer **Publier**

Le site se met à jour automatiquement en **1-2 minutes**.

### Mettre à jour les coordonnées

1. Aller sur `/admin`
2. Cliquer **⚙️ Paramètres → Coordonnées & réseaux sociaux**
3. Modifier email, téléphone, liens sociaux
4. Cliquer **Publier**

### Ajouter un membre du bureau

1. Aller sur `/admin`
2. Cliquer **👥 Bureau exécutif → Nouveau**
3. Remplir nom, rôle FR/EN, ordre d'affichage, photo (optionnel)
4. Cliquer **Publier**

---

## Support

- Documentation Decap CMS : https://decapcms.org/docs/
- Support Netlify : https://docs.netlify.com/
