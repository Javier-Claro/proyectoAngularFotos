import { TestBed } from '@angular/core/testing';

// shared/jsonplaceholder.spec.ts

// CAMBIAR: import { Jsonplaceholder } from './jsonplaceholder';
// A:
import { JsonplaceholderService } from './jsonplaceholder';

describe('Jsonplaceholder', () => {
  let service: JsonplaceholderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JsonplaceholderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
