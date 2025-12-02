# 💳 Guide de Configuration des Paiements Shopify

## 📋 Vue d'ensemble

Ce guide vous explique comment configurer les méthodes de paiement suivantes sur votre boutique Shopify :
- 💳 **Cartes bancaires** (Stripe, Shopify Payments)
- 🟦 **PayPal**
- 🟢 **Oney** (3x sans frais)
- 🟡 **Klarna** (Paiement en plusieurs fois)

---

## � 1. Configuration de Base

### Accéder aux Paramètres de Paiement

1. Connectez-vous à votre **admin Shopify**
2. Allez dans **Paramètres** → **Paiements**
3. Vous verrez les options disponibles selon votre région

---

## 💳 2. Cartes Bancaires (Shopify Payments / Stripe)

### Option A : Shopify Payments (Recommandé pour la France)

**Avantages :**
- Intégration native
- Pas de frais de transaction supplémentaires
- Gestion simplifiée
- Support des cartes Visa, Mastercard, Amex

**Configuration :**

1. Dans **Paramètres** → **Paiements**
2. Cliquez sur **Activer Shopify Payments**
3. Remplissez les informations :
   - **Type d'entreprise** : Auto-entrepreneur / SARL / SAS
   - **Numéro SIRET**
   - **Adresse de l'entreprise**
   - **Coordonnées bancaires** (IBAN)
   - **Pièces justificatives** :
     - Carte d'identité
     - Justificatif de domicile
     - KBIS (si société)
     - RIB

4. **Vérification** : Shopify vérifie votre compte (24-48h)
5. **Activation** : Une fois approuvé, activez Shopify Payments

**Frais :**
- **1,4% + 0,25€** par transaction (France)
- Pas de frais mensuels

### Option B : Stripe (Alternative)

Si Shopify Payments n'est pas disponible :

1. Dans **Paramètres** → **Paiements**
2. Cliquez sur **Ajouter un fournisseur de paiement**
3. Recherchez **Stripe**
4. Connectez votre compte Stripe
5. Configurez les cartes acceptées

**Frais Stripe :**
- **1,4% + 0,25€** par transaction (France)

---

## 🟦 3. PayPal

### Configuration PayPal Standard

**Étapes :**

1. Dans **Paramètres** → **Paiements**
2. Cliquez sur **Ajouter un fournisseur de paiement**
3. Recherchez **PayPal**
4. Choisissez **PayPal Express Checkout**
5. Connectez votre compte PayPal Business
6. Activez PayPal

**Frais PayPal :**
- **2,9% + 0,30€** par transaction (France)
- **3,4% + 0,30€** pour les paiements internationaux

### PayPal Express Checkout

**Avantages :**
- Paiement rapide (1 clic)
- Clients peuvent payer sans créer de compte Shopify
- Sécurisé

**Configuration :**

```liquid
<!-- Dans votre thème, le bouton PayPal apparaîtra automatiquement -->
<!-- Si vous utilisez un thème personnalisé, ajoutez : -->
{% if shop.enabled_payment_types contains 'paypal' %}
  <div class="paypal-button">
    <!-- Bouton PayPal généré automatiquement -->
  </div>
{% endif %}
```

---

## 🟢 4. Oney (3x sans frais)

### À propos d'Oney

- **Paiement en 3x sans frais** pour le client
- Disponible pour les achats de **100€ à 3000€**
- Vous recevez le montant total immédiatement
- Oney prend en charge les frais

### Configuration Oney

**Étape 1 : Créer un compte Oney**

1. Rendez-vous sur [oney.fr](https://www.oney.fr)
2. Créez un compte **marchand**
3. Complétez votre dossier :
   - Informations entreprise
   - Chiffre d'affaires
   - Documents justificatifs

**Étape 2 : Intégration Shopify**

**Option A : Via une App Shopify**

1. Dans votre admin Shopify, allez dans **Apps**
2. Recherchez **"Oney"** ou **"3x sans frais"**
3. Installez l'app officielle Oney
4. Connectez votre compte Oney
5. Configurez les montants minimum/maximum

**Option B : Intégration manuelle**

1. Dans **Paramètres** → **Paiements**
2. Cliquez sur **Ajouter un fournisseur de paiement**
3. Recherchez **Oney**
4. Entrez vos identifiants Oney (fournis par Oney)
5. Configurez :
   - Montant minimum : **100€**
   - Montant maximum : **3000€**
   - Affichage : **3x sans frais**

**Étape 3 : Code Liquid (si nécessaire)**

```liquid
<!-- Dans templates/product.liquid ou checkout.liquid -->
{% if product.price >= 10000 and product.price <= 300000 %}
  <div class="oney-badge">
    <img src="https://oney.fr/logo.png" alt="Paiement en 3x sans frais">
    <span>Paiement en 3x sans frais avec Oney</span>
  </div>
{% endif %}
```

**Frais Oney :**
- **2,5% à 4%** de commission (selon votre contrat)
- Pas de frais pour le client

---

## 🟡 5. Klarna (Paiement en plusieurs fois)

### À propos de Klarna

- **Paiement en 3 ou 4 fois**
- **Paiement différé** (30 jours)
- Disponible pour les achats de **10€ à 1000€**
- Très populaire en Europe

### Configuration Klarna

**Étape 1 : Créer un compte Klarna**

1. Rendez-vous sur [klarna.com/fr/business](https://www.klarna.com/fr/business)
2. Créez un compte marchand
3. Complétez votre dossier :
   - Informations entreprise
   - Documents justificatifs
   - Validation (24-48h)

**Étape 2 : Intégration Shopify**

**Option A : Via l'App Klarna**

1. Dans votre admin Shopify, allez dans **Apps**
2. Recherchez **"Klarna"**
3. Installez l'app officielle Klarna
4. Connectez votre compte Klarna
5. Configurez les options :
   - Paiement en 3x
   - Paiement en 4x
   - Paiement différé

**Option B : Via Shopify Payments**

Si vous utilisez Shopify Payments, Klarna peut être activé automatiquement :

1. Dans **Paramètres** → **Paiements**
2. Cliquez sur **Shopify Payments**
3. Allez dans **Gérer**
4. Activez **Klarna** dans les options
5. Configurez les montants minimum/maximum

**Étape 3 : Affichage dans le thème**

```liquid
<!-- Dans templates/product.liquid -->
{% if shop.enabled_payment_types contains 'klarna' %}
  <div class="klarna-widget">
    <script src="https://x.klarnacdn.net/kp/lib/v1/api.js" async></script>
    <div id="klarna-widget" data-amount="{{ product.price }}" data-locale="fr-FR"></div>
  </div>
{% endif %}
```

**Frais Klarna :**
- **2,9% + 0,30€** par transaction
- Pas de frais pour le client

---

## 🎨 6. Affichage sur le Site

### Badge de Confiance

Ajoutez ces badges sur votre page produit et checkout :

```liquid
<!-- Dans snippets/trust-badges.liquid -->
<div class="payment-methods">
  <h3>Modes de paiement acceptés</h3>
  <div class="payment-icons">
    {% if shop.enabled_payment_types contains 'visa' %}
      <img src="{{ 'visa.svg' | asset_url }}" alt="Visa">
    {% endif %}
    {% if shop.enabled_payment_types contains 'master' %}
      <img src="{{ 'mastercard.svg' | asset_url }}" alt="Mastercard">
    {% endif %}
    {% if shop.enabled_payment_types contains 'paypal' %}
      <img src="{{ 'paypal.svg' | asset_url }}" alt="PayPal">
    {% endif %}
    {% if shop.enabled_payment_types contains 'klarna' %}
      <img src="{{ 'klarna.svg' | asset_url }}" alt="Klarna">
    {% endif %}
  </div>
</div>
```

### CSS pour les badges

```css
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  border: 2px solid rgba(155, 191, 138, 0.2);
}

.payment-icons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
}

.payment-icons img {
  height: 40px;
  width: auto;
  opacity: 0.8;
  transition: opacity 0.3s;
}

.payment-icons img:hover {
  opacity: 1;
}
```

---

## 🔒 7. Sécurité et Conformité

### PCI DSS

- Shopify est **PCI DSS Level 1** certifié
- Les données de carte bancaire ne transitent jamais par vos serveurs
- Conformité RGPD automatique

### SSL/HTTPS

- Shopify fournit un **certificat SSL gratuit**
- Toutes les pages sont en HTTPS
- Aucune configuration nécessaire

---

## 📊 8. Gestion des Remboursements

### Via Shopify Admin

1. Allez dans **Commandes**
2. Sélectionnez une commande
3. Cliquez sur **Rembourser**
4. Choisissez le montant
5. Le remboursement est traité automatiquement

### Remboursements partiels

- Possible pour tous les moyens de paiement
- Traité automatiquement selon le moyen de paiement original

---

## 🧪 9. Mode Test

### Tester les Paiements

**Shopify Payments :**
- Utilisez les cartes de test :
  - **Visa** : `4242 4242 4242 4242`
  - **Mastercard** : `5555 5555 5555 4444`
  - **CVV** : n'importe quel 3 chiffres
  - **Date** : n'importe quelle date future

**PayPal Sandbox :**
1. Créez un compte PayPal Sandbox
2. Configurez-le dans les paramètres PayPal
3. Testez les transactions

**Klarna Test :**
- Utilisez le mode sandbox de Klarna
- Configurez-le dans l'app Klarna

---

## 📱 10. Apps Recommandées

### Apps Utiles

1. **Oney - 3x sans frais**
   - App officielle Oney
   - Configuration simple
   - Badges automatiques

2. **Klarna - Paiement en plusieurs fois**
   - App officielle Klarna
   - Widgets de calcul
   - Badges dynamiques

3. **ReConvert - Optimisation checkout**
   - Augmente les conversions
   - A/B testing
   - Upsells

---

## ✅ Checklist de Configuration

- [ ] Shopify Payments activé et vérifié
- [ ] PayPal Express Checkout configuré
- [ ] Compte Oney créé et intégré
- [ ] Compte Klarna créé et intégré
- [ ] Badges de paiement affichés sur le site
- [ ] Mode test effectué pour chaque méthode
- [ ] Conditions générales mises à jour
- [ ] Mentions légales complètes
- [ ] Politique de remboursement définie

---

## 🆘 Support

### Ressources

- **Shopify Help Center** : [help.shopify.com](https://help.shopify.com)
- **PayPal Merchant Support** : [paypal.com/fr/support](https://www.paypal.com/fr/support)
- **Oney Support** : [oney.fr/contact](https://www.oney.fr/contact)
- **Klarna Support** : [klarna.com/fr/business/support](https://www.klarna.com/fr/business/support)

### Contact Shopify

- **Chat en direct** : Disponible dans l'admin Shopify
- **Email** : support@shopify.com
- **Téléphone** : 0800 808 546 (France)

---

## 💡 Conseils

1. **Commencez par Shopify Payments** : C'est le plus simple et le plus intégré
2. **Ajoutez PayPal** : Beaucoup de clients préfèrent PayPal
3. **Proposez Oney/Klarna** : Augmente les conversions pour les gros achats
4. **Affichez les badges** : Rassurez vos clients sur la sécurité
5. **Testez tout** : Vérifiez chaque méthode avant le lancement

---

## 📝 Notes Importantes

- Les frais de transaction varient selon votre plan Shopify
- Certaines méthodes peuvent nécessiter une validation manuelle
- Les délais de versement varient (généralement 2-7 jours)
- Vérifiez les conditions spécifiques à votre région

---

**Dernière mise à jour** : Décembre 2024

