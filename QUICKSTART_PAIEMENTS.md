# ⚡ Guide Rapide : Configuration des Paiements Shopify

## 🚀 Configuration Express (15 minutes)

### 1️⃣ Shopify Payments (Cartes Bancaires)

```
Admin Shopify → Paramètres → Paiements
→ Activer Shopify Payments
→ Remplir les informations (SIRET, IBAN, documents)
→ Attendre validation (24-48h)
→ Activer
```

**Frais** : 1,4% + 0,25€ par transaction

---

### 2️⃣ PayPal

```
Admin Shopify → Paramètres → Paiements
→ Ajouter un fournisseur → PayPal
→ Connecter votre compte PayPal Business
→ Activer
```

**Frais** : 2,9% + 0,30€ par transaction

---

### 3️⃣ Oney (3x sans frais)

**Étape 1** : Créer compte sur [oney.fr](https://www.oney.fr)

**Étape 2** : Installer l'app Oney dans Shopify
```
Apps → Rechercher "Oney" → Installer → Connecter
```

**Étape 3** : Configurer
- Montant min : 100€
- Montant max : 3000€

**Frais** : 2,5% à 4% (selon contrat)

---

### 4️⃣ Klarna

**Étape 1** : Créer compte sur [klarna.com/fr/business](https://www.klarna.com/fr/business)

**Étape 2** : Installer l'app Klarna dans Shopify
```
Apps → Rechercher "Klarna" → Installer → Connecter
```

**Étape 3** : Activer les options
- Paiement en 3x
- Paiement en 4x
- Paiement différé

**Frais** : 2,9% + 0,30€ par transaction

---

## 🎨 Afficher les Badges

### Dans votre thème Liquid

**Dans `sections/footer.liquid` :**
```liquid
{% render 'payment-badges' %}
```

**Dans `templates/product.liquid` :**
```liquid
{% render 'payment-badges' %}
```

**Dans `sections/cart-summary.liquid` :**
```liquid
{% render 'payment-badges' %}
```

---

## ✅ Checklist Rapide

- [ ] Shopify Payments activé
- [ ] PayPal connecté
- [ ] Compte Oney créé et app installée
- [ ] Compte Klarna créé et app installée
- [ ] Badges affichés sur le site
- [ ] Mode test effectué

---

## 🧪 Tester les Paiements

**Cartes de test Shopify Payments :**
- Visa : `4242 4242 4242 4242`
- CVV : `123`
- Date : `12/25`

**PayPal Sandbox :**
- Utiliser le compte PayPal Sandbox pour tester

---

## 📞 Support

- **Shopify** : Chat dans l'admin
- **PayPal** : paypal.com/fr/support
- **Oney** : oney.fr/contact
- **Klarna** : klarna.com/fr/business/support

---

**Pour plus de détails** : Consultez `SHOPIFY_PAIEMENTS.md`

