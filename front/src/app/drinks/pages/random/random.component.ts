import {Component, OnInit} from '@angular/core';
import {map, Observable} from 'rxjs';
import {DetailedDrink} from '../../../shared/models/Drink';
import {ListService} from "../../../shared/services/list.service";

const COUNT = 2;
const DEITIES = ['Athéna', 'Héphaïstos', 'Dionysos', 'Artémis', 'Poséidon', 'Déméter'];

@Component({
    selector: 'app-random',
    templateUrl: './random.component.html',
    styleUrls: ['./random.component.css']
})
export class RandomComponent implements OnInit {

    suggestions$!: Observable<{drink: DetailedDrink, deity: string}[]>;

    constructor(private readonly listService: ListService) {
    }

    ngOnInit(): void {
        this.suggestions$ = this.listService.getRandom$(COUNT).pipe(
            map(drinks => {
                const remaining = [...DEITIES];
                return drinks.map(drink => ({
                    drink,
                    deity: remaining.splice(Math.floor(Math.random() * remaining.length), 1)[0]
                }));
            })
        );
    }
}
