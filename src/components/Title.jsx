import React from 'react';

function Title(propriedades) {
  const { headline } = propriedades;
  return (
    <h2>{`${headline}`}</h2>
  );
}

export default Title;
