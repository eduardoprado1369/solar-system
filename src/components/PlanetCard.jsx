import React from 'react';

function PlanetCard(propriedades) {
  const { planetName, planetImage } = propriedades;
  return (
    <div data-testid="planet-card">
      <p data-testid="planet-name">{`${planetName}`}</p>
      <img src={ `${planetImage}` } alt={ `Planeta ${planetName}` } />
    </div>
  );
}

export default PlanetCard;
