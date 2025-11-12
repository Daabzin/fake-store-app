import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FakeStoreService, Product } from '../../services/fake-store.service';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss']
})
export class DetailsPage {
  product?: Product;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private api: FakeStoreService) {}

  ngOnInit() {
    this.loadProduct(); // Carregar o produto com base no ID
  }

  // Função para carregar os detalhes do produto
  loadProduct() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.error = 'Produto inválido.'; // Mensagem de erro se o ID for inválido
      this.loading = false;
      return;
    }

    this.loading = true;
    this.error = ''; // Limpar qualquer erro anterior

    // Chamada para o serviço que retorna o produto pelo ID
    this.api.getProductById(id).subscribe({
      next: (p) => { 
        this.product = p; 
        this.loading = false; 
      },
      error: () => { 
        this.error = 'Falha ao carregar o produto.'; 
        this.loading = false; 
      }
    });
  }

  // Função retry que tenta carregar o produto novamente
  retry() {
    this.loadProduct();
  }
}
