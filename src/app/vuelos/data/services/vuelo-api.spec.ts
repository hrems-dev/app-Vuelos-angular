import { TestBed } from '@angular/core/testing';

import { VueloApi } from './vuelo-api';

describe('VueloApi', () => {
  let service: VueloApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VueloApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
