function criarFavorito(nome) {
  let favorito = false;

  function favoritado() {
    favorito = !favorito;

    if (favorito) {
      console.log(`${nome} foi favoritado`);
    } else {
      console.log(`${nome} foi removido dos favoritos`);
    }
  }

  return favoritado;
}

const clicarCarros = criarFavorito("EsportCars");
const clicarKombi = criarFavorito("Kombi");

clicarCarros(); // EsportCars foi favoritado
clicarCarros(); // EsportCars foi removido dos favoritos
clicarKombi(); // Kombi foi favoritado
clicarCarros(); // EsportCars foi favoritado
