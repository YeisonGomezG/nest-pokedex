import axios from "axios";
import { HttpAdapter } from "../interfaces/http-interface";

export class HttpAdapterImplementation implements HttpAdapter {
    async get<T>(url: string): Promise<T> {
        const { data } = await axios.get<T>(url);
        return data;
    }
}