import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceSharingPoolComponent } from './resource-sharing-pool.component';

describe('ResourceSharingPoolComponent', () => {
  let component: ResourceSharingPoolComponent;
  let fixture: ComponentFixture<ResourceSharingPoolComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResourceSharingPoolComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResourceSharingPoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
