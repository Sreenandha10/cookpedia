import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class Api {
    allFeedAPI(): Observable<any[]> {
        return this.http.get<any[]>(
            `${this.server_url}/feedback`,
            this.appendToken()
        )
    }
    http = inject(HttpClient)
    server_url = 'https://cookpedia-server-d2o0.onrender.com'

    getAllRecipeAPI(): Observable<any[]> {
        return this.http.get<any[]>(`${this.server_url}/recipes`)

    }

    addFeedbackAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/add-feedback`, reqBody)
    }

    getFeedbackAPI() {
        return this.http.get(`${this.server_url}/get-feedback`)
    }

    registerAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/register`, reqBody)
    }

    loginAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/login`, reqBody)
    }

    appendToken() {
        let headers = new HttpHeaders()
        const token = sessionStorage.getItem('token')
        if (token) {
            headers = headers.append("Authorization", `Bearer ${token}`)
        }
        return { headers }
    }

    getRecipeAPI(id: string) {
        return this.http.get(`${this.server_url}/recipe/${id}`, this.appendToken())
    }

    getRelatedRecipeAPI(id: string, cuisine: string) {
        return this.http.get(`${this.server_url}/related-recipe/${id}?cuisine=${cuisine}`, this.appendToken())
    }

    saveRecipeAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/save-recipe`, reqBody, this.appendToken())
    }

    getsaveRecipeAPI() {
        return this.http.get(`${this.server_url}/save`, this.appendToken())
    }

    dltsaveRecipeAPI(id: string) {
        return this.http.delete(`${this.server_url}/dlt-save/${id}`, this.appendToken())
    }

    downloadRecipeAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/dwnld-recipe`, reqBody, this.appendToken())
    }

    getdownloadsAPI() {
        return this.http.get(`${this.server_url}/dwnlds`, this.appendToken())
    }

    editProfileAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/edit-user`, reqBody, this.appendToken())
    }

    allUserAPI() {
        return this.http.get(`${this.server_url}/users`, this.appendToken())
    }

    alldwnldsAPI() {
        return this.http.get(`${this.server_url}/dwnld-recipe`, this.appendToken())
    }

    updateFeedAPI(id: string, status: string) {
        return this.http.put(`${this.server_url}/update-status/${id}?status=${status}`, {}, this.appendToken())
    }

    addRecipeAPI(reqBody: any) {
        return this.http.post(`${this.server_url}/add-recipe`, reqBody, this.appendToken())
    }

    editRecipeAPI(id: string, reqBody: any) {
        return this.http.put(`${this.server_url}/edit-recipe/${id}`, reqBody, this.appendToken())
    }

    dltRecipeAPI(id: string) {
        return this.http.delete(`${this.server_url}/dlt-recipe/${id}`, this.appendToken())
    }

    // getChartData() {
    //     console.log("getChartData called");
    //     this.alldwnldsAPI().subscribe((res: any) => {
    //         console.log("API response:", res);
    //         let downloadArrayList = []
    //         let output: any = {}
    //         res.forEach((item: any) => {
    //             if (output.hasOwnProperty(item.cuisine)) {
    //                 output[item.cuisine] += item.count
    //             }
    //             else {
    //                 output[item.cuisine] = item.count
    //             }
    //         })
    //         console.log(output)
    //         for (let key in output) {
    //             downloadArrayList.push({ name: key, y: output[key] })
    //         }
    //         console.log(downloadArrayList);
    //         localStorage.setItem("chart", JSON.stringify(downloadArrayList))

    //     })
    // }


getChartData() {
    console.log("getChartData called");

    this.alldwnldsAPI().subscribe((res: any) => {

        console.log("API response:", res);

        let downloadArrayList = [];
        let output: any = {};

        res.forEach((item: any) => {
            if (output.hasOwnProperty(item.cuisine)) {
                output[item.cuisine] += item.count;
            }
            else {
                output[item.cuisine] = item.count;
            }
        });

        console.log("Cuisine output:", output);

        for (let key in output) {
            downloadArrayList.push({ name: key, y: output[key] });
        }

        console.log("Final chart data:", downloadArrayList);

        localStorage.setItem("chart", JSON.stringify(downloadArrayList));
    });
}



}

