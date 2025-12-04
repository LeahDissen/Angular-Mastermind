import { TestBed } from '@angular/core/testing';

import { GiftServicesService } from './gift-services.service';

describe('GiftServicesService', () => {
  let service: GiftServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GiftServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
