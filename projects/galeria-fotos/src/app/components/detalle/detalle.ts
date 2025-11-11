// galeria-fotos/src/app/components/detalle/detalle.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// Importaciones del Formulario Reactivo
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
// Importamos desde la librería compartida
import { JsonplaceholderService } from '../../../../../galeria-fotos/shared/jsonplaceholder'; 
import { Foto } from '../../../../../galeria-fotos/shared/foto.model';
@Component({
  selector: 'app-detalle',
  standalone: true,
  // ¡CRUCIAL! Dependencias para Forms y lógica de plantilla
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './detalle.html',
  styleUrls: ['./detalle.css']
})
export class DetalleComponent implements OnInit {
  foto!: Foto;
  detalleForm!: FormGroup;

  constructor(
    private route: ActivatedRoute, 
    private jsonplaceholderService: JsonplaceholderService,
    private fb: FormBuilder 
  ) { }

  ngOnInit(): void {
    // Lee el ID de la URL y llama al servicio
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        // Si hay ID, pide la foto; si no, devuelve un observable vacío
        return id ? this.jsonplaceholderService.getFotoById(id) : of(null);
      })
    ).subscribe({
      next: (foto) => {
        if (foto) {
          this.foto = foto;
          this.crearFormulario(); // Inicializa el formulario con los datos de la foto
        }
      }
    });
  }

  // Crea el formulario reactivo con las validaciones
  crearFormulario(): void {
    this.detalleForm = this.fb.group({
      title: [this.foto.title, [
        Validators.required, 
        Validators.minLength(5) // Requisito de validación
      ]],
      url: [this.foto.url, [
        Validators.required, 
        Validators.pattern('(http|https)://.*') // Requisito de validación de URL
      ]]
    });
  }

  // Se ejecuta al hacer submit en detalle.html
  guardarCambios(): void {
    if (this.detalleForm.valid) {
      console.log('✅ Formulario Válido. Valores a enviar (simulación):', this.detalleForm.value);
      
      // Opcional: Actualizar la vista localmente tras una simulación de guardado
      this.foto.title = this.detalleForm.value.title;
      this.foto.url = this.detalleForm.value.url;
    } else {
      console.log('❌ Formulario Inválido. Revise los campos.');
      // Marca todos los campos como "tocados" para que se muestren los errores en el HTML
      this.detalleForm.markAllAsTouched();
    }
  }

  // Getter para facilitar el acceso a los controles de formulario en el HTML
  get f() { return this.detalleForm.controls; }
}