import { joinRoom } from "trystero";

window.HandlelisteP2P = { joinRoom };
window.dispatchEvent(new Event("handleliste-p2p-ready"));
