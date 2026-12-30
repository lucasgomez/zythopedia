import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {of} from 'rxjs';
import {DetailedDrink} from '../../../shared/models/Drink';
import {AbvPipe} from '../../../shared/pipes/abv.pipe';
import {ListService} from '../../../shared/services/list.service';
import {RandomComponent} from './random.component';

describe('RandomComponent', () => {
    function render(drinks: Partial<DetailedDrink>[]) {
        const getRandom$ = jasmine.createSpy('getRandom$').and.returnValue(of(drinks));
        TestBed.configureTestingModule({
            imports: [CommonModule],
            declarations: [RandomComponent, AbvPipe],
            providers: [{provide: ListService, useValue: {getRandom$}}],
            schemas: [CUSTOM_ELEMENTS_SCHEMA]
        });
        const fixture = TestBed.createComponent(RandomComponent);
        fixture.detectChanges();
        expect(getRandom$).toHaveBeenCalledOnceWith(2);
        return fixture.nativeElement as HTMLElement;
    }

    it('shows two different deities and independently expandable suggestions', () => {
        const page = render([{name: 'Brise', abv: 4.3}, {name: 'Écume', abv: 5.6}]);
        const cards = page.querySelectorAll('details');
        expect(cards.length).toBe(2);
        const summaries = page.querySelectorAll('summary');
        expect(summaries[0].textContent).toContain('Brise');
        expect(summaries[1].textContent).toContain('Écume');
        const deities = page.querySelectorAll('.deity');
        expect(deities[0].textContent).not.toBe(deities[1].textContent);
        expect(page.querySelector('details[open]')).toBeNull();
        summaries[0].click();
        expect(cards[0].open).toBeTrue();
        expect(cards[0].querySelector('drink-card')).not.toBeNull();
        expect(cards[1].open).toBeFalse();
    });

    it('only presents the drinks available', () => {
        const page = render([{name: 'Brise'}]);
        expect(page.querySelectorAll('details').length).toBe(1);
    });

    it('explains when no suggestions are available', () => {
        const page = render([]);
        expect(page.querySelector('details')).toBeNull();
        expect(page.textContent).toContain('Aucune');
    });
});
