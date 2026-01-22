import React from 'react';
import logo from './logo.svg';
import './App.css';

/*function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/

// 1. Définir l'interface Véhicule
interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void; // Méthode qui renvoie void
}

// 2. Implémenter la classe Voiture
class Voiture implements Véhicule {
  make: string;
  model: string;
  year: number;

  // Constructeur
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implémentation de la méthode start
  start(): void {
    console.log("Car engine started");
    // Pour l'interface, ce serait "Engine started", mais ici on spécifie "Car"
  }
}

// 3. Créer une instance de la classe Car
const maVoiture = new Voiture("Toyota", "Camry", 2023);

// 4. Appeler la méthode start
maVoiture.start(); // Affiche "Car engine started" dans la console du navigateur

// Pour une application React, on pourrait l'intégrer dans un composant
// par exemple dans App.tsx
function App() {
  // Le code ci-dessus (création d'instance et appel) peut être exécuté ici
  // ou dans un useEffect si vous voulez qu'il se lance au montage du composant.

  return (
    <div>
      <h1>Ma Voiture</h1>
      <p>Marque: {maVoiture.make}</p>
      <p>Modèle: {maVoiture.model}</p>
      <p>Année: {maVoiture.year}</p>
      {/* Appel de la méthode : on peut le faire au clic */}
      <button onClick={() => maVoiture.start()}>Démarrer</button>
    </div>
  );
}

export default App;
