import { encrypt, decrypt } from './crypto.js';
import { parseEmoji } from './emojis.js';
import { Apinator } from '@apinator/client';

const user = localStorage.getItem("user");
if(!user) location.href="login.html";

let room = localStorage.getItem("room") || "general";
document.getElementById("room").textContent = room;

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

// APINATOR temps réel
const client = new Apinator({
  cluster:"eu",
  appKey:"app_96b34343b759896642bcfc037bcfd66421850b36"
});

const channel = client.connect().subscribe(room);

// Recevoir
channel.bind("message", async msg => {
  if(msg.user === user) return; // ignorer ses messages
  const text = await decrypt(msg.payload, room);
  add(text, "friend", msg.user);
});

// Envoyer
form.addEventListener("submit", async e => {
  e.preventDefault();
  if(!input.value.trim()) return;

  const encrypted = await encrypt(input.value, room);
  channel.publish("message", { user, payload: encrypted });
  add(input.value, "me", user);
  input.value="";
});

function add(text, type, u){
  const div = document.createElement("div");
  div.className = "msg " + type;
  div.textContent = `${u}: ${parseEmoji(text)}`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}