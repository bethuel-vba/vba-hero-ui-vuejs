# Distribuer & héberger `vba-heroui-vue`

La librairie buildée et autonome se trouve dans **`release/`** (package.json propre + `dist/` + README + LICENSE, sans aucune dépendance workspace). C'est ce dossier qu'on distribue.

À chaque changement de code :

```sh
pnpm --filter vba-heroui-vue build   # régénère packages/vue/dist
node scripts/make-release.mjs        # régénère release/
```

---

## Méthode 1 — Utiliser directement depuis GitHub (sans npm) ✅ recommandé

`pnpm add github:...` installe la **racine** d'un repo. Comme `dist/` est commité dans `release/`, aucun build n'est nécessaire chez le consommateur.

**Une fois :** pousser `release/` comme son propre repo GitHub.

```sh
cd release
git init
git add .
git commit -m "vba-heroui-vue 0.1.0"
git branch -M main
git remote add origin https://github.com/TON_USER/vba-heroui-vue.git
git push -u origin main
```

**Dans n'importe quel projet :**

```sh
pnpm add github:TON_USER/vba-heroui-vue
# ou une version figée :  pnpm add github:TON_USER/vba-heroui-vue#v0.1.0
# npm :  npm i github:TON_USER/vba-heroui-vue
```

> Astuce : crée un tag `git tag v0.1.0 && git push --tags` pour épingler une version.

---

## Méthode 2 — Publier sur npm (rapide, ~2 min)

```sh
cd release
npm login                 # une fois (compte npmjs.com)
npm publish --access public
```

Puis partout : `pnpm add vba-heroui-vue`.

- Mettre à jour : changer `version` dans `release/package.json` (ou `packages/vue/package.json` puis re-générer), puis `npm publish` à nouveau.
- pnpm/yarn publient sur le **même registre** : `pnpm publish --access public` fonctionne aussi.

### Autres registres
- **GitHub Packages** : ajouter `"publishConfig": { "registry": "https://npm.pkg.github.com" }` et un scope `@ton-user/...`, puis `npm publish`.
- **JSR** (`jsr.io`) : `npx jsr publish` (nécessite un `jsr.json`).

---

## Méthode 3 — Local tout de suite (sans rien pousser)

```sh
# tarball
cd release && npm pack          # crée vba-heroui-vue-0.1.0.tgz
# dans le projet cible :
pnpm add /chemin/vers/vba-heroui-vue-0.1.0.tgz

# ou lien direct vers le dossier
pnpm add file:/chemin/vers/heroui-vue/release
```

---

## Côté projet consommateur (toutes méthodes)

```sh
pnpm add vue tailwindcss @tailwindcss/vite
# + @internationalized/date  (seulement si tu utilises les composants Date)
```

```ts
// main.ts
import 'vba-heroui-vue/styles'
```

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'
export default { plugins: [vue(), tailwindcss()] }
```

---

## Héberger la doc / le playground sur Vercel

Une librairie npm ne « s'héberge » pas — mais le **site de doc** (VitePress) et le **playground** (Vite) sont des sites statiques déployables.

### Doc (VitePress) — réglages Vercel
- **Root Directory** : `heroui-vue`
- **Install Command** : `pnpm install`
- **Build Command** : `pnpm --filter @heroui-vue/docs build`
- **Output Directory** : `apps/docs/.vitepress/dist`

### Playground (galerie de composants) — réglages Vercel
- **Root Directory** : `heroui-vue`
- **Build Command** : `pnpm --filter @heroui-vue/playground build`
- **Output Directory** : `apps/playground/dist`

Le fichier `vercel.json` à la racine de `heroui-vue/` déploie la doc par défaut (modifie-le pour le playground si besoin). Connecte simplement le repo sur vercel.com → il détecte la config.
