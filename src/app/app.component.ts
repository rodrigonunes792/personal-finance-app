import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TransactionFormComponent } from './components/transaction-form/transaction-form.component';
import { TransactionListComponent } from './components/transaction-list/transaction-list.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        DashboardComponent,
        TransactionFormComponent,
        TransactionListComponent
    ],
    template: `
    <div class="app-container">
      <header>
        <h1>Personal Finance</h1>
      </header>
      
      <main class="main-layout">
        <section class="left-column">
          <app-dashboard></app-dashboard>
          <app-transaction-form></app-transaction-form>
        </section>
        
        <section class="right-column">
          <app-transaction-list></app-transaction-list>
        </section>
      </main>
    </div>
  `,
    styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #f3f4f6;
      font-family: 'Segoe UI', system-ui, sans-serif;
    }
    
    .app-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    header {
      margin-bottom: 2rem;
    }
    
    h1 {
      color: #111827;
      margin: 0;
    }
    
    .main-layout {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
    
    .left-column {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    @media (max-width: 768px) {
      .main-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AppComponent {
    title = 'personal-finance-app';
}
