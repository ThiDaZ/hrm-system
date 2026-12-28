const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = {
    async request(endpoint: string, options: RequestInit) {
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        // file uploads must not get a JSON content type; the browser sets the multipart boundary itself
        const isMultipart = typeof FormData !== "undefined" && options.body instanceof FormData;

        const headers: Record<string, string> = {
            ...(isMultipart ? {} : { "Content-Type": "application/json" }),
            ...((options.headers as Record<string, string>) || {})
        }

        if (token){
            headers["Authorization"] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_URL}/${endpoint}`, {
            ...options,
            headers
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.detail || "An error occurred");
        }

        // 204 No Content (e.g. deletes) has no body to parse
        if (response.status === 204) {
            return null;
        }

        return response.json();
    },

    get(endpoint: string) {
        return this.request(endpoint, { method: "GET" });
    },

    post(endpoint: string, body: any) {
        const isUrlEncoded = body instanceof URLSearchParams;
        const isMultipart = typeof window !== "undefined" && body instanceof FormData;

        const options: RequestInit = {
            method: "POST",
            // decide how to format the body based on what is being sent
            body: isMultipart ? body : (isUrlEncoded ? body : JSON.stringify(body)),
        };

        // set the headers accordingly
        if (isUrlEncoded) {
            options.headers = { "Content-Type": "application/x-www-form-urlencoded" };
        } else if (isMultipart) {
            // CRITICAL: Leave headers empty for multipart form data.
            // the browser will automatically set 'Content-Type: multipart/form-data; boundary=---...'
            options.headers = {};
        }

        return this.request(endpoint, options);
    }

}