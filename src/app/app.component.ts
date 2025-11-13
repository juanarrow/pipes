import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReversePipe } from './pipes/reverse.pipe';
import { CapitalizePipe } from './pipes/capitalize.pipe';
import { RepeatPipe } from './pipes/repeat.pipe';
import { SortArrayPipe } from './pipes/sort-array.pipe';
import { MultiplyPipe } from './pipes/multiply.pipe';
import { YesNoPipe } from './pipes/yes-no.pipe';
import { HighlightDirective } from './directives/highlight.directive';
import { ClickCounterDirective } from './directives/click-counter.directive';
import { CopyOnClickDirective } from './directives/copy-on-click.directive';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule,
    ReversePipe,
    CapitalizePipe,
    RepeatPipe,
    SortArrayPipe,
    MultiplyPipe,
    YesNoPipe,
    HighlightDirective,
    ClickCounterDirective,
    CopyOnClickDirective
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  textoEjemplo = 'hola mundo angular';
  textoRepetir = '⭐';
  repeticiones = 5;
  textoCopiar = 'Este texto se copiará al portapapeles';
  
  numerosTexto = '5,2,8,1,9,3';
  precio = 19.99;
  multiplicador = 1.21;
  estaActivo = true;
  estaDesactivado = false;

  get numeros(): number[] {
    return this.numerosTexto.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
  }
}
