import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';
import * as Highcharts from 'highcharts'
@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  isSidebarOpen: boolean = true
  colWidth = "col-lg-10 p-0"
  userCount = signal<number>(0)
  recCount = signal<number>(0)
  dwnCount = signal<number>(0)
  feedCount = signal<number>(0)
  selected = new Date()
  chartOptions = {}
  router = inject(Router)
  api = inject(Api)


  ngOnInit() {
    console.log("Dashboard loaded");
    console.log("Stored chart data:", localStorage.getItem("chart"));
    let chartData = JSON.parse(localStorage.getItem("chart") || "[]")
    this.chartOptions = {
      title: {
        text: 'Analysis of Download Recipe Based on Cuisine',
        align: 'left'
      },
      xAxis: {
        type: 'category'
      },
      yAxis: {
        title: {
          text: 'Total Download Recipe Count'
        },
        allowDecimals: false,
        tickInterval: 1
      },
      credits: {
        enabled: false
      },
      series: [
        {
          type: 'bar',
          name: 'Count',
          data: chartData
        }
      ]
    }
    this.getUserCount()
    this.getRecCount()
    this.getDownCount()
    this.getFeedback()

  }

  ngAfterViewInit() {
    Highcharts.chart('chartContainer', this.chartOptions)
  }

  logout() {
    sessionStorage.clear()
    this.router.navigateByUrl('/')


  }
  btnClick() {
    this.isSidebarOpen = !this.isSidebarOpen
    this.colWidth = "col p-0"
  }

  getUserCount() {
    this.api.allUserAPI().subscribe((res: any) => {
      this.userCount.set(res.length)
    })
  }

  getRecCount() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      this.recCount.set(res.length)
    })
  }

  getDownCount() {
    this.api.alldwnldsAPI().subscribe((res: any) => {
      this.dwnCount.set(res.reduce((sum: any, item: any) => sum + item.count, 0))
    })

  }

  getFeedback() {
    this.api.allFeedAPI().subscribe((res: any) => {
      let pendingFeed = res.filter((item: any) => item.status == 'Pending')
      this.feedCount.set(pendingFeed.length)
    })
  }


}