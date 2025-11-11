// galeria-fotos/src/app/components/detalle/detalle.spec.ts

import { ComponentFixture, TestBed } from '@angular/core/testing';
// 1. Importación Correcta: El archivo se llama 'detalle', la clase se llama 'DetalleComponent'
import { DetalleComponent } from './detalle'; 
// También necesitas importar módulos de testing que faltan en tu captura:
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms'; 


describe('DetalleComponent', () => { 
  let component: DetalleComponent; 
  let fixture: ComponentFixture<DetalleComponent>; 

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Importamos las dependencias necesarias para que el componente funcione en las pruebas
      imports: [
        DetalleComponent, // El componente standalone en sí mismo
        RouterTestingModule, // Para simular el ActivatedRoute
        HttpClientTestingModule, // Para simular el servicio HTTP
        ReactiveFormsModule // Para probar el FormGroup
      ],
      // Aquí puedes añadir providers o mocks si fueran necesarios
    })
    .compileComponents();
  });
  
  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleComponent); 
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});