import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ejercicio1';
  contador = 0;
  items: string[] = [];

  incrementar() {
    this.contador++;
  }

  agregarElemento() {
  const nuevoElemento = "Elemento " + (this.items.length + 1);
  this.items.push(nuevoElemento);

  const lista = document.getElementById('lista');
  if (lista) {
    const li = document.createElement('li');
    li.textContent = nuevoElemento;
    lista.appendChild(li);
  }
}

limpiarLista() {
  this.items = [];

  const lista = document.getElementById('lista');
  if (lista) {
    lista.innerHTML = "";
  }
}

}
