import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebSaudaveisComponent } from './web-saudaveis.component';

describe('WebSaudaveisComponent', () => {
  let component: WebSaudaveisComponent;
  let fixture: ComponentFixture<WebSaudaveisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebSaudaveisComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WebSaudaveisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
