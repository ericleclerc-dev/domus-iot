'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  CpuChipIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

export default function GuidePage() {
  return (
      <main className="bg-background text-text-main selection:bg-text-muted/30 min-h-screen pb-24 font-sans">
        <header className="border-surface/50 bg-background/80 sticky top-0 z-50 border-b px-6 py-4 backdrop-blur-xl md:px-12">
          <div className="mx-auto flex max-w-4xl items-center justify-between">
            <Link
                href="/"
                className="text-text-muted hover:text-text-main flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" /> Retour à l&apos;accueil
            </Link>
            <span className="text-text-muted text-xs font-bold tracking-widest uppercase">
            Documentation Domus
          </span>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-6 pt-12 md:pt-16">
          <div className="mb-16">
            <h1 className="mb-4 text-4xl font-light tracking-tight md:text-5xl">
              DOMUS - Manuel Technique et Guide d&apos;Utilisation
            </h1>
            <p className="text-text-muted text-lg leading-relaxed">
              Bienvenue dans le guide technique du système domotique Domus. Ce document
              détaille la procédure de mise en route du boîtier matériel
              (ESP32) et la signification de ses différents états.
            </p>
          </div>

          <div className="space-y-16">
            {/* Section 1 */}
            <section id="prerequis">
              <div className="border-surface/50 mb-8 flex items-center gap-3 border-b pb-4">
                <div className="rounded-xl bg-blue-500/10 p-2">
                  <ShieldCheckIcon className="h-6 w-6 text-blue-500" />
                </div>
                <h2 className="text-2xl font-medium">
                  1. Prérequis matériels et avertissements
                </h2>
              </div>

              <div className="border-surface/50 bg-surface/50 rounded-3xl border p-8 shadow-sm md:p-10 space-y-6">
                <div>
                  <strong className="mb-2 block text-lg">Alimentation :</strong>
                  <span className="text-text-muted">
                  L&apos;appareil est conçu pour être alimenté via son port USB-C (5V).
                  Le code intègre une bride logicielle de sécurité à 400mA pour
                  protéger le port USB de votre ordinateur ou votre chargeur.
                </span>
                </div>
                <div>
                  <strong className="mb-2 block text-lg">Réseau Wi-Fi :</strong>
                  <span className="text-text-muted">
                  Le microcontrôleur ESP32 ne supporte que la bande 2.4 GHz.
                  Assurez-vous que votre routeur ou votre partage de connexion mobile
                  diffuse sur cette fréquence (Option &quot;Maximiser la
                  compatibilité&quot; sur iPhone, par exemple). Il est recommandé
                  d&apos;utiliser un partage de connexion même si une box wifi peut
                  fonctionner selon sa configuration.
                </span>
                </div>
                <div>
                  <strong className="mb-2 block text-lg">Réseaux d&apos;entreprise :</strong>
                  <span className="text-text-muted">
                  L&apos;appareil ne prend pas en charge les réseaux
                  nécessitant un portail d&apos;authentification complexe, comme des
                  réseaux universitaires par exemple. Privilégiez un partage de
                  connexion classique ou une box domestique.
                </span>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section id="tutoriel">
              <div className="border-surface/50 mb-8 flex items-center gap-3 border-b pb-4">
                <div className="rounded-xl bg-emerald-500/10 p-2">
                  <CpuChipIcon className="h-6 w-6 text-emerald-500" />
                </div>
                <h2 className="text-2xl font-medium">
                  2. Tutoriel pas-à-pas : Appairage de l&apos;appareil
                </h2>
              </div>

              <p className="text-text-muted mb-6 leading-relaxed">
                L&apos;appareil fonctionne de manière autonome (Plug & Play) et ne nécessite
                aucune modification de code pour changer de réseau Wi-Fi. Voici
                comment lier le boîtier physique à votre compte web.
              </p>

              <div className="border-surface/50 bg-surface/50 rounded-3xl border p-8 shadow-sm md:p-10 space-y-8">
                <div>
                  <h3 className="text-text-main mb-3 text-xl font-medium border-b border-surface/50 pb-2">
                    Étape 1 : Récupérer le Hardware Token
                  </h3>
                  <ul className="text-text-muted ml-5 list-disc space-y-2">
                    <li>Rendez-vous sur l&apos;application Web Domus (https://domus.eric-leclerc.dev).</li>
                    <li>Connectez-vous à votre compte utilisateur ou inscrivez-vous.</li>
                    <li>Dans la section profil, repérez et copiez le Jeton Matériel (Hardware Token) affiché à l&apos;écran (il commence généralement par foyer_...). C&apos;est la clé de sécurité unique de votre domicile.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-text-main mb-3 text-xl font-medium border-b border-surface/50 pb-2">
                    Étape 2 : Alimenter l&apos;appareil
                  </h3>
                  <ul className="text-text-muted ml-5 list-disc space-y-2">
                    <li>Branchez l&apos;ESP32 à une source d&apos;alimentation USB.</li>
                    <li>Le bandeau LED va s&apos;initialiser. S&apos;il ne trouve aucun réseau connu en mémoire, il va se mettre à respirer lentement en BLEU. Cela signifie qu&apos;il est prêt à être configuré.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-text-main mb-3 text-xl font-medium border-b border-surface/50 pb-2">
                    Étape 3 : Connexion au Portail Captif
                  </h3>
                  <ul className="text-text-muted ml-5 list-disc space-y-2">
                    <li>Prenez votre smartphone (ou votre ordinateur) et ouvrez les paramètres Wi-Fi.</li>
                    <li>Connectez-vous au nouveau réseau Wi-Fi créé par le boîtier, nommé : Foyer_Connecte</li>
                    <li>Mot de passe du réseau : Admin1234</li>
                    <li>Une page de configuration devrait s&apos;ouvrir automatiquement sur votre écran (Portail Captif). Si la page ne s&apos;ouvre pas, ouvrez votre navigateur et tapez l&apos;adresse : http://192.168.4.1.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-text-main mb-3 text-xl font-medium border-b border-surface/50 pb-2">
                    Étape 4 : Configuration du réseau
                  </h3>
                  <p className="text-text-muted mb-3">Sur la page Web de configuration de l&apos;appareil :</p>
                  <ul className="text-text-muted ml-5 list-disc space-y-2">
                    <li><strong>Nom du réseau (SSID) :</strong> Entrez le nom exact de votre box Wi-Fi ou de votre partage de connexion (Attention aux majuscules et aux espaces).</li>
                    <li><strong>Mot de passe :</strong> Entrez la clé de sécurité de votre Wi-Fi.</li>
                    <li><strong>Hardware Token :</strong> Collez le jeton récupéré à l&apos;Étape 1.</li>
                    <li>Cliquez sur le bouton de validation. Le boîtier va redémarrer et se connecter à votre wifi. En cas de partage de connexion, activer le partage quand l&apos;esp32 cherche le wifi (bande led de couleur orange). Une fois connecté, la bande devrait émettre une courte lumière verte.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="diagnostic">
              <div className="border-surface/50 mb-8 flex items-center gap-3 border-b pb-4">
                <h2 className="text-2xl font-medium">
                  3. Guide de diagnostic : Codes Lumineux
                </h2>
              </div>

              <p className="text-text-muted mb-6 leading-relaxed">
                L&apos;appareil est conçu pour communiquer son état réseau via le ruban LED. Voici la
                signification des couleurs lors de la phase de démarrage :
              </p>

              <div className="border-surface/50 bg-surface/10 rounded-2xl border p-6">
                <ul className="text-text-muted ml-5 list-disc space-y-3">
                  <li><strong>Bleu (Respiration) :</strong> Mode Configuration (Portail Captif actif). Connectez-vous au réseau Foyer_Connecte.</li>
                  <li><strong>Orange (Clignotement) :</strong> Tentative de connexion au Wi-Fi en cours. Patientez.</li>
                  <li><strong>Vert (Fixe, 2 secondes) :</strong> SUCCÈS. Connecté au Wi-Fi et prêt à l&apos;emploi.</li>
                  <li><strong>Rouge (Fixe, 3 secondes) :</strong> ERREUR WI-FI. Réseau introuvable ou mauvais mot de passe.</li>
                  <li><strong>Violet (3 flashs rapides) :</strong> ERREUR PARE-FEU. Connecté au Wi-Fi, mais accès Internet bloqué</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section id="redemarrage">
              <div className="border-surface/50 mb-8 flex items-center gap-3 border-b pb-4">
                <h2 className="text-2xl font-medium">
                  4. Redémarrage de l&apos;appareil
                </h2>
              </div>
              <p className="text-text-muted leading-relaxed">
                Pour redémarrer l&apos;appareil, appuyez sur le bouton EN.
              </p>
            </section>

            {/* Section 5 */}
            <section id="avertissement">
              <div className="mb-8 flex items-center gap-3 border-b border-red-500/20 pb-4">
                <div className="rounded-xl bg-red-500/10 p-2">
                  <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />
                </div>
                <h2 className="text-2xl font-medium">5. Avertissement</h2>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-red-500/10 bg-red-500/5 p-6 space-y-4">
                  <p className="text-text-muted text-sm leading-relaxed">
                    L&apos;ESP32 est programmé pour communiquer en HTTPS (IPv4) avec l&apos;API Laravel. Lors
                    des phases de test matériel, il a été identifié que certains
                    smartphones utilisés en &quot;Partage de connexion&quot; (notamment
                    les Samsung Galaxy ou selon les restrictions de certains opérateurs
                    mobiles) bloquent activement et physiquement les requêtes HTTP/HTTPS
                    sortantes des microcontrôleurs via leur pare-feu interne.
                  </p>

                  <div>
                    <strong className="text-text-main mb-1 block">Symptôme :</strong>
                    <p className="text-text-muted text-sm leading-relaxed">
                      Si le bandeau LED flashe en VIOLET lors de son utilisation, cela signifie
                      que votre smartphone bloque délibérément la connexion Internet de
                      l&apos;appareil (Erreur Connection Refused code -1).
                    </p>
                  </div>

                  <div>
                    <strong className="text-text-main mb-1 block">Solution :</strong>
                    <p className="text-text-muted text-sm leading-relaxed">
                      Ce comportement est externe au code du projet. Pour réaliser les tests
                      matériels dans de bonnes conditions, merci de privilégier un autre
                      smartphone non restreint en partage de connexion (en forçant le
                      protocole APN sur IPv4/IPv6 si possible).
                    </p>
                  </div>
                </div>

                <p className="text-text-muted pt-4 text-sm leading-relaxed text-center">
                  En cas de difficultés à faire fonctionner l&apos;appareil, veuillez contacter le
                  webmaster de domus à l&apos;adresse suivante : leclerceric05@gmail.com.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
  );
}