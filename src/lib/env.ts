/** True no seu computador (localhost): lá o contador de visitas só lê o número, não soma. */
export const isLocalHost = () => ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
