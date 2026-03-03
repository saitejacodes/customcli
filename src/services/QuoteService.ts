import axios from "axios";
interface Quote {
    content: string;
    author: string;
}
export class QuoteService {
    private baseUrl: string;
    constructor() {
        this.baseUrl = "https://dummyjson.com/quotes/random";
    }
    async fetchQuote(): Promise<Quote> {
        const response = await axios.get<{ quote: string; author: string }>(this.baseUrl);
        return {
            content: response.data.quote,
            author: response.data.author,
        };
    }
    formatQuote(quote: Quote): string {
        return `"${quote.content}"\n  — ${quote.author}`;
    }
}
