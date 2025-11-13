import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appClickCounter]',
  standalone: true
})
export class ClickCounterDirective {
  private clickCount = 0;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('click') onClick() {
    this.clickCount++;
    const currentText = this.el.nativeElement.innerText;
    const baseText = currentText.split('(')[0].trim();
    this.renderer.setProperty(
      this.el.nativeElement,
      'innerText',
      `${baseText} (${this.clickCount} clics)`
    );
  }
}

