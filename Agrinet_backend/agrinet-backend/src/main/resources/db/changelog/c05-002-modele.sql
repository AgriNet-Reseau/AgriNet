--liquibase formatted sql
--changeset cellule-05:c05-002-modele

-- Contenus (une seule table pour Article, FicheFiliere et OffreFormation)
CREATE TABLE filiere (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom varchar(80) NOT NULL UNIQUE, categorie varchar(40) NOT NULL,
  description text, regions_pratique text[] NOT NULL DEFAULT '{}',
  statut varchar(20) NOT NULL DEFAULT 'BROUILLON');
CREATE TABLE contenu_editorial (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filiere_id uuid NOT NULL REFERENCES filiere(id), auteur_id uuid NOT NULL,
  type varchar(20) NOT NULL CHECK (type IN ('ARTICLE','FICHE_FILIERE','OFFRE_FORMATION')),
  titre varchar(160) NOT NULL, mots_cles text[] NOT NULL DEFAULT '{}',
  statut varchar(20) NOT NULL DEFAULT 'BROUILLON'
    CHECK (statut IN ('BROUILLON','SOUMIS','PUBLIE','A_REVOIR','REJETE')),
  date_creation timestamptz NOT NULL DEFAULT now(), date_publication timestamptz,
  -- Article
  corps text, references_croisees uuid[],
  -- FicheFiliere
  processus text, roadmap text, opportunites text,
  -- OffreFormation
  organisme varchar(160), duree_jours int CHECK (duree_jours > 0),
  modalite varchar(40), prerequis text, canal_contact varchar(160));
CREATE TABLE version_contenu (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contenu_id uuid NOT NULL REFERENCES contenu_editorial(id) ON DELETE CASCADE,
  numero int NOT NULL, contenu text NOT NULL,
  date_version timestamptz NOT NULL DEFAULT now(), UNIQUE (contenu_id, numero));
CREATE TABLE decision_editoriale (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contenu_id uuid NOT NULL REFERENCES contenu_editorial(id) ON DELETE CASCADE,
  editeur_id uuid NOT NULL, decision varchar(20) NOT NULL, motif text,
  annotations text, date_decision timestamptz NOT NULL DEFAULT now());

-- Forum
CREATE TABLE question (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filiere_id uuid NOT NULL REFERENCES filiere(id), auteur_id uuid NOT NULL,
  titre varchar(160) NOT NULL, corps text NOT NULL,
  statut varchar(20) NOT NULL DEFAULT 'OUVERTE',
  date_creation timestamptz NOT NULL DEFAULT now());
CREATE TABLE reponse (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES question(id) ON DELETE CASCADE,
  auteur_id uuid NOT NULL, corps text NOT NULL, score int NOT NULL DEFAULT 0,
  acceptee boolean NOT NULL DEFAULT false, par_expert boolean NOT NULL DEFAULT false);
CREATE UNIQUE INDEX uk_reponse_acceptee ON reponse(question_id) WHERE acceptee;
CREATE TABLE vote (reponse_id uuid NOT NULL REFERENCES reponse(id) ON DELETE CASCADE,
  votant_id uuid NOT NULL, valeur smallint NOT NULL CHECK (valeur IN (-1,1)),
  date_vote timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (reponse_id, votant_id));
CREATE TABLE piece_jointe (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contenu_id uuid REFERENCES contenu_editorial(id) ON DELETE CASCADE,
  question_id uuid REFERENCES question(id) ON DELETE CASCADE,
  reponse_id uuid REFERENCES reponse(id) ON DELETE CASCADE,
  nom varchar(200) NOT NULL, type_mime varchar(100) NOT NULL,
  taille_octets bigint NOT NULL CHECK (taille_octets >= 0), cle_stockage varchar(300) NOT NULL,
  CHECK (num_nonnulls(contenu_id, question_id, reponse_id) = 1));

-- Confiance
CREATE TABLE evaluation (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL, commande_id uuid NOT NULL,
  auteur_id uuid NOT NULL, cible_id uuid NOT NULL,
  note smallint NOT NULL CHECK (note BETWEEN 1 AND 5), commentaire text,
  date_evaluation timestamptz NOT NULL DEFAULT now(), UNIQUE (commande_id, auteur_id));
CREATE TABLE score_reputation (utilisateur_id uuid PRIMARY KEY,
  alpha double precision NOT NULL DEFAULT 2, beta double precision NOT NULL DEFAULT 2,
  nb_evaluations int NOT NULL DEFAULT 0);

-- Notification : attributs type et canal du diagramme
ALTER TABLE notification ADD COLUMN type varchar(40) NOT NULL DEFAULT 'INFORMATION';
ALTER TABLE notification ADD COLUMN canal varchar(20) NOT NULL DEFAULT 'IN_APP';
