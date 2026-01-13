"use client";

import { useState } from "react";

export default function Home() {
  return (
    <main>
      <h1>Meu Portfólio</h1>
      <p>Bem-vindo ao meu espaço de desenvolvedor!</p>

      <hr />

      <h2>Contador</h2>
      <Contador />
    </main>
  );
}

function Contador() {
  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador(contador + 1);
  }

  function diminuir() {
    if (contador > 0) setContador(contador - 1);
  }

  return (
    <div>
      <div>{contador}</div>
      <button onClick={diminuir}>Diminuir</button>
      <button onClick={aumentar}>Aumentar</button>
    </div>
  );
}