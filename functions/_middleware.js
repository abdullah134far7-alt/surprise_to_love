export async function onRequest({ request, next, env }) {
    const authorization = request.headers.get("Authorization");

    if (authorization) {
        const [scheme, encoded] = authorization.split(" ");

        if (scheme === "Basic" && encoded) {
            try {
                const decoded = atob(encoded);
                const separator = decoded.indexOf(":");

                const username = decoded.slice(0, separator);
                const password = decoded.slice(separator + 1);

                if (
                    separator !== -1 &&
                    username === "sowdha" &&
                    password === env.SITE_PASSWORD
                ) {
                    return next();
                }
            } catch (error) {
                // Invalid credentials
            }
        }
    }

    return new Response("Password required to access this surprise ❤️", {
        status: 401,
        headers: {
            "WWW-Authenticate": 'Basic realm="A Surprise for Sowdha"',
            "Cache-Control": "no-store"
        }
    });
}
