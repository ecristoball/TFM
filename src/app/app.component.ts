import { Component, Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { DocumentoComponent } from './flujo/documento/documento.component';
import { SelfieComponent } from './flujo/selfie/selfie.component';
import { JsonPipe,NgFor } from '@angular/common';
import { ApiService } from './services/api.service';

interface ComponentItem {
  comp: Type<any>;
  blocked: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,DragDropModule, NgFor,JsonPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true // Asegúrate de que sea standalone si usas Angular 17+
   
})

export class AppComponent {
  available: ComponentItem[] = [
    { comp: DocumentoComponent, blocked: false },
    { comp: SelfieComponent, blocked: false }
  ];

  selected: Type<any>[] = [];
  jsonResult: any;

  datos: any;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getDatos().subscribe(res => {
      this.datos = res;
    });
  }


  drop(event: CdkDragDrop<any>) {
    if (event.previousContainer !== event.container) {
      const prevId = event.previousContainer.id;
      const containerId = event.container.id;
      let item = event.previousContainer.data[event.previousIndex];

      // Comprobar si es ComponentItem con propiedad comp
      function isComponentItem(obj: any): obj is ComponentItem {
        return obj && obj.comp !== undefined;
      }

    if (containerId === 'rightList') {
      // De izquierda a derecha: duplicar y bloquear
      // Si es ComponentItem, agregamos item.comp, si no, el item directamente
      if (isComponentItem(item)) {
        event.container.data.splice(event.currentIndex, 0, item.comp);
      } else {
        event.container.data.splice(event.currentIndex, 0, item);
      }

      if (prevId === 'leftList' && isComponentItem(item)) {
        const compItem = this.available.find(c => c.comp === item.comp);
        if (compItem) {
          compItem.blocked = true;
          this.available = [...this.available];
        }
      }
      } else if (containerId === 'leftList') {
        // De derecha a izquierda: eliminar y desbloquear
        event.previousContainer.data.splice(event.previousIndex, 1);

        // Aquí item será Type<any>
        const compItem = this.available.find(c => c.comp === item);
        if (compItem) {
          compItem.blocked = false;
          this.available = [...this.available];
        }
      }
    }
  }

  getComponentData(comp: Type<any>): string {
      if (comp === DocumentoComponent) {
        return "document";
      } else if (comp === SelfieComponent) {
        return "selfie";
      }
      return "dato desconocido";
    }

    getFlowJSON() {
      const flowData = this.selected.map(comp => this.getComponentData(comp));
      const json_stages = { stages: flowData };
      console.log(JSON.stringify(json_stages));
      return json_stages;
    }

}








