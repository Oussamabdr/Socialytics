-- Sociallytics BI Data Warehouse (MySQL 8+)
-- Run this script in a MySQL client.
DROP DATABASE IF EXISTS SOCIALLYTICS_BI;
CREATE DATABASE SOCIALLYTICS_BI;
USE SOCIALLYTICS_BI;
-- DIM_REGION
CREATE TABLE DIM_REGION (
    IdRegion INT PRIMARY KEY,
    Pays VARCHAR(50) NOT NULL,
    Ville VARCHAR(50) NOT NULL
);
-- DIM_MEMBRE
CREATE TABLE DIM_MEMBRE (
    IdMembre INT PRIMARY KEY,
    Profil VARCHAR(50) NOT NULL,
    IdRegion INT NOT NULL,
    CONSTRAINT fk_membre_region FOREIGN KEY (IdRegion) REFERENCES DIM_REGION(IdRegion)
);
-- DIM_ANNONCEUR
CREATE TABLE DIM_ANNONCEUR (
    IdAnnonceur INT PRIMARY KEY,
    NomAnnonceur VARCHAR(100) NOT NULL
);
-- DIM_PRODUIT
CREATE TABLE DIM_PRODUIT (
    IdProduit INT PRIMARY KEY,
    NomProduit VARCHAR(100) NOT NULL,
    Categorie VARCHAR(50) NOT NULL
);
-- DIM_PUBLICITE
CREATE TABLE DIM_PUBLICITE (
    IdPub INT PRIMARY KEY,
    NomPub VARCHAR(100) NOT NULL,
    TypePub VARCHAR(50) NOT NULL,
    IdAnnonceur INT NOT NULL,
    IdProduit INT NOT NULL,
    CONSTRAINT fk_pub_annonceur FOREIGN KEY (IdAnnonceur) REFERENCES DIM_ANNONCEUR(IdAnnonceur),
    CONSTRAINT fk_pub_produit FOREIGN KEY (IdProduit) REFERENCES DIM_PRODUIT(IdProduit)
);
-- DIM_CREATEUR
CREATE TABLE DIM_CREATEUR (
    IdCreateur INT PRIMARY KEY,
    NomCreateur VARCHAR(100) NOT NULL
);
-- DIM_CATEGORIE_CONTENU
CREATE TABLE DIM_CATEGORIE_CONTENU (
    IdCategorieContenu INT PRIMARY KEY,
    NomCategorie VARCHAR(50) NOT NULL
);
-- DIM_CONTENU
CREATE TABLE DIM_CONTENU (
    IdContenu INT PRIMARY KEY,
    IdCreateur INT NOT NULL,
    IdCategorieContenu INT NOT NULL,
    CONSTRAINT fk_contenu_createur FOREIGN KEY (IdCreateur) REFERENCES DIM_CREATEUR(IdCreateur),
    CONSTRAINT fk_contenu_categorie FOREIGN KEY (IdCategorieContenu) REFERENCES DIM_CATEGORIE_CONTENU(IdCategorieContenu)
);
-- DIM_ACTION
CREATE TABLE DIM_ACTION (
    IdAction INT PRIMARY KEY,
    TypeAction VARCHAR(20) NOT NULL
);
-- DIM_TEMPS
CREATE TABLE DIM_TEMPS (
    IdTemps INT PRIMARY KEY,
    Date DATE NOT NULL,
    Jour INT NOT NULL,
    Mois INT NOT NULL,
    Annee INT NOT NULL
);
-- FACT_INTERACTION
CREATE TABLE FACT_INTERACTION (
    IdMembre INT NOT NULL,
    IdPub INT NOT NULL,
    IdContenu INT NOT NULL,
    IdAction INT NOT NULL,
    IdTemps INT NOT NULL,
    TempsVisionnage INT NOT NULL,
    Revenu DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_fact_membre FOREIGN KEY (IdMembre) REFERENCES DIM_MEMBRE(IdMembre),
    CONSTRAINT fk_fact_pub FOREIGN KEY (IdPub) REFERENCES DIM_PUBLICITE(IdPub),
    CONSTRAINT fk_fact_contenu FOREIGN KEY (IdContenu) REFERENCES DIM_CONTENU(IdContenu),
    CONSTRAINT fk_fact_action FOREIGN KEY (IdAction) REFERENCES DIM_ACTION(IdAction),
    CONSTRAINT fk_fact_temps FOREIGN KEY (IdTemps) REFERENCES DIM_TEMPS(IdTemps)
);
-- Indexes for analytics filtering/grouping
CREATE INDEX idx_fact_pub ON FACT_INTERACTION(IdPub);
CREATE INDEX idx_fact_membre ON FACT_INTERACTION(IdMembre);
CREATE INDEX idx_fact_temps ON FACT_INTERACTION(IdTemps);
CREATE INDEX idx_fact_action ON FACT_INTERACTION(IdAction);
CREATE INDEX idx_fact_contenu ON FACT_INTERACTION(IdContenu);
-- DIM_REGION
INSERT INTO DIM_REGION
VALUES (1, 'Algerie', 'Alger'),
    (2, 'Algerie', 'Oran'),
    (3, 'Algerie', 'Constantine'),
    (4, 'France', 'Paris'),
    (5, 'USA', 'New York'),
    (6, 'UK', 'London'),
    (7, 'Canada', 'Montreal'),
    (8, 'Germany', 'Berlin');
-- DIM_MEMBRE
INSERT INTO DIM_MEMBRE
VALUES (1, 'Gamer', 1),
    (2, 'Streamer', 2),
    (3, 'Viewer', 3),
    (4, 'Gamer', 4),
    (5, 'Influencer', 5),
    (6, 'Viewer', 6),
    (7, 'Gamer', 7),
    (8, 'Streamer', 8),
    (9, 'Influencer', 6),
    (10, 'Viewer', 4),
    (11, 'Gamer', 5),
    (12, 'Streamer', 7);
-- DIM_ANNONCEUR
INSERT INTO DIM_ANNONCEUR
VALUES (1, 'Nike'),
    (2, 'Coca-Cola'),
    (3, 'Samsung'),
    (4, 'Adidas'),
    (5, 'Intel'),
    (6, 'Red Bull'),
    (7, 'Sony');
-- DIM_PRODUIT
INSERT INTO DIM_PRODUIT
VALUES (1, 'Chaussures', 'Sport'),
    (2, 'Boisson', 'Food'),
    (3, 'Smartphone', 'Tech'),
    (4, 'Vetements', 'Sport'),
    (5, 'Casque', 'Tech'),
    (6, 'Energy Drink', 'Food'),
    (7, 'Console', 'Tech'),
    (8, 'Maillot', 'Sport');
-- DIM_PUBLICITE
INSERT INTO DIM_PUBLICITE
VALUES (1, 'Pub Nike 1', 'Video', 1, 1),
    (2, 'Pub Coke 1', 'Banner', 2, 2),
    (3, 'Pub Samsung 1', 'Video', 3, 3),
    (4, 'Pub Adidas 1', 'Popup', 4, 4),
    (5, 'Pub Intel 1', 'Video', 5, 5),
    (6, 'Pub RedBull 1', 'Video', 6, 6),
    (7, 'Pub Sony 1', 'Banner', 7, 7),
    (8, 'Pub Nike 2', 'Popup', 1, 1),
    (9, 'Pub Coke 2', 'Video', 2, 2),
    (10, 'Pub Adidas 2', 'Banner', 4, 8);
-- DIM_CREATEUR
INSERT INTO DIM_CREATEUR
VALUES (1, 'CreatorA'),
    (2, 'CreatorB'),
    (3, 'CreatorC'),
    (4, 'CreatorD'),
    (5, 'CreatorE'),
    (6, 'CreatorF'),
    (7, 'CreatorG');
-- DIM_CATEGORIE_CONTENU
INSERT INTO DIM_CATEGORIE_CONTENU
VALUES (1, 'Gaming'),
    (2, 'Live'),
    (3, 'Challenge'),
    (4, 'Esports'),
    (5, 'Podcast');
-- DIM_CONTENU
INSERT INTO DIM_CONTENU
VALUES (1, 1, 1),
    (2, 2, 2),
    (3, 3, 3),
    (4, 4, 4),
    (5, 5, 5),
    (6, 6, 1),
    (7, 7, 2);
-- DIM_ACTION
INSERT INTO DIM_ACTION
VALUES (1, 'Click'),
    (2, 'Skip'),
    (3, 'React');
-- DIM_TEMPS
INSERT INTO DIM_TEMPS
VALUES (1, '2026-01-01', 1, 1, 2026),
    (2, '2026-01-02', 2, 1, 2026),
    (3, '2026-02-10', 10, 2, 2026),
    (4, '2026-03-15', 15, 3, 2026),
    (5, '2026-04-20', 20, 4, 2026),
    (6, '2026-05-05', 5, 5, 2026),
    (7, '2026-06-12', 12, 6, 2026),
    (8, '2026-07-08', 8, 7, 2026),
    (9, '2026-08-21', 21, 8, 2026),
    (10, '2026-09-14', 14, 9, 2026);
-- FACT_INTERACTION
INSERT INTO FACT_INTERACTION
VALUES (1, 1, 1, 1, 1, 120, 5.00),
    (2, 2, 2, 2, 2, 60, 2.00),
    (3, 3, 3, 3, 3, 90, 3.50),
    (4, 1, 2, 1, 4, 150, 6.00),
    (5, 4, 3, 2, 5, 45, 1.50),
    (1, 2, 1, 3, 2, 80, 2.80),
    (2, 3, 2, 1, 3, 200, 7.00),
    (3, 4, 3, 2, 4, 30, 1.00),
    (4, 1, 1, 1, 5, 170, 6.50),
    (5, 2, 2, 3, 1, 95, 3.20),
    (6, 5, 4, 1, 6, 210, 8.20),
    (7, 6, 4, 2, 6, 40, 1.10),
    (8, 7, 5, 1, 7, 155, 6.90),
    (9, 8, 6, 3, 8, 70, 2.40),
    (10, 9, 7, 1, 9, 190, 7.80),
    (11, 10, 3, 2, 10, 55, 1.70),
    (12, 5, 4, 1, 7, 130, 4.90),
    (6, 6, 5, 3, 8, 95, 3.30),
    (7, 7, 6, 1, 9, 220, 9.10),
    (8, 8, 7, 2, 10, 60, 2.10),
    (9, 1, 1, 1, 6, 180, 6.80),
    (10, 2, 2, 2, 7, 45, 1.30),
    (11, 3, 3, 3, 8, 100, 3.90),
    (12, 4, 4, 1, 9, 210, 8.40),
    (1, 8, 6, 2, 7, 65, 2.00),
    (2, 9, 7, 1, 8, 205, 7.60),
    (3, 10, 5, 3, 9, 85, 2.70),
    (4, 5, 4, 1, 10, 240, 9.60),
    (5, 6, 4, 2, 6, 35, 1.00),
    (6, 7, 5, 1, 7, 175, 6.40),
    (7, 8, 6, 3, 8, 90, 2.90),
    (8, 9, 7, 1, 9, 200, 7.20),
    (9, 10, 3, 2, 10, 50, 1.60),
    (10, 1, 1, 1, 7, 195, 7.10),
    (11, 2, 2, 2, 8, 70, 2.30),
    (12, 3, 3, 3, 9, 110, 4.20),
    (1, 4, 4, 1, 10, 230, 8.90),
    (2, 5, 5, 2, 6, 55, 1.80),
    (3, 6, 6, 1, 7, 160, 6.10),
    (4, 7, 7, 3, 8, 75, 2.50),
    (5, 8, 1, 1, 9, 185, 6.70),
    (6, 9, 2, 2, 10, 40, 1.20),
    (7, 10, 3, 1, 6, 210, 8.00),
    (8, 1, 4, 3, 7, 95, 3.00),
    (9, 2, 5, 1, 8, 170, 6.30),
    (10, 3, 6, 2, 9, 60, 1.90),
    (11, 4, 7, 1, 10, 225, 8.50),
    (12, 5, 4, 3, 6, 80, 2.60);