function Header() {
  return (
    <header class="flex items-center mx-auto  justify-between p-4 bg-neutral-900 border-b-2 border-neutral-800">
        <a href="/" class="">
            <h2 class="text-orange-500 hover:text-orange-400">WarCage</h2>   
        </a>

        <nav class="text-neutral-300 hover:text-white">
            <a href="/" class=""> Rutinas</a>
        </nav>
        <h3 class="text-neutral-400">Tu espacio de entrenamiento diario.</h3>
    </header>
  );
}

export default Header;
