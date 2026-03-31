import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Item {
  title: string;
  description: string;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('form-app');
  
  itemForm: FormGroup;
  items = signal<Item[]>([]);

  constructor(private fb: FormBuilder) {
    this.itemForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  addItem() {
    if (this.itemForm.valid) {
      this.items.update(currentItems => [...currentItems, this.itemForm.value]);
      this.itemForm.reset();
    }
  }
}
