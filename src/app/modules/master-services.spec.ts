import { TestBed } from '@angular/core/testing';
import { MasterServices } from './master-services';

describe('MasterServices', () => {
  let service: MasterServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MasterServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
