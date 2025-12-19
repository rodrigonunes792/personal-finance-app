import { Injectable, signal, computed } from '@angular/core';

export interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    date: Date;
}

@Injectable({
    providedIn: 'root'
})
export class TransactionService {
    // Using Signals for state management
    private transactionsSignal = signal<Transaction[]>([
        {
            id: '1',
            description: 'Salary',
            amount: 5000,
            type: 'income',
            category: 'Salary',
            date: new Date('2024-12-01')
        },
        {
            id: '2',
            description: 'Rent',
            amount: 1200,
            type: 'expense',
            category: 'Housing',
            date: new Date('2024-12-05')
        },
        {
            id: '3',
            description: 'Groceries',
            amount: 450,
            type: 'expense',
            category: 'Food',
            date: new Date('2024-12-10')
        }
    ]);

    readonly transactions = this.transactionsSignal.asReadonly();

    readonly totalIncome = computed(() =>
        this.transactionsSignal()
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0)
    );

    readonly totalExpense = computed(() =>
        this.transactionsSignal()
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0)
    );

    readonly balance = computed(() =>
        this.totalIncome() - this.totalExpense()
    );

    addTransaction(transaction: Omit<Transaction, 'id'>) {
        const newTransaction = {
            ...transaction,
            id: crypto.randomUUID()
        };

        this.transactionsSignal.update(transactions =>
            [newTransaction, ...transactions]
        );
    }

    deleteTransaction(id: string) {
        this.transactionsSignal.update(transactions =>
            transactions.filter(t => t.id !== id)
        );
    }
}
