import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FakeStoreService, Product } from '../services/fake-store.service';
import { TruncatePipe } from '../pipes/truncate.pipe'; 
import { HighlightDirective } from '../directives/highlight.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, TruncatePipe, HighlightDirective],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private api: FakeStoreService, private router: Router) {}

  ngOnInit() {
    this.loadProducts(); // Carregar produtos na inicialização
  }

  // Função para carregar produtos (extraída do ngOnInit para reutilização)
  loadProducts() {
    this.loading = true;
    this.error = ''; // Limpar qualquer erro anterior
    this.api.getProducts().subscribe({
      next: (data) => { 
        this.products = data; 
        this.loading = false; 
      },
      error: () => { 
        this.error = 'Falha ao carregar produtos.'; 
        this.loading = false; 
      }
    });
  }

  // Função retry que tenta carregar os produtos novamente
  retry() {
    this.loadProducts();
  }

  // Função para abrir a página de detalhes do produto
  openDetails(id: number) {
    this.router.navigate(['/details', id]);
  }
}
