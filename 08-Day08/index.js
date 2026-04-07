import http from "http";
import url from "url";

const PORT = 8800;

const handleRequest = (req, res) => {
    if (req.url === "/favicon.ico") return;

    const parsedData = url.parse(req.url, true);
    const path = parsedData.pathname;
    const query = parsedData.query;

    if (path === "/") {
        res.end("Home Page");

    } else if (path === "/login") {
        const username = query.name || "Guest";
        res.end(`Hello ${username}, login successful`);

    } else if (path === "/products") {
        res.end("Products list");

    } else if (path === "/cart") {
        res.end("Cart page");

    } else {
        res.end("404 - Page Not Found");
    }
};

const server = http.createServer(handleRequest);

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});