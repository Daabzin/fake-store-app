import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input('appHighlight') hoverShadow: string = '0 10px 24px rgba(0,0,0,0.25)';
  @Input() lift: string = 'translateY(-4px)';

  constructor(private el: ElementRef, private r: Renderer2) {}

  @HostListener('mouseenter') onEnter() {
    this.r.setStyle(this.el.nativeElement, 'transition', 'transform .2s, box-shadow .2s');
    this.r.setStyle(this.el.nativeElement, 'transform', this.lift);
    this.r.setStyle(this.el.nativeElement, 'boxShadow', this.hoverShadow);
    this.r.setStyle(this.el.nativeElement, 'cursor', 'pointer');
  }

  @HostListener('mouseleave') onLeave() {
    this.r.removeStyle(this.el.nativeElement, 'transform');
    this.r.removeStyle(this.el.nativeElement, 'boxShadow');
  }
}
