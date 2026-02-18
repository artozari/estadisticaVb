import { AfterViewInit, Component, OnInit } from '@angular/core';
import * as echarts from 'echarts';
import 'echarts-gl';

@Component({
  selector: 'app-field-main',
  templateUrl: './field-main.component.html',
  styleUrls: ['./field-main.component.scss'],
})
export class FieldMainComponent implements AfterViewInit {
  option: any;
  myChart: any;
  constructor() {
    this.option = {
      tooltip: {},
      visualMap: {
        max: 20,
        inRange: {
          color: ['#e0f3f8', '#fee090', '#f46d43', '#a50026'], // escala de calor
        },
      },
      xAxis3D: {
        type: 'category',
        data: ['Izquierda', 'Centro', 'Derecha'], // ancho de la cancha
      },
      yAxis3D: {
        type: 'category',
        data: ['Fondo', 'Medio', 'Red'], // profundidad
      },
      zAxis3D: { type: 'value' },
      grid3D: {
        boxWidth: 100,
        boxDepth: 100,
        light: {
          main: { intensity: 1.2, shadow: true },
          ambient: { intensity: 0.3 },
        },
      },
      series: [
        {
          type: 'bar3D',
          renderItem: {
            coordSys: {
              type: 'cartesian2d',
              x: 3, // {number} x of grid rect
              y: 5, // {number} y of grid rect
              width: 100, // {number} width of grid rect
              height: 100, // {number} height of grid rect
            },
          },
          data: [
            [0, 0, 2], // Izquierda-Fondo: 2 pelotas
            [1, 0, 5], // Centro-Fondo: 5 pelotas
            [2, 0, 1], // Derecha-Fondo: 1 pelota
            [0, 1, 3], // Izquierda-Medio: 3 pelotas
            [1, 1, 8], // Centro-Medio: 8 pelotas
            [2, 1, 4], // Derecha-Medio: 4 pelotas
            [0, 2, 6], // Izquierda-Red: 6 pelotas
            [1, 2, 10], // Centro-Red: 10 pelotas
            [2, 2, 7], // Derecha-Red: 7 pelotas
          ].map((item) => ({ value: item })),
          shading: 'lambert',
          emphasis: {
            label: { fontSize: 20, color: '#900' },
            itemStyle: { color: '#900' },
          },
        },
      ],
    };
  }

  ngAfterViewInit(): void {
    const chartDom = document.getElementById('chart-container')!;
    this.myChart = echarts.init(chartDom, 'dark');
    this.option && this.myChart.setOption(this.option);
  }
}
