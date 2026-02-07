import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// Importamos CommonModule para los *ngIf y FormsModule para los inputs
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importamos todos los componentes de Ionic que estás usando en el HTML
import { 
  IonHeader, IonToolbar, IonButtons, IonMenuButton, 
  IonTitle, IonContent, IonAvatar, IonCard, 
  IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonList, IonItem, IonIcon, 
  IonLabel, IonInput, IonButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, 
    IonButtons, IonMenuButton, IonTitle, IonContent, 
    IonAvatar, IonCard, IonCardHeader, IonCardTitle, 
    IonCardSubtitle, IonCardContent, IonList, IonItem, 
    IonIcon, IonLabel, IonInput, IonButton
  ],
})
export class FolderPage implements OnInit {
 public folder!: string;
  private activatedRoute = inject(ActivatedRoute);

  // A. Variables Sumadora
  public num1: number = 0;
  public num2: number = 0;
  public resultado: number | null = null;

  // B. Variables Traductor
  public numeroTraductor: number | null = null;
  public resultadoLetras: string = "";

  // C. Variables Tabla
  public numeroTabla: number = 0;
  public tablaResultados: string[] = [];

  constructor() {}

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }

  // Lógica Sumadora
  sumar() {
    this.resultado = (this.num1 || 0) + (this.num2 || 0);
  }

  // Lógica Traductor (Punto C)
  traducirNumero() {
    const n = this.numeroTraductor;
    if (n === null || n < 0 || n > 1000) {
      this.resultadoLetras = "Ingresa un número entre 0 y 1000";
      return;
    }
    this.resultadoLetras = this.convertirALetras(n);
  }

  private convertirALetras(n: number): string {
    if (n === 0) return "Cero";
    if (n === 1000) return "Mil";
    const unidades = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    const especiales = ["diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
    const decenas = ["", "diez", "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
    const centenas = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];


    let letras = "";
    if (n >= 100) {
      if (n === 100) return "Cien";
      letras += centenas[Math.floor(n / 100)] + " ";
      n %= 100;
    }
    if (n >= 10 && n <= 19) {
      letras += especiales[n - 10];
    } else {
      if (n >= 20) {
        letras += decenas[Math.floor(n / 10)];
        if (n % 10 > 0) letras += " y " + unidades[n % 10];
      } else {
        letras += unidades[n];
      }
    }
    return letras.trim();
  }

  // Lógica Tabla (Punto D)
  generarTabla() {
    this.tablaResultados = [];
    for (let i = 1; i <= 13; i++) {
      this.tablaResultados.push(`${this.numeroTabla} x ${i} = ${this.numeroTabla * i}`);
    }
  }

  // Lógica Video (Punto E)
  verVideo() {
    window.open('https://itlaedudo-my.sharepoint.com/:v:/g/personal/20231003_itla_edu_do/IQA9Lv7nvHS7QZ_ytxUdGALAAdkocrJI5ZjNKBAagVXUklc?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&e=XiiKHT', '_blank');
  }
}


